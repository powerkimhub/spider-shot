# SpiderShot — Server Installation & Deployment Guide

> **Language:** **English** | [한국어](./INSTALL_GUIDE.ko.md)

This guide is for **administrators and developers** who want to build, host, or deploy a SpiderShot game & live ID leaderboard server (locally or on a Public Cloud VM).  
If you simply want to play the game on an already-hosted URL, see the [User Guide](./USER_GUIDE.md).

---

## 1. Build from Source

### Prerequisites
- **Node.js** 20+ (`npm`)
- **Go** 1.25+
- `make`

### Build & Test Commands
```bash
# 1. Install client dependencies
npm --prefix client install

# 2. Run all unit & race tests (Client Vitest + Go Server)
make test

# 3. Build local standalone binary (bundles client/dist into Go server via //go:embed)
make build

# 4. Build and open automatically in the default browser (port 10241)
make run

# 5. Cross-compile standalone binaries for macOS (arm64/amd64), Windows (amd64), and Linux (amd64)
make build-all
```

Generated binaries are placed in `bin/`:
- `bin/spidershot-linux-amd64` — Public Cloud Linux VMs
- `bin/spidershot-macos-arm64` / `bin/spidershot-macos-amd64` — macOS
- `bin/spidershot-windows-amd64.exe` — Windows (64-bit)

---

## 2. Running Locally (Windows / macOS)

### macOS
```bash
./bin/spidershot-macos-arm64 -port 10241 -open   # Apple Silicon
./bin/spidershot-macos-amd64 -port 10241 -open   # Intel Mac
```

### Windows (64-bit)
```powershell
.\bin\spidershot-windows-amd64.exe -port 10241 -open
```

When running on a local network, the server console also prints `Mobile (Wi-Fi): http://<LAN-IP>:10241` so smartphones on the same Wi-Fi can connect directly.

---

## 3. Public Cloud VM Deployment (Linux)

### Option A — Background Scripts (`nohup`: `start.sh` / `stop.sh` / `status.sh`)
Copy `bin/spidershot-linux-amd64`, `start.sh`, `stop.sh`, and `status.sh` to your VM (or clone & build on the VM):

```bash
chmod +x spidershot-linux-amd64 start.sh stop.sh status.sh

# Start in background (persists after closing SSH terminal)
./start.sh

# Check active players (IDs & counts), upgrade safety, memory & DB health
./status.sh

# Live-watch connected players before upgrading (refreshes every 3s)
./status.sh --watch

# Raw JSON output (for monitoring/scripts) or append recent log lines
./status.sh --json
./status.sh --tail 20

# Stop cleanly using PID file
./stop.sh

# Custom port or data path
PORT=10241 DATA_FILE=./data/leaderboard.json ./start.sh
```

### Pre-Upgrade Operational Checklist (`status.sh`)
Before stopping or upgrading a live VM server, run `./status.sh` (or `./status.sh --watch`):
- **Upgrade Status Verdict**:
  - `[SAFE]`: `0` active connections — safe to restart/upgrade immediately.
  - `[CAUTION]`: Only idle/title/demo visitors connected (`0` players in active combat).
  - `[BUSY]`: Active player(s) currently in gameplay — wait until their run finishes so their score is saved.
- **Live Player Telemetry**: Total active connections, unique connected Player IDs, per-session state (`PLAYING`/`PAUSED`/`DEMO`/`TITLE`/`GAMEOVER`), current Stage & Spider Lv, language, connection duration, last heartbeat age, and client IP.
- **Server & Host Health**: PID, uptime, OS process CPU/RSS, Go heap/sys memory, goroutines, GC count, HTTP/score submission traffic, leaderboard DB capacity (`N / 5,000` & file size), Top 3 leaders, host disk space, load average, and log size.
- **Security**: `GET /api/admin/status` is strictly **localhost-only (`127.0.0.1` / `::1`)** — requests from the public internet receive `403 Forbidden`.

### Option B — Production `systemd` Service (Auto-Restart on Reboot)
Create `/etc/systemd/system/spidershot.service`:

```ini
[Unit]
Description=SpiderShot Game & Leaderboard Server
After=network.target

[Service]
Type=simple
User=ubuntu
WorkingDirectory=/opt/spidershot
ExecStart=/opt/spidershot/spidershot-linux-amd64 -port 10241 -data /opt/spidershot/data/leaderboard.json
Restart=always
RestartSec=3
LimitNOFILE=65535

[Install]
WantedBy=multi-user.target
```

Enable and manage the service:
```bash
sudo systemctl daemon-reload
sudo systemctl enable --now spidershot
sudo systemctl status spidershot
journalctl -u spidershot -f
```

### Cloud Security Group & Operational Recommendations
- **TCP `10241`**: Open to players (`0.0.0.0/0`), or place **Caddy / Nginx + Let's Encrypt HTTPS (`443`)** in front so mobile PWA Service Worker caching works cleanly.
- **TCP `22` (SSH)**: Restrict strictly to administrator IP(s) (`/32`) with key-only login (`PasswordAuthentication no`, `PermitRootLogin no`).
- **Non-Root User**: Always run `spidershot` under a dedicated non-root user.
- **Built-in Server Protections**:
  - Per-IP rate limit on `POST /api/scores` (15 req/min per TCP peer IP)
  - Top 5,000 ID storage cap with atomic JSON persistence (`leaderboard.json`)
  - `gzip` static asset compression (~4× smaller initial JS payload)
  - Same-origin default (no wildcard `CORS *`), HTTP timeouts (`10s/15s/15s/60s`), defensive security headers, and masked `500` errors

---

## 4. Server CLI Flags

```bash
./bin/spidershot \
  -host 0.0.0.0 \
  -port 10241 \
  -data ./data/leaderboard.json \
  -open
```

| Flag | Default | Description |
| :--- | :--- | :--- |
| `-host` | `0.0.0.0` | Listen bind address |
| `-port` | `10241` | HTTP listen port (also reads `PORT` env var) |
| `-data` | `data/leaderboard.json` | Persistent JSON leaderboard path (retains top 5,000 IDs) |
| `-cors-origin` | `""` (disabled) | Optional explicit `Access-Control-Allow-Origin` header when hosting client & API on separate domains |
| `-open` | `false` | Open the local game URL in the default browser on startup |

---

## 5. Optional Native Mobile Packaging (Capacitor `.apk` / `.ipa`)

SpiderShot runs directly in Android Chrome and iOS Safari (and installs as a full-screen PWA via **Add to Home Screen**). If store-distributable native wrappers are needed, use [`client/capacitor.config.ts`](../client/capacitor.config.ts):

```bash
cd client
npm install @capacitor/core @capacitor/cli @capacitor/android @capacitor/ios
npm run build
npx cap add android   # or: npx cap add ios
npx cap sync
npx cap open android  # or: npx cap open ios
```

---

## 6. Server Troubleshooting
- **Mobile devices cannot reach the Wi-Fi / VM URL**: Verify TCP `10241` is allowed in the Cloud Security Group and OS firewall (`ufw`, Windows Defender, macOS Firewall).
- **Resetting the leaderboard**: Stop the server (`./stop.sh`), remove `data/leaderboard.json`, and restart (`./start.sh`).
