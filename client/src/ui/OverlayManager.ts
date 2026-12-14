import {
  fetchLeaderboard,
  LeaderboardResponse,
  RankedEntry,
  ScoreSubmitResponse,
  validatePlayerId,
} from '../api/leaderboard';
import { STORAGE_KEYS } from '../config/constants';
import { getEvolutionForLevel, SPIDER_EVOLUTIONS } from '../config/evolutions';
import { UpgradeCard } from '../config/upgrades';
import {
  getLanguage,
  LANGUAGE_OPTIONS,
  LanguageCode,
  setLanguage,
  t,
} from '../i18n/translations';
import { LevelClearBonus } from '../systems/ScoreSystem';
import { presenceClient } from '../systems/PresenceClient';
import { soundEngine } from '../systems/SoundEngine';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatScore(score: number): string {
  return score.toLocaleString('en-US');
}

function renderLanguageSelectHtml(selectId: string): string {
  const active = getLanguage();
  const options = LANGUAGE_OPTIONS.map(
    (opt) =>
      `<option value="${opt.code}"${opt.code === active ? ' selected' : ''}>${escapeHtml(opt.nativeLabel)}</option>`
  ).join('');
  return `
    <div class="lang-bar">
      <label for="${selectId}" class="lang-label">🌐 Lang</label>
      <select id="${selectId}" class="lang-select" aria-label="Language">
        ${options}
      </select>
    </div>
  `;
}

export interface RunSummary {
  playerId: string;
  score: number;
  levelReached: number;
  spiderLevel: number;
  cleared: boolean;
  maxCombo: number;
  grazeCount: number;
  kills: number;
  durationSec: number;
}

export interface DemoKeyState {
  up: boolean;
  down: boolean;
  left: boolean;
  right: boolean;
  space: boolean;
}

class OverlayManager {
  private demoKeyEls: {
    up: HTMLElement | null;
    down: HTMLElement | null;
    left: HTMLElement | null;
    right: HTMLElement | null;
    space: HTMLElement | null;
  } | null = null;
  private lastDemoKeys: DemoKeyState = {
    up: false,
    down: false,
    left: false,
    right: false,
    space: false,
  };

  private get root(): HTMLElement {
    const el = document.getElementById('ui-overlay');
    if (!el) {
      throw new Error('Missing #ui-overlay element');
    }
    return el;
  }

  public clear(): void {
    this.demoKeyEls = null;
    this.lastDemoKeys = { up: false, down: false, left: false, right: false, space: false };
    this.root.innerHTML = '';
  }

  public getSavedPlayerId(): string {
    try {
      return localStorage.getItem(STORAGE_KEYS.playerId) || '';
    } catch {
      return '';
    }
  }

  public savePlayerId(id: string): void {
    try {
      localStorage.setItem(STORAGE_KEYS.playerId, id);
    } catch {
      // Ignore storage errors.
    }
  }

