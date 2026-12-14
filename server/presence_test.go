package main

import (
	"bytes"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"path/filepath"
	"strings"
	"testing"
	"testing/fstest"
	"time"
)

func TestPresenceTrackingAndUpgradeAdvisory(t *testing.T) {
	store, err := NewLeaderboardStore(filepath.Join(t.TempDir(), "lb.json"))
	if err != nil {
		t.Fatalf("new store: %v", err)
	}
	tracker := NewPresenceTracker(30 * time.Second)
	t0 := time.Date(2026, 12, 14, 9, 0, 0, 0, time.UTC)

	// Empty server -> SAFE to restart.
	st0 := tracker.BuildStatus(store, t0)
	if !st0.UpgradeAdvisory.SafeToRestart || st0.UpgradeAdvisory.Level != "SAFE" {
		t.Fatalf("expected SAFE when empty, got %+v", st0.UpgradeAdvisory)
	}

	// Idle title visitor -> CAUTION (0 in combat).
	ok := tracker.Heartbeat(PresenceUpdate{
		SessionID: "sess_alpha_001",
		PlayerID:  "powerkim",
		State:     "title",
		Lang:      "ko",
	}, "198.51.100.10", t0)
	if !ok {
		t.Fatalf("expected valid heartbeat to succeed")
	}
	st1 := tracker.BuildStatus(store, t0.Add(2*time.Second))
	if st1.UpgradeAdvisory.Level != "CAUTION" || !st1.UpgradeAdvisory.SafeToRestart {
		t.Fatalf("expected CAUTION for idle visitor, got %+v", st1.UpgradeAdvisory)
	}
	if st1.Sessions.ActiveCount != 1 || st1.Sessions.UniquePlayerCount != 1 || st1.Sessions.UniquePlayerIDs[0] != "powerkim" {
		t.Fatalf("unexpected sessions summary: %+v", st1.Sessions)
	}

	// Active player enters combat -> BUSY (not safe to restart).
	tracker.Heartbeat(PresenceUpdate{
		SessionID:   "sess_beta_002",
		PlayerID:    "SpiderAce",
		State:       "playing",
		Level:       4,
		SpiderLevel: 4,
		Lang:        "en",
	}, "198.51.100.20", t0.Add(5*time.Second))
	// Second tab with same player ID (case-insensitive) should count 2 sessions, 2 unique IDs total.
	tracker.Heartbeat(PresenceUpdate{
		SessionID: "sess_alpha_002",
		PlayerID:  "POWERKIM",
		State:     "demo",
		Level:     1,
		Lang:      "en",
	}, "198.51.100.10", t0.Add(6*time.Second))

	st2 := tracker.BuildStatus(store, t0.Add(8*time.Second))
	if st2.UpgradeAdvisory.SafeToRestart || st2.UpgradeAdvisory.Level != "BUSY" {
		t.Fatalf("expected BUSY while player in combat, got %+v", st2.UpgradeAdvisory)
	}
	if st2.Sessions.ActiveCount != 3 || st2.Sessions.UniquePlayerCount != 2 || st2.Sessions.InCombatCount != 1 || st2.Sessions.PeakConcurrent != 3 {
		t.Fatalf("unexpected busy sessions summary: %+v", st2.Sessions)
	}

	// Immediate leave removes combat session -> back to CAUTION.
	tracker.Leave("sess_beta_002")
	st3 := tracker.BuildStatus(store, t0.Add(10*time.Second))
	if st3.Sessions.InCombatCount != 0 || st3.UpgradeAdvisory.Level != "CAUTION" {
		t.Fatalf("expected CAUTION after combat session left, got %+v / %+v", st3.Sessions, st3.UpgradeAdvisory)
	}

	// TTL expiry removes stale sessions -> back to SAFE.
	st4 := tracker.BuildStatus(store, t0.Add(60*time.Second))
	if st4.Sessions.ActiveCount != 0 || st4.UpgradeAdvisory.Level != "SAFE" {
		t.Fatalf("expected SAFE after TTL expiry, got %+v / %+v", st4.Sessions, st4.UpgradeAdvisory)
	}
}

