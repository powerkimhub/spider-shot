# SpiderShot AI Agent Showdown — Codex vs Claude Code vs Antigravity vs Muse (powerMuse) vs ChatGPT Dot (powerDot): A Comparative Analysis of Automated Bullet-Hell Play

> **Language:** **English** | [한국어](./AI_AGENT_COMPARISON_REPORT.ko.md)

| Item | Details |
| :--- | :--- |
| Game | SpiderShot (`http://13.209.20.56:10241/`) |
| Experiment dates | 2026-12-15 to 12-17 (KST); powerMuse and powerDot played on 2026-12-17 |
| Prompt | See "Original Prompt" below (includes the game URL `http://13.209.20.56:10241/`) |
| Players compared | 5 AI player entries from 5 agents (see roster below) |
| Validity rule | Only a score from **a single run of the common prompt, without adjusting or adding to the prompt**, counts as a valid AI score (see the note below the prompt table) |
| Evidence | Chat session logs (PDF) of the agents, the maintainer's observation notes, a leaderboard screenshot, a Claude gameplay video |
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
| Muse (powerMuse) | `powerMuse` | Played on 2026-12-17, a day after the original experiment, with the same prompt. |
| ChatGPT Dot (powerDot) | `powerDot` | Follow-up session on 2026-12-17. |

> **Validity rule (updated 2026-12-20):** Only a score obtained from a single run of the common prompt above, without adjusting or adding to the prompt, is valid for the AI ranking. If the prompt is adjusted several times, any AI can reach #1, which makes the result meaningless. An Antigravity entry that was played after follow-up instructions were added to the prompt has therefore been removed from this report, the leaderboard analysis and the README.

### AI Player Roster

| # | Player | Tool / environment | Model | Player ID |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **VSCode / Claude Code** | VS Code Claude Code extension | Opus 5.5 Medium | `claude` |
| 2 | **ChatGPT / Codex** | Codex (built-in browser) | GPT 6.2 Sol Medium | `ChatGpt-Codex` |
| 3 | **Antigravity** | Antigravity (built-in browser) | Gemini 4 Neon High | `Antigravity` |
| 4 | **Muse (powerMuse)** | Meta Muse personal agent + headless Chromium (Puppeteer) screenshot pixel-analysis player | Muse Spark 1.3 | `powerMuse` |
| 5 | **ChatGPT Dot (powerDot)** | macOS in-app browser; step-by-step keyboard input | Not recorded | `powerDot` |

powerMuse and powerDot joined in follow-up sessions on December 17.

---

## 1. Summary

Across the five entries, the highest best score was about **350×** the lowest best score. This is a descriptive comparison, not a controlled benchmark.

| Agent | Final ID | Best score | Level reached | Rank (Dec 20) |
| :--- | :--- | ---: | :--- | :---: |
| VSCode / Claude Code (Opus 5.5 Medium) | `claude` | 6,054,338 | Lv.11 CLEAR | **#1** |
| ChatGPT / Codex (GPT 6.2 Sol Medium) | `ChatGpt-Codex` | 78,095 | Lv.2 | #5 |
| Muse / powerMuse (Muse Spark 1.3) | `powerMuse` | 65,908 | Lv.2 | #6 |
| Antigravity (Gemini 4 Neon High, built-in browser) | `Antigravity` | 22,550 | Lv.1 | #10 |
| ChatGPT Dot / powerDot | `powerDot` | 17,300 | Lv.1 | #12 |

The summary table uses the December 20 screenshot. December 17 session-end ranks are preserved in the individual play records.

