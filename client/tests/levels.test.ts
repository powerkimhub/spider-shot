import { describe, expect, it } from 'vitest';
import { validatePlayerId } from '../src/api/leaderboard';
import { CAMPAIGN_LEVELS, getLevelScenario } from '../src/config/levels';

describe('Level Scenarios & Player ID Validation', () => {
  it('keeps Level 1 approachable and strictly escalates difficulty through Lv.5 and Overclock', () => {
    expect(CAMPAIGN_LEVELS).toHaveLength(5);

    const lv1 = getLevelScenario(1);
    expect(lv1.hpMultiplier).toBe(1);
    expect(lv1.moveSpeedMultiplier).toBe(1);
    expect(lv1.fireRateMultiplier).toBe(1);
    expect(lv1.bulletSpeedMultiplier).toBe(1);
    expect(lv1.boss.hp).toBe(820);

    for (let i = 2; i <= 5; i++) {
      const prev = getLevelScenario(i - 1);
      const cur = getLevelScenario(i);
      expect(cur.isOverclock).toBe(false);
      expect(cur.waves.length).toBeGreaterThanOrEqual(6);
      expect(cur.hpMultiplier).toBeGreaterThan(prev.hpMultiplier);
      expect(cur.moveSpeedMultiplier).toBeGreaterThan(prev.moveSpeedMultiplier);
      expect(cur.fireRateMultiplier).toBeGreaterThan(prev.fireRateMultiplier);
      expect(cur.bulletSpeedMultiplier).toBeGreaterThan(prev.bulletSpeedMultiplier);
      expect(cur.boss.hp).toBeGreaterThan(prev.boss.hp);
    }

    const lv5 = getLevelScenario(5);
    expect(lv5.boss.hp).toBeGreaterThanOrEqual(25000);

    const lv6 = getLevelScenario(6);
    expect(lv6.isOverclock).toBe(true);
    expect(lv6.hpMultiplier).toBeGreaterThan(lv5.hpMultiplier);
    expect(lv6.boss.hp).toBeGreaterThan(lv5.boss.hp);
  });

  it('validates player IDs consistently with the Go server rules', () => {
    expect(validatePlayerId('SpiderAce')).toBeNull();
    expect(validatePlayerId('스파이더_01')).toBeNull();
    expect(validatePlayerId('a')).not.toBeNull();
    expect(validatePlayerId('bad id')).not.toBeNull();
    expect(validatePlayerId('   ')).not.toBeNull();
  });
});