func TestAdminStatusLoopbackOnlyAndHTTPFlow(t *testing.T) {
	store, err := NewLeaderboardStore(filepath.Join(t.TempDir(), "admin.json"))
	if err != nil {
		t.Fatalf("new store: %v", err)
	}
	router := buildRouter(store, fstest.MapFS{"index.html": {Data: []byte("ok")}})

	// Send a presence heartbeat from an external player IP.
	hbPayload, _ := json.Marshal(PresenceUpdate{
		SessionID:   "sess_public_999",
		PlayerID:    "CloudPilot",
		State:       "playing",
		Level:       3,
		SpiderLevel: 3,
		Lang:        "en",
	})
	hbReq := httptest.NewRequest(http.MethodPost, "/api/presence", bytes.NewReader(hbPayload))
	hbReq.RemoteAddr = "203.0.113.77:51234"
	hbRec := httptest.NewRecorder()
	router.ServeHTTP(hbRec, hbReq)
	if hbRec.Code != http.StatusOK {
		t.Fatalf("expected 200 on presence heartbeat, got %d: %s", hbRec.Code, hbRec.Body.String())
	}

	// Public internet request to /api/admin/status MUST be forbidden (403).
	extReq := httptest.NewRequest(http.MethodGet, "/api/admin/status", nil)
	extReq.RemoteAddr = "203.0.113.77:51235"
	extRec := httptest.NewRecorder()
	router.ServeHTTP(extRec, extReq)
	if extRec.Code != http.StatusForbidden {
		t.Fatalf("expected 403 for non-loopback admin status request, got %d", extRec.Code)
	}

	// Localhost IPv4 request returns JSON status with CloudPilot.
	localReq := httptest.NewRequest(http.MethodGet, "/api/admin/status", nil)
	localReq.RemoteAddr = "127.0.0.1:59001"
	localRec := httptest.NewRecorder()
	router.ServeHTTP(localRec, localReq)
	if localRec.Code != http.StatusOK {
		t.Fatalf("expected 200 for localhost admin status, got %d", localRec.Code)
	}
	var parsed AdminStatusResponse
	if err := json.Unmarshal(localRec.Body.Bytes(), &parsed); err != nil {
		t.Fatalf("decode admin status json: %v", err)
	}
	if parsed.Sessions.ActiveCount != 1 || parsed.Sessions.InCombatCount != 1 || len(parsed.Sessions.UniquePlayerIDs) != 1 || parsed.Sessions.UniquePlayerIDs[0] != "CloudPilot" {
		t.Fatalf("unexpected localhost status payload: %+v", parsed.Sessions)
	}

	// Localhost IPv6 request with format=text returns formatted text dashboard.
	textReq := httptest.NewRequest(http.MethodGet, "/api/admin/status?format=text", nil)
	textReq.RemoteAddr = "[::1]:59002"
	textRec := httptest.NewRecorder()
	router.ServeHTTP(textRec, textReq)
	if textRec.Code != http.StatusOK {
		t.Fatalf("expected 200 for ::1 text status, got %d", textRec.Code)
	}
	textBody := textRec.Body.String()
	if !strings.Contains(textBody, "CloudPilot") || !strings.Contains(textBody, "[BUSY]") || !strings.Contains(textBody, "203.0.113.77") {
		t.Fatalf("text status missing expected fields:\n%s", textBody)
	}

	// Leave endpoint removes the session.
	leavePayload, _ := json.Marshal(PresenceLeave{SessionID: "sess_public_999"})
	leaveReq := httptest.NewRequest(http.MethodPost, "/api/presence/leave", bytes.NewReader(leavePayload))
	leaveReq.RemoteAddr = "203.0.113.77:51236"
	leaveRec := httptest.NewRecorder()
	router.ServeHTTP(leaveRec, leaveReq)
	if leaveRec.Code != http.StatusNoContent {
		t.Fatalf("expected 204 on leave, got %d", leaveRec.Code)
	}

	afterReq := httptest.NewRequest(http.MethodGet, "/api/admin/status", nil)
	afterReq.RemoteAddr = "127.0.0.1:59003"
	afterRec := httptest.NewRecorder()
	router.ServeHTTP(afterRec, afterReq)
	var after AdminStatusResponse
	_ = json.Unmarshal(afterRec.Body.Bytes(), &after)
	if after.Sessions.ActiveCount != 0 || !after.UpgradeAdvisory.SafeToRestart {
		t.Fatalf("expected 0 active sessions and SAFE after leave, got %+v", after.Sessions)
	}
}
