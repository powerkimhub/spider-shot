# SpiderShot — User Guide (Features & Usages)

> **Language:** **English** | [한국어](./USER_GUIDE.ko.md)

> **Execution Model**: Web (Browser) & PWA (Home-Screen App) Cross-Platform (Windows · macOS · Android · iOS)  
> **Genre**: Level-Evolution × Roguelite Arcade Bullet-Hell Shoot-'em-up  
> **Concept & Development**: [SpiderShot GitHub (https://github.com/powerkimhub/spider-shot)](https://github.com/powerkimhub/spider-shot)  
> **Highlights**: Live ID Leaderboard · 5-Stage Evolving CB-Spider Icons · 5-Level Campaign + `Lv.6+` Endless Overclock · 5 Languages (`ko` default / `en` / `zh` / `ja` / `ilo`)

> **Platform Support Scope**: SpiderShot runs via a **web/PWA architecture** served by a standalone Go binary. On Windows and macOS, run the executable to launch the local server and play in a browser (or installed PWA window). On Android and iOS, open the server URL in Chrome/Safari and optionally tap **Add to Home Screen** for a full-screen app experience. Native `.apk`/`.ipa` binaries are not included by default; see Section 2.5 for optional Capacitor packaging.

---

## 1. Overview

In **SpiderShot**, you pilot **[CB-Spider](https://github.com/cloud-barista/cb-spider)** — the open-source multi-cloud integration guardian — to defend the Multi-Cloud Mesh against the vendor-lock singularity AI **MONOLITH-ZERO**.

- **Level-Clear Evolution**: Defeating each stage boss evolves CB-Spider's sprite, weapon array, and HUD badge into a visibly stronger form (`Lv.1` through `Lv.5`).
- **Live ID-Based Leaderboard**: Every Player ID records its personal best score, highest level reached, final evolution icon badge, clear status, and play count on the server in real time.
- **In-Game Language Switcher**: Switch instantly between **한국어 (default)**, **English**, **中文**, **日本語**, and **Ilokano** from the Title Screen or Pause Menu.
- **Game Intro & Auto-Play Demo**: Click **🎬 Game Intro & Auto Demo** on the Title Screen to walk through 3 overview slides (click **Next** at your own pace) and watch a live Auto-Play demo with real-time lit Arrow/`SPACE` keycaps (unranked).

---

## 2. Installation & Execution by Platform

### 2.1 macOS (Apple Silicon / Intel)
1. Build and run from source, or run the prebuilt single binary directly:
   ```bash
   # Build and open automatically in the default browser
   make run

   # Or run prebuilt binary (Apple Silicon)
   ./bin/spidershot-macos-arm64 -port 10241 -open

   # Intel Mac
   ./bin/spidershot-macos-amd64 -port 10241 -open
   ```
2. Your browser opens `http://localhost:10241` automatically.
3. **Install as App (PWA)**: Click the **Install App (⊕)** icon in Chrome/Edge's address bar to run SpiderShot in its own standalone macOS window.

### 2.2 Windows (64-bit)
1. Copy and execute `bin\spidershot-windows-amd64.exe`:
   ```powershell
   .\bin\spidershot-windows-amd64.exe -port 10241 -open
   ```
2. Your default browser opens `http://localhost:10241` automatically.
3. **Install as App (PWA)**: Click **Install app** in the Edge/Chrome address bar to pin SpiderShot to your Start Menu or Desktop.

### 2.3 Android (Smartphones & Tablets)
1. When the server starts on your PC, Mac, or cloud VM, it prints accessible mobile URLs:
   ```text
   Mobile (Wi-Fi): http://<SERVER-IP>:10241
   ```
2. Open that URL (or your hosted HTTPS domain) in **Chrome** on an Android device on the same network.
3. **Install as Full-Screen App (Recommended)**:
   - Tap Chrome's menu (`⋮`) → **Add to Home screen / Install app**.
   - Launch the **SpiderShot** icon from your home screen for full-screen standalone play.

### 2.4 iOS (iPhone & iPad)
1. Open `http://<SERVER-IP>:10241` (or your hosted HTTPS URL) in **Safari**.
2. **Install as Full-Screen App (Recommended)**:
   - Tap Safari's **Share (`□↑`)** button → **Add to Home Screen** → **Add**.
   - Launch the **SpiderShot** icon for full-screen iOS play.

### 2.5 Optional Native Mobile Packaging (`.apk` / `.ipa`)
If you need a store-distributable native wrapper, use the preconfigured [`client/capacitor.config.ts`](../client/capacitor.config.ts):
```bash
cd client
npm install @capacitor/core @capacitor/cli @capacitor/android @capacitor/ios
npm run build
npx cap add android   # or: npx cap add ios
npx cap sync
npx cap open android  # or: npx cap open ios
```
> *Note*: To share rankings across external mobile devices, deploy `bin/spidershot-linux-amd64` on a public VM (ideally behind HTTPS) and point your app to that server.

---

## 3. Controls

Weapons fire automatically (**Auto-Fire**) so you can focus on dodging bullet patterns, grazing, and timing your Overdrive EMP.

| Action | PC (Windows / macOS) | Mobile (Android / iOS) |
| :--- | :--- | :--- |
| **Move** | `W`/`A`/`S`/`D`, Arrow keys, or Left-Click Drag | **Touch & Drag anywhere** (relative movement — your finger never blocks the character) |
| **Focus (Precision Move)** | Hold `Shift` while moving (highlights 5px core hitbox) | Drag slowly |
| **Overdrive (`WEB-PULSE EMP`)** | `Space`, `X`, Right-Click, or click bottom-right `EMP` button | **Double-tap** in place or tap bottom-right **`EMP READY!`** button |
| **Pause** | `P`, `Esc`, or click top-right `⏸` button (auto-pauses on tab switch) | Tap top-right `⏸` button (auto-pauses on background/call) |

---

## 4. CB-Spider Evolution Lineup

Each cleared level triggers an **EVOLUTION SEQUENCE** that upgrades CB-Spider's icon and weapon loadouts.

| Stage | Name | Visual & Combat Upgrade |
| :---: | :--- | :--- |
| **Lv.1** | **Scout Spider** | Classic CB-Spider form. Fast precision straight silk-packet fire. |
| **Lv.2** | **Twin-Link Spider** | Dual cloud antennae & twin side blasters. +15% fire rate. |
| **Lv.3** | **Mesh-Guard Spider** | Cobalt exoskeleton & hexagonal shield ring. 3-way web cannon + Max HP +1. |
| **Lv.4** | **Hyper-Cluster Spider** | Swept wing fins & 2 orbiting attack drones. 5-way beam + homing packets. |
| **Lv.5** | **Sovereign Omni-Spider** | Apex awakened form with crown halo & energy wings. **Piercing central railgun** + 5-way plasma + fast drones. |
| **Lv.6+** | **Overclock Sovereign** | Optional endless loop after clearing Lv.5 for high-score leaderboard runs. |

---

## 5. Roguelite Upgrade Cards (3-Choice Draft)

After each boss clear, choose 1 of 3 randomly offered modules to customize your run build:

- **Turbo Clock (`SPD+`)**: Weapon fire rate +18% (stackable)
- **Plasma Overvolt (`ATK+`)**: All weapon damage +22% (stackable)
- **Cloud Shield (`HP+`)**: Max HP +1 and immediately restore +2 HP
- **Homing Micro-Bots (`AUTO`)**: Adds/upgrades auto-tracking homing packets
- **Overdrive Capacitor (`EMP+`)**: Overdrive charge speed +35% and immediate +50% energy
- **Magnet Mesh (`PTS+`)**: Expands item pickup magnet radius + Score bonus +15%

---

## 6. High-Score & Leaderboard Strategy

1. **Player ID Rules**: 2–16 characters using ASCII letters, digits, Korean, `_`, or `-` (no spaces). Repeated runs under the same ID preserve the **Best Score** and increment total runs.
2. **Use the Core Hitbox**: Only the glowing yellow center core (5px radius) takes damage — weave tightly between enemy bullets.
3. **Farm Graze**: Skimming enemy bullets near your core awards **GRAZE** bonus points, preserves your combo multiplier (up to `x5.00`), and charges Overdrive rapidly.
4. **Bullet-Cancel with WEB-PULSE EMP**: Trigger Overdrive when the screen is dense with enemy projectiles to convert every bullet into a `+75` score Data Shard while gaining 1.6s of invulnerability.
5. **No-Hit & Boss Time-Attack Bonuses**: Clearing a stage without taking damage grants a large No-Hit bonus, and fast boss defeats maximize your Time Bonus.
6. **Point-Blank Spread Focus (Lv.3+)**: Enemies & bosses grow substantially tougher from Lv.2 onward. Moving closer to high-HP bosses lets all 3-way/5-way spread bolts hit simultaneously for much faster kills!

---

## 7. Server CLI Options & Troubleshooting

### Background Execution Scripts (`start.sh` / `stop.sh`)
```bash
# Start in background using nohup (writes spidershot.pid and spidershot.log)
./start.sh

# Stop cleanly using PID file
./stop.sh
```

### Server CLI Flags
```bash
./bin/spidershot \
  -host 0.0.0.0 \
  -port 10241 \
  -data ./data/leaderboard.json \
  -open
```
- `-host`: Bind address (default `0.0.0.0`)
- `-port`: Listen port (default `10241`, also configurable via `PORT` environment variable)
- `-data`: Persistent JSON leaderboard file path (survives restarts; retains top 5,000 IDs)
- `-cors-origin`: Optional explicit CORS origin header (disabled by default for same-origin security)
- `-open`: Automatically open the game URL in the default browser on startup

### FAQ
- **Q. My phone cannot connect via the Wi-Fi URL.**  
  - Ensure both the server host and smartphone are on the same Wi-Fi network, and allow inbound TCP `10241` in Windows Defender Firewall / macOS Firewall (or cloud Security Group for remote VMs).
- **Q. No sound plays on mobile.**  
  - Mobile browsers unlock Web Audio after your first tap. Verify the Sound toggle (`🔊`) is ON and the hardware mute switch is off.
- **Q. How do I reset the leaderboard?**  
  - Stop the server, delete `data/leaderboard.json`, and restart the server.
