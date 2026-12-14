# SpiderShot — Development Plan & Architecture

> **Language:** **English** | [한국어](./DEVELOPMENT_PLAN.ko.md)

> **Based on Scenario**: [GAME_SCENARIO.md](./GAME_SCENARIO.md)  
> **Concept & Development**: [SpiderShot GitHub (https://github.com/powerkimhub/spider-shot)](https://github.com/powerkimhub/spider-shot)  
> **Objective**: Build and verify a license-free, open-source cross-platform web/PWA shooting game (Windows, macOS, Android, iOS) paired with a single-binary Go ID-leaderboard server. (Optional native `.apk`/`.ipa` packaging is decoupled via Capacitor configuration.)

---

## 1. Open-Source Technology Stack

| Layer | Technology | License | Rationale |
| :--- | :--- | :--- | :--- |
| **2D Game Engine** | **Phaser 3** (`phaser`) | MIT | Leading open-source HTML5/WebGL 2D engine with built-in SVG texture rasterization, tweens, multi-touch/keyboard/mouse input, and zero licensing restrictions. |
| **Client Language** | **TypeScript 5** | Apache-2.0 | Strict compile-time safety across game state, wave scripts, i18n bundles, and API payloads. |
| **Build & Test** | **Vite 6** + **Vitest** | MIT | Fast production bundling and unit testing for pure gameplay/i18n modules. |
| **Backend & Host** | **Go 1.25** (stdlib only) | BSD-3-Clause | Zero external Go dependencies; `//go:embed` bundles the built client with the REST API into single cross-compiled executables (`darwin`, `windows`, `linux`). |
| **Mobile Support** | **PWA** (Manifest + Service Worker) + **Capacitor** config | MIT | Zero-friction full-screen installation on Android/iOS browsers; optional native wrapper path ready via `capacitor.config.ts`. |
| **Audio** | **Web Audio API** procedural synth | W3C Standard | Zero copyright concerns, minimal bundle overhead, automatic mobile unlock on user tap. |
| **Visual Assets** | Custom high-DPI **Vector SVGs** | Original | Razor-sharp on Retina/4K screens, faithful to the CB-Spider logo across all 6 evolutions (`Lv.1`–`Lv.6+`). |

---

## 2. System Architecture

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                    Cross-Platform Web / PWA Clients                     │
│  [Windows Browser/PWA] [macOS Browser/PWA] [Android PWA] [iOS PWA]     │
│                                                                         │
│  ┌───────────────────────────────────────────────────────────────────┐  │
│  │  Phaser 3 (540x960 Responsive Arcade Canvas + High-DPI SVG)       │  │
│  │  Scenes: Boot -> Title -> Game (Waves, Bosses, HUD, Overdrive)    │  │
│  │  DOM Overlays: Title/ID/i18n | Evolution Draft | Pause | Ranking  │  │
│  └──────────────────────────────┬────────────────────────────────────┘  │
└─────────────────────────────────┼───────────────────────────────────────┘
                                  │ HTTP/JSON REST API
                                  ▼
┌─────────────────────────────────────────────────────────────────────────┐
│             Go Single-Binary Game & Leaderboard Server                  │
│  • Default Listen Port: 10241 (configurable via -port or PORT env)      │
│  • Static Asset Hosting via //go:embed (server/web) + gzip compression  │
│  • Security: Per-IP rate limit (15/min), 5,000-ID cap, HTTP timeouts,   │
│    same-origin default (no wildcard CORS), defensive security headers   │
│  • GET  /api/health                                                     │
│  • POST /api/presence & /api/presence/leave  (live session heartbeats)  │
│  • GET  /api/admin/status  (localhost-only operational status & users)  │
│  • GET  /api/leaderboard?limit=50&playerId=<id>                         │
│  • POST /api/scores  (validation + best-score merge + rank delta)       │
│  • GET  /api/players/{id}                                               │
│  • Concurrency-Safe Atomic JSON Persistence: data/leaderboard.json      │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Repository Structure

```text
shooting-game-antigravity/
├── README.md / README.ko.md
├── Makefile                          # Test, build, run, and 4-target cross-compilation
├── start.sh / stop.sh / status.sh    # VM background launcher, stopper & live status monitor
├── docs/
│   ├── USER_GUIDE.md (.ko.md)        # Player gameplay, evolution & scoring guide
│   ├── GAME_SCENARIO.md (.ko.md)     # Final game scenario specification
│   ├── INSTALL_GUIDE.md (.ko.md)     # Server hosting, VM deployment & build guide
│   ├── DEVELOPMENT_PLAN.md (.ko.md)  # Architecture & development plan
│   └── assets/cb-spider-original.png # Original CB-Spider icon reference
├── client/
│   ├── index.html                    # PWA/mobile viewport entry & CB-Spider favicon
│   ├── package.json / tsconfig.json / vite.config.ts / capacitor.config.ts
│   ├── public/
│   │   ├── manifest.webmanifest / sw.js
│   │   ├── icons/                    # PWA PNG icons (180, 192, 512)
│   │   └── assets/sprites/           # spider-lv1..lv6.svg, enemy-*.svg, boss-*.svg, drone-orb.svg
│   ├── src/
│   │   ├── main.ts / style.css
│   │   ├── config/                   # constants.ts, evolutions.ts, levels.ts, upgrades.ts
│   │   ├── i18n/translations.ts      # 5-language support (en default, ko, zh, ja, ilo)
│   │   ├── api/leaderboard.ts        # REST API client & ID validator
│   │   ├── systems/                  # ScoreSystem, InputController, DemoAutopilot, PresenceClient, SoundEngine
│   │   ├── ui/OverlayManager.ts      # Accessible DOM modals, language switcher & live demo keycaps
│   │   └── scenes/                   # BootScene, TitleScene, GameScene
│   └── tests/                        # Vitest unit test suite (12 tests across 5 files)
└── server/
    ├── go.mod / embed.go / main.go
    ├── leaderboard.go                # Thread-safe atomic JSON leaderboard engine (5,000-ID cap)
    ├── presence.go                   # Active session tracker & localhost-only admin status report
    ├── security.go                   # Per-IP rate limiter, security headers, gzip middleware
    ├── leaderboard_test.go           # Unit, concurrency (-race), and HTTP integration tests
    ├── presence_test.go              # Active presence, upgrade advisory & loopback-only security tests
    ├── security_test.go              # Rate limit, capacity cap, sanity check, header, gzip tests
    └── web/                          # Embedded client build output
```

---

## 4. Verification & Quality Gates

- **Client Unit Tests (`cd client && npm test`)**: 12 tests across 5 files covering scoring/combo multipliers, 6-stage evolution (`Lv.1`–`Lv.6+`) & upgrade modifiers, stage/ID validation, 5-language i18n parity (`ko`, `en`, `zh`, `ja`, `ilo`), and DemoAutopilot steering.
- **Server Tests (`cd server && go test -v -race ./...`)**: 10 tests covering best-score merging, play counts, Korean/ASCII ID validation, concurrent writes under `-race`, disk reload, per-IP rate limiting, 5,000-ID storage cap, score/level sanity checks, security headers, 500 error masking, and `gzip` static compression.
- **Cross-Platform Builds (`make build-all`)**: Verified standalone executables for `darwin/arm64`, `darwin/amd64`, `windows/amd64`, and `linux/amd64`.
- **Live Browser E2E Verification**: Verified zero console/HTTP errors, crisp 5-stage CB-Spider SVG rendering, desktop & mobile (`390×844`) responsive symmetry, active combat loop, pause menu, populated ID leaderboard with evolution badges, and real-time 5-language switching.
