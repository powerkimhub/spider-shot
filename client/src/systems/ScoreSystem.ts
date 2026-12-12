import {
  COMBO_DECAY_MS,
  MAX_COMBO_MULTIPLIER,
  OVERDRIVE_BULLET_CANCEL_SCORE,
} from '../config/constants';

export interface LevelClearBonus {
  baseClear: number;
  noHitBonus: number;
  timeBonus: number;
  total: number;
}

export class ScoreSystem {
  public score = 0;
  public combo = 0;
  public maxCombo = 0;
  public grazeCount = 0;
  public kills = 0;
  public tookHitThisLevel = false;

  private comboTimerMs = 0;

  public reset(): void {
    this.score = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.grazeCount = 0;
    this.kills = 0;
    this.tookHitThisLevel = false;
    this.comboTimerMs = 0;
  }

  public startNewLevel(): void {
    this.tookHitThisLevel = false;
  }

  public getMultiplier(): number {
    const raw = 1 + Math.floor(this.combo / 5) * 0.25;
    return Math.min(MAX_COMBO_MULTIPLIER, Number(raw.toFixed(2)));
  }

  public recordKill(basePoints: number, scoreBonusMult = 1.0): number {
    this.kills += 1;
    this.combo += 1;
    if (this.combo > this.maxCombo) {
      this.maxCombo = this.combo;
    }
    this.comboTimerMs = COMBO_DECAY_MS;
    const gained = Math.round(basePoints * this.getMultiplier() * scoreBonusMult);
    this.score += gained;
    return gained;
  }

  public recordGraze(scoreBonusMult = 1.0): number {
    this.grazeCount += 1;
    this.combo += 1;
    if (this.combo > this.maxCombo) {
      this.maxCombo = this.combo;
    }
    this.comboTimerMs = COMBO_DECAY_MS;
    const gained = Math.round(50 * this.getMultiplier() * scoreBonusMult);
    this.score += gained;
    return gained;
  }

  public recordPickup(basePoints: number, scoreBonusMult = 1.0): number {
    const gained = Math.round(basePoints * this.getMultiplier() * scoreBonusMult);
    this.score += gained;
    return gained;
  }

  public recordBulletCancel(bulletCount: number, scoreBonusMult = 1.0): number {
    if (bulletCount <= 0) return 0;
    const gained = Math.round(bulletCount * OVERDRIVE_BULLET_CANCEL_SCORE * scoreBonusMult);
    this.score += gained;
    return gained;
  }

  public recordPlayerHit(): void {
    this.combo = 0;
    this.comboTimerMs = 0;
    this.tookHitThisLevel = true;
  }

  public applyLevelClearBonus(level: number, bossFightSeconds: number): LevelClearBonus {
    const baseClear = level * 2000;
    const noHitBonus = this.tookHitThisLevel ? 0 : level * 1500;
    const clampedSec = Math.max(0, bossFightSeconds);
    const timeBonus = Math.max(0, Math.round(2500 - clampedSec * 55));
    const total = baseClear + noHitBonus + timeBonus;
    this.score += total;
    return { baseClear, noHitBonus, timeBonus, total };
  }

  public update(deltaMs: number): void {
    if (this.combo <= 0) return;
    this.comboTimerMs -= deltaMs;
    if (this.comboTimerMs <= 0) {
      this.combo = Math.max(0, this.combo - 2);
      this.comboTimerMs = this.combo > 0 ? 450 : 0;
    }
  }
}
