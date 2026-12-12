import { describe, expect, it } from 'vitest';
import { ScoreSystem } from '../src/systems/ScoreSystem';

describe('ScoreSystem', () => {
  it('increases combo multiplier up to 5.0x and resets on player hit', () => {
    const sys = new ScoreSystem();
    expect(sys.getMultiplier()).toBe(1);

    for (let i = 0; i < 10; i++) {
      sys.recordKill(100);
    }
    expect(sys.combo).toBe(10);
    expect(sys.getMultiplier()).toBe(1.5);
    expect(sys.maxCombo).toBe(10);

    // Push past max multiplier cap
    for (let i = 0; i < 100; i++) {
      sys.recordGraze();
    }
    expect(sys.getMultiplier()).toBe(5);
    expect(sys.grazeCount).toBe(100);

    sys.recordPlayerHit();
    expect(sys.combo).toBe(0);
    expect(sys.tookHitThisLevel).toBe(true);
    expect(sys.getMultiplier()).toBe(1);
  });

  it('awards no-hit and boss time-attack bonuses on level clear', () => {
    const sys = new ScoreSystem();
    sys.startNewLevel();
    const bonus = sys.applyLevelClearBonus(2, 10);
    expect(bonus.baseClear).toBe(4000);
    expect(bonus.noHitBonus).toBe(3000);
    expect(bonus.timeBonus).toBe(1950);
    expect(bonus.total).toBe(8950);
    expect(sys.score).toBe(8950);

    sys.startNewLevel();
    sys.recordPlayerHit();
    const hitBonus = sys.applyLevelClearBonus(3, 50);
    expect(hitBonus.noHitBonus).toBe(0);
    expect(hitBonus.timeBonus).toBe(0);
    expect(hitBonus.baseClear).toBe(6000);
  });

  it('decays combo after inactivity timer expires', () => {
    const sys = new ScoreSystem();
    sys.recordKill(100);
    sys.recordKill(100);
    sys.recordKill(100);
    expect(sys.combo).toBe(3);

    sys.update(3500);
    expect(sys.combo).toBe(1);
    sys.update(500);
    expect(sys.combo).toBe(0);
  });
});
