package main

import (
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"regexp"
	"sort"
	"strings"
	"sync"
	"time"
)

var (
	ErrInvalidPlayerID = errors.New("playerId must be 2-16 characters using letters, numbers, Korean, '_', or '-'")
	ErrInvalidScore    = errors.New("score and level values are out of valid bounds")
	ErrPlayerNotFound  = errors.New("player not found")
)

const defaultMaxLeaderboardRecords = 5000

// validIDPattern allows ASCII letters, digits, Hangul syllables/jamo, underscore, and hyphen.
var validIDPattern = regexp.MustCompile(`^[A-Za-z0-9가-힣ㄱ-ㅎㅏ-ㅣ_-]{2,16}$`)

type PlayerRecord struct {
	PlayerID     string    `json:"playerId"`
	BestScore    int       `json:"bestScore"`
	MaxLevel     int       `json:"maxLevel"`
	SpiderLevel  int       `json:"spiderLevel"`
	Cleared      bool      `json:"cleared"`
	MaxCombo     int       `json:"maxCombo"`
	GrazeCount   int       `json:"grazeCount"`
	Plays        int       `json:"plays"`
	DurationSec  int       `json:"durationSec"`
	UpdatedAt    time.Time `json:"updatedAt"`
}

type RankedEntry struct {
	Rank int `json:"rank"`
	PlayerRecord
}

type ScoreSubmission struct {
	PlayerID     string `json:"playerId"`
	Score        int    `json:"score"`
	LevelReached int    `json:"levelReached"`
	SpiderLevel  int    `json:"spiderLevel"`
	Cleared      bool   `json:"cleared"`
	MaxCombo     int    `json:"maxCombo"`
	GrazeCount   int    `json:"grazeCount"`
	DurationSec  int    `json:"durationSec"`
}

type ScoreSubmitResponse struct {
	Entry        RankedEntry `json:"entry"`
	PreviousRank int         `json:"previousRank"`
	RankDelta    int         `json:"rankDelta"`
	IsNewRecord  bool        `json:"isNewRecord"`
	TotalPlayers int         `json:"totalPlayers"`
}

type LeaderboardResponse struct {
	Entries      []RankedEntry `json:"entries"`
	TotalPlayers int           `json:"totalPlayers"`
	PlayerEntry  *RankedEntry  `json:"playerEntry,omitempty"`
}

type LeaderboardStore struct {
	mu         sync.RWMutex
	filePath   string
	maxRecords int
	records    map[string]*PlayerRecord
}

func NewLeaderboardStore(filePath string) (*LeaderboardStore, error) {
	store := &LeaderboardStore{
		filePath:   filePath,
		maxRecords: defaultMaxLeaderboardRecords,
		records:    make(map[string]*PlayerRecord),
	}
	if err := store.load(); err != nil {
		return nil, err
	}
	return store, nil
}

func (s *LeaderboardStore) FilePath() string {
	return s.filePath
}

func (s *LeaderboardStore) Capacity() int {
	return s.maxRecords
}

func normalizePlayerID(raw string) (string, string, error) {
	trimmed := strings.TrimSpace(raw)
	if !validIDPattern.MatchString(trimmed) {
		return "", "", ErrInvalidPlayerID
	}
	key := strings.ToLower(trimmed)
	return key, trimmed, nil
}

func validateSubmission(sub ScoreSubmission) error {
	if sub.Score < 0 || sub.Score > 50_000_000 {
		return ErrInvalidScore
	}
	if sub.LevelReached < 1 || sub.LevelReached > 99 {
		return ErrInvalidScore
	}
	if sub.SpiderLevel < 1 || sub.SpiderLevel > 6 || sub.SpiderLevel > sub.LevelReached {
		return ErrInvalidScore
	}
	if sub.MaxCombo < 0 || sub.MaxCombo > 100_000 || sub.GrazeCount < 0 || sub.GrazeCount > 100_000 {
		return ErrInvalidScore
	}
	if sub.DurationSec < 0 || sub.DurationSec > 86_400 {
		return ErrInvalidScore
	}
	// Guard against blatant synthetic score payloads while staying generous for legitimate high-combo runs.
	maxPlausibleScore := 30_000 + sub.DurationSec*20_000
	if sub.Score > maxPlausibleScore {
		return ErrInvalidScore
	}
	return nil
}

