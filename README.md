# SpiderShot

> **Language:** **English** | [한국어](./README.ko.md)

**SpiderShot** is a **web/PWA-based cross-platform** (Windows, macOS, Android, and iOS browsers & home-screen apps) arcade roguelite bullet-hell shoot-'em-up starring **[CB-Spider](https://github.com/cloud-barista/cb-spider)**, the open-source multi-cloud integration framework.

- **Concept & Development**: [SpiderShot GitHub (https://github.com/powerkimhub/spider-shot)](https://github.com/powerkimhub/spider-shot)
- **Built With**: Game scenario designed and developed with **Google Antigravity** (model: **Gemini 4 Neon**).
- **Platform Scope**: Standalone Go binaries (`windows-amd64`, `macos-arm64`, `macos-amd64`, `linux-amd64`) host the embedded web/PWA client and live ID leaderboard API. Desktop and mobile (Android/iOS) users play via browser or install as a full-screen PWA. Native `.apk`/`.ipa` mobile packages are not built by default and can be packaged optionally using [`client/capacitor.config.ts`](./client/capacitor.config.ts).

---

## Key Features

| Category | Features |
| :--- | :--- |
| **Evolving CB-Spider Icons** | Faithful to the official CB-Spider mascot, evolving visually and mechanically every level clear: `Lv.1 Scout` → `Lv.2 Twin-Link` → `Lv.3 Mesh-Guard` → `Lv.4 Hyper-Cluster` → `Lv.5 Sovereign Omni-Spider`. |
| **Modern Arcade × Roguelite** | Auto-fire combat, bullet-hell core hitbox (5px) & **Graze** bonus, **WEB-PULSE EMP** 8-spoke spider-web bullet-cancel overdrive, 3-choice roguelite upgrade cards, 5 multi-phase bosses + `Lv.6+` Endless Overclock mode. |
| **Live ID-Based Leaderboard** | Single-binary Go 1.25 server (`//go:embed`, `gzip` static compression, per-IP rate limiting, 5,000-ID storage cap, security headers, atomic JSON persistence) tracking best score, max level, evolution badge, clear status, and play count. |
| **5-Language Support** | Instant in-game switcher (persisted in browser): **Korean (default)**, **English**, **Chinese (中文)**, **Japanese (日本語)**, and **Philippine Ilokano**. |
| **Game Intro & Auto Demo** | 3-step manual game briefing followed by a live Auto-Play demo with real-time lit Arrow/`SPACE` keycap guide, EMP bullet-cancel, and Lv.1→Lv.5 evolutions (unranked). |
| **100% Open-Source Stack** | Phaser 3 (MIT), TypeScript (Apache-2.0), Vite/Vitest (MIT), Go 1.25 stdlib (BSD-3-Clause), custom high-DPI SVGs, and procedural Web Audio synth. |

---

## Quick Start & Usages

```bash
# 1. Run all unit & race tests (Client Vitest + Go Server)
make test

# 2. Build and launch locally on default port 10241 (opens browser automatically)
make run

# 3. Cross-compile standalone binaries for macOS (arm64/amd64), Windows (amd64), and Linux (amd64)
make build-all
```

### Background Execution (`nohup`) & Remote VM Deployment (Linux/macOS)
```bash
# Start in background (persists after closing terminal)
./start.sh

# Stop background server
./stop.sh

# Optional overrides (e.g. custom port or binary path)
PORT=10241 DATA_FILE=./data/leaderboard.json ./start.sh
```
Open TCP port `10241` in your cloud security group / firewall (or place Caddy/Nginx HTTPS in front), and remote players on Windows, macOS, Android, and iOS can play simultaneously and compete on the shared ID leaderboard at `http://<VM-PUBLIC-IP>:10241`.

---

## Documentation

| Document | English (Default) | Korean |
| :--- | :--- | :--- |
| **User Guide (Features & Usages)** | [docs/USER_GUIDE.md](docs/USER_GUIDE.md) | [docs/USER_GUIDE.ko.md](docs/USER_GUIDE.ko.md) |
| **Game Scenario Specification** | [docs/GAME_SCENARIO.md](docs/GAME_SCENARIO.md) | [docs/GAME_SCENARIO.ko.md](docs/GAME_SCENARIO.ko.md) |
| **Development Plan & Architecture** | [docs/DEVELOPMENT_PLAN.md](docs/DEVELOPMENT_PLAN.md) | [docs/DEVELOPMENT_PLAN.ko.md](docs/DEVELOPMENT_PLAN.ko.md) |
