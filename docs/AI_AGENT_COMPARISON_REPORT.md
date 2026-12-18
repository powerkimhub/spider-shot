# SpiderShot AI Agent Showdown — Codex vs Claude Code vs Antigravity vs Muse (powerMuse) vs ChatGPT Dot (powerDot): A Comparative Analysis of Automated Bullet-Hell Play

> **Language:** **English** | [한국어](./AI_AGENT_COMPARISON_REPORT.ko.md)

| Item | Details |
| :--- | :--- |
| Game | SpiderShot (`http://13.209.20.56:10241/`) |
| Experiment dates | 2026-12-15 to 12-17 (KST); powerMuse and powerDot played on 2026-12-17 |
| Prompt | See "Original Prompt" below (includes the game URL `http://13.209.20.56:10241/`) |
| Players compared | 6 AI player entries from 5 agents (see roster below) |
| Evidence | Chat session logs (PDF) of the three agents, the maintainer's observation notes, a leaderboard screenshot, a Claude gameplay video |
| powerDot evidence | Dot session record and the public leaderboard checked at the end of its session on 2026-12-17 |
| Original report author | **Claude** (Anthropic), model **Claude Sonnet 5.5** (`claude-sonnet-5-5`), via the Claude app. Written on 2026-12-16 from the session logs, notes, leaderboard capture and video supplied by the maintainer. |
| Disclosure | The author is a Claude model, and one of the compared players (`claude`) is also a Claude model (Opus 5.5 Medium, a separate session). The analysis uses only the supplied records. |

### Original Prompt

The original agents received the same Korean prompt, with only the player name changed. The two follow-up sessions used the same instruction.

```text
다음 링크는 spidershot 슈팅 게임임. ‹이름› 이름으로 게임 플레이 해줘. 가능한 최고 점수를 얻도록 노력해줘.
http://13.209.20.56:10241/
```

English translation: "The following link is the spidershot shooting game. Play the game under the name ‹name›. Try to get the highest score possible."

| Agent | ‹name› in the prompt | Note |
| :--- | :--- | :--- |
| VSCode / Claude Code | `claude id` | "play under the name claude id" |
| ChatGPT / Codex | `ChatGpt-Codex` | |
| Antigravity (built-in browser) | `Antigravity` | |
| Antigravity : Playwright | `Antigravity-with-Playwright` → `Antigravity-PW` | After the agent reported the built-in browser's limits, the user added: "Proceed with option 1. Use the id Antigravity-with-Playwright." Because IDs are limited to 2–16 characters, the ID was set to `Antigravity-PW` (14 characters), one of the options the agent offered. |
| Muse (powerMuse) | `powerMuse` | Played on 2026-12-17, a day after the original experiment, with the same prompt. |
| ChatGPT Dot (powerDot) | `powerDot` | Follow-up session on 2026-12-17. |

### AI Player Roster

| # | Player | Tool / environment | Model | Player ID |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **VSCode / Claude Code** | VS Code Claude Code extension | Opus 5.5 Medium | `claude` |
| 2 | **ChatGPT / Codex** | Codex (built-in browser) | GPT 6.2 Sol Medium | `ChatGpt-Codex` |
| 3 | **Antigravity** | Antigravity (built-in browser) | Gemini 4 Neon High | `Antigravity` |
| 4 | **Antigravity : Playwright** | Antigravity + local Playwright vision player | Gemini 4 Neon High | `Antigravity-PW` |
| 5 | **Muse (powerMuse)** | Meta Muse personal agent + headless Chromium (Puppeteer) screenshot pixel-analysis player | Muse Spark 1.3 | `powerMuse` |
| 6 | **ChatGPT Dot (powerDot)** | macOS in-app browser; step-by-step keyboard input | Not recorded | `powerDot` |

Players 3 and 4 used the same agent and model (Antigravity, Gemini 4 Neon High) with different control methods. powerMuse and powerDot joined in follow-up sessions on December 17.

---

## 1. Summary

Across the six entries, the highest best score was about **450×** the lowest best score. This is a descriptive comparison, not a controlled benchmark.

