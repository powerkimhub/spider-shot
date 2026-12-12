package main

import (
	"net"
	"net/http"
	"strings"
	"sync"
	"time"
)

const (
	defaultScoreRateLimit  = 15
	defaultScoreRateWindow = time.Minute
	maxTrackedRateLimitIPs = 4096
)

type ipRateLimiter struct {
	mu       sync.Mutex
	limit    int
	window   time.Duration
	requests map[string][]time.Time
}

func newIPRateLimiter(limit int, window time.Duration) *ipRateLimiter {
	return &ipRateLimiter{
		limit:    limit,
		window:   window,
		requests: make(map[string][]time.Time),
	}
}

func (l *ipRateLimiter) Allow(ip string, now time.Time) bool {
	l.mu.Lock()
	defer l.mu.Unlock()

	cutoff := now.Add(-l.window)

	// Bound memory usage if an attacker floods from many distinct IPs.
	if len(l.requests) >= maxTrackedRateLimitIPs {
		for k, times := range l.requests {
			pruned := pruneTimestamps(times, cutoff)
			if len(pruned) == 0 {
				delete(l.requests, k)
			} else {
				l.requests[k] = pruned
			}
		}
		// If still full after pruning stale entries, fail closed for unseen IPs.
		if _, exists := l.requests[ip]; !exists && len(l.requests) >= maxTrackedRateLimitIPs {
			return false
		}
	}

	pruned := pruneTimestamps(l.requests[ip], cutoff)
	if len(pruned) >= l.limit {
		l.requests[ip] = pruned
		return false
	}

	l.requests[ip] = append(pruned, now)
	return true
}

func pruneTimestamps(times []time.Time, cutoff time.Time) []time.Time {
	if len(times) == 0 {
		return nil
	}
	idx := 0
	for idx < len(times) && !times[idx].After(cutoff) {
		idx++
	}
	if idx == len(times) {
		return nil
	}
	return times[idx:]
}

// clientIP extracts the direct TCP peer IP without trusting spoofable forwarding headers.
func clientIP(r *http.Request) string {
	host, _, err := net.SplitHostPort(strings.TrimSpace(r.RemoteAddr))
	if err == nil && host != "" {
		return host
	}
	return strings.TrimSpace(r.RemoteAddr)
}

func withSecurityHeaders(next http.Handler, corsOrigin string) http.Handler {
	origin := strings.TrimSpace(corsOrigin)
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("X-Content-Type-Options", "nosniff")
		w.Header().Set("X-Frame-Options", "DENY")
		w.Header().Set("Referrer-Policy", "no-referrer")
		w.Header().Set("Permissions-Policy", "geolocation=(), microphone=(), camera=()")

		if origin != "" {
			w.Header().Set("Access-Control-Allow-Origin", origin)
			w.Header().Set("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
			w.Header().Set("Access-Control-Allow-Headers", "Content-Type")
			if r.Method == http.MethodOptions {
				w.WriteHeader(http.StatusNoContent)
				return
			}
		}

		next.ServeHTTP(w, r)
	})
}