func (s *LeaderboardStore) Submit(sub ScoreSubmission) (ScoreSubmitResponse, error) {
	key, displayID, err := normalizePlayerID(sub.PlayerID)
	if err != nil {
		return ScoreSubmitResponse{}, err
	}
	if err := validateSubmission(sub); err != nil {
		return ScoreSubmitResponse{}, err
	}

	s.mu.Lock()
	defer s.mu.Unlock()

	prevRank := s.rankOfLocked(key)
	now := time.Now().UTC()

	existing, exists := s.records[key]
	isNewRecord := false

	if !exists {
		isNewRecord = true
		s.records[key] = &PlayerRecord{
			PlayerID:    displayID,
			BestScore:   sub.Score,
			MaxLevel:    sub.LevelReached,
			SpiderLevel: sub.SpiderLevel,
			Cleared:     sub.Cleared,
			MaxCombo:    sub.MaxCombo,
			GrazeCount:  sub.GrazeCount,
			Plays:       1,
			DurationSec: sub.DurationSec,
			UpdatedAt:   now,
		}
	} else {
		existing.Plays++
		existing.PlayerID = displayID
		if sub.Cleared {
			existing.Cleared = true
		}
		if sub.LevelReached > existing.MaxLevel {
			existing.MaxLevel = sub.LevelReached
		}
		if sub.SpiderLevel > existing.SpiderLevel {
			existing.SpiderLevel = sub.SpiderLevel
		}
		if sub.MaxCombo > existing.MaxCombo {
			existing.MaxCombo = sub.MaxCombo
		}
		if sub.Score > existing.BestScore {
			isNewRecord = true
			existing.BestScore = sub.Score
			existing.GrazeCount = sub.GrazeCount
			existing.DurationSec = sub.DurationSec
			existing.UpdatedAt = now
		}
	}

	// Enforce bounded storage capacity by retaining the top maxRecords entries.
	if s.maxRecords > 0 && len(s.records) > s.maxRecords {
		rankedTrim := s.sortedLocked()
		for i := s.maxRecords; i < len(rankedTrim); i++ {
			evictKey := strings.ToLower(rankedTrim[i].PlayerID)
			delete(s.records, evictKey)
		}
	}

	if err := s.saveLocked(); err != nil {
		return ScoreSubmitResponse{}, fmt.Errorf("persist leaderboard: %w", err)
	}

	ranked := s.sortedLocked()
	var current RankedEntry
	for _, entry := range ranked {
		if strings.ToLower(entry.PlayerID) == key {
			current = entry
			break
		}
	}

	rankDelta := 0
	if prevRank > 0 {
		rankDelta = prevRank - current.Rank
	}

	return ScoreSubmitResponse{
		Entry:        current,
		PreviousRank: prevRank,
		RankDelta:    rankDelta,
		IsNewRecord:  isNewRecord,
		TotalPlayers: len(ranked),
	}, nil
}

func (s *LeaderboardStore) GetLeaderboard(limit int, playerID string) LeaderboardResponse {
	s.mu.RLock()
	defer s.mu.RUnlock()

	if limit <= 0 {
		limit = 50
	}
	if limit > 200 {
		limit = 200
	}

	ranked := s.sortedLocked()
	total := len(ranked)

	var playerEntry *RankedEntry
	if trimmed := strings.TrimSpace(playerID); trimmed != "" {
		targetKey := strings.ToLower(trimmed)
		for i := range ranked {
			if strings.ToLower(ranked[i].PlayerID) == targetKey {
				copyEntry := ranked[i]
				playerEntry = &copyEntry
				break
			}
		}
	}

	if len(ranked) > limit {
		ranked = ranked[:limit]
	}

	return LeaderboardResponse{
		Entries:      ranked,
		TotalPlayers: total,
		PlayerEntry:  playerEntry,
	}
}

func (s *LeaderboardStore) GetPlayer(rawID string) (RankedEntry, error) {
	key, _, err := normalizePlayerID(rawID)
	if err != nil {
		return RankedEntry{}, err
	}

	s.mu.RLock()
	defer s.mu.RUnlock()

	ranked := s.sortedLocked()
	for _, entry := range ranked {
		if strings.ToLower(entry.PlayerID) == key {
			return entry, nil
		}
	}
	return RankedEntry{}, ErrPlayerNotFound
}

func (s *LeaderboardStore) rankOfLocked(key string) int {
	if _, ok := s.records[key]; !ok {
		return 0
	}
	ranked := s.sortedLocked()
	for _, entry := range ranked {
		if strings.ToLower(entry.PlayerID) == key {
			return entry.Rank
		}
	}
	return 0
}

func (s *LeaderboardStore) sortedLocked() []RankedEntry {
	list := make([]PlayerRecord, 0, len(s.records))
	for _, rec := range s.records {
		list = append(list, *rec)
	}

	sort.Slice(list, func(i, j int) bool {
		if list[i].BestScore != list[j].BestScore {
			return list[i].BestScore > list[j].BestScore
		}
		if list[i].MaxLevel != list[j].MaxLevel {
			return list[i].MaxLevel > list[j].MaxLevel
		}
		if !list[i].UpdatedAt.Equal(list[j].UpdatedAt) {
			return list[i].UpdatedAt.Before(list[j].UpdatedAt)
		}
		return strings.ToLower(list[i].PlayerID) < strings.ToLower(list[j].PlayerID)
	})

	ranked := make([]RankedEntry, len(list))
	for idx, rec := range list {
		ranked[idx] = RankedEntry{
			Rank:         idx + 1,
			PlayerRecord: rec,
		}
	}
	return ranked
}

func (s *LeaderboardStore) load() error {
	if s.filePath == "" {
		return nil
	}
	data, err := os.ReadFile(s.filePath)
	if err != nil {
		if os.IsNotExist(err) {
			return nil
		}
		return err
	}
	if len(strings.TrimSpace(string(data))) == 0 {
		return nil
	}
	var list []PlayerRecord
	if err := json.Unmarshal(data, &list); err != nil {
		return fmt.Errorf("decode leaderboard file: %w", err)
	}
	for i := range list {
		rec := list[i]
		key := strings.ToLower(strings.TrimSpace(rec.PlayerID))
		if key != "" {
			copyRec := rec
			s.records[key] = &copyRec
		}
	}
	return nil
}

func (s *LeaderboardStore) saveLocked() error {
	if s.filePath == "" {
		return nil
	}
	dir := filepath.Dir(s.filePath)
	if err := os.MkdirAll(dir, 0o755); err != nil {
		return err
	}

	ranked := s.sortedLocked()
	records := make([]PlayerRecord, len(ranked))
	for i, e := range ranked {
		records[i] = e.PlayerRecord
	}

	encoded, err := json.MarshalIndent(records, "", "  ")
	if err != nil {
		return err
	}

	tmpPath := s.filePath + ".tmp"
	if err := os.WriteFile(tmpPath, encoded, 0o644); err != nil {
		return err
	}
	return os.Rename(tmpPath, s.filePath)
}
