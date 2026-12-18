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

Players 3 and 4 used the same agent and model (Antigravity, Gemini 4 Neon High) with different control methods. powerMuse and powerDot are follow-up entries, not part of the Dec 16 leaderboard snapshot.

---

## 1. Summary

Across the six entries, the highest best score was about **450×** the lowest best score. This is a descriptive comparison, not a controlled benchmark.

| Agent | Final ID | Best score | Level reached | Rank at recorded snapshot |
| :--- | :--- | ---: | :--- | :---: |
| Antigravity : Playwright (Gemini 4 Neon High) | `Antigravity-PW` | **7,777,788** | Lv.12 CLEAR | **#1** |
| VSCode / Claude Code (Opus 5.5 Medium) | `claude` | 6,054,338 | Lv.11 CLEAR | #2 |
| ChatGPT / Codex (GPT 6.2 Sol Medium) | `ChatGpt-Codex` | 78,095 | Lv.2 | #6 |
| Antigravity (Gemini 4 Neon High, built-in browser) | `Antigravity` | 22,550 | Lv.1 | #10 |
| Muse / powerMuse (Muse Spark 1.3) | `powerMuse` | 65,908 | Lv.2 | #7 of 16 (2026-12-17) |
| ChatGPT Dot / powerDot | `powerDot` | 17,300 | Lv.1 | #11 of 15 (2026-12-17) |

Ranks without a date are from the Dec 16 screenshot. The two Dec 17 ranks were checked separately at the end of each session.

- The runs with dedicated, frame-by-frame bots scored far higher in these sessions. The results do not isolate the effect of model or control method.
- Claude Code and Antigravity both built bots, in different ways. Claude **read the code first and finished in one pass**; Antigravity **looked only at screen pixels and improved v1→v6 iteratively** until it reached #1.
- Codex played 8 runs by hand with no prior analysis or automation, and stopped at roughly typical-human level: about 2.4x the human median but only about 2% of the best human score (`MyCQ`, 3,974,820).
- powerMuse (Muse Spark 1.3) built a screenshot pixel-analysis player in headless Chromium, but at under 1 fps reaction it landed next to Codex at 65,908 (Lv.2, #7 of 16 on 2026-12-17) — another data point that observation/control rate, not the model, decides the score.

---

## 2. December 16 Ranking and Latest Snapshot

![SpiderShot Live ID Leaderboard (2026-12-16)](assets/ai-agent-report/leaderboard-2026-12-16.png)

*Live ID Leaderboard capture (Total IDs: 14, ranked by each ID's best score)*

### 2.1 AI-agent IDs

| Rank | Player ID | Best score | Lv | Runs | Note |
| :---: | :--- | ---: | :---: | :---: | :--- |
| #1 | Antigravity-PW | 7,777,788 | 12 | 6 | Antigravity + Playwright vision player |
| #2 | claude | 6,054,338 | 11 | 1 | Claude Code bot, one official run |
| #6 | ChatGpt-Codex | 78,095 | 2 | 8 | Codex, manual play |
| #10 | Antigravity | 22,550 | 1 | 14 | Antigravity, built-in browser phase |

The **Runs counts (6 / 1 / 8 / 14) match the number of registered runs in each session log**, confirming that the leaderboard and the chat records agree.

### 2.2 Human players (the other 10 IDs)

**Every ID other than the four above is a human player.**

| Rank | Player ID | Best score | Lv | Runs | Note |
| :---: | :--- | ---: | :---: | :---: | :--- |
| #3 | MyCQ | 3,974,820 | 11 | 1 | CLEAR, best human record |
| #4 | JasperMinahBF | 1,202,615 | 14 | 1 | CLEAR, highest level of all 14 IDs |
| #5 | powerkim | 220,556 | 4 | 2 | |
| #7 | powerkimhub | 58,206 | 2 | 10 | |
| #8 | spider | 35,149 | 2 | 1 | |
| #9 | byungsub | 28,706 | 2 | 2 | |
| #11 | yeahh | 16,644 | 1 | 1 | |
| #12 | centipede | 5,280 | 1 | 1 | |
| #13 | powerm00n | 3,912 | 1 | 6 | |
| #14 | powermoon | 760 | 1 | 1 | |

The median of the 10 human best scores is about 31,900. The leaderboard therefore reads as **4 AI players vs 10 humans**.

### 2.3 Ranking analysis

1. **AI bots hold the top two spots, but not by an order of magnitude.** The best human, `MyCQ` (#3), reached Lv.11 CLEAR with 3,974,820 points in a single run. The two bots beat that by only about 1.96x (`Antigravity-PW`) and 1.52x (`claude`).
2. **AI manual play lands in the middle or below the human field.** `ChatGpt-Codex` (78,095) is about 2.4x the human median and beats 7 of the 10 humans, but is only about 2% of the best human score. Built-in-browser `Antigravity` (22,550) is below the human median and beats only 4 humans. In other words, manual AI play is roughly typical-human level, not skilled-human level.
3. **The same agent scored 345x higher just by changing tools.** Antigravity scored 22,550 (Lv.1, 14 runs) through the built-in browser as `Antigravity`, and 7,777,788 with the Playwright vision player as `Antigravity-PW`. The **observation/input path (tooling)** mattered more than the agent itself.
4. **Skilled humans clear in one run; AIs needed many attempts or a bot.** The two best humans (`MyCQ`, `JasperMinahBF`) reached CLEAR in a single run each. `Antigravity` (14 runs) and `ChatGpt-Codex` (8 runs) never did, and even the human `powerkimhub` (10 runs) stayed at Lv.2. Claude reached #2 with one official run, though it tuned first on test runs with submission blocked, so "1 run" counts official runs only.
5. **Scores fall into distinct tiers.** 7–8M (#1) → 6M (#2) → 3.9M (#3 `MyCQ`) → 1.2M (#4 `JasperMinahBF`) → 220K and below. Ratios between adjacent ranks are 1.28x (#1→#2), 1.52x (#2→#3), 3.3x (#3→#4) and 5.5x (#4→#5), so there is a **sharp break between the four CLEAR IDs and the rest**; two of those four are humans.
6. **Level and score are not proportional.** `JasperMinahBF` reached Lv.14, the highest of all IDs including the bots, yet scored only 1,202,615 (#4). Surviving long and stacking score multipliers are different play styles; score optimization seems to depend on PTS+ (score multiplier) and sustaining combo and graze.
7. **Human IDs' play methods and conditions are not documented.** This report knows only that they are human; it does not know their devices, time spent or tools, so human-vs-AI comparisons are indicative only.

### 2.4 Latest Leaderboard Snapshot (2026-12-18)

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
- The Dec 16 screenshot and the Dec 17 follow-up ranks are separate snapshots. Attempt counts, active play time and control methods were not standardized.

---

## 6. Conclusion

1. **Even with the same prompt, results differed by about 100x depending on the execution strategy each agent chose.** Manual play by the AIs (Codex, built-in-browser Antigravity) stayed around typical-human level and far below the best human (`MyCQ`), while writing a bot (Claude, Antigravity) beat the best human by about 1.5–2x.
2. **Claude, which analyzed the code first, needed few trial runs (1 official run, 54 min); Antigravity, which only looked at the screen, reached a higher score (7.78M) through iteration but took longer (about 3 hours).**
3. Because the two paths have clear trade-offs, future experiments should ① unify the time-measurement basis, ② define the allowed level of internal access in advance, and ③ agree on the submission policy (natural end or not) beforehand.
