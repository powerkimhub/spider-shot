# SpiderShot

> **Language:** **English** | [한국어](./README.ko.md)

**SpiderShot** is a cross-platform web/PWA arcade bullet-hell shooter inspired by **[CB-Spider](https://github.com/cloud-barista/cb-spider)**, the open-source multi-cloud integration framework that connects heterogeneous clouds through one unified control plane.

In **SpiderShot**, you pilot **CB-Spider** across five multi-cloud infrastructure layers — from Edge Gateways to the Singularity Core — breaking through vendor lock-in, zombie VMs, BGP hijackers, and DDoS swarms to defend the open **Multi-Cloud Mesh**.

- **Concept & Development**: [SpiderShot GitHub (https://github.com/powerkimhub/spider-shot)](https://github.com/powerkimhub/spider-shot)
- **Inspired By**: [CB-Spider Multi-Cloud Framework (https://github.com/cloud-barista/cb-spider)](https://github.com/cloud-barista/cb-spider)
- **Built With**: <img src="docs/assets/antigravity-icon.svg" width="18" height="18" alt="Google Antigravity" align="absmiddle" /> Game scenario designed and developed with **Google Antigravity** (model: **Gemini 4 Neon**).

---

## Evolving CB-Spider Lineup

Each cleared stage evolves **CB-Spider** into a stronger multi-cloud guardian with upgraded armor, weapons, and orbital pods — culminating in the awakened **Lv.6+ Overclock Sovereign** for endless leaderboard runs:

| Lv.1 Scout Spider | Lv.2 Twin-Link Spider | Lv.3 Mesh-Guard Spider | Lv.4 Hyper-Cluster Spider | Lv.5 Sovereign Omni-Spider | Lv.6+ Overclock Sovereign |
| :---: | :---: | :---: | :---: | :---: | :---: |
| <img src="client/public/assets/sprites/spider-lv1.svg" width="58" alt="Lv.1 Scout Spider" /> | <img src="client/public/assets/sprites/spider-lv2.svg" width="58" alt="Lv.2 Twin-Link Spider" /> | <img src="client/public/assets/sprites/spider-lv3.svg" width="58" alt="Lv.3 Mesh-Guard Spider" /> | <img src="client/public/assets/sprites/spider-lv4.svg" width="58" alt="Lv.4 Hyper-Cluster Spider" /> | <img src="client/public/assets/sprites/spider-lv5.svg" width="58" alt="Lv.5 Sovereign Omni-Spider" /> | <img src="client/public/assets/sprites/spider-lv6.svg" width="58" alt="Lv.6+ Overclock Sovereign" /> |
| **Edge Entry** | **Multi-Region Link** | **Unified Mesh Shield** | **Cluster Federation** | **Campaign Apex** | **Endless Overclock** |
| Single Silk-Packet stream | Twin parallel blasters (+15% fire rate) | 3-way web spread + hex shield (+1 Max HP) | 5-way beam + 2 orbital homing drones | Piercing railgun + 5-way plasma + dual drones | Prism aura + hyper rail-array + dual drones |

---

## Hostile Multi-Cloud Threats

Face 17 distinct enemy behaviors and 5 multi-phase bosses themed after real-world cloud infrastructure failures and vendor lock-in:

| Recon / Swarms | Snipers & Raiders | Turrets & Mines | Heavy Cruisers | Regional Bosses | Final Boss |
| :---: | :---: | :---: | :---: | :---: | :---: |
| <img src="client/public/assets/sprites/enemy-scout.svg" width="48" alt="Enemy Scout" /> | <img src="client/public/assets/sprites/enemy-sniper.svg" width="48" alt="Enemy Sniper" /> | <img src="client/public/assets/sprites/enemy-turret.svg" width="48" alt="Enemy Turret" /> | <img src="client/public/assets/sprites/enemy-heavy.svg" width="54" alt="Enemy Heavy" /> | <img src="client/public/assets/sprites/boss-frame.svg" width="76" alt="Regional Boss" /> | <img src="client/public/assets/sprites/boss-singularity.svg" width="82" alt="MONOLITH-ZERO" /> |
| Rogue Packet, Drift Ping, Burst Worker | Snipe-Proxy, Flank Raider, Laser Drone, Mirror Stalker | Zombie VM, Spin-Node, Billing Mine | Edge Shielder, Shield Orbiter, DDoS Carrier, Void Splitter | NAT-Crusher, Fork-Bomb, BGP-Hijacker, Throttle-Lord | **MONOLITH-ZERO** *(Vendor-Lock Singularity)* |

---

## How to Play & Key Features

Simply open the hosted game URL in any browser on **Windows, macOS, Android, or iOS** (and optionally tap **Add to Home Screen** on mobile for full-screen PWA play):

| Category | Features |
| :--- | :--- |
| **Instant Cross-Platform Play** | Auto-fire combat with PC (`WASD`/Arrows/Mouse Drag) & Mobile (touch-and-drag anywhere without finger occlusion). |
| **Core Dodge & Web-Pulse EMP** | 5px center core hitbox, **GRAZE** near-miss bonus, and 8-spoke spider-web **WEB-PULSE EMP** that converts enemy bullets into score gems. |
| **Roguelite Progression** | Escalating Lv.1→Lv.5 campaign + `Lv.6+` Endless Overclock mode with 3-choice upgrade cards after every boss. |
| **Live ID Leaderboard** | Register any Player ID (2–16 chars) to compete on the shared live leaderboard displaying rank medals, evolution icon badges, and clear status. |
| **Intro & Auto-Play Demo** | Click **🎬 Game Intro & Auto Demo** for a 3-step overview followed by a live unranked Auto-Play demo with real-time lit Arrow/`SPACE` keycaps. |
| **5-Language Support (`🌐 Lang`)** | Switch anytime between **English (default)**, **한국어**, **中文**, **日本語**, and **Ilokano**. |

---

## Documentation

| Document | English (Default) | Korean |
| :--- | :--- | :--- |
| **User Guide (How to Play & Master)** | [docs/USER_GUIDE.md](docs/USER_GUIDE.md) | [docs/USER_GUIDE.ko.md](docs/USER_GUIDE.ko.md) |
| **Game Scenario & Stage Catalog** | [docs/GAME_SCENARIO.md](docs/GAME_SCENARIO.md) | [docs/GAME_SCENARIO.ko.md](docs/GAME_SCENARIO.ko.md) |
| **Server Installation & VM Deployment** | [docs/INSTALL_GUIDE.md](docs/INSTALL_GUIDE.md) | [docs/INSTALL_GUIDE.ko.md](docs/INSTALL_GUIDE.ko.md) |
| **Development Plan & Architecture** | [docs/DEVELOPMENT_PLAN.md](docs/DEVELOPMENT_PLAN.md) | [docs/DEVELOPMENT_PLAN.ko.md](docs/DEVELOPMENT_PLAN.ko.md) |
| **AI Agent Play Comparison Report** | [docs/AI_AGENT_COMPARISON_REPORT.md](docs/AI_AGENT_COMPARISON_REPORT.md) | [docs/AI_AGENT_COMPARISON_REPORT.ko.md](docs/AI_AGENT_COMPARISON_REPORT.ko.md) |

---

## AI Agent Play Benchmark

Five AI agents produced six player entries under the same one-line prompt (*“play SpiderShot as ‹name› and get the highest score possible”*). Antigravity used two control methods, and powerMuse and powerDot played in later sessions.

| Agent | Player ID | Best Score | Level | Approach |
| :--- | :--- | ---: | :--- | :--- |
| **Antigravity : Playwright** (Gemini 4 Neon High) | `Antigravity-PW` | **7,777,788** | Lv.12 CLEAR | Playwright vision bot (canvas pixels only), iterated v1→v6 |
| **VSCode / Claude Code** (Opus 5.5 Medium) | `claude` | 6,054,338 | Lv.11 CLEAR | Read the game code first, built a predictive dodge bot, one official run |
| **ChatGPT / Codex** (GPT 6.2 Sol Medium) | `ChatGpt-Codex` | 78,095 | Lv.2 | Manual play via built-in browser, 8 runs |
| **Antigravity** (Gemini 4 Neon High) | `Antigravity` | 22,550 | Lv.1 | Same agent as above, but manual play via built-in browser, 14 runs |
| **Muse / powerMuse** (Muse Spark 1.3) | `powerMuse` | 65,908 | Lv.2 | Headless Chromium screenshot pixel-analysis player (sub-1 fps), 10 runs, played 2026-12-17 |
| **ChatGPT Dot / powerDot** | `powerDot` | 17,300 | Lv.1 | macOS in-app browser, Arrow keys and Space, 4 runs (2026-12-17); no dedicated play bot |

<p align="center"><img src="docs/assets/ai-agent-report/leaderboard-2026-12-16.png" width="320" alt="SpiderShot Live ID Leaderboard, 2026-12-16" /></p>

The Dec 16 screenshot predates powerDot and powerMuse. powerDot was **11th of 15 IDs** when its session ended on Dec 17. Attempts, play time and control methods were not standardized, so the scores are not a ranking of model capability.

<p align="center"><img src="docs/assets/ai-agent-report/leaderboard-2026-12-18.png" width="440" alt="SpiderShot Live ID Leaderboard, 2026-12-18" /></p>

**Leaderboard snapshot, 2026-12-18 (KST):** 17 player IDs. `powerDot` ranked **13th** with a best score of 17,300 (Lv.1) across four runs. This is separate from the 11th-place snapshot taken at the end of play on December 17.

For reference, the best human record on the board is `MyCQ` with 3,974,820 points (Lv.11 CLEAR). The same agent scored 22,550 (Lv.1) through the built-in browser and 7,777,788 with a bot — showing how much scores can differ when the control method changes. Full analysis, per-agent methods, ranking analysis and a Claude gameplay video: **[AI Agent Comparison Report](docs/AI_AGENT_COMPARISON_REPORT.md)** ([한국어](docs/AI_AGENT_COMPARISON_REPORT.ko.md)).
