import { STORAGE_KEYS } from '../config/constants';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;
  private bgmTimer: number | null = null;
  private bgmStep = 0;

  constructor() {
    try {
      this.muted = localStorage.getItem(STORAGE_KEYS.muted) === '1';
    } catch {
      this.muted = false;
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    try {
      localStorage.setItem(STORAGE_KEYS.muted, this.muted ? '1' : '0');
    } catch {
      // Ignore storage errors in restricted contexts.
    }
    if (this.muted) {
      this.stopBgm();
    }
    return this.muted;
  }

  public unlock(): void {
    if (this.muted) return;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
  }

  private tone(
    freqStart: number,
    freqEnd: number,
    durationSec: number,
    type: OscillatorType,
    volume: number,
    delaySec = 0
  ): void {
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime + delaySec;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + durationSec);
    }
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + durationSec);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + durationSec + 0.01);
  }

  public playShoot(spiderLevel: number): void {
    const base = 520 + spiderLevel * 65;
    this.tone(base, base * 0.55, 0.055, 'triangle', 0.045);
  }

  public playHit(): void {
    this.tone(240, 140, 0.045, 'square', 0.035);
  }

  public playEnemyExplode(big = false): void {
    if (big) {
      this.tone(180, 38, 0.34, 'sawtooth', 0.13);
      this.tone(110, 28, 0.42, 'square', 0.1, 0.04);
    } else {
      this.tone(260, 55, 0.14, 'sawtooth', 0.075);
    }
  }

  public playGraze(): void {
    this.tone(1150, 1680, 0.045, 'sine', 0.05);
  }

  public playPickup(): void {
    this.tone(720, 1080, 0.08, 'sine', 0.065);
  }

  public playPlayerHit(): void {
    this.tone(210, 48, 0.28, 'sawtooth', 0.15);
    this.tone(140, 40, 0.28, 'square', 0.11, 0.05);
  }

  public playOverdrive(): void {
    this.tone(220, 880, 0.25, 'sawtooth', 0.12);
    this.tone(440, 1320, 0.32, 'triangle', 0.1, 0.08);
    this.tone(110, 55, 0.45, 'sine', 0.14, 0.12);
  }

  public playBossWarning(): void {
    for (let i = 0; i < 3; i++) {
      this.tone(440, 310, 0.22, 'sawtooth', 0.1, i * 0.32);
    }
  }

  public playEvolution(): void {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((n, idx) => {
      this.tone(n, n * 1.02, 0.18, 'triangle', 0.09, idx * 0.085);
    });
  }

  public playUiClick(): void {
    this.tone(680, 920, 0.05, 'triangle', 0.05);
  }

  public startBgm(level = 1): void {
    this.stopBgm();
    if (this.muted) return;
    this.unlock();
    const scale = [110, 130.81, 146.83, 164.81, 196.0, 220.0, 164.81, 146.83];
    const tempoMs = Math.max(125, 168 - level * 7);
    this.bgmStep = 0;

    this.bgmTimer = window.setInterval(() => {
      if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
      const bass = scale[this.bgmStep % scale.length];
      this.tone(bass, bass * 0.98, 0.11, 'sawtooth', 0.025);
      if (this.bgmStep % 2 === 0) {
        const arp = bass * (this.bgmStep % 4 === 0 ? 4 : 3);
        this.tone(arp, arp, 0.07, 'triangle', 0.018);
      }
      this.bgmStep = (this.bgmStep + 1) % 32;
    }, tempoMs);
  }

  public stopBgm(): void {
    if (this.bgmTimer !== null) {
      window.clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }
}

export const soundEngine = new SoundEngine();
