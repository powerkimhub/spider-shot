package main

import (
	"fmt"
	"net"
	"os"
	"regexp"
	"runtime"
	"sort"
	"strings"
	"sync"
	"sync/atomic"
	"time"
)

const (
	defaultSessionTTL         = 45 * time.Second
	maxTrackedSessions        = 2000
	defaultPresenceRateLimit  = 120
	defaultPresenceRateWindow = time.Minute
)

var validSessionIDPattern = regexp.MustCompile(`^[A-Za-z0-9_-]{8,64}$`)

type PresenceUpdate struct {
	SessionID   string `json:"sessionId"`
	PlayerID    string `json:"playerId"`
	State       string `json:"state"`
	Level       int    `json:"level"`
	SpiderLevel int    `json:"spiderLevel"`
	Lang        string `json:"lang"`
}

type PresenceLeave struct {
	SessionID string `json:"sessionId"`
}

type ActiveSession struct {
	SessionID   string
	PlayerID    string
	State       string
	Level       int
	SpiderLevel int
	Lang        string
	ClientIP    string
	ConnectedAt time.Time
	LastSeenAt  time.Time
}

type ActiveSessionView struct {
	SessionID      string `json:"sessionId"`
	PlayerID       string `json:"playerId"`
	State          string `json:"state"`
	Level          int    `json:"level"`
	SpiderLevel    int    `json:"spiderLevel"`
	Lang           string `json:"lang"`
	ClientIP       string `json:"clientIp"`
	ConnectedAt    string `json:"connectedAt"`
	ConnectedSec   int    `json:"connectedSec"`
	LastSeenAgoSec int    `json:"lastSeenAgoSec"`
}

type SessionsSummary struct {
	ActiveCount       int                 `json:"activeCount"`
	UniquePlayerCount int                 `json:"uniquePlayerCount"`
	UniquePlayerIDs   []string            `json:"uniquePlayerIds"`
	InCombatCount     int                 `json:"inCombatCount"`
	DemoCount         int                 `json:"demoCount"`
	IdleCount         int                 `json:"idleCount"`
	PeakConcurrent    int                 `json:"peakConcurrent"`
	SessionTTLSec     int                 `json:"sessionTtlSec"`
	Active            []ActiveSessionView `json:"active"`
}

type UpgradeAdvisory struct {
	SafeToRestart bool   `json:"safeToRestart"`
	Level         string `json:"level"` // "SAFE" | "CAUTION" | "BUSY"
	Message       string `json:"message"`
}

type RuntimeMemoryStats struct {
	AllocBytes     uint64 `json:"allocBytes"`
	HeapInuseBytes uint64 `json:"heapInuseBytes"`
	SysBytes       uint64 `json:"sysBytes"`
	NumGC          uint32 `json:"numGC"`
}

type TrafficStats struct {
	TotalRequests         int64  `json:"totalRequests"`
	TotalScoreSubmissions int64  `json:"totalScoreSubmissions"`
	LastScoreSubmittedAt  string `json:"lastScoreSubmittedAt,omitempty"`
}

type LeaderboardAdminSummary struct {
	TotalRegisteredIDs int           `json:"totalRegisteredIds"`
	Capacity           int           `json:"capacity"`
	DataFile           string        `json:"dataFile"`
	DataFileSizeBytes  int64         `json:"dataFileSizeBytes"`
	TopPlayers         []RankedEntry `json:"topPlayers"`
}

type AdminStatusResponse struct {
	Game            string                  `json:"game"`
	ServerTime      string                  `json:"serverTime"`
	StartedAt       string                  `json:"startedAt"`
	UptimeSec       int64                   `json:"uptimeSec"`
	UptimeHuman     string                  `json:"uptimeHuman"`
	PID             int                     `json:"pid"`
	GoVersion       string                  `json:"goVersion"`
	Platform        string                  `json:"platform"`
	NumCPU          int                     `json:"numCpu"`
	Goroutines      int                     `json:"goroutines"`
	Memory          RuntimeMemoryStats      `json:"memory"`
	UpgradeAdvisory UpgradeAdvisory         `json:"upgradeAdvisory"`
	Sessions        SessionsSummary         `json:"sessions"`
	Traffic         TrafficStats            `json:"traffic"`
	Leaderboard     LeaderboardAdminSummary `json:"leaderboard"`
}

