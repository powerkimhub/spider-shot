# SpiderShot — Final Game Scenario Specification

> **Language:** **English** | [한국어](./GAME_SCENARIO.ko.md)

> **Document Status**: Reviewed & Balanced (Final v1.0)  
> **Genre**: Modern Arcade Bullet-Hell × Roguelite Shoot-'em-up (Vertical)  
> **Execution Environment**: Web/PWA Cross-Platform — Windows · macOS · Android · iOS (Browser & Home-Screen PWA, hosted by a standalone Go binary)  
> **Concept & Development**: [SpiderShot GitHub (https://github.com/powerkimhub/spider-shot)](https://github.com/powerkimhub/spider-shot)

---

## 1. Core Concept & Modern Design Pillars

**SpiderShot** is a vertical arcade shoot-'em-up starring **[CB-Spider](https://github.com/cloud-barista/cb-spider)**, combining proven modern cross-platform shooting mechanics:

1. **Unified One-Hand / Desktop Controls + Auto-Fire**
   - Mobile devices use **Relative Drag** anywhere on screen (`1:1.25` sensitivity) so the player's finger never occludes the spider.
   - Desktop supports `WASD`/Arrow keys (`Shift` for focus speed) and mouse drag, enforcing an identical maximum speed cap across all platforms for leaderboard fairness.
2. **Core Hitbox & Graze Risk-Reward**
   - Only the glowing 5px center core receives damage, enabling exhilarating narrow dodges.
   - Enemy projectiles passing within 24px of the core trigger **GRAZE** (+score, combo retention, and Overdrive energy).
3. **Level-Clear Evolution + 3-Choice Roguelite Draft**
   - Clearing each stage evolves CB-Spider into a visibly stronger icon (`Lv.1` → `Lv.6+`) with upgraded weapon geometry and stats.
   - Immediately after evolution, players pick 1 of 3 randomized multi-cloud upgrade cards to shape unique run builds.
4. **Bullet-Cancel Overdrive (`WEB-PULSE EMP`)**
   - At 100% energy, activating Overdrive grants 1.6s invulnerability, emits an expanding 8-spoke spider-web EMP shockwave that damages all hostiles, and continuously converts enemy projectiles inside the wave into collectible score Data Shards.
5. **Skill-Based ID Leaderboard & Live Auto-Play Demo**
   - Scores are driven by combo multipliers (up to `x5.0`), Graze counts, bullet-cancel conversions, No-Hit stage bonuses, and Boss Time-Attack bonuses, persisted per Player ID on the Go server (top 5,000 IDs, rate-limited & sanity-checked).
   - Includes a 3-slide manual game intro followed by a live unranked Auto-Play Demo with real-time lit Arrow/`SPACE` control hints and Lv.1→Lv.6+ evolution showcase.

---

## 2. Worldview & Narrative

### Story
In the year 2029, public and private clouds worldwide unite into the **Multi-Cloud Mesh**. Suddenly, a rogue monopoly AI — **MONOLITH-ZERO (Vendor Lock-in Singularity)** — erupts to trap every cloud region in forced lock-in, unleashing Zombie VMs, DDoS swarms, BGP hijackers, and Billing Mines.

Only one open-source multi-cloud guardian can cross every boundary freely: **CB-Spider** launches into action!

### Protagonist Visual DNA
All six evolution sprites preserve the iconic traits of the original CB-Spider logo (**golden-ochre cephalothorax and abdomen, large round blue eyes with bright yellow pupils, 8 segmented brown legs, front mandibles, and horizontal sky-blue abdomen stripes**) while progressively adding sensors, turrets, cobalt armor, hexagonal shields, orbital drones, radiant sovereign wings, and an awakened magenta-gold prism overclock aura.

---

## 3. 6-Stage CB-Spider Evolution Progression

| Level | Character | Evolution Title | Visual Upgrade | Primary Weapon & Trait |
| :---: | :---: | :--- | :--- | :--- |
| **Lv.1** | <img src="../client/public/assets/sprites/spider-lv1.svg" width="56" alt="Lv.1 Scout Spider" /> | **Scout Spider** | Faithful classic CB-Spider silhouette with subtle cyan thruster glow. | **Single Silk-Packet** — High-velocity precision straight stream. |
| **Lv.2** | <img src="../client/public/assets/sprites/spider-lv2.svg" width="56" alt="Lv.2 Twin-Link Spider" /> | **Twin-Link Spider** | Dual cyan cloud antennae, armored shoulders, visor frame, twin side turrets. | **Twin Parallel Blaster** — Dual rapid bolts, fire rate +15%. |
| **Lv.3** | <img src="../client/public/assets/sprites/spider-lv3.svg" width="56" alt="Lv.3 Mesh-Guard Spider" /> | **Mesh-Guard Spider** | Cobalt-gold exoskeleton, 3 glowing blue abdomen stripes, hexagonal energy shield ring. *(Browser Tab Icon)* | **Triple Mesh Spread** — 3-way plasma web cannon + Max HP +1. |
| **Lv.4** | <img src="../client/public/assets/sprites/spider-lv4.svg" width="56" alt="Lv.4 Hyper-Cluster Spider" /> | **Hyper-Cluster Spider** | Swept wing fins, central plasma diamond core, **2 orbiting attack drones** (<img src="../client/public/assets/sprites/drone-orb.svg" width="18" alt="Orbital Drone" />). | **5-Way Hyper Beam + Orbital Pods** — 5-way spread + auto-homing packets. |
| **Lv.5** | <img src="../client/public/assets/sprites/spider-lv5.svg" width="56" alt="Lv.5 Sovereign Omni-Spider" /> | **Sovereign Omni-Spider** | Holographic crown halo, radiant golden-cyan energy web wings, twin railgun mandibles. | **Omni-Railgun Array + Dual Drones** — Piercing central rail beam + 5-way plasma + fast homing drones. |
| **Lv.6+** | <img src="../client/public/assets/sprites/spider-lv6.svg" width="56" alt="Lv.6+ Overclock Sovereign" /> | **Overclock Sovereign** | Dedicated Endless Overclock form: dual magenta-gold prism halo, octagonal energy shield, dual-tier prism wings, triple crest, magenta-cyan reactor core. | **Overclock Prism Rail-Array + Dual Drones** — Faster piercing railgun, boosted base damage, and progressive score multiplier scaling in Endless Overclock. |

---

## 4. Campaign Stages, Enemies & Multi-Phase Bosses

### Hostile Unit & Boss Visual Archetypes

| Sprite | Class | Representative Units | Combat Role |
| :---: | :--- | :--- | :--- |
| <img src="../client/public/assets/sprites/enemy-scout.svg" width="44" alt="Cloud Scout" /> | **Scout / Swarms** | `Rogue Packet`, `Drift Ping`, `Burst Worker` | Fast interceptors, sine-wave drifters, and 3-shot burst units. |
| <img src="../client/public/assets/sprites/enemy-sniper.svg" width="44" alt="Snipe-Proxy" /> | **Sniper / Striker** | `Flank Raider`, `Snipe-Proxy`, `Cloaked Dash`, `Mirror Stalker`, `Laser Drone` | Diagonal raiders, laser-locked snipers, cloaked dashers, and 3-round laser burst drones. |
| <img src="../client/public/assets/sprites/enemy-turret.svg" width="44" alt="Spin-Node & Mine" /> | **Turret / Mine** | `Zombie VM`, `Spin-Node`, `Billing Mine` | Radial bullet emitters and shrapnel mines that burst upon destruction. |
| <img src="../client/public/assets/sprites/enemy-heavy.svg" width="48" alt="Heavy Cruiser" /> | **Heavy / Elite** | `Edge Shielder`, `Lock-in Turret`, `Shield Orbiter`, `DDoS Carrier`, `Core Sentinel`, `Void Splitter` | Armored cruisers, horizontal strafers, and figure-8 splitters that spawn ambush escorts. |
| <img src="../client/public/assets/sprites/boss-frame.svg" width="60" alt="Sector Boss" /> | **Sector Boss (Lv.1–4)** | `GATEKEEPER-01`, `HYPERVISOR-X`, `ROUTING-HYDRA`, `QUOTA-TITAN` | Multi-phase multi-cloud lock-in guardians with escalating spread, spiral, sniper, and mine patterns. |
| <img src="../client/public/assets/sprites/boss-singularity.svg" width="60" alt="Final Boss MONOLITH-ZERO" /> | **Final Boss (Lv.5)** | `MONOLITH-ZERO (Vendor-Lock Singularity)` | 3-phase multi-cloud monopoly finale with dual rings, escorts, and 14-way desperation mandala. |

### Stage-by-Stage Scenario

Each stage is paced at **45–65 seconds** (3 escalating wave phases → `WARNING` → Boss Fight), yielding a tight **5–6 minute** full campaign session with high replayability.

| Level | Spider Form | Stage Name | Enemy Wave Roster | Boss & Signature Patterns |
| :---: | :---: | :--- | :--- | :--- |
| **1** | <img src="../client/public/assets/sprites/spider-lv1.svg" width="48" alt="Lv.1 Spider" /> | **EDGE GATEWAY** | <img src="../client/public/assets/sprites/enemy-scout.svg" width="24" alt="Scout" /> <img src="../client/public/assets/sprites/enemy-heavy.svg" width="24" alt="Heavy" /><br>Rogue Packet, Drift Ping, Edge Shielder *(1.0× baseline)* | <img src="../client/public/assets/sprites/boss-frame.svg" width="44" alt="GATEKEEPER-01" /><br>**GATEKEEPER-01 `NAT-CRUSHER`** (HP 820) — Dual-port 5-way fans + Phase 2 radial rings. |
| **2** | <img src="../client/public/assets/sprites/spider-lv2.svg" width="48" alt="Lv.2 Spider" /> | **COMPUTE FOUNDRY** | <img src="../client/public/assets/sprites/enemy-scout.svg" width="24" alt="Scout" /> <img src="../client/public/assets/sprites/enemy-sniper.svg" width="24" alt="Sniper" /> <img src="../client/public/assets/sprites/enemy-turret.svg" width="24" alt="Turret" /><br>Burst Worker, **Flank Raider** (diagonal swoop), Zombie VM (death-burst), Spin-Node *(1.75× HP)* | <img src="../client/public/assets/sprites/boss-frame.svg" width="44" alt="HYPERVISOR-X" /><br>**HYPERVISOR-X `FORK-BOMB`** (HP 3,400) — Aimed spreads, Phase 2 cross-fans & Flank Raider summons. |
| **3** | <img src="../client/public/assets/sprites/spider-lv3.svg" width="48" alt="Lv.3 Spider" /> | **VPC LABYRINTH** | <img src="../client/public/assets/sprites/enemy-sniper.svg" width="24" alt="Sniper" /> <img src="../client/public/assets/sprites/enemy-heavy.svg" width="24" alt="Heavy" /><br>Snipe-Proxy (450ms laser lock), **Shield Orbiter** (horizontal strafer), Cloaked Dash, Lock-in Turret *(2.9× HP)* | <img src="../client/public/assets/sprites/boss-frame.svg" width="44" alt="ROUTING-HYDRA" /><br>**ROUTING-HYDRA `BGP-HIJACKER`** (HP 7,200) — Counter-rotating dual spirals + Phase 2 twin aimed sniper lances. |
| **4** | <img src="../client/public/assets/sprites/spider-lv4.svg" width="48" alt="Lv.4 Spider" /> | **REGION NEXUS** | <img src="../client/public/assets/sprites/enemy-sniper.svg" width="24" alt="Sniper" /> <img src="../client/public/assets/sprites/enemy-turret.svg" width="24" alt="Turret" /> <img src="../client/public/assets/sprites/enemy-heavy.svg" width="24" alt="Heavy" /><br>Mirror Stalker, **Laser Drone** (3-round locked burst), DDoS Carrier, Billing Mine, Shield Orbiter *(4.6× HP)* | <img src="../client/public/assets/sprites/boss-frame.svg" width="44" alt="QUOTA-TITAN" /><br>**QUOTA-TITAN `THROTTLE-LORD`** (HP 14,500) — Side lane pressure walls, 7/9-way spreads & Phase 2 Billing Mine drops. |
| **5** | <img src="../client/public/assets/sprites/spider-lv5.svg" width="48" alt="Lv.5 Spider" /> | **SINGULARITY CORE** | <img src="../client/public/assets/sprites/enemy-sniper.svg" width="24" alt="Sniper" /> <img src="../client/public/assets/sprites/enemy-turret.svg" width="24" alt="Turret" /> <img src="../client/public/assets/sprites/enemy-heavy.svg" width="24" alt="Heavy" /><br>Laser Drone, **Void Splitter** (figure-8 elite splitting into 2 Cloaked Dashers), Core Sentinel, Mirror Stalker, Billing Mine *(7.2× HP)* | <img src="../client/public/assets/sprites/boss-singularity.svg" width="48" alt="MONOLITH-ZERO" /><br>**MONOLITH-ZERO `VENDOR-LOCK SINGULARITY`** (HP 28,000) — 3-phase finale: counter-spirals, alternating rings + escorts, and 14-way desperation mandala + triple aimed volleys. |

---

## 5. Roguelite Upgrades & Scoring Rules

### 6-Card Upgrade Pool (3 Drafted per Level Clear)
1. **Turbo Clock**: Fire rate +18% (stackable)
2. **Plasma Overvolt**: All weapon damage +22% (stackable)
3. **Cloud Shield**: Max HP +1 & instant +2 HP heal
4. **Homing Micro-Bots**: Adds/upgrades homing micro-packets
5. **Overdrive Capacitor**: Overdrive charge speed +35% & instant +50% energy
6. **Magnet Mesh**: Wider pickup magnet radius & +15% score bonus

### Scoring & ID Leaderboard Policy
- **Kill Score**: `Enemy Base Score × Combo Multiplier (1.0x–5.0x) × Score Bonus`
- **Graze**: `+50 × Combo Multiplier` + `+4.2%` Overdrive
- **Bullet Cancel**: `+75` per canceled enemy bullet
- **Stage Clear Bonus**: `Level × 2,000` + **No-Hit Bonus (`Level × 1,500`)** + **Boss Time Bonus (up to `2,500`)**
- **ID Ranking**: Case-insensitive normalized Player ID (2–16 chars), retaining **Best Score** while accumulating play counts and highest unlocked evolution badge. Tie-breakers: ① higher max level → ② earlier achievement timestamp.

---

## 6. Design Self-Review & Refinements

| Area | Initial Risk | Final Refinement |
| :--- | :--- | :--- |
| **Session Pacing** | 2–3 min per stage causes mobile fatigue | Compressed to 45–65s/stage (5–6 min full run) + optional Lv.6+ Endless Overclock |
| **Evolution Impact** | Silent sprite swap lacks reward feel | Dedicated Evolution Sequence modal (before/after comparison) + HUD badge + Leaderboard icon |
| **Cross-Platform Fairness** | Finger occlusion on mobile vs mouse teleport on PC | Relative drag (`1:1.25`) on mobile + shared max speed cap on all platforms |
| **Bullet Readability** | Visual clutter hiding enemy bullets | High-contrast neon red/amber enemy bullets with white cores vs translucent cyan/gold player bolts |
| **Audio & Licensing** | External audio copyright & mobile autoplay issues | 100% procedural Web Audio API synth SFX/BGM with touch unlock |
| **Lv.2–Lv.5 Difficulty Curve** | High-level multi-shot DPS melted enemies off-screen before entry | Added visible playfield spawn-protection (`y >= 88`), scaled enemy HP/speed/cadence & Boss HP (`820 → 28,000`), and added 4 advanced enemy archetypes while keeping Lv.1 approachable |
