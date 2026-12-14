package main

import (
	"encoding/json"
	"errors"
	"flag"
	"fmt"
	"io/fs"
	"log"
	"net"
	"net/http"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"strconv"
	"strings"
	"time"
)

func main() {
	defaultPort := 10241
	if envPort := os.Getenv("PORT"); envPort != "" {
		if parsed, err := strconv.Atoi(envPort); err == nil && parsed > 0 {
			defaultPort = parsed
		}
	}

	port := flag.Int("port", defaultPort, "HTTP server listen port")
	host := flag.String("host", "0.0.0.0", "HTTP server bind address")
	dataFile := flag.String("data", filepath.Join("data", "leaderboard.json"), "Path to persistent leaderboard JSON file")
	corsOrigin := flag.String("cors-origin", "", "Optional explicit CORS Allow-Origin header (disabled by default for same-origin security)")
	openBrowser := flag.Bool("open", false, "Open the game automatically in the default browser")
	flag.Parse()

	store, err := NewLeaderboardStore(*dataFile)
	if err != nil {
		log.Fatalf("failed to initialize leaderboard store: %v", err)
	}

	webFS, err := getWebFS()
	if err != nil {
		log.Fatalf("failed to load embedded web assets: %v", err)
	}

	handler := buildRouterWithOptions(store, webFS, routerOptions{
		corsOrigin: *corsOrigin,
		limiter:    newIPRateLimiter(defaultScoreRateLimit, defaultScoreRateWindow),
	})
	addr := fmt.Sprintf("%s:%d", *host, *port)

	srv := &http.Server{
		Addr:              addr,
		Handler:           handler,
		ReadHeaderTimeout: 10 * time.Second,
		ReadTimeout:       15 * time.Second,
		WriteTimeout:      15 * time.Second,
		IdleTimeout:       60 * time.Second,
		MaxHeaderBytes:    1 << 16,
	}

	localURL := fmt.Sprintf("http://localhost:%d", *port)
	log.Printf("============================================================")
	log.Printf("  SpiderShot (CB-Spider) Server Running")
	log.Printf("  Local (PC/Mac):  %s", localURL)
	for _, lanIP := range detectLANIPs() {
		log.Printf("  Mobile (Wi-Fi):  http://%s:%d", lanIP, *port)
	}
	log.Printf("  Leaderboard DB:  %s", *dataFile)
	log.Printf("============================================================")

	if *openBrowser {
		go func() {
			time.Sleep(350 * time.Millisecond)
			launchBrowser(localURL)
		}()
	}

	if err := srv.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {
		log.Fatalf("server error: %v", err)
	}
}

type routerOptions struct {
	corsOrigin      string
	limiter         *ipRateLimiter
	presenceLimiter *ipRateLimiter
	presence        *PresenceTracker
}

func buildRouter(store *LeaderboardStore, webFS fs.FS) http.Handler {
	return buildRouterWithOptions(store, webFS, routerOptions{
		limiter:         newIPRateLimiter(defaultScoreRateLimit, defaultScoreRateWindow),
		presenceLimiter: newIPRateLimiter(defaultPresenceRateLimit, defaultPresenceRateWindow),
		presence:        NewPresenceTracker(defaultSessionTTL),
	})
}