type PresenceTracker struct {
	mu            sync.Mutex
	ttl           time.Duration
	maxSessions   int
	startedAt     time.Time
	sessions      map[string]*ActiveSession
	peakSessions  int
	totalRequests atomic.Int64
	totalScores   atomic.Int64
	lastScoreAt   time.Time
}

func NewPresenceTracker(ttl time.Duration) *PresenceTracker {
	if ttl <= 0 {
		ttl = defaultSessionTTL
	}
	return &PresenceTracker{
		ttl:         ttl,
		maxSessions: maxTrackedSessions,
		startedAt:   time.Now().UTC(),
		sessions:    make(map[string]*ActiveSession),
	}
}

func (p *PresenceTracker) RecordRequest() {
	p.totalRequests.Add(1)
}

func (p *PresenceTracker) RecordScoreSubmission(now time.Time) {
	p.totalScores.Add(1)
	p.mu.Lock()
	p.lastScoreAt = now.UTC()
	p.mu.Unlock()
}

func sanitizePresenceState(raw string) string {
	switch strings.ToLower(strings.TrimSpace(raw)) {
	case "title", "playing", "demo", "paused", "gameover":
		return strings.ToLower(strings.TrimSpace(raw))
	default:
		return "title"
	}
}

func sanitizePresenceLang(raw string) string {
	switch strings.ToLower(strings.TrimSpace(raw)) {
	case "en", "ko", "zh", "ja", "ilo":
		return strings.ToLower(strings.TrimSpace(raw))
	default:
		return "en"
	}
}

func clampInt(v, minVal, maxVal int) int {
	if v < minVal {
		return minVal
	}
	if v > maxVal {
		return maxVal
	}
	return v
}

func (p *PresenceTracker) Heartbeat(update PresenceUpdate, ip string, now time.Time) bool {
	sid := strings.TrimSpace(update.SessionID)
	if !validSessionIDPattern.MatchString(sid) {
		return false
	}

	nowUTC := now.UTC()
	playerID := strings.TrimSpace(update.PlayerID)
	if playerID != "" && !validIDPattern.MatchString(playerID) {
		playerID = ""
	}
	state := sanitizePresenceState(update.State)
	lang := sanitizePresenceLang(update.Lang)
	level := clampInt(update.Level, 0, 99)
	spiderLevel := clampInt(update.SpiderLevel, 0, 6)

	p.mu.Lock()
	defer p.mu.Unlock()

	p.pruneLocked(nowUTC)

	existing, ok := p.sessions[sid]
	if !ok {
		if len(p.sessions) >= p.maxSessions {
			return false
		}
		p.sessions[sid] = &ActiveSession{
			SessionID:   sid,
			PlayerID:    playerID,
			State:       state,
			Level:       level,
			SpiderLevel: spiderLevel,
			Lang:        lang,
			ClientIP:    ip,
			ConnectedAt: nowUTC,
			LastSeenAt:  nowUTC,
		}
	} else {
		existing.PlayerID = playerID
		existing.State = state
		existing.Level = level
		existing.SpiderLevel = spiderLevel
		existing.Lang = lang
		existing.ClientIP = ip
		existing.LastSeenAt = nowUTC
	}

	if len(p.sessions) > p.peakSessions {
		p.peakSessions = len(p.sessions)
	}
	return true
}

func (p *PresenceTracker) Leave(sessionID string) {
	sid := strings.TrimSpace(sessionID)
	if sid == "" {
		return
	}
	p.mu.Lock()
	delete(p.sessions, sid)
	p.mu.Unlock()
}

func (p *PresenceTracker) pruneLocked(now time.Time) {
	cutoff := now.Add(-p.ttl)
	for sid, sess := range p.sessions {
		if sess.LastSeenAt.Before(cutoff) {
			delete(p.sessions, sid)
		}
	}
}

