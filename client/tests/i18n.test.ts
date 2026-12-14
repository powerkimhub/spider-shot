import { describe, expect, it } from 'vitest';
import { validatePlayerId } from '../src/api/leaderboard';
import { UPGRADE_CARDS } from '../src/config/upgrades';
import {
  DEFAULT_LANGUAGE,
  getLanguage,
  LANGUAGE_OPTIONS,
  setLanguage,
  t,
  TRANSLATIONS,
} from '../src/i18n/translations';

describe('Multi-language i18n support', () => {
  it('defaults to Korean (ko) and lists all 5 requested languages', () => {
    expect(DEFAULT_LANGUAGE).toBe('ko');
    expect(getLanguage()).toBe('ko');
    expect(LANGUAGE_OPTIONS.map((o) => o.code)).toEqual(['ko', 'en', 'zh', 'ja', 'ilo']);
  });

  it('has complete translations for evolutions, stages, and upgrades across all 5 languages', () => {
    for (const opt of LANGUAGE_OPTIONS) {
      const bundle = TRANSLATIONS[opt.code];
      expect(bundle.btnStart.length).toBeGreaterThan(0);
      expect(bundle.lbTitle.length).toBeGreaterThan(0);
      for (let lv = 1; lv <= 6; lv++) {
        expect(bundle.evolutions[lv].name.length).toBeGreaterThan(0);
        expect(bundle.evolutions[lv].desc.length).toBeGreaterThan(0);
        if (lv <= 5) {
          expect(bundle.stageNames[lv].length).toBeGreaterThan(0);
        }
      }
      for (const card of UPGRADE_CARDS) {
        expect(bundle.upgrades[card.id].title.length).toBeGreaterThan(0);
        expect(bundle.upgrades[card.id].desc.length).toBeGreaterThan(0);
      }
    }
  });

  it('switches active language cleanly including Philippine Ilokano', () => {
    setLanguage('ilo');
    expect(getLanguage()).toBe('ilo');
    expect(t().btnStart).toContain('Irugi');
    expect(validatePlayerId('')).toContain('ID');

    setLanguage('ja');
    expect(t().btnStart).toContain('出撃');

    setLanguage('zh');
    expect(t().btnStart).toContain('出击');

    setLanguage('en');
    expect(t().btnStart).toContain('Launch');

    // Restore default Korean
    setLanguage('ko');
    expect(getLanguage()).toBe('ko');
  });
});