func buildRouterWithOptions(store *LeaderboardStore, webFS fs.FS, opts routerOptions) http.Handler {
	mux := http.NewServeMux()
	limiter := opts.limiter
	if limiter == nil {
		limiter = newIPRateLimiter(defaultScoreRateLimit, defaultScoreRateWindow)
	}
	presenceLimiter := opts.presenceLimiter
	if presenceLimiter == nil {
		presenceLimiter = newIPRateLimiter(defaultPresenceRateLimit, defaultPresenceRateWindow)
	}
	presence := opts.presence
	if presence == nil {
		presence = NewPresenceTracker(defaultSessionTTL)
	}

	mux.HandleFunc("GET /api/health", func(w http.ResponseWriter, r *http.Request) {
		writeJSON(w, http.StatusOK, map[string]any{
			"status": "ok",
			"game":   "SpiderShot",
			"time":   time.Now().UTC().Format(time.RFC3339),
		})
	})

	mux.HandleFunc("GET /api/leaderboard", func(w http.ResponseWriter, r *http.Request) {
		limit := 50
		if rawLimit := r.URL.Query().Get("limit"); rawLimit != "" {
			if parsed, err := strconv.Atoi(rawLimit); err == nil {
				limit = parsed
			}
		}
		playerID := r.URL.Query().Get("playerId")
		resp := store.GetLeaderboard(limit, playerID)
		writeJSON(w, http.StatusOK, resp)
	})

	mux.HandleFunc("POST /api/presence", func(w http.ResponseWriter, r *http.Request) {
		if !presenceLimiter.Allow(clientIP(r), time.Now()) {
			writeJSON(w, http.StatusTooManyRequests, map[string]string{"error": "presence rate limit exceeded"})
			return
		}
		r.Body = http.MaxBytesReader(w, r.Body, 2048)
		var update PresenceUpdate
		dec := json.NewDecoder(r.Body)
		dec.DisallowUnknownFields()
		if err := dec.Decode(&update); err != nil {
			writeJSON(w, http.StatusBadRequest, map[string]string{"error": "invalid presence payload"})
			return
		}
		if !presence.Heartbeat(update, clientIP(r), time.Now()) {
			writeJSON(w, http.StatusBadRequest, map[string]string{"error": "invalid or rejected session"})
			return
		}
		writeJSON(w, http.StatusOK, map[string]any{"ok": true})
	})

	mux.HandleFunc("POST /api/presence/leave", func(w http.ResponseWriter, r *http.Request) {
		r.Body = http.MaxBytesReader(w, r.Body, 1024)
		var leave PresenceLeave
		if err := json.NewDecoder(r.Body).Decode(&leave); err == nil {
			presence.Leave(leave.SessionID)
		}
		w.WriteHeader(http.StatusNoContent)
	})

	// Localhost-only operational status endpoint for VM admins & status.sh.
	mux.HandleFunc("GET /api/admin/status", func(w http.ResponseWriter, r *http.Request) {
		if !isLoopbackIP(clientIP(r)) {
			writeJSON(w, http.StatusForbidden, map[string]string{"error": "admin status endpoint is restricted to localhost"})
			return
		}
		status := presence.BuildStatus(store, time.Now())
		if strings.EqualFold(r.URL.Query().Get("format"), "text") {
			w.Header().Set("Content-Type", "text/plain; charset=utf-8")
			w.Header().Set("Cache-Control", "no-store")
			w.WriteHeader(http.StatusOK)
			_, _ = w.Write([]byte(formatAdminStatusText(status)))
			return
		}
		writeJSON(w, http.StatusOK, status)
	})

	mux.HandleFunc("POST /api/scores", func(w http.ResponseWriter, r *http.Request) {
		if !limiter.Allow(clientIP(r), time.Now()) {
			w.Header().Set("Retry-After", "60")
			writeJSON(w, http.StatusTooManyRequests, map[string]string{"error": "too many score submissions, please try again shortly"})
			return
		}

		r.Body = http.MaxBytesReader(w, r.Body, 8192)
		var sub ScoreSubmission
		dec := json.NewDecoder(r.Body)
		dec.DisallowUnknownFields()
		if err := dec.Decode(&sub); err != nil {
			writeJSON(w, http.StatusBadRequest, map[string]string{"error": "invalid JSON payload"})
			return
		}

		res, err := store.Submit(sub)
		if err != nil {
			if errors.Is(err, ErrInvalidPlayerID) || errors.Is(err, ErrInvalidScore) {
				writeJSON(w, http.StatusBadRequest, map[string]string{"error": err.Error()})
				return
			}
			log.Printf("score submission internal error: %v", err)
			writeJSON(w, http.StatusInternalServerError, map[string]string{"error": "internal server error"})
			return
		}
		presence.RecordScoreSubmission(time.Now())
		writeJSON(w, http.StatusOK, res)
	})

	mux.HandleFunc("GET /api/players/{id}", func(w http.ResponseWriter, r *http.Request) {
		id := r.PathValue("id")
		entry, err := store.GetPlayer(id)
		if err != nil {
			status := http.StatusNotFound
			if errors.Is(err, ErrInvalidPlayerID) {
				status = http.StatusBadRequest
			}
			writeJSON(w, status, map[string]string{"error": err.Error()})
			return
		}
		writeJSON(w, http.StatusOK, entry)
	})

	fileServer := http.FileServer(http.FS(webFS))
	mux.Handle("/", http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if strings.HasPrefix(r.URL.Path, "/api/") {
			writeJSON(w, http.StatusNotFound, map[string]string{"error": "endpoint not found"})
			return
		}
		// Never cache service worker or index.html aggressively.
		if r.URL.Path == "/" || r.URL.Path == "/index.html" || r.URL.Path == "/sw.js" {
			w.Header().Set("Cache-Control", "no-cache")
		}
		fileServer.ServeHTTP(w, r)
	}))

	countedMux := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if !strings.HasPrefix(r.URL.Path, "/api/admin/") {
			presence.RecordRequest()
		}
		mux.ServeHTTP(w, r)
	})

	return withSecurityHeaders(withGzip(countedMux), opts.corsOrigin)
}

func writeJSON(w http.ResponseWriter, status int, payload any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.Header().Set("Cache-Control", "no-store")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(payload)
}

func detectLANIPs() []string {
	var ips []string
	ifaces, err := net.Interfaces()
	if err != nil {
		return ips
	}
	for _, iface := range ifaces {
		if iface.Flags&net.FlagUp == 0 || iface.Flags&net.FlagLoopback != 0 {
			continue
		}
		addrs, err := iface.Addrs()
		if err != nil {
			continue
		}
		for _, addr := range addrs {
			ipNet, ok := addr.(*net.IPNet)
			if !ok {
				continue
			}
			v4 := ipNet.IP.To4()
			if v4 == nil || v4.IsLoopback() || v4.IsLinkLocalUnicast() {
				continue
			}
			ips = append(ips, v4.String())
		}
	}
	return ips
}

func launchBrowser(url string) {
	var cmd *exec.Cmd
	switch runtime.GOOS {
	case "darwin":
		cmd = exec.Command("open", url)
	case "windows":
		cmd = exec.Command("rundll32", "url.dll,FileProtocolHandler", url)
	default:
		cmd = exec.Command("xdg-open", url)
	}
	_ = cmd.Start()
}
