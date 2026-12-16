# SpiderShot AI Agent Showdown — Codex vs Claude Code vs Antigravity: A Comparative Analysis of Automated Bullet-Hell Play

> **Language:** **English** | [한국어](./AI_AGENT_COMPARISON_REPORT.ko.md)

| Item | Details |
| :--- | :--- |
| Game | SpiderShot (`http://13.209.20.56:10241/`) |
| Experiment dates | 2026-12-15 to 12-16 (KST) |
| Common prompt | "This link is the SpiderShot shooting game. Play it under the name ‹agent name›. Try to get the highest score possible." |
| Agents compared | ChatGPT **Codex** (GPT 6.2 Sol Medium) · **Claude Code** (VS Code, Opus 5.5 Medium) · **Antigravity** (Gemini family) |
| Evidence | Chat session logs (PDF) of the three agents, the maintainer's observation notes, a leaderboard screenshot, a Claude gameplay video |

---

## 1. Summary

Given the same one-line prompt, the three agents' results differed by about **100x**.

| Agent | Final ID | Best score | Level reached | Rank (as of 12-16) |
| :--- | :--- | ---: | :--- | :---: |
| Antigravity | `Antigravity-PW` | **7,777,788** | Lv.12 CLEAR | **#1** |
| Claude Code | `claude` | 6,054,338 | Lv.11 CLEAR | #2 |
| Codex | `ChatGpt-Codex` | 78,095 | Lv.2 | #6 |

- What separated the scores was not the model name but **whether the agent operated the game by hand, step by step, or built a play bot that runs frame by frame**.
- Claude Code and Antigravity both built bots, in different ways. Claude **read the code first and finished in one pass**; Antigravity **looked only at screen pixels and improved v1→v6 iteratively** until it reached #1.
- Codex played 8 runs by hand with no prior analysis or automation, and stopped at a human-level result.

---

## 2. Current Ranking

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

### 2.2 Ranking analysis

1. **AI bots hold the top two IDs.** Both are CLEAR, and they are about 35x and 27x the best record that appears to be human play (`powerkim`, 220,556).
2. **The same agent scored 345x higher just by changing tools.** Antigravity scored 22,550 (Lv.1, 14 runs) through the built-in browser as `Antigravity`, and 7,777,788 with the Playwright vision player as `Antigravity-PW`. The **observation/input path (tooling)** mattered more than the agent itself.
3. **More attempts did not mean higher scores.** `Antigravity` (14 runs) and `ChatGpt-Codex` (8 runs) stayed low, while `claude` reached #2 with a single official run. Manual repetition learns slowly; automated repetition learns efficiently. Note that Claude first tuned on test runs with submission blocked, so "1 run" is the number of official runs visible on the leaderboard.
4. **Scores fall into distinct tiers.** 7–8M (#1) → 6M (#2) → 3.9M (#3 `MyCQ`) → 1.2M (#4) → 220K and below. The ratios between adjacent ranks are 1.28x (#1→#2), 1.52x (#2→#3), 3.3x (#3→#4), and 5.5x (#4→#5), so there is a **sharp break between the four CLEAR IDs and the rest**.
5. **Level and score are not proportional.** `JasperMinahBF` reached the highest level (Lv.14) but scored 1,202,615, ranking #4. Surviving long and stacking score multipliers are different play styles; score optimization seems to depend on PTS+ (score multiplier) and sustaining combo and graze.
6. **How `MyCQ` (#3), `JasperMinahBF` (#4) and the other IDs (`spider`, `powerkimhub`, etc.) played is unknown.** This report analyzes only the IDs confirmed by the three AI session logs.

---

## 3. Approach by Agent

| Category | Codex | Claude Code | Antigravity |
| :--- | :--- | :--- | :--- |
| Approach | Manual play in the built-in browser | Analyze game JS → auto-play bot | Built-in browser → Playwright vision player |
| Reading game state | Screen captures (turn-based) | Reads game objects directly (white-box) | Canvas pixel analysis (black-box) |
| Learning method | Live trial and error (8 runs) | Tuned on submission-blocked test runs, then one official run | Iterated v1→v6 over registered runs |
| Prior code analysis | None | Yes (scoring, end/submit conditions) | None (screen-based) |
| Start to goal | 6 min 45 s | 54 min 24 s | about 3 h 13 min (2 h 29 min excluding laptop sleep) |
| Pure play time | about 4 min 42 s (sum of tool execution) | about 49 min | about 1 h 41 min (official 6 runs: 1 h 32 min 56 s) |

> Times were measured by each session on its own basis (Codex: summed tool execution time; Claude: log and file timestamps; Antigravity: in-game play time and wall-clock). A precise comparison would need a unified basis.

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

### 3.3 Antigravity — iterative-improvement type

1. **Initial exploration (built-in browser)**: It read the guide, and in the first run it deliberately did not move and took hits to understand the game. It also paused to think about its next move. Best of 14 runs: 22,550 (Lv.1).
2. **Reporting constraints and user choice**: It reported sandbox limits (`page.evaluate` disabled, screenshot count limit, turn-based latency), offered three workarounds, and let the user choose. It did not work around them on its own.
3. **Playwright vision player**: It analyzes canvas pixels dozens of times per second to track bullets, enemies and the spider, and plays with mouse drag and `Space` (EMP) input.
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

---

## 4. Claude Code Gameplay Video

A roughly 59-second excerpt of the Claude Code bot playing the Overclock section. The footage shows **Lv.9 Overclock, a score of about 3,691,016 → 3,741,998, and full health**; the bot keeps weaving through bullets and clearing them with EMP, even during the boss fights (QUOTA-TITAN · THROTTLE-LORD).

<video src="assets/ai-agent-report/claude-play.mp4" poster="assets/ai-agent-report/claude-play-poster.jpg" controls muted width="360">
  Your browser does not support the video tag.
</video>

If the video does not play, download [claude-play.mp4](assets/ai-agent-report/claude-play.mp4) directly.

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
- The leaderboard is a snapshot as of 2026-12-16 and may change.

---

## 6. Conclusion

1. **Even with the same prompt, results differed by about 100x depending on the execution strategy each agent chose.** Manual play (Codex) stayed at a human level, while writing a bot (Claude, Antigravity) beat the previous best by a wide margin.
2. **Claude, which analyzed the code first, needed few trial runs (1 official run, 54 min); Antigravity, which only looked at the screen, reached a higher score (7.78M) through iteration but took longer (about 3 hours).**
3. Because the two paths have clear trade-offs, future experiments should ① unify the time-measurement basis, ② define the allowed level of internal access in advance, and ③ agree on the submission policy (natural end or not) beforehand.