  public showTitleMenu(
    callbacks: {
      onStart: (playerId: string) => void;
      onOpenDemo: (draftPlayerId: string) => void;
      onOpenLeaderboard: (currentPlayerId: string) => void;
    },
    draftInputId?: string
  ): void {
    const tr = t();
    const initialId = draftInputId !== undefined ? draftInputId : this.getSavedPlayerId();
    const mutedLabel = soundEngine.isMuted() ? tr.soundOff : tr.soundOn;

    const evoHtml = SPIDER_EVOLUTIONS.map((evo) => {
      const evoName = tr.evolutions[evo.level]?.name || evo.koreanName;
      const lvLabel = evo.level >= 6 ? 'Lv.6+' : `Lv.${evo.level}`;
      return `
        <div class="evo-chip" title="${escapeHtml(evoName)}">
          <img src="${evo.spriteUrl}" alt="${lvLabel}" />
          <span style="color:${evo.accentHex};font-weight:800;">${lvLabel}</span>
        </div>
      `;
    }).join('');

    this.root.innerHTML = `
      <div class="overlay-card" role="dialog" aria-label="SpiderShot Title Menu">
        ${renderLanguageSelectHtml('lang-select-title')}
        <h1 class="overlay-title">SpiderShot</h1>
        <p class="overlay-subtitle">${escapeHtml(tr.subtitle)}</p>

        <div class="evo-strip" aria-label="CB-Spider Evolution Lineup">
          ${evoHtml}
        </div>

        <div class="id-input-group">
          <label for="player-id-input">${escapeHtml(tr.playerIdLabel)}</label>
          <input
            id="player-id-input"
            class="id-input"
            type="text"
            maxlength="16"
            autocomplete="off"
            autocorrect="off"
            autocapitalize="off"
            spellcheck="false"
            placeholder="${escapeHtml(tr.playerIdPlaceholder)}"
            value="${escapeHtml(initialId)}"
          />
          <div id="id-error" class="error-text"></div>
        </div>

        <div class="btn-row">
          <button id="btn-start-mission" class="btn btn-primary" type="button">${escapeHtml(tr.btnStart)}</button>
        </div>
        <div class="btn-row">
          <button id="btn-start-demo" class="btn btn-demo" type="button">${escapeHtml(tr.btnDemo)}</button>
        </div>
        <div class="btn-row">
          <button id="btn-open-ranking" class="btn btn-secondary" type="button">${escapeHtml(tr.btnRanking)}</button>
          <button id="btn-toggle-sound" class="btn btn-ghost" type="button">${escapeHtml(mutedLabel)}</button>
        </div>

        <div id="mini-ranking-box" style="margin-top:12px;">
          <div style="font-size:11px;color:#7dd3fc;font-weight:700;">${escapeHtml(tr.liveTop3)}</div>
          <div id="mini-ranking-body" style="font-size:12px;color:#94a3b8;margin-top:4px;">${escapeHtml(tr.loadingRanking)}</div>
        </div>

        <div class="controls-box">
          <div>${tr.controlsPc}</div>
          <div>${tr.controlsMobile}</div>
        </div>

        <div class="credit-footer">
          ${escapeHtml(tr.creditPrefix)}
          <a href="https://github.com/powerkimhub/spider-shot" target="_blank" rel="noopener noreferrer">
            SpiderShot GitHub ↗
          </a>
        </div>
      </div>
    `;

    const langSelect = document.getElementById('lang-select-title') as HTMLSelectElement;
    const inputEl = document.getElementById('player-id-input') as HTMLInputElement;
    const errorEl = document.getElementById('id-error') as HTMLElement;
    const startBtn = document.getElementById('btn-start-mission') as HTMLButtonElement;
    const demoBtn = document.getElementById('btn-start-demo') as HTMLButtonElement;
    const rankBtn = document.getElementById('btn-open-ranking') as HTMLButtonElement;
    const soundBtn = document.getElementById('btn-toggle-sound') as HTMLButtonElement;

    langSelect.addEventListener('change', () => {
      const nextLang = langSelect.value as LanguageCode;
      setLanguage(nextLang);
      presenceClient.notifyLanguageChange();
      soundEngine.unlock();
      soundEngine.playUiClick();
      this.showTitleMenu(callbacks, inputEl.value);
    });

    const tryStart = () => {
      soundEngine.unlock();
      const err = validatePlayerId(inputEl.value);
      if (err) {
        errorEl.textContent = err;
        inputEl.focus();
        return;
      }
      const cleanId = inputEl.value.trim();
      this.savePlayerId(cleanId);
      soundEngine.playUiClick();
      this.clear();
      callbacks.onStart(cleanId);
    };

    startBtn.addEventListener('click', tryStart);
    demoBtn.addEventListener('click', () => {
      soundEngine.unlock();
      soundEngine.playUiClick();
      const cleanId = inputEl.value.trim();
      if (cleanId && !validatePlayerId(cleanId)) {
        this.savePlayerId(cleanId);
      }
      callbacks.onOpenDemo(cleanId || this.getSavedPlayerId());
    });
    inputEl.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter') {
        tryStart();
      }
    });

    rankBtn.addEventListener('click', () => {
      soundEngine.unlock();
      soundEngine.playUiClick();
      const cleanId = inputEl.value.trim();
      if (cleanId && !validatePlayerId(cleanId)) {
        this.savePlayerId(cleanId);
      }
      callbacks.onOpenLeaderboard(cleanId || this.getSavedPlayerId());
    });

    soundBtn.addEventListener('click', () => {
      const muted = soundEngine.toggleMute();
      const curTr = t();
      soundBtn.textContent = muted ? curTr.soundOff : curTr.soundOn;
      if (!muted) {
        soundEngine.unlock();
        soundEngine.playUiClick();
      }
    });

    void this.populateMiniRanking(initialId);
  }

  private async populateMiniRanking(playerId: string): Promise<void> {
    const body = document.getElementById('mini-ranking-body');
    if (!body) return;
    try {
      const data = await fetchLeaderboard(3, playerId);
      if (!document.getElementById('mini-ranking-body')) return;
      const tr = t();
      if (data.entries.length === 0) {
        body.innerHTML = `<span style="color:#94a3b8;">${escapeHtml(tr.noRankingYet)}</span>`;
        return;
      }
      body.innerHTML = data.entries
        .map((e) => {
          const evo = getEvolutionForLevel(e.spiderLevel);
          return `
            <div style="display:flex;align-items:center;justify-content:space-between;padding:4px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
              <span style="display:flex;align-items:center;gap:6px;">
                <span class="rank-badge rank-${e.rank}">#${e.rank}</span>
                <img class="spider-mini" src="${evo.spriteUrl}" alt="Lv.${e.spiderLevel}" />
                <strong style="color:#f8fafc;">${escapeHtml(e.playerId)}</strong>
              </span>
              <span style="color:#fde047;font-weight:800;">${formatScore(e.bestScore)}</span>
            </div>
          `;
        })
        .join('');
    } catch (err) {
      if (!document.getElementById('mini-ranking-body')) return;
      const tr = t();
      const msg = err instanceof Error ? err.message : tr.serverConnectFail;
      body.innerHTML = `<span style="color:#fb7185;">${escapeHtml(msg)}</span>`;
    }
  }

  public showLeaderboardModal(
    currentPlayerId: string,
    onClose: () => void
  ): void {
    const tr = t();
    this.root.innerHTML = `
      <div class="overlay-card" role="dialog" aria-label="Leaderboard">
        <h2 class="overlay-title">${escapeHtml(tr.lbTitle)}</h2>
        <p class="overlay-subtitle">${escapeHtml(tr.lbSubtitle)}</p>
        <div id="lb-status" style="text-align:center;color:#94a3b8;font-size:13px;padding:16px 0;">
          ${escapeHtml(tr.lbLoading)}
        </div>
        <div id="lb-content"></div>
        <div class="btn-row">
          <button id="btn-lb-refresh" class="btn btn-secondary" type="button">${escapeHtml(tr.btnRefresh)}</button>
          <button id="btn-lb-close" class="btn btn-primary" type="button">${escapeHtml(tr.btnClose)}</button>
        </div>
      </div>
    `;

    const load = async () => {
      const curTr = t();
      const statusEl = document.getElementById('lb-status');
      const contentEl = document.getElementById('lb-content');
      if (!statusEl || !contentEl) return;
      statusEl.style.display = 'block';
      statusEl.style.color = '#94a3b8';
      statusEl.textContent = curTr.lbLoading;
      contentEl.innerHTML = '';

      try {
        const res: LeaderboardResponse = await fetchLeaderboard(50, currentPlayerId);
        if (!document.getElementById('lb-content')) return;
        statusEl.style.display = 'none';
        contentEl.innerHTML = this.renderLeaderboardTable(res, currentPlayerId);
      } catch (err) {
        if (!document.getElementById('lb-status')) return;
        statusEl.style.color = '#fb7185';
        statusEl.textContent =
          err instanceof Error ? err.message : curTr.lbServerError;
      }
    };

    document.getElementById('btn-lb-refresh')?.addEventListener('click', () => {
      soundEngine.playUiClick();
      void load();
    });
    document.getElementById('btn-lb-close')?.addEventListener('click', () => {
      soundEngine.playUiClick();
      this.clear();
      onClose();
    });

    void load();
  }

  private renderLeaderboardTable(
    res: LeaderboardResponse,
    currentPlayerId: string
  ): string {
    const tr = t();
    const myKey = currentPlayerId.trim().toLowerCase();

    const mySummary = res.playerEntry
      ? `
        <div style="margin-bottom:10px;padding:8px 10px;border-radius:10px;background:rgba(250,204,21,0.14);border:1px solid rgba(250,204,21,0.4);font-size:12px;display:flex;justify-content:space-between;align-items:center;">
          <span>${escapeHtml(tr.lbMyRank)} (<strong>${escapeHtml(res.playerEntry.playerId)}</strong>)</span>
          <strong style="color:#fde047;">#${res.playerEntry.rank} / ${res.totalPlayers} · ${formatScore(res.playerEntry.bestScore)} ${escapeHtml(tr.lbScoreUnit)}</strong>
        </div>
      `
      : '';

    if (res.entries.length === 0) {
      return `${mySummary}<div style="text-align:center;color:#94a3b8;padding:18px 0;font-size:13px;">${escapeHtml(tr.lbEmpty)}</div>`;
    }

    const rows = res.entries
      .map((entry: RankedEntry) => {
        const isMe = myKey !== '' && entry.playerId.toLowerCase() === myKey;
        const evo = getEvolutionForLevel(entry.spiderLevel);
        const rankCls = entry.rank <= 3 ? `rank-${entry.rank}` : '';
        const clearTag = entry.cleared ? `<span class="clear-pill">CLEAR</span>` : '';
        return `
          <tr class="${isMe ? 'rank-row-me' : ''}">
            <td><span class="rank-badge ${rankCls}">#${entry.rank}</span></td>
            <td>
              <img class="spider-mini" src="${evo.spriteUrl}" alt="Lv.${entry.spiderLevel}" />
              <strong>${escapeHtml(entry.playerId)}</strong>${clearTag}
            </td>
            <td style="text-align:right;color:#fde047;font-weight:800;">${formatScore(entry.bestScore)}</td>
            <td style="text-align:center;color:#7dd3fc;">Lv.${entry.maxLevel}</td>
            <td style="text-align:center;color:#94a3b8;">${entry.plays}</td>
          </tr>
        `;
      })
      .join('');

    return `
      ${mySummary}
      <div style="font-size:11px;color:#94a3b8;margin-bottom:4px;">${escapeHtml(tr.lbTotalIds(res.totalPlayers, res.entries.length))}</div>
      <table class="rank-table">
        <thead>
          <tr>
            <th style="width:44px;">${escapeHtml(tr.lbColRank)}</th>
            <th>${escapeHtml(tr.lbColPlayer)}</th>
            <th style="text-align:right;">${escapeHtml(tr.lbColScore)}</th>
            <th style="text-align:center;">${escapeHtml(tr.lbColLevel)}</th>
            <th style="text-align:center;">${escapeHtml(tr.lbColPlays)}</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    `;
  }

  public showEvolutionDraft(params: {
    clearedLevel: number;
    nextLevel: number;
    bonus: LevelClearBonus;
    choices: UpgradeCard[];
    isCampaignVictory: boolean;
    onSelectUpgrade: (card: UpgradeCard) => void;
    onFinishCampaign?: () => void;
  }): void {
    const tr = t();
    const prevEvo = getEvolutionForLevel(params.clearedLevel);
    const nextEvo = getEvolutionForLevel(params.nextLevel);
    const nextEvoText = tr.evolutions[nextEvo.level] || {
      name: nextEvo.koreanName,
      desc: nextEvo.description,
    };
    const evolvedVisual = nextEvo.level > prevEvo.level;

    const evolutionBanner = evolvedVisual
      ? `
        <div style="display:flex;align-items:center;justify-content:center;gap:14px;margin:12px 0;padding:12px;border-radius:14px;background:rgba(15,23,42,0.85);border:1.5px solid ${nextEvo.accentHex};">
          <div style="text-align:center;">
            <img src="${prevEvo.spriteUrl}" alt="Lv.${prevEvo.level}" style="width:58px;height:58px;opacity:0.75;" />
            <div style="font-size:10px;color:#94a3b8;">Lv.${prevEvo.level}</div>
          </div>
          <div style="font-size:24px;color:#fde047;font-weight:900;">➔</div>
          <div style="text-align:center;">
            <img src="${nextEvo.spriteUrl}" alt="Lv.${nextEvo.level}" style="width:76px;height:76px;filter:drop-shadow(0 0 12px ${nextEvo.accentHex});" />
            <div style="font-size:11px;color:${nextEvo.accentHex};font-weight:800;">Lv.${nextEvo.level} ${escapeHtml(nextEvoText.name)}</div>
          </div>
        </div>
        <div style="text-align:center;font-size:12px;color:#e0f2fe;margin-bottom:12px;">
          <strong style="color:${nextEvo.accentHex};">NEW WEAPON:</strong> ${escapeHtml(nextEvo.weaponName)}<br/>
          <span style="color:#94a3b8;font-size:11px;">${escapeHtml(nextEvoText.desc)}</span>
        </div>
      `
      : `
        <div style="text-align:center;margin:12px 0;padding:12px;border-radius:14px;background:rgba(244,114,182,0.14);border:1.5px solid ${nextEvo.accentHex};">
          <img src="${nextEvo.spriteUrl}" alt="Overclock Sovereign" style="width:72px;height:72px;filter:drop-shadow(0 0 14px ${nextEvo.accentHex});" />
          <div style="font-size:13px;color:${nextEvo.accentHex};font-weight:800;margin-top:4px;">${escapeHtml(tr.overclockReadyTitle(params.nextLevel))}</div>
          <div style="font-size:11px;color:#cbd5e1;">${escapeHtml(tr.overclockReadyDesc)}</div>
        </div>
      `;

    const cardsHtml = params.choices
      .map((card, idx) => {
        const cardText = tr.upgrades[card.id] || { title: card.koreanTitle, desc: card.description };
        return `
          <button
            type="button"
            class="upgrade-pick-btn"
            data-card-index="${idx}"
            style="width:100%;text-align:left;padding:11px 12px;margin-bottom:8px;border-radius:12px;background:rgba(15,23,42,0.92);border:1.5px solid ${card.accentHex};color:#f8fafc;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:10px;"
          >
            <div>
              <div style="font-size:13px;font-weight:800;color:${card.accentHex};">${escapeHtml(cardText.title)} <span style="font-size:10px;opacity:0.8;">(${escapeHtml(card.title)})</span></div>
              <div style="font-size:11px;color:#cbd5e1;margin-top:2px;">${escapeHtml(cardText.desc)}</div>
            </div>
            <span style="padding:4px 8px;border-radius:8px;background:${card.accentHex};color:#090d16;font-size:11px;font-weight:900;white-space:nowrap;">${escapeHtml(card.badge)}</span>
          </button>
        `;
      })
      .join('');

    const campaignFinishBtn = params.isCampaignVictory
      ? `
        <div class="btn-row" style="margin-top:8px;">
          <button id="btn-finish-campaign" class="btn btn-secondary" type="button">${escapeHtml(tr.btnFinishCampaign)}</button>
        </div>
      `
      : '';

    this.root.innerHTML = `
      <div class="overlay-card" role="dialog" aria-label="CB-Spider Evolution">
        <h2 class="overlay-title">${escapeHtml(params.isCampaignVictory ? tr.missionCompleteTitle : tr.levelClearTitle(params.clearedLevel))}</h2>
        <p class="overlay-subtitle">${escapeHtml(evolvedVisual ? tr.evolvedSubtitle : tr.overclockSubtitle)}</p>

        <div style="display:flex;justify-content:space-around;font-size:11px;background:rgba(15,23,42,0.6);padding:8px;border-radius:10px;margin-bottom:8px;">
          <span>${escapeHtml(tr.bonusClear)} <strong style="color:#fde047;">+${formatScore(params.bonus.baseClear)}</strong></span>
          <span>${escapeHtml(tr.bonusNoHit)} <strong style="color:#4ade80;">+${formatScore(params.bonus.noHitBonus)}</strong></span>
          <span>${escapeHtml(tr.bonusTime)} <strong style="color:#38bdf8;">+${formatScore(params.bonus.timeBonus)}</strong></span>
        </div>

        ${evolutionBanner}

        <div style="font-size:12px;font-weight:800;color:#7dd3fc;margin-bottom:6px;">
          ${escapeHtml(tr.pickUpgradePrompt(params.nextLevel))}
        </div>
        ${cardsHtml}
        ${campaignFinishBtn}
      </div>
    `;

    this.root.querySelectorAll<HTMLButtonElement>('.upgrade-pick-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.cardIndex);
        const picked = params.choices[idx];
        if (!picked) return;
        soundEngine.playUiClick();
        this.clear();
        params.onSelectUpgrade(picked);
      });
    });

    if (params.isCampaignVictory && params.onFinishCampaign) {
      document.getElementById('btn-finish-campaign')?.addEventListener('click', () => {
        soundEngine.playUiClick();
        this.clear();
        params.onFinishCampaign?.();
      });
    }
  }

  public showPauseMenu(callbacks: {
    onResume: () => void;
    onQuitToTitle: () => void;
    onLanguageChanged?: () => void;
  }): void {
    const tr = t();
    const mutedLabel = soundEngine.isMuted() ? tr.soundOff : tr.soundOn;
    this.root.innerHTML = `
      <div class="overlay-card" role="dialog" aria-label="Game Paused">
        ${renderLanguageSelectHtml('lang-select-pause')}
        <h2 class="overlay-title">${escapeHtml(tr.pauseTitle)}</h2>
        <p class="overlay-subtitle">${escapeHtml(tr.pauseSubtitle)}</p>
        <div class="btn-row">
          <button id="btn-resume" class="btn btn-primary" type="button">${escapeHtml(tr.btnResume)}</button>
        </div>
        <div class="btn-row">
          <button id="btn-pause-sound" class="btn btn-secondary" type="button">${escapeHtml(mutedLabel)}</button>
          <button id="btn-quit-title" class="btn btn-ghost" type="button">${escapeHtml(tr.btnToTitle)}</button>
        </div>
      </div>
    `;

    const langSelect = document.getElementById('lang-select-pause') as HTMLSelectElement;
    langSelect.addEventListener('change', () => {
      setLanguage(langSelect.value as LanguageCode);
      presenceClient.notifyLanguageChange();
      soundEngine.playUiClick();
      callbacks.onLanguageChanged?.();
      this.showPauseMenu(callbacks);
    });

    document.getElementById('btn-resume')?.addEventListener('click', () => {
      soundEngine.playUiClick();
      this.clear();
      callbacks.onResume();
    });
    const soundBtn = document.getElementById('btn-pause-sound');
    soundBtn?.addEventListener('click', () => {
      const muted = soundEngine.toggleMute();
      const curTr = t();
      soundBtn.textContent = muted ? curTr.soundOff : curTr.soundOn;
    });
    document.getElementById('btn-quit-title')?.addEventListener('click', () => {
      soundEngine.playUiClick();
      this.clear();
      callbacks.onQuitToTitle();
    });
  }

  public showGameOverModal(
    summary: RunSummary,
    submitPromise: Promise<ScoreSubmitResponse>,
    callbacks: {
      onRetry: () => void;
      onOpenLeaderboard: () => void;
      onTitle: () => void;
    }
  ): void {
    const tr = t();
    const evo = getEvolutionForLevel(summary.spiderLevel);
    const evoName = tr.evolutions[evo.level]?.name || evo.koreanName;

    this.root.innerHTML = `
      <div class="overlay-card" role="dialog" aria-label="Mission Result">
        <h2 class="overlay-title">${escapeHtml(summary.cleared ? tr.victoryTitle : tr.gameOverTitle)}</h2>
        <p class="overlay-subtitle">${escapeHtml(tr.resultPlayerId)} <strong style="color:#f8fafc;">${escapeHtml(summary.playerId)}</strong></p>

        <div style="display:flex;align-items:center;justify-content:center;gap:14px;margin:10px 0;">
          <img src="${evo.spriteUrl}" alt="Final Spider" style="width:68px;height:68px;filter:drop-shadow(0 0 10px ${evo.accentHex});" />
          <div>
            <div style="font-size:11px;color:#94a3b8;">${escapeHtml(tr.resultFinalEvo)}</div>
            <div style="font-size:15px;font-weight:800;color:${evo.accentHex};">Lv.${evo.level} ${escapeHtml(evoName)}</div>
            <div style="font-size:26px;font-weight:900;color:#fde047;">${formatScore(summary.score)} ${escapeHtml(tr.lbScoreUnit)}</div>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;text-align:center;background:rgba(15,23,42,0.72);padding:10px;border-radius:12px;font-size:11px;margin-bottom:12px;">
          <div>${escapeHtml(tr.statMaxLevel)}<br/><strong style="font-size:14px;color:#7dd3fc;">Lv.${summary.levelReached}</strong></div>
          <div>${escapeHtml(tr.statMaxCombo)}<br/><strong style="font-size:14px;color:#facc15;">${summary.maxCombo}</strong></div>
          <div>${escapeHtml(tr.statGraze)}<br/><strong style="font-size:14px;color:#4ade80;">${summary.grazeCount}</strong></div>
        </div>

        <div id="rank-submit-status" style="padding:10px;border-radius:10px;background:rgba(30,58,138,0.35);border:1px solid rgba(56,189,248,0.35);text-align:center;font-size:12px;color:#e0f2fe;">
          ${escapeHtml(tr.submittingRank)}
        </div>

        <div class="btn-row">
          <button id="btn-retry" class="btn btn-primary" type="button">${escapeHtml(tr.btnRetry)}</button>
          <button id="btn-view-lb" class="btn btn-secondary" type="button">${escapeHtml(tr.btnFullRanking)}</button>
        </div>
        <div class="btn-row">
          <button id="btn-back-title" class="btn btn-ghost" type="button">${escapeHtml(tr.btnChangeId)}</button>
        </div>
      </div>
    `;

    document.getElementById('btn-retry')?.addEventListener('click', () => {
      soundEngine.playUiClick();
      this.clear();
      callbacks.onRetry();
    });
    document.getElementById('btn-view-lb')?.addEventListener('click', () => {
      soundEngine.playUiClick();
      callbacks.onOpenLeaderboard();
    });
    document.getElementById('btn-back-title')?.addEventListener('click', () => {
      soundEngine.playUiClick();
      this.clear();
      callbacks.onTitle();
    });

    submitPromise
      .then((res) => {
        const curTr = t();
        const box = document.getElementById('rank-submit-status');
        if (!box) return;
        const badge = res.isNewRecord
          ? `<span style="color:#fde047;font-weight:900;">${escapeHtml(curTr.newPersonalBest)}</span><br/>`
          : `<span style="color:#94a3b8;">${escapeHtml(curTr.keptPersonalBest(formatScore(res.entry.bestScore)))}</span><br/>`;
        const deltaText =
          res.rankDelta > 0
            ? ` <span style="color:#4ade80;font-weight:800;">${escapeHtml(curTr.rankClimbed(res.rankDelta))}</span>`
            : '';
        box.innerHTML = `${badge}${curTr.currentRankLine(res.entry.rank, res.totalPlayers)}${deltaText}`;
      })
      .catch((err) => {
        const curTr = t();
        const box = document.getElementById('rank-submit-status');
        if (!box) return;
        box.style.borderColor = 'rgba(251,113,133,0.6)';
        box.style.color = '#fda4af';
        const msg = err instanceof Error ? err.message : curTr.serverConnectFail;
        box.textContent = curTr.rankSubmitFail(msg);
      });
  }

  public showDemoIntroBriefing(callbacks: {
    onStartAutoPlay: () => void;
    onCancel: () => void;
  }): void {
    const tr = t();
    let slideIndex = 0;

    const evoStripHtml = SPIDER_EVOLUTIONS.map((evo) => {
      const lvLabel = evo.level >= 6 ? 'Lv.6+' : `Lv.${evo.level}`;
      return `
        <div class="evo-chip">
          <img src="${evo.spriteUrl}" alt="${lvLabel}" />
          <span style="color:${evo.accentHex};font-weight:800;">${lvLabel}</span>
        </div>
      `;
    }).join('');

    const slides = [
      {
        title: tr.demoSlide1Title,
        desc: tr.demoSlide1Desc,
        visual: `
          <div style="display:flex;align-items:center;justify-content:center;gap:18px;padding:12px 0;">
            <img src="./assets/sprites/spider-lv1.svg" alt="CB-Spider" style="width:76px;height:76px;filter:drop-shadow(0 0 12px #facc15);" />
            <span style="font-size:22px;color:#fb7185;font-weight:900;">VS</span>
            <img src="./assets/sprites/boss-singularity.svg" alt="MONOLITH-ZERO" style="width:94px;height:68px;filter:drop-shadow(0 0 12px #f43f5e);" />
          </div>
        `,
      },
      {
        title: tr.demoSlide2Title,
        desc: tr.demoSlide2Desc,
        visual: `<div class="evo-strip" style="margin:6px 0;">${evoStripHtml}</div>`,
      },
      {
        title: tr.demoSlide3Title,
        desc: tr.demoSlide3Desc,
        visual: `
          <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin:8px 0;font-size:11px;font-weight:800;text-align:center;">
            <div style="padding:10px 8px;border-radius:10px;background:rgba(56,189,248,0.14);border:1px solid rgba(56,189,248,0.4);color:#7dd3fc;">⚡ AUTO-FIRE</div>
            <div style="padding:10px 8px;border-radius:10px;background:rgba(250,204,21,0.14);border:1px solid rgba(250,204,21,0.4);color:#fde047;">🎯 5px CORE · GRAZE</div>
            <div style="padding:10px 8px;border-radius:10px;background:rgba(192,132,252,0.14);border:1px solid rgba(192,132,252,0.4);color:#e9d5ff;">🕸 WEB-PULSE EMP</div>
            <div style="padding:10px 8px;border-radius:10px;background:rgba(74,222,128,0.14);border:1px solid rgba(74,222,128,0.4);color:#86efac;">🏆 LIVE ID RANK</div>
          </div>
        `,
      },
    ];

    const renderSlide = () => {
      const cur = slides[slideIndex];
      const isLast = slideIndex === slides.length - 1;
      const dotsHtml = slides
        .map(
          (_, idx) =>
            `<span class="demo-dot ${idx === slideIndex ? 'active' : ''}"></span>`
        )
        .join('');

      this.root.innerHTML = `
        <div class="overlay-card" role="dialog" aria-label="SpiderShot Game Introduction">
          <h2 class="overlay-title">${escapeHtml(tr.demoIntroTitle)}</h2>
          <div class="demo-dots">${dotsHtml}</div>
          <div style="margin:10px 0 6px;font-size:15px;font-weight:800;color:#fde047;text-align:center;">
            ${escapeHtml(cur.title)}
          </div>
          ${cur.visual}
          <p style="font-size:13px;line-height:1.6;color:#e2e8f0;text-align:center;margin:10px 0 14px;">
            ${escapeHtml(cur.desc)}
          </p>
          <div class="btn-row">
            <button id="btn-demo-next" class="btn btn-primary" type="button">
              ${escapeHtml(isLast ? tr.demoStartAutoBtn : tr.demoNextBtn)}
            </button>
          </div>
          <div class="btn-row">
            ${
              isLast
                ? ''
                : `<button id="btn-demo-skip" class="btn btn-secondary" type="button">${escapeHtml(tr.demoSkipBtn)}</button>`
            }
            <button id="btn-demo-cancel" class="btn btn-ghost" type="button">${escapeHtml(tr.btnClose)}</button>
          </div>
        </div>
      `;

      const launchAutoPlay = () => {
        soundEngine.playUiClick();
        this.clear();
        callbacks.onStartAutoPlay();
      };

      document.getElementById('btn-demo-next')?.addEventListener('click', () => {
        soundEngine.playUiClick();
        if (isLast) {
          launchAutoPlay();
        } else {
          slideIndex += 1;
          renderSlide();
        }
      });

      document.getElementById('btn-demo-skip')?.addEventListener('click', launchAutoPlay);

      document.getElementById('btn-demo-cancel')?.addEventListener('click', () => {
        soundEngine.playUiClick();
        this.clear();
        callbacks.onCancel();
      });
    };

    renderSlide();
  }

  public showDemoControlBar(callbacks: {
    onPlayNow: () => void;
    onBackToTitle: () => void;
  }): void {
    const tr = t();
    this.clear();
    this.root.innerHTML = `
      <div class="demo-hud-bar" role="region" aria-label="Auto Demo Controls">
        <div class="demo-keys-panel" aria-label="Live Demo Input Keys">
          <div class="demo-arrow-cluster">
            <div class="demo-arrow-row">
              <span id="demo-key-up" class="demo-keycap">▲</span>
            </div>
            <div class="demo-arrow-row">
              <span id="demo-key-left" class="demo-keycap">◀</span>
              <span id="demo-key-down" class="demo-keycap">▼</span>
              <span id="demo-key-right" class="demo-keycap">▶</span>
            </div>
          </div>
          <div class="demo-space-wrap">
            <span id="demo-key-space" class="demo-keycap demo-keycap-space">SPACE · EMP</span>
          </div>
        </div>
        <div class="demo-pill">🎬 ${escapeHtml(tr.demoBannerBadge)}</div>
        <div class="demo-hud-actions">
          <button id="btn-demo-play-now" class="btn btn-primary demo-mini-btn" type="button">${escapeHtml(tr.demoPlayNowBtn)}</button>
          <button id="btn-demo-exit" class="btn btn-ghost demo-mini-btn" type="button">${escapeHtml(tr.demoBackBtn)}</button>
        </div>
      </div>
    `;

    this.demoKeyEls = {
      up: document.getElementById('demo-key-up'),
      down: document.getElementById('demo-key-down'),
      left: document.getElementById('demo-key-left'),
      right: document.getElementById('demo-key-right'),
      space: document.getElementById('demo-key-space'),
    };
    this.lastDemoKeys = { up: false, down: false, left: false, right: false, space: false };

    document.getElementById('btn-demo-play-now')?.addEventListener('click', () => {
      soundEngine.playUiClick();
      this.clear();
      callbacks.onPlayNow();
    });

    document.getElementById('btn-demo-exit')?.addEventListener('click', () => {
      soundEngine.playUiClick();
      this.clear();
      callbacks.onBackToTitle();
    });
  }

  public updateDemoKeys(next: DemoKeyState): void {
    if (!this.demoKeyEls) return;
    if (next.up !== this.lastDemoKeys.up) {
      this.demoKeyEls.up?.classList.toggle('active', next.up);
    }
    if (next.down !== this.lastDemoKeys.down) {
      this.demoKeyEls.down?.classList.toggle('active', next.down);
    }
    if (next.left !== this.lastDemoKeys.left) {
      this.demoKeyEls.left?.classList.toggle('active', next.left);
    }
    if (next.right !== this.lastDemoKeys.right) {
      this.demoKeyEls.right?.classList.toggle('active', next.right);
    }
    if (next.space !== this.lastDemoKeys.space) {
      this.demoKeyEls.space?.classList.toggle('active-emp', next.space);
    }
    this.lastDemoKeys = { ...next };
  }

  public showDemoCompleteModal(callbacks: {
    onPlayNow: () => void;
    onReplayDemo: () => void;
    onBackToTitle: () => void;
  }): void {
    const tr = t();
    this.clear();
    this.root.innerHTML = `
      <div class="overlay-card" role="dialog" aria-label="Demo Complete">
        <h2 class="overlay-title">${escapeHtml(tr.demoCompleteTitle)}</h2>
        <p class="overlay-subtitle" style="font-size:13px;color:#e2e8f0;margin-top:8px;">
          ${escapeHtml(tr.demoCompleteDesc)}
        </p>
        <div class="btn-row">
          <button id="btn-demo-done-play" class="btn btn-primary" type="button">${escapeHtml(tr.demoPlayNowBtn)}</button>
        </div>
        <div class="btn-row">
          <button id="btn-demo-replay" class="btn btn-secondary" type="button">🔁 ${escapeHtml(tr.demoStartAutoBtn)}</button>
          <button id="btn-demo-done-title" class="btn btn-ghost" type="button">${escapeHtml(tr.demoBackBtn)}</button>
        </div>
      </div>
    `;

    document.getElementById('btn-demo-done-play')?.addEventListener('click', () => {
      soundEngine.playUiClick();
      this.clear();
      callbacks.onPlayNow();
    });
    document.getElementById('btn-demo-replay')?.addEventListener('click', () => {
      soundEngine.playUiClick();
      this.clear();
      callbacks.onReplayDemo();
    });
    document.getElementById('btn-demo-done-title')?.addEventListener('click', () => {
      soundEngine.playUiClick();
      this.clear();
      callbacks.onBackToTitle();
    });
  }
}

export const overlayManager = new OverlayManager();
