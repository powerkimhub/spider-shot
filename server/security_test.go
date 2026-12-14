package main

import (
	"bytes"
	"compress/gzip"
	"encoding/json"
	"io"
	"net/http"
	"net/http/httptest"
	"path/filepath"
	"strings"
	"testing"
	"testing/fstest"
	"time"
)

func TestScoreRateLimiting(t *testing.T) {
	store, err := NewLeaderboardStore(filepath.Join(t.TempDir(), "rl.json"))
	if err != nil {
		t.Fatalf("new store: %v", err)
	}
	router := buildRouterWithOptions(store, fstest.MapFS{"index.html": {Data: []byte("ok")}}, routerOptions{
		limiter: newIPRateLimiter(3, time.Minute),
	})

	payload, _ := json.Marshal(ScoreSubmission{
		PlayerID:     "RatePilot",
		Score:        1000,
		LevelReached: 1,
		SpiderLevel:  1,
		DurationSec:  10,
	})

	for i := 1; i <= 4; i++ {
		req := httptest.NewRequest(http.MethodPost, "/api/scores", bytes.NewReader(payload))
		req.RemoteAddr = "203.0.113.10:55123"
		rec := httptest.NewRecorder()
		router.ServeHTTP(rec, req)

		if i <= 3 && rec.Code != http.StatusOK {
			t.Fatalf("request %d expected 200, got %d", i, rec.Code)
		}
		if i == 4 {
			if rec.Code != http.StatusTooManyRequests {
				t.Fatalf("request 4 expected 429, got %d", rec.Code)
			}
			if rec.Header().Get("Retry-After") == "" {
				t.Fatalf("expected Retry-After header on 429")
			}
		}
	}
}

func TestLeaderboardCapacityCap(t *testing.T) {
	store, err := NewLeaderboardStore(filepath.Join(t.TempDir(), "cap.json"))
	if err != nil {
		t.Fatalf("new store: %v", err)
	}
	store.maxRecords = 3

	entries := []ScoreSubmission{
		{PlayerID: "LowOne", Score: 100, LevelReached: 1, SpiderLevel: 1, DurationSec: 10},
		{PlayerID: "MidOne", Score: 5000, LevelReached: 2, SpiderLevel: 2, DurationSec: 30},
		{PlayerID: "HighOne", Score: 20000, LevelReached: 3, SpiderLevel: 3, DurationSec: 60},
		{PlayerID: "TopOne", Score: 50000, LevelReached: 4, SpiderLevel: 4, DurationSec: 120},
	}
	for _, sub := range entries {
		if _, err := store.Submit(sub); err != nil {
			t.Fatalf("submit %s: %v", sub.PlayerID, err)
		}
	}

	lb := store.GetLeaderboard(10, "")
	if lb.TotalPlayers != 3 {
		t.Fatalf("expected capped 3 records, got %d", lb.TotalPlayers)
	}
	if lb.Entries[0].PlayerID != "TopOne" || lb.Entries[2].PlayerID != "MidOne" {
		t.Fatalf("expected LowOne evicted, got %+v", lb.Entries)
	}
}

func TestScorePlausibilityAndSpiderLevelCheck(t *testing.T) {
	store, err := NewLeaderboardStore(filepath.Join(t.TempDir(), "sanity.json"))
	if err != nil {
		t.Fatalf("new store: %v", err)
	}

	// Absurd synthetic score in 1 second must be rejected.
	_, err = store.Submit(ScoreSubmission{
		PlayerID:     "BotCheater",
		Score:        49_000_000,
		LevelReached: 5,
		SpiderLevel:  5,
		DurationSec:  1,
	})
	if err == nil {
		t.Fatalf("expected error for implausible score/duration ratio")
	}

	// SpiderLevel exceeding LevelReached must be rejected.
	_, err = store.Submit(ScoreSubmission{
		PlayerID:     "LevelSpoof",
		Score:        1000,
		LevelReached: 1,
		SpiderLevel:  6,
		DurationSec:  20,
	})
	if err == nil {
		t.Fatalf("expected error when spiderLevel > levelReached")
	}

	// Valid Overclock Lv.6+ submission must be accepted.
	res, err := store.Submit(ScoreSubmission{
		PlayerID:     "OverclockAce",
		Score:        250_000,
		LevelReached: 6,
		SpiderLevel:  6,
		Cleared:      true,
		DurationSec:  420,
	})
	if err != nil {
		t.Fatalf("expected Lv.6 Overclock submission to succeed, got %v", err)
	}
	if res.Entry.SpiderLevel != 6 {
		t.Fatalf("expected SpiderLevel 6, got %d", res.Entry.SpiderLevel)
	}

	// SpiderLevel > 6 must be rejected.
	_, err = store.Submit(ScoreSubmission{
		PlayerID:     "OverMaxSpider",
		Score:        100_000,
		LevelReached: 7,
		SpiderLevel:  7,
		DurationSec:  300,
	})
	if err == nil {
		t.Fatalf("expected error when spiderLevel > 6")
	}
}