func (p *PresenceTracker) BuildStatus(store *LeaderboardStore, now time.Time) AdminStatusResponse {
	nowUTC := now.UTC()

	p.mu.Lock()
	p.pruneLocked(nowUTC)

	activeList := make([]ActiveSessionView, 0, len(p.sessions))
	uniqueIDMap := make(map[string]string)
	inCombat := 0
	demoCount := 0
	idleCount := 0

	for _, sess := range p.sessions {
		switch sess.State {
		case "playing", "paused":
			inCombat++
		case "demo":
			demoCount++
		default:
			idleCount++
		}
		if sess.PlayerID != "" {
			key := strings.ToLower(sess.PlayerID)
			if _, exists := uniqueIDMap[key]; !exists {
				uniqueIDMap[key] = sess.PlayerID
			}
		}
		connSec := int(nowUTC.Sub(sess.ConnectedAt).Seconds())
		if connSec < 0 {
			connSec = 0
		}
		seenSec := int(nowUTC.Sub(sess.LastSeenAt).Seconds())
		if seenSec < 0 {
			seenSec = 0
		}
		activeList = append(activeList, ActiveSessionView{
			SessionID:      sess.SessionID,
			PlayerID:       sess.PlayerID,
			State:          sess.State,
			Level:          sess.Level,
			SpiderLevel:    sess.SpiderLevel,
			Lang:           sess.Lang,
			ClientIP:       sess.ClientIP,
			ConnectedAt:    sess.ConnectedAt.Format(time.RFC3339),
			ConnectedSec:   connSec,
			LastSeenAgoSec: seenSec,
		})
	}
	peak := p.peakSessions
	startedAt := p.startedAt
	lastScoreAt := p.lastScoreAt
	p.mu.Unlock()

	sort.Slice(activeList, func(i, j int) bool {
		pi := stateSortPriority(activeList[i].State)
		pj := stateSortPriority(activeList[j].State)
		if pi != pj {
			return pi < pj
		}
		if activeList[i].ConnectedSec != activeList[j].ConnectedSec {
			return activeList[i].ConnectedSec > activeList[j].ConnectedSec
		}
		return strings.ToLower(activeList[i].PlayerID) < strings.ToLower(activeList[j].PlayerID)
	})

	uniqueIDs := make([]string, 0, len(uniqueIDMap))
	for _, display := range uniqueIDMap {
		uniqueIDs = append(uniqueIDs, display)
	}
	sort.Slice(uniqueIDs, func(i, j int) bool {
		return strings.ToLower(uniqueIDs[i]) < strings.ToLower(uniqueIDs[j])
	})

	advisory := UpgradeAdvisory{
		SafeToRestart: true,
		Level:         "SAFE",
		Message:       "No active connections. Safe to stop or upgrade server.",
	}
	if inCombat > 0 {
		advisory = UpgradeAdvisory{
			SafeToRestart: false,
			Level:         "BUSY",
			Message:       fmt.Sprintf("%d player(s) currently in active gameplay. Wait before restarting.", inCombat),
		}
	} else if len(activeList) > 0 {
		advisory = UpgradeAdvisory{
			SafeToRestart: true,
			Level:         "CAUTION",
			Message:       fmt.Sprintf("%d idle/title/demo visitor(s) connected (0 in active combat).", len(activeList)),
		}
	}

	var mem runtime.MemStats
	runtime.ReadMemStats(&mem)

	lbResp := store.GetLeaderboard(3, "")
	dataPath := store.FilePath()
	var dataSize int64
	if dataPath != "" {
		if fi, err := os.Stat(dataPath); err == nil {
			dataSize = fi.Size()
		}
	}

	uptimeSec := int64(nowUTC.Sub(startedAt).Seconds())
	if uptimeSec < 0 {
		uptimeSec = 0
	}

	traffic := TrafficStats{
		TotalRequests:         p.totalRequests.Load(),
		TotalScoreSubmissions: p.totalScores.Load(),
	}
	if !lastScoreAt.IsZero() {
		traffic.LastScoreSubmittedAt = lastScoreAt.Format(time.RFC3339)
	}

	return AdminStatusResponse{
		Game:        "SpiderShot",
		ServerTime:  nowUTC.Format(time.RFC3339),
		StartedAt:   startedAt.Format(time.RFC3339),
		UptimeSec:   uptimeSec,
		UptimeHuman: formatDurationHuman(time.Duration(uptimeSec) * time.Second),
		PID:         os.Getpid(),
		GoVersion:   runtime.Version(),
		Platform:    runtime.GOOS + "/" + runtime.GOARCH,
		NumCPU:      runtime.NumCPU(),
		Goroutines:  runtime.NumGoroutine(),
		Memory: RuntimeMemoryStats{
			AllocBytes:     mem.Alloc,
			HeapInuseBytes: mem.HeapInuse,
			SysBytes:       mem.Sys,
			NumGC:          mem.NumGC,
		},
		UpgradeAdvisory: advisory,
		Sessions: SessionsSummary{
			ActiveCount:       len(activeList),
			UniquePlayerCount: len(uniqueIDs),
			UniquePlayerIDs:   uniqueIDs,
			InCombatCount:     inCombat,
			DemoCount:         demoCount,
			IdleCount:         idleCount,
			PeakConcurrent:    peak,
			SessionTTLSec:     int(p.ttl.Seconds()),
			Active:            activeList,
		},
		Traffic: traffic,
		Leaderboard: LeaderboardAdminSummary{
			TotalRegisteredIDs: lbResp.TotalPlayers,
			Capacity:           store.Capacity(),
			DataFile:           dataPath,
			DataFileSizeBytes:  dataSize,
			TopPlayers:         lbResp.Entries,
		},
	}
}

