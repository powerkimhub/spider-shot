package main

import (
	"bytes"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"path/filepath"
	"sync"
	"testing"
	"testing/fstest"
)

func TestLeaderboardSubmitAndRanking(t *testing.T) {
	tmpFile := filepath.Join(t.TempDir(), "leaderboard.json")
	store, err := NewLeaderboardStore(tmpFile)
	if err != nil {
		t.Fatalf("new store: %v", err)
	}

	res1, err := store.Submit(ScoreSubmission{
		PlayerID:     "SpiderAce",
		Score:        15000,
		LevelReached: 2,
		SpiderLevel:  2,
		DurationSec:  95,
	})
	if err != nil {
		t.Fatalf("submit 1: %v", err)
	}
	if !res1.IsNewRecord || res1.Entry.Rank != 1 {
		t.Fatalf("expected rank 1 new record, got %+v", res1)
	}

	res2, err := store.Submit(ScoreSubmission{
		PlayerID:     "CloudHero",
		Score:        32000,
		LevelReached: 4,
		SpiderLevel:  4,
		DurationSec:  210,
	})
	if err != nil {
		t.Fatalf("submit 2: %v", err)
	}
	if res2.Entry.Rank != 1 || res2.TotalPlayers != 2 {
		t.Fatalf("expected CloudHero rank 1 of 2, got %+v", res2)
	}

	// Lower score for same ID (case-insensitive) should keep best score and increment plays.
	res3, err := store.Submit(ScoreSubmission{
		PlayerID:     "spiderace",
		Score:        9000,
		LevelReached: 1,
		SpiderLevel:  1,
		DurationSec:  45,
	})
	if err != nil {
		t.Fatalf("submit 3: %v", err)
	}
	if res3.IsNewRecord {
		t.Fatalf("expected IsNewRecord=false for lower score")
	}
	if res3.Entry.BestScore != 15000 || res3.Entry.Plays != 2 || res3.Entry.Rank != 2 {
		t.Fatalf("unexpected entry after lower run: %+v", res3.Entry)
	}

	// Higher score climbs from rank 2 to rank 1.
	res4, err := store.Submit(ScoreSubmission{
		PlayerID:     "SpiderAce",
		Score:        58000,
		LevelReached: 5,
		SpiderLevel:  5,
		Cleared:      true,
		DurationSec:  320,
	})
	if err != nil {
		t.Fatalf("submit 4: %v", err)
	}
	if !res4.IsNewRecord || res4.Entry.Rank != 1 || res4.PreviousRank != 2 || res4.RankDelta != 1 {
		t.Fatalf("expected climb from #2 to #1, got %+v", res4)
	}

	// Reload from disk to verify persistence.
	reloaded, err := NewLeaderboardStore(tmpFile)
	if err != nil {
		t.Fatalf("reload store: %v", err)
	}
	lb := reloaded.GetLeaderboard(10, "CloudHero")
	if lb.TotalPlayers != 2 || len(lb.Entries) != 2 {
		t.Fatalf("unexpected reloaded leaderboard: %+v", lb)
	}
	if lb.Entries[0].PlayerID != "SpiderAce" || !lb.Entries[0].Cleared {
		t.Fatalf("expected SpiderAce #1 cleared, got %+v", lb.Entries[0])
	}
	if lb.PlayerEntry == nil || lb.PlayerEntry.Rank != 2 {
		t.Fatalf("expected CloudHero playerEntry rank 2, got %+v", lb.PlayerEntry)
	}
}

