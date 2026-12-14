import { getLanguage } from '../i18n/translations';

export type PresenceState = 'title' | 'playing' | 'demo' | 'paused' | 'gameover';

export interface PresenceSnapshot {
  playerId: string;
  state: PresenceState;
  level: number;
  spiderLevel: number;
}

const SESSION_STORAGE_KEY = 'spidershot_session_id';
const HEARTBEAT_INTERVAL_MS = 15_000;

function createSessionId(): string {
  try {
    const existing = sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (existing && /^[A-Za-z0-9_-]{8,64}$/.test(existing)) {
      return existing;
    }
  } catch {
    // Ignore storage access errors.
  }

  let id = '';
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    id = 's_' + crypto.randomUUID().replace(/-/g, '');
  } else {
    id =
      's_' +
      Date.now().toString(36) +
      '_' +
      Math.random().toString(36).slice(2, 12);
  }

  try {
    sessionStorage.setItem(SESSION_STORAGE_KEY, id);
  } catch {
    // Ignore storage access errors.
  }
  return id;
}

class PresenceClient {
  private readonly sessionId: string = createSessionId();
  private started = false;
  private timerId: number | null = null;
  private snapshot: PresenceSnapshot = {
    playerId: '',
    state: 'title',
    level: 0,
    spiderLevel: 0,
  };

  public start(): void {
    if (this.started || typeof window === 'undefined') {
      return;
    }
    this.started = true;
    this.sendHeartbeat();

    this.timerId = window.setInterval(() => {
      this.sendHeartbeat();
    }, HEARTBEAT_INTERVAL_MS);

    const handleLeave = () => this.sendLeaveBeacon();
    window.addEventListener('pagehide', handleLeave);
    window.addEventListener('beforeunload', handleLeave);
  }

  public update(partial: Partial<PresenceSnapshot>): void {
    const next: PresenceSnapshot = {
      playerId:
        partial.playerId !== undefined
          ? partial.playerId.trim()
          : this.snapshot.playerId,
      state: partial.state !== undefined ? partial.state : this.snapshot.state,
      level: partial.level !== undefined ? partial.level : this.snapshot.level,
      spiderLevel:
        partial.spiderLevel !== undefined
          ? partial.spiderLevel
          : this.snapshot.spiderLevel,
    };

    const changed =
      next.playerId !== this.snapshot.playerId ||
      next.state !== this.snapshot.state ||
      next.level !== this.snapshot.level ||
      next.spiderLevel !== this.snapshot.spiderLevel;

    this.snapshot = next;
    if (this.started && changed) {
      this.sendHeartbeat();
    }
  }

  public notifyLanguageChange(): void {
    if (this.started) {
      this.sendHeartbeat();
    }
  }

  public stop(): void {
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    this.started = false;
  }

  private sendHeartbeat(): void {
    if (typeof fetch !== 'function') {
      return;
    }
    const payload = {
      sessionId: this.sessionId,
      playerId: this.snapshot.playerId,
      state: this.snapshot.state,
      level: this.snapshot.level,
      spiderLevel: this.snapshot.spiderLevel,
      lang: getLanguage(),
    };
    void fetch('/api/presence', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {
      // Non-fatal: presence tracking should never interrupt gameplay.
    });
  }

  private sendLeaveBeacon(): void {
    const body = JSON.stringify({ sessionId: this.sessionId });
    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      try {
        const blob = new Blob([body], { type: 'application/json' });
        navigator.sendBeacon('/api/presence/leave', blob);
        return;
      } catch {
        // Ignore beacon errors.
      }
    }
    if (typeof fetch === 'function') {
      void fetch('/api/presence/leave', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
        keepalive: true,
      }).catch(() => {
        // Ignore leave errors on unload.
      });
    }
  }
}

export const presenceClient = new PresenceClient();