func stateSortPriority(state string) int {
	switch state {
	case "playing":
		return 0
	case "paused":
		return 1
	case "demo":
		return 2
	case "gameover":
		return 3
	default:
		return 4
	}
}

func isLoopbackIP(rawIP string) bool {
	ip := net.ParseIP(strings.TrimSpace(rawIP))
	if ip == nil {
		return false
	}
	return ip.IsLoopback()
}

func formatDurationHuman(d time.Duration) string {
	total := int64(d.Seconds())
	if total < 0 {
		total = 0
	}
	days := total / 86400
	hours := (total % 86400) / 3600
	mins := (total % 3600) / 60
	secs := total % 60
	if days > 0 {
		return fmt.Sprintf("%dd %02dh %02dm %02ds", days, hours, mins, secs)
	}
	if hours > 0 {
		return fmt.Sprintf("%dh %02dm %02ds", hours, mins, secs)
	}
	if mins > 0 {
		return fmt.Sprintf("%dm %02ds", mins, secs)
	}
	return fmt.Sprintf("%ds", secs)
}

func formatBytesHuman(b uint64) string {
	const (
		kb = 1024
		mb = 1024 * kb
		gb = 1024 * mb
	)
	switch {
	case b >= gb:
		return fmt.Sprintf("%.2f GB", float64(b)/float64(gb))
	case b >= mb:
		return fmt.Sprintf("%.2f MB", float64(b)/float64(mb))
	case b >= kb:
		return fmt.Sprintf("%.1f KB", float64(b)/float64(kb))
	default:
		return fmt.Sprintf("%d B", b)
	}
}

