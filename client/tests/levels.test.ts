import { describe, expect, it } from 'vitest';
import { validatePlayerId } from '../src/api/leaderboard';
import { CAMPAIGN_LEVELS, getLevelScenario } from '../src/config/levels';

describe('Level Scenarios & Player ID Validation', () => {
  it('defines 5 escalating campaign levels plus endless overclock scaling', () => {
    expect(CAMPAIGN_LEVELS).toHaveLength(5);
    for (let i = 1; i <= 5; i++) {
      const lv = getLevelScenario(i);
      expect(lv.level).toBe(i);
      expect(lv.isOverclock).toBe(false);
      expect(lv.waves.length).toBeGreaterThanOrEqual(5);
      expect(lv.boss.hp).toBeGreaterThan(0);
    }

    const lv6 = getLevelScenario(6);
    expect(lv6.isOverclock).toBe(true);
    expect(lv6.boss.hp).toBeGreaterThan(getLevelScenario(1).boss.hp);
  });

  it('validates player IDs consistently with the Go server rules', () => {
    expect(validatePlayerId('SpiderAce')).toBeNull();
    expect(validatePlayerId('스파이더_01')).toBeNull();
    expect(validatePlayerId('a')).not.toBeNull();
    expect(validatePlayerId('bad id')).not.toBeNull();
    expect(validatePlayerId('   ')).not.toBeNull();
  });
});
