import { describe, expect, it } from 'vitest';
import { getEvolutionForLevel, SPIDER_EVOLUTIONS } from '../src/config/evolutions';
import { applyUpgradeCard, createInitialModifiers, draftUpgradeChoices } from '../src/config/upgrades';

describe('CB-Spider Evolutions & Upgrades', () => {
  it('provides progressively stronger evolution icons from Lv.1 to Lv.6+', () => {
    expect(SPIDER_EVOLUTIONS).toHaveLength(6);
    for (let lv = 1; lv <= 6; lv++) {
      const evo = getEvolutionForLevel(lv);
      expect(evo.level).toBe(lv);
      expect(evo.spriteKey).toBe(`spider-lv${lv}`);
      expect(evo.spriteUrl).toContain(`spider-lv${lv}.svg`);
    }

    // Fire interval gets faster and firepower increases from Lv.1 to Lv.6+.
    expect(getEvolutionForLevel(6).fireIntervalMs).toBeLessThan(
      getEvolutionForLevel(5).fireIntervalMs
    );
    expect(getEvolutionForLevel(5).fireIntervalMs).toBeLessThan(
      getEvolutionForLevel(1).fireIntervalMs
    );
    expect(getEvolutionForLevel(5).shotCount).toBeGreaterThan(
      getEvolutionForLevel(1).shotCount
    );
    expect(getEvolutionForLevel(5).hasRailBeam).toBe(true);
    expect(getEvolutionForLevel(6).hasRailBeam).toBe(true);
    expect(getEvolutionForLevel(4).orbitalDrones).toBe(2);

    // Overclock Lv.7+ retains Lv.6 Overclock Sovereign form.
    expect(getEvolutionForLevel(7).level).toBe(6);
  });

  it('drafts 3 unique roguelite upgrade cards and applies modifiers accurately', () => {
    const choices = draftUpgradeChoices(3);
    expect(choices).toHaveLength(3);
    expect(new Set(choices.map((c) => c.id)).size).toBe(3);

    let mods = createInitialModifiers();
    mods = applyUpgradeCard(mods, 'turbo-clock');
    mods = applyUpgradeCard(mods, 'plasma-overvolt');
    mods = applyUpgradeCard(mods, 'cloud-shield');
    expect(mods.fireRateMult).toBeGreaterThan(1.1);
    expect(mods.damageMult).toBeGreaterThan(1.2);
    expect(mods.bonusMaxHp).toBe(1);
    expect(mods.healHp).toBe(2);
  });
});