func formatAdminStatusText(st AdminStatusResponse) string {
	var sb strings.Builder
	sb.WriteString("======================================================================\n")
	sb.WriteString("  SpiderShot Server Status\n")
	sb.WriteString("======================================================================\n")
	sb.WriteString(fmt.Sprintf("  Upgrade Status : [%s] %s\n", st.UpgradeAdvisory.Level, st.UpgradeAdvisory.Message))
	sb.WriteString(fmt.Sprintf("  Process / Env  : PID %d | Uptime %s | %s (%s, %d CPU)\n",
		st.PID, st.UptimeHuman, st.GoVersion, st.Platform, st.NumCPU))
	sb.WriteString(fmt.Sprintf("  Runtime Health : Goroutines %d | Heap %s / Sys %s | GC %d\n",
		st.Goroutines, formatBytesHuman(st.Memory.AllocBytes), formatBytesHuman(st.Memory.SysBytes), st.Memory.NumGC))
	sb.WriteString(fmt.Sprintf("  Traffic        : %d HTTP reqs | %d score submits",
		st.Traffic.TotalRequests, st.Traffic.TotalScoreSubmissions))
	if st.Traffic.LastScoreSubmittedAt != "" {
		sb.WriteString(fmt.Sprintf(" (last: %s)", st.Traffic.LastScoreSubmittedAt))
	}
	sb.WriteString("\n")

	sb.WriteString("----------------------------------------------------------------------\n")
	sb.WriteString(fmt.Sprintf("  Active Connections : %d total (In-Combat: %d | Demo: %d | Idle/Title: %d | Peak: %d)\n",
		st.Sessions.ActiveCount, st.Sessions.InCombatCount, st.Sessions.DemoCount, st.Sessions.IdleCount, st.Sessions.PeakConcurrent))
	if len(st.Sessions.UniquePlayerIDs) > 0 {
		sb.WriteString(fmt.Sprintf("  Connected IDs (%d)  : %s\n",
			st.Sessions.UniquePlayerCount, strings.Join(st.Sessions.UniquePlayerIDs, ", ")))
	} else {
		sb.WriteString("  Connected IDs (0)  : (none)\n")
	}

	if len(st.Sessions.Active) > 0 {
		sb.WriteString("\n")
		sb.WriteString(fmt.Sprintf("  %-18s %-10s %-6s %-7s %-5s %-11s %-10s %s\n",
			"PLAYER ID", "STATE", "STAGE", "SPIDER", "LANG", "CONNECTED", "LAST SEEN", "CLIENT IP"))
		sb.WriteString("  " + strings.Repeat("-", 78) + "\n")
		for _, s := range st.Sessions.Active {
			pid := s.PlayerID
			if pid == "" {
				pid = "(guest)"
			}
			stage := "-"
			if s.Level > 0 {
				stage = fmt.Sprintf("Lv.%d", s.Level)
			}
			spider := "-"
			if s.SpiderLevel > 0 {
				spider = fmt.Sprintf("Lv.%d", s.SpiderLevel)
			}
			sb.WriteString(fmt.Sprintf("  %-18s %-10s %-6s %-7s %-5s %-11s %-10s %s\n",
				pid,
				strings.ToUpper(s.State),
				stage,
				spider,
				s.Lang,
				formatDurationHuman(time.Duration(s.ConnectedSec)*time.Second),
				fmt.Sprintf("%ds ago", s.LastSeenAgoSec),
				s.ClientIP,
			))
		}
	}

	sb.WriteString("----------------------------------------------------------------------\n")
	capPct := 0.0
	if st.Leaderboard.Capacity > 0 {
		capPct = float64(st.Leaderboard.TotalRegisteredIDs) * 100.0 / float64(st.Leaderboard.Capacity)
	}
	sb.WriteString(fmt.Sprintf("  Leaderboard DB : %d / %d IDs (%.1f%%) | File: %s (%s)\n",
		st.Leaderboard.TotalRegisteredIDs, st.Leaderboard.Capacity, capPct,
		st.Leaderboard.DataFile, formatBytesHuman(uint64(maxInt64(0, st.Leaderboard.DataFileSizeBytes)))))
	if len(st.Leaderboard.TopPlayers) > 0 {
		parts := make([]string, 0, len(st.Leaderboard.TopPlayers))
		for _, p := range st.Leaderboard.TopPlayers {
			parts = append(parts, fmt.Sprintf("#%d %s (%d, Lv.%d)", p.Rank, p.PlayerID, p.BestScore, p.MaxLevel))
		}
		sb.WriteString("  Top Leaders    : " + strings.Join(parts, " | ") + "\n")
	}
	sb.WriteString("======================================================================\n")
	return sb.String()
}

func maxInt64(a, b int64) int64 {
	if a > b {
		return a
	}
	return b
}