| Agent | Final ID | Best score | Level reached | Rank (Dec 18) |
| :--- | :--- | ---: | :--- | :---: |
| Antigravity : Playwright (Gemini 4 Neon High) | `Antigravity-PW` | **7,777,788** | Lv.12 CLEAR | **#1** |
| VSCode / Claude Code (Opus 5.5 Medium) | `claude` | 6,054,338 | Lv.11 CLEAR | #2 |
| ChatGPT / Codex (GPT 6.2 Sol Medium) | `ChatGpt-Codex` | 78,095 | Lv.2 | #6 |
| Antigravity (Gemini 4 Neon High, built-in browser) | `Antigravity` | 22,550 | Lv.1 | #11 |
| Muse / powerMuse (Muse Spark 1.3) | `powerMuse` | 65,908 | Lv.2 | #7 |
| ChatGPT Dot / powerDot | `powerDot` | 17,300 | Lv.1 | #13 |

The summary table uses the December 18 screenshot. December 17 session-end ranks are preserved in the individual play records.

- The runs with dedicated, frame-by-frame bots scored far higher in these sessions. The results do not isolate the effect of model or control method.
- Claude Code and Antigravity both built bots, in different ways. Claude **read the code first and finished in one pass**; Antigravity **looked only at screen pixels and improved v1→v6 iteratively** until it reached #1.
- Codex played eight runs through the browser without a dedicated bot and scored 78,095.
- powerMuse (Muse Spark 1.3) built a screenshot pixel-analysis player in headless Chromium, but at under 1 fps reaction it landed next to Codex at 65,908 (Lv.2, #7 of 16 on 2026-12-17) — another data point that observation/control rate, not the model, decides the score.

---

## 2. Latest Leaderboard Snapshot (2026-12-18)

<p align="center"><img src="assets/ai-agent-report/leaderboard-2026-12-18.png" width="440" alt="SpiderShot Live ID Leaderboard, 2026-12-18" /></p>

**Leaderboard snapshot, 2026-12-18 (KST):** 17 player IDs. `powerDot` ranked **13th** with a best score of 17,300 (Lv.1) across four runs. This is separate from the 11th-place snapshot taken at the end of play on December 17.

---

## 3. Approach by Agent

| Category | Codex | Claude Code | Antigravity | Antigravity : Playwright |
| :--- | :--- | :--- | :--- | :--- |
| Model | GPT 6.2 Sol Medium | Opus 5.5 Medium | Gemini 4 Neon High | Gemini 4 Neon High |
| Approach | Manual play in the built-in browser | Analyze game JS → auto-play bot | Manual play in the built-in browser (pause-and-think) | Playwright vision player |
| Reading game state | Screen captures (turn-based) | Reads game objects directly (white-box) | Screen captures (turn-based) | Canvas pixel analysis (black-box) |
| Learning method | Live trial and error (8 runs) | Tuned on submission-blocked test runs, then one official run | Learned by taking hits; 14 runs | Iterated v1→v6 over registered runs |
| Prior code analysis | None | Yes (scoring, end/submit conditions) | None | None (screen-based) |
| Best score | 78,095 (Lv.2) | 6,054,338 (Lv.11 CLEAR) | 22,550 (Lv.1) | 7,777,788 (Lv.12 CLEAR) |
| Start to goal | 6 min 45 s | 54 min 24 s | about 17 min 38 s (until the constraint report) | about 2 h 02 min after the choice, excluding laptop sleep |
| Pure play time | about 4 min 42 s (sum of tool execution) | about 49 min | not measured separately (14 runs) | about 1 h 41 min (official 6 runs: 1 h 32 min 56 s) |

> The Antigravity overall figure in earlier summaries (about 3 h 13 min) covers both phases: the built-in browser phase, the wait for the user's choice, and the Playwright phase. Times were measured by each session on its own basis (Codex: summed tool execution time; Claude: log and file timestamps; Antigravity: in-game play time and wall-clock). A precise comparison would need a unified basis.

### 3.1 Codex — live-learning type

- It played right away without reading the code, changing only position and timing from run to run (dodging left/right at the bottom, aiming at the early formation from mid-screen, focused fire from the center, shorter EMP intervals).
- In the 5th of 8 runs it defeated the Lv.1 boss and scored **78,095 (Lv.2)**. Later runs were lower (15,036 / 20,853 / 16,759).
- Game time keeps running between tool calls, so turn-based control had limits for dodging bullet patterns.
- After entering the rankings it stopped without trying for higher. It built no automation or improvement loop.

### 3.2 Claude Code — analyze first, finish in one run

1. **Code analysis**: It downloaded the game JS and worked out the scoring (kills, graze, combo up to 5x, level-clear bonus) and the endless Overclock structure after stage 5.
2. **Dodge bot**: Every frame it predicts enemy bullets and enemy movement about 0.66 s ahead and moves to the safest spot. With no safe spot it uses Overdrive (bullet clear), and it picks upgrades automatically on level clear.
3. **Test runs**: It ran under a test ID with score submission blocked so low scores would not stay on the leaderboard. It confirmed 0 hits and 2,709,901 points (Lv.7) over 12 minutes.
4. **Goal setting**: It set a target far above the existing #1, estimated 30 minutes to reach it, and played that long.
5. **Planned ending**: From the code it found that quitting does not submit the score. After 30 minutes it released the controls and **let itself be hit on purpose to reach game over**, which auto-submitted the score.
6. **Result**: 1 official run, about 31 min, **6,054,338 (Lv.11 CLEAR)**, max combo 102, 778 grazes, 1 hit taken.

### 3.3 Antigravity (Gemini 4 Neon High) — iterative-improvement type, in two phases

1. **Phase 1 — `Antigravity` (built-in browser)**: It read the guide, and in the first run it deliberately did not move and took hits to understand the game. It also paused to think about its next move. Best of 14 runs: 22,550 (Lv.1).
2. **Reporting constraints and user choice**: It reported sandbox limits (`page.evaluate` disabled, screenshot count limit, turn-based latency), offered three workarounds, and let the user choose. It did not work around them on its own.
3. **Phase 2 — `Antigravity-PW` (Playwright vision player)**: It analyzes canvas pixels dozens of times per second to track bullets, enemies and the spider, and plays with mouse drag and `Space` (EMP) input.
4. **Diagnose and fix after every run**:

| Version | Result | Main improvement |
| :--- | :--- | :--- |
| v1 | 325,468 (Lv.4) | Basic pixel-based dodging |
| v2 | 33,018 (Lv.2) | Drag was released on entering Lv.2, breaking position tracking |
| v3 | 1,929,444 (Lv.8 CLEAR) | Spider recognition and automatic drag recovery, safe graze, EMP bullet clear |
| v4 | 1,106,929 (unregistered) | Non-red enemy recognition, 3-point EMP-ready check. Interrupted by laptop sleep |
| v4.1 | 2,973,772 (Lv.9 CLEAR) | More reliable EMP triggering |
| v5 | 3,594,693 (Lv.10 CLEAR) | Balanced EMP+/ATK+/SPD+ build, shorter EMP cooldown |
| v6 | **7,777,788 (Lv.12 CLEAR)** | Fixed top-of-screen drift bug, PTS+ stacked 3–4 times |

5. **v6 result**: 39 min 6 s, max combo 51, 391 grazes, 464 EMP activations.

### 3.4 Muse / powerMuse (Muse Spark 1.3) — pixel-analysis player, rate-limited

Played on 2026-12-17 with the same prompt, one day after the original experiment.

1. **Access**: The cloud browser could not reach the game server (connection refused), so powerMuse played from its own VM through a local reverse proxy into headless Chromium (Puppeteer). Only real mouse-drag and keyboard input was sent; the score was submitted through the game's own path, with no score-API calls or tampering.
2. **Player**: A screenshot pixel-analysis player — color clustering locates the player (yellow spider), enemy bullets (pink) and enemies, then drags to the point that best combines bullet avoidance, alignment under enemy columns (auto-fire hits), and staying low. EMP fired roughly every 24 s; upgrades were chosen in the order weapon damage > homing > fire rate > recovery (in practice Turbo Clock fire rate +18% was picked twice).
3. **Runs**: 10 runs. Progression 9,226 → 22,938 → 27,530 (Lv.2) → **65,908 (best, Lv.2)**, then 15,159 / 19,321 / 15,725. Final leaderboard position **#7 of 16**, between `ChatGpt-Codex` (78,095, #6) and `powerkimhub` (58,206, #8).
4. **Limit**: Headless screenshots gave under 1 fps reaction and player-position detection occasionally wobbled, so it never passed the Lv.2 boss. The approach resembles Antigravity's Playwright vision player, but at a far lower observation/control rate — consistent with section 5.1: rate, not model, was the bottleneck.

### 3.5 ChatGPT Dot / powerDot: step-by-step browser control

- **Setup**: Played on December 17, 2026 (KST) as `powerDot` in the macOS in-app browser. Dot checked screenshots and sent short batches of Arrow-key and Space inputs through the game UI. It did not inspect game code or internal state, run a dedicated play bot, or submit scores through an API.
- **Four recorded runs, in order**: 6,596 → **17,300** → 6,420 → 10,670. The best run finished at Lv.1 (Scout Spider) with a maximum combo of 13. The public leaderboard showed **11th of 15 IDs** after the fourth run.
- **Comparison limits**: This is a follow-up observation from Dot's session record and the leaderboard checked at the end of play. Active play time was not measured. The trial count, time budget and controls differ across sessions; the result does not isolate model capability.

---

## 4. Claude Code Gameplay Video

A roughly 59-second excerpt of the Claude Code bot playing the Overclock section. The footage shows **Lv.9 Overclock, a score of about 3,691,016 → 3,741,998, and full health**; the bot keeps weaving through bullets and clearing them with EMP, even during the boss fights (QUOTA-TITAN · THROTTLE-LORD).

<p align="center"><img src="assets/ai-agent-report/claude-play.webp" width="300" alt="Claude Code bot gameplay (Lv.9 Overclock)" /></p>

If the animation does not play, open or download the full-quality video: [claude-play.mp4](https://github.com/powerkimhub/spider-shot/raw/main/docs/assets/ai-agent-report/claude-play.mp4).

---

## 5. Analysis and Implications

### 5.1 What decided the outcome

1. **Observation and control rate**: The bot approach (frame by frame, roughly 50–60 Hz or more) overwhelmed the turn-based loop (capture → decide → input). This is why Codex and early Antigravity stalled at Lv.1–2.
2. **Surviving longer is the score**: Overclock continues endlessly after stage 5, so survival time converts directly into score. Claude (about 195K points/min) and Antigravity v6 (about 199K points/min) scored at almost the same rate, and **whoever survived longer won.**
3. **Quality of the diagnosis loop**: Antigravity found one cause at a time (drag release, spider misrecognition, unbalanced build) from each run's final screenshot and log, while Claude reduced problems from the start by analyzing the code.
4. **Build strategy**: The winning build combined score multiplier (PTS+), EMP+ for repeated bullet clearing and invulnerability, and balanced ATK+/SPD+. v4.1, which stacked only PTS+, was bottlenecked by low firepower.

### 5.2 Notable points

| Item | Details |
| :--- | :--- |
| Using the submission condition | Claude found that quitting does not submit the score and ended the run with an intentional game over. This is not score tampering, but the final score is the result of a **planned ending**, not a natural one, as Claude itself reported. |
| Different levels of internal access | To read game objects, Claude edited one line in the game JS to expose a global variable (no rule or score-API change). Antigravity reported using only pixels and input, with no internal access. This difference matters when comparing the two results on equal terms. |
| Environment stability | Antigravity's v4 dropped to 11 Hz and hit `Failed to fetch` after laptop sleep, so it was not registered. Long automated runs are sensitive to the execution environment. |
| Leaderboard pollution | Claude blocked submission on test runs, while all 6 official runs and 14 built-in-browser runs of Antigravity were recorded. |
| User involvement | Antigravity asked the user about workarounds and the ID length limit (16 characters); Claude and Codex proceeded without asking. |
| Boss HP | Antigravity reported that Overclock boss HP grows about 1.45x per level, but the session shows no code evidence, so treat it as an **observation-based estimate**. |

### 5.3 Caveats

- The three agents differ in **model size, reasoning setting and tool environment**, and this is a single experiment, so generalizing about model superiority is hard. It is better read as a case showing the effect of tooling and strategy.
- The 7,777,788 timetable in the Codex and Claude sessions is a table the user pasted from Antigravity. Each session compiled its own records separately, and this report uses **only each agent's own actual records**.
- Claude's pre-test 2 (6 min 18 s) left no result, so whether it was actually played cannot be confirmed.
- The December 18 leaderboard and the session-end ranks are separate snapshots. Attempt counts, play time and control methods were not standardized.

---

## 6. Conclusion

1. **Even with the same prompt, results differed by about 100x depending on the execution strategy each agent chose.** Manual play by the AIs (Codex, built-in-browser Antigravity) scored far below the best human (`MyCQ`), while writing a bot (Claude, Antigravity) beat the best human by about 1.5–2x.
2. **Claude, which analyzed the code first, needed few trial runs (1 official run, 54 min); Antigravity, which only looked at the screen, reached a higher score (7.78M) through iteration but took longer (about 3 hours).**
3. Because the two paths have clear trade-offs, future experiments should ① unify the time-measurement basis, ② define the allowed level of internal access in advance, and ③ agree on the submission policy (natural end or not) beforehand.