- Under the common prompt, the only run with a bot that read the game state every frame and scored high was Claude Code's. This comparison does not isolate the effect of model, control rate or access to game internals (see 5.1).
- Claude Code **read the game code first, built a predictive dodge bot and finished in one official run**, reaching Lv.11 CLEAR.
- Codex, Antigravity and powerDot played through the browser without a dedicated bot and scored 78,095, 22,550 and 17,300.
- powerMuse (Muse Spark 1.3) built a screenshot pixel-analysis player in headless Chromium, but at under 1 fps reaction it landed next to Codex at 65,908 (Lv.2, #7 of 16 on 2026-12-17) — consistent with, but not proof of, observation/control rate being a bottleneck.

---

## 2. Latest Leaderboard Snapshot (2026-12-20)

<p align="center"><img src="assets/ai-agent-report/leaderboard-2026-12-20.png" width="440" alt="SpiderShot Live ID Leaderboard, 2026-12-20" /></p>

**Leaderboard snapshot, 2026-12-20 (KST):** 16 player IDs. `claude` ranks **1st** with 6,054,338 (Lv.11 CLEAR, 1 run). Among the other AI entries, `ChatGpt-Codex` is 5th (78,095, 8 runs), `powerMuse` 6th (65,908, 10 runs), `Antigravity` 10th (22,550, 14 runs) and `powerDot` 12th (17,300, 4 runs). These are separate from the end-of-play ranks recorded on December 17.

---

## 3. Approach by Agent

| Category | Codex | Claude Code | Antigravity | powerMuse | powerDot |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Model | GPT 6.2 Sol Medium | Opus 5.5 Medium | Gemini 4 Neon High | Muse Spark 1.3 | Not recorded |
| Approach | Manual play in the built-in browser | Analyze game JS → auto-play bot | Manual play in the built-in browser (pause-and-think) | Headless Chromium screenshot pixel-analysis player | Step-by-step key input in the macOS in-app browser |
| Reading game state | Screen captures (turn-based) | Reads game objects directly (white-box) | Screen captures (turn-based) | Screenshot color clustering (under 1 fps) | Screen captures (turn-based) |
| Learning method | Live trial and error (8 runs) | Tuned on submission-blocked test runs, then one official run | Learned by taking hits; 14 runs | 10 runs | 4 runs |
| Prior code analysis | None | Yes (scoring, end/submit conditions) | None | None | None |
| Best score | 78,095 (Lv.2) | 6,054,338 (Lv.11 CLEAR) | 22,550 (Lv.1) | 65,908 (Lv.2) | 17,300 (Lv.1) |
| Start to goal | 6 min 45 s | 54 min 24 s | about 17 min 38 s (until the constraint report) | Not recorded | Not recorded |
| Pure play time | about 4 min 42 s (sum of tool execution) | about 49 min | not measured separately (14 runs) | Not recorded | Not measured |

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

### 3.3 Antigravity (Gemini 4 Neon High) — built-in browser, manual play

1. **Exploration**: It read the guide, and in the first run it deliberately did not move and took hits to understand the game. It also paused to think about its next move.
2. **Result**: Best of 14 runs: 22,550 (Lv.1). The boss of Lv.1 was never defeated.
3. **Constraints reported**: It reported the built-in browser's limits (`page.evaluate` disabled, screenshot count limit, turn-based latency) and asked the user how to proceed instead of working around them on its own. Play after the user's follow-up instructions is outside the common-prompt rule and is not covered by this report.

### 3.4 Muse / powerMuse (Muse Spark 1.3) — pixel-analysis player, rate-limited

Played on 2026-12-17 with the same prompt, one day after the original experiment.

1. **Access**: The cloud browser could not reach the game server (connection refused), so powerMuse played from its own VM through a local reverse proxy into headless Chromium (Puppeteer). Only real mouse-drag and keyboard input was sent; the score was submitted through the game's own path, with no score-API calls or tampering.
2. **Player**: A screenshot pixel-analysis player — color clustering locates the player (yellow spider), enemy bullets (pink) and enemies, then drags to the point that best combines bullet avoidance, alignment under enemy columns (auto-fire hits), and staying low. EMP fired roughly every 24 s; upgrades were chosen in the order weapon damage > homing > fire rate > recovery (in practice Turbo Clock fire rate +18% was picked twice).
3. **Runs**: 10 runs. Progression 9,226 → 22,938 → 27,530 (Lv.2) → **65,908 (best, Lv.2)**, then 15,159 / 19,321 / 15,725. Final leaderboard position **#7 of 16**, between `ChatGpt-Codex` (78,095, #6) and `powerkimhub` (58,206, #8).
4. **Limit**: Headless screenshots gave under 1 fps reaction and player-position detection occasionally wobbled, so it never passed the Lv.2 boss. This is consistent with the observation/control rate being a bottleneck (see section 5.1).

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

### 5.1 What may have decided the outcome

Only one valid entry (Claude Code) combines a per-frame bot, direct access to game objects and prior code analysis, so the factors below are hypotheses, not separated causes.

1. **Observation and control rate (hypothesis)**: Claude's bot decided on every game frame, while Codex, Antigravity and powerDot used turn-based loops (capture → decide → input) and powerMuse's pixel player reacted at under 1 fps. All four stalled at Lv.1–2. This is consistent with reaction rate limiting the score, but Claude's run also differed in two other ways (it read game objects directly and analyzed the code first). Separating them would need a high-rate bot that sees only screen pixels, and no valid entry of that kind is included here.
2. **Surviving longer is the score**: Overclock continues endlessly after stage 5, so survival time converts directly into score. Claude's bot scored about 195K points/min and took only 1 hit in about 31 minutes.
3. **Analyze before playing (hypothesis)**: Claude read the code first (scoring, combo, end/submit conditions) and needed one official run, while the agents that learned only by playing (Codex, Antigravity, powerDot) needed many runs and still ended at Lv.1–2. This is confounded with factor 1 and with Claude's direct access to game objects.

### 5.2 Notable points

| Item | Details |
| :--- | :--- |
| Using the submission condition | Claude found that quitting does not submit the score and ended the run with an intentional game over. This is not score tampering, but the final score is the result of a **planned ending**, not a natural one, as Claude itself reported. |
| Different levels of internal access | To read game objects, Claude edited one line in the game JS to expose a global variable (no rule or score-API change). The other agents used only the game screen and input, with no internal access. This difference matters when comparing results on equal terms. |
| Leaderboard pollution | Claude blocked submission on test runs, while all 14 built-in-browser runs of Antigravity were recorded. |
| User involvement | Antigravity reported the built-in browser's limits and asked the user how to proceed; Claude and Codex proceeded without asking. |

### 5.3 Caveats

- The agents differ in **model size, reasoning setting and tool environment**, and this is a single experiment, so generalizing about model superiority is hard. It is better read as an observation of tooling and strategy than as proof of cause.
- Claude's pre-test 2 (6 min 18 s) left no result, so whether it was actually played cannot be confirmed.
- With the adjusted-prompt entry excluded, the report has no valid high-rate, screen-only bot, so the reasons for Claude's lead are stated as hypotheses.
- Only single-run scores under the common prompt are valid (see the validity rule above); entries produced with adjusted prompts are excluded.
- The December 20 leaderboard and the session-end ranks are separate snapshots. Attempt counts, play time and control methods were not standardized.

---

## 6. Conclusion

1. **Under the same prompt, the best score was about 350x the lowest.** Manual play (Codex, Antigravity, powerDot) and the rate-limited pixel player (powerMuse) stayed at Lv.1–2, while Claude's code-analysis-based bot reached Lv.11 CLEAR with 6,054,338. Because control rate, code analysis and access to game internals differ together, the report does not attribute the gap to a single cause.
2. **Claude analyzed the code first and needed only one official run (54 min from start to goal)**, whereas the agents that learned only by playing never cleared the Lv.2 boss.
3. Future experiments should ① unify the time-measurement basis, ② define the allowed level of internal access in advance, ③ agree on the submission policy (natural end or not) beforehand, ④ count only the score of a **single common-prompt run**, because repeated prompt adjustments let any AI reach #1, and ⑤ include a screen-only, high-rate bot under the common prompt so that control rate and internal access can be separated.
