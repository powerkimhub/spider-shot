# SpiderShot — Player User Guide

> **Language:** **English** | [한국어](./USER_GUIDE.ko.md)

> **Concept & Development**: [SpiderShot GitHub (https://github.com/powerkimhub/spider-shot)](https://github.com/powerkimhub/spider-shot)  
> **Inspired By**: [CB-Spider Multi-Cloud Framework (https://github.com/cloud-barista/cb-spider)](https://github.com/cloud-barista/cb-spider)  
> **Admin / Hosting Note**: Looking to build or host your own SpiderShot server on a PC or Cloud VM? See the separate [Server Installation & Deployment Guide](./INSTALL_GUIDE.md).

---

## 1. Getting Started (No Installation Required)

**SpiderShot** runs directly in your browser on **Windows, macOS, Android, and iOS**.

1. **Open the Game URL** provided by your server host (e.g., `http://<server-address>:10241` or HTTPS URL).
2. **Choose Language (`🌐 Lang`)**: Select from **English (default)**, **한국어**, **中文**, **日本語**, or **Ilokano** in the top-right corner of the Title Screen or Pause Menu.
3. **Preview with Demo (Optional)**: Click **🎬 Game Intro & Auto Demo** to read the 3-step overview (click **Next** at your own pace) and watch a live Auto-Play demo showing real-time lit Arrow/`SPACE` controls and Lv.1→Lv.6+ evolutions (unranked).
4. **Enter Your Player ID & Launch**: Enter a 2–16 character ID (letters, numbers, Korean, `_`, `-`) and press **🚀 Launch Mission**!

### Optional Full-Screen Mobile App Shortcut (PWA)
- **Android (Chrome)**: Open the menu (`⋮`) → **Add to Home screen / Install app**.
- **iOS (Safari)**: Tap **Share (`□↑`)** → **Add to Home Screen** → **Add**.
- **Windows / macOS (Chrome / Edge)**: Click the **Install App (⊕)** icon in the address bar.

---

## 2. Controls

Weapons fire automatically (**Auto-Fire**) so you can focus on dodging, grazing, and timing your Overdrive EMP.

| Action | PC (Windows / macOS) | Mobile (Android / iOS) |
| :--- | :--- | :--- |
| **Move** | `W`/`A`/`S`/`D`, Arrow keys, or Left-Click Drag | **Touch & Drag anywhere** (relative movement — your finger never covers the spider) |
| **Focus (Precision Move)** | Hold `Shift` while moving (highlights 5px core hitbox) | Drag slowly |
| **Overdrive (`WEB-PULSE EMP`)** | `Space`, `X`, Right-Click, or click bottom-right `EMP` button | **Double-tap** in place or tap bottom-right **`EMP READY!`** button |
| **Pause** | `P`, `Esc`, or click top-right `⏸` button *(auto-pauses on tab switch)* | Tap top-right `⏸` button *(auto-pauses on background/call)* |

---

## 3. CB-Spider Evolution Guide

Clearing each level triggers an **EVOLUTION SEQUENCE** that transforms CB-Spider's icon and unlocks stronger multi-cloud weaponry:

| Stage | Character | Name & Multi-Cloud Role | Weapon & Combat Upgrade |
| :---: | :---: | :--- | :--- |
| **Lv.1** | <img src="../client/public/assets/sprites/spider-lv1.svg" width="52" alt="Lv.1 Scout Spider" /> | **Scout Spider**<br>*Edge Gateway Probe* | Fast precision straight silk-packet stream. |
| **Lv.2** | <img src="../client/public/assets/sprites/spider-lv2.svg" width="52" alt="Lv.2 Twin-Link Spider" /> | **Twin-Link Spider**<br>*Dual-Region Connector* | Dual cloud antennae & twin parallel blasters (+15% fire rate). |
| **Lv.3** | <img src="../client/public/assets/sprites/spider-lv3.svg" width="52" alt="Lv.3 Mesh-Guard Spider" /> | **Mesh-Guard Spider**<br>*Unified Mesh Defender* | Cobalt armor & hex energy shield; 3-way web spread + Max HP +1. |
| **Lv.4** | <img src="../client/public/assets/sprites/spider-lv4.svg" width="52" alt="Lv.4 Hyper-Cluster Spider" /> | **Hyper-Cluster Spider**<br>*Multi-Cluster Orchestrator* | Swept wing fins + **2 orbiting drones**; 5-way beam + homing packets. |
| **Lv.5** | <img src="../client/public/assets/sprites/spider-lv5.svg" width="52" alt="Lv.5 Sovereign Omni-Spider" /> | **Sovereign Omni-Spider**<br>*Open Multi-Cloud Apex* | Crown halo & energy wings; **piercing central railgun** + 5-way plasma + fast drones. |
| **Lv.6+** | <img src="../client/public/assets/sprites/spider-lv6.svg" width="52" alt="Lv.6+ Overclock Sovereign" /> | **Overclock Sovereign**<br>*Endless Ranking Loop* | Dedicated magenta-gold prism overclock form unlocked after Lv.5; faster hyper rail-array + higher damage & escalating leaderboard scores. |

---

## 4. Enemy & Boss Field Manual

Difficulty starts welcoming on **Level 1** and intensifies steadily across **Levels 2–5** with tougher armor, faster patterns, and new unit types:

| Visual | Unit Class | Representative Enemies & Behavior |
| :---: | :--- | :--- |
| <img src="../client/public/assets/sprites/enemy-scout.svg" width="44" alt="Scout Class" /> | **Swarm / Striker** | **Rogue Packet** (straight fire), **Drift Ping** (sine weave), **Burst Worker** (3-shot aimed fan). |
| <img src="../client/public/assets/sprites/enemy-sniper.svg" width="44" alt="Sniper Class" /> | **Sniper & Raider** | **Flank Raider** (diagonal swoop), **Snipe-Proxy** (450ms crimson laser telegraph), **Cloaked Dash** (blinking rush), **Mirror Stalker** (tracks your X-axis), **Laser Drone** (locked 3-round sniper burst). |
| <img src="../client/public/assets/sprites/enemy-turret.svg" width="44" alt="Turret Class" /> | **Turret & Hazard** | **Zombie VM** (4-way death burst), **Spin-Node** (rotating 8-way ring), **Billing Mine** (8-way explosion burst). |
| <img src="../client/public/assets/sprites/enemy-heavy.svg" width="50" alt="Heavy Class" /> | **Heavy Cruiser** | **Edge Shielder** (3-way fan), **Lock-in Turret** (ring barrage), **Shield Orbiter** (horizontal strafing cruiser), **DDoS Carrier** & **Core Sentinel** (5-way heavy spread), **Void Splitter** (figure-8 elite splitting into 2 dashers). |
| <img src="../client/public/assets/sprites/boss-frame.svg" width="76" alt="Stage Boss" /> | **Regional Bosses (Lv.1–4)** | **GATEKEEPER-01** (HP 820), **HYPERVISOR-X** (HP 3,400), **ROUTING-HYDRA** (HP 7,200), **QUOTA-TITAN** (HP 14,500) — each escalates into **Phase 2** at 55% HP. |
| <img src="../client/public/assets/sprites/boss-singularity.svg" width="82" alt="Final Boss" /> | **Final Boss (Lv.5)** | **MONOLITH-ZERO — Vendor-Lock Singularity** (HP 28,000) — 3-phase climax with counter-rotating spirals, escorts, and 14-way mandala barrages. |

---

## 5. Roguelite Upgrade Cards (3-Choice Draft)

After defeating each boss, pick 1 of 3 randomized modules to shape your build:

- **Turbo Clock (`SPD+`)**: Fire rate +18% (stackable)
- **Plasma Overvolt (`ATK+`)**: All weapon damage +22% (stackable)
- **Cloud Shield (`HP+`)**: Max HP +1 and immediately restore +2 HP
- **Homing Micro-Bots (`AUTO`)**: Adds/upgrades auto-tracking homing packets
- **Overdrive Capacitor (`EMP+`)**: Overdrive charge speed +35% and immediate +50% energy
- **Magnet Mesh (`PTS+`)**: Expands item pickup radius + Score bonus +15%

---

## 6. High-Score & Leaderboard Strategy

1. **ID Ranking Rules**: Repeated runs under the same Player ID keep your **Best Score** while tracking total runs, max level, clear status, and final evolution icon badge.
2. **Use the 5px Core Hitbox**: Only the glowing yellow center dot takes damage — hold `Shift` on PC or drag slowly on mobile to thread dense bullet patterns.
3. **Farm Graze**: Skimming bullets within 24px of your core awards **GRAZE** points, maintains your combo multiplier (up to `x5.00`), and charges EMP rapidly.
4. **Bullet-Cancel with WEB-PULSE EMP**: Activate EMP when the screen is filled with bullets to turn every bullet caught in the 8-spoke spider-web wave into a `+75` score Data Shard while gaining 1.6s of invulnerability.
5. **No-Hit & Time Bonuses**: Clearing a stage without getting hit yields a huge No-Hit bonus, and fast boss kills maximize your Time Bonus.
6. **Point-Blank Spread Focus (Lv.3+)**: Moving closer to tough bosses lets all 3-way/5-way spread bolts hit simultaneously for dramatically faster kills!

---

## 7. Player FAQ
- **No sound on mobile?** Mobile browsers enable Web Audio after your first tap. Check the **🔊 Sound ON** button on the Title/Pause screen and verify your device mute switch is off.
- **How do I pause on mobile or if I switch apps?** Tap `⏸` in the top-right corner. Switching tabs or receiving a phone call automatically pauses combat safely.
- **Want to host your own server?** Follow the [Server Installation & Deployment Guide](./INSTALL_GUIDE.md).