func TestSecurityHeadersAndDefaultNoWildcardCORS(t *testing.T) {
	store, err := NewLeaderboardStore(filepath.Join(t.TempDir(), "hdr.json"))
	if err != nil {
		t.Fatalf("new store: %v", err)
	}
	router := buildRouter(store, fstest.MapFS{"index.html": {Data: []byte("<html>ok</html>")}})

	req := httptest.NewRequest(http.MethodGet, "/api/health", nil)
	rec := httptest.NewRecorder()
	router.ServeHTTP(rec, req)

	if rec.Header().Get("Access-Control-Allow-Origin") != "" {
		t.Fatalf("expected no CORS wildcard header by default, got %q", rec.Header().Get("Access-Control-Allow-Origin"))
	}
	if rec.Header().Get("X-Content-Type-Options") != "nosniff" {
		t.Fatalf("missing nosniff header")
	}
	if rec.Header().Get("X-Frame-Options") != "DENY" {
		t.Fatalf("missing X-Frame-Options DENY header")
	}
	if rec.Header().Get("Referrer-Policy") != "no-referrer" {
		t.Fatalf("missing Referrer-Policy header")
	}
}

func TestInternalServerErrorMasking(t *testing.T) {
	// Point filePath to an unwritable directory path so saveLocked fails at submit time.
	badPath := filepath.Join(t.TempDir(), "existing-dir")
	store, err := NewLeaderboardStore("")
	if err != nil {
		t.Fatalf("new store: %v", err)
	}
	// Trigger a directory-as-file rename failure using /dev/null/subpath.
	store.filePath = filepath.Join("/dev/null", badPath, "leaderboard.json")

	router := buildRouter(store, fstest.MapFS{"index.html": {Data: []byte("ok")}})
	payload, _ := json.Marshal(ScoreSubmission{
		PlayerID:     "MaskTest",
		Score:        500,
		LevelReached: 1,
		SpiderLevel:  1,
		DurationSec:  10,
	})
	req := httptest.NewRequest(http.MethodPost, "/api/scores", bytes.NewReader(payload))
	rec := httptest.NewRecorder()
	router.ServeHTTP(rec, req)

	if rec.Code != http.StatusInternalServerError {
		t.Fatalf("expected 500, got %d", rec.Code)
	}
	body := rec.Body.String()
	if strings.Contains(body, "/dev/null") || strings.Contains(body, "leaderboard.json") {
		t.Fatalf("internal filesystem path leaked in 500 response: %s", body)
	}
}

func TestGzipStaticAssetCompression(t *testing.T) {
	store, err := NewLeaderboardStore(filepath.Join(t.TempDir(), "gz.json"))
	if err != nil {
		t.Fatalf("new store: %v", err)
	}
	sampleJS := strings.Repeat("console.log('spidershot');", 100)
	router := buildRouter(store, fstest.MapFS{
		"assets/app.js": {Data: []byte(sampleJS)},
	})

	req := httptest.NewRequest(http.MethodGet, "/assets/app.js", nil)
	req.Header.Set("Accept-Encoding", "gzip, deflate")
	rec := httptest.NewRecorder()
	router.ServeHTTP(rec, req)

	if rec.Code != http.StatusOK {
		t.Fatalf("expected 200, got %d", rec.Code)
	}
	if rec.Header().Get("Content-Encoding") != "gzip" {
		t.Fatalf("expected Content-Encoding=gzip, got %q", rec.Header().Get("Content-Encoding"))
	}
	gzReader, err := gzip.NewReader(rec.Body)
	if err != nil {
		t.Fatalf("open gzip body: %v", err)
	}
	defer gzReader.Close()
	decoded, err := io.ReadAll(gzReader)
	if err != nil {
		t.Fatalf("read gzip body: %v", err)
	}
	if string(decoded) != sampleJS {
		t.Fatalf("decoded gzip content mismatch")
	}
}