func TestLeaderboardValidationAndKoreanID(t *testing.T) {
	store, err := NewLeaderboardStore(filepath.Join(t.TempDir(), "lb.json"))
	if err != nil {
		t.Fatalf("new store: %v", err)
	}

	if _, err := store.Submit(ScoreSubmission{PlayerID: "a", Score: 100, LevelReached: 1, SpiderLevel: 1}); err == nil {
		t.Fatalf("expected error for 1-char player ID")
	}
	if _, err := store.Submit(ScoreSubmission{PlayerID: "bad id", Score: 100, LevelReached: 1, SpiderLevel: 1}); err == nil {
		t.Fatalf("expected error for whitespace in player ID")
	}
	if _, err := store.Submit(ScoreSubmission{PlayerID: "ValidID", Score: -5, LevelReached: 1, SpiderLevel: 1}); err == nil {
		t.Fatalf("expected error for negative score")
	}

	// Korean ID should be accepted cleanly.
	res, err := store.Submit(ScoreSubmission{
		PlayerID:     "스파이더왕_01",
		Score:        24500,
		LevelReached: 3,
		SpiderLevel:  3,
		DurationSec:  140,
	})
	if err != nil {
		t.Fatalf("korean ID failed: %v", err)
	}
	if res.Entry.PlayerID != "스파이더왕_01" || res.Entry.Rank != 1 {
		t.Fatalf("unexpected korean entry: %+v", res.Entry)
	}
}

func TestLeaderboardConcurrency(t *testing.T) {
	store, err := NewLeaderboardStore(filepath.Join(t.TempDir(), "concurrent.json"))
	if err != nil {
		t.Fatalf("new store: %v", err)
	}

	var wg sync.WaitGroup
	for i := 0; i < 20; i++ {
		wg.Add(1)
		go func(idx int) {
			defer wg.Done()
			_, err := store.Submit(ScoreSubmission{
				PlayerID:     "Player_" + string(rune('A'+idx)),
				Score:        (idx + 1) * 1000,
				LevelReached: 1 + (idx % 5),
				SpiderLevel:  1 + (idx % 5),
				DurationSec:  60,
			})
			if err != nil {
				t.Errorf("concurrent submit %d: %v", idx, err)
			}
		}(i)
	}
	wg.Wait()

	lb := store.GetLeaderboard(50, "")
	if lb.TotalPlayers != 20 {
		t.Fatalf("expected 20 players, got %d", lb.TotalPlayers)
	}
}

func TestHTTPRouterAPI(t *testing.T) {
	store, err := NewLeaderboardStore(filepath.Join(t.TempDir(), "http.json"))
	if err != nil {
		t.Fatalf("new store: %v", err)
	}
	mockFS := fstest.MapFS{
		"index.html": {Data: []byte("<html>ok</html>")},
	}
	router := buildRouter(store, mockFS)

	// POST /api/scores
	payload, _ := json.Marshal(ScoreSubmission{
		PlayerID:     "GoPilot",
		Score:        42000,
		LevelReached: 5,
		SpiderLevel:  5,
		Cleared:      true,
		DurationSec:  280,
	})
	req := httptest.NewRequest(http.MethodPost, "/api/scores", bytes.NewReader(payload))
	rec := httptest.NewRecorder()
	router.ServeHTTP(rec, req)
	if rec.Code != http.StatusOK {
		t.Fatalf("expected 200, got %d: %s", rec.Code, rec.Body.String())
	}

	// GET /api/leaderboard
	req2 := httptest.NewRequest(http.MethodGet, "/api/leaderboard?playerId=GoPilot", nil)
	rec2 := httptest.NewRecorder()
	router.ServeHTTP(rec2, req2)
	if rec2.Code != http.StatusOK {
		t.Fatalf("expected 200, got %d", rec2.Code)
	}
	var lb LeaderboardResponse
	if err := json.Unmarshal(rec2.Body.Bytes(), &lb); err != nil {
		t.Fatalf("decode leaderboard: %v", err)
	}
	if lb.TotalPlayers != 1 || lb.PlayerEntry == nil || lb.PlayerEntry.Rank != 1 {
		t.Fatalf("unexpected leaderboard HTTP response: %+v", lb)
	}

	// GET /api/players/GoPilot
	req3 := httptest.NewRequest(http.MethodGet, "/api/players/GoPilot", nil)
	rec3 := httptest.NewRecorder()
	router.ServeHTTP(rec3, req3)
	if rec3.Code != http.StatusOK {
		t.Fatalf("expected 200 for player lookup, got %d", rec3.Code)
	}
}
