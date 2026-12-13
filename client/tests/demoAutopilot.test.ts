import { describe, expect, it } from 'vitest';
import { computeDemoAutopilot } from '../src/systems/DemoAutopilot';

describe('DemoAutopilot AI steering', () => {
  it('steers away from incoming enemy bullets', () => {
    const out = computeDemoAutopilot({
      player: { x: 270, y: 760 },
      bullets: [{ x: 255, y: 710, vx: 0, vy: 220 }],
      enemies: [{ x: 270, y: 200 }],
      pickups: [],
      overdrive: 40,
      timeSec: 1,
    });
    // Bullet is slightly left of player -> AI dodges right
    expect(out.dirX).toBeGreaterThan(0.2);
    expect(out.triggerOverdrive).toBe(false);
  });

  it('aligns horizontally under enemies when safe and triggers EMP when full with bullets', () => {
    const out = computeDemoAutopilot({
      player: { x: 180, y: 760 },
      bullets: [
        { x: 100, y: 200, vx: 0, vy: 180 },
        { x: 200, y: 220, vx: 0, vy: 180 },
        { x: 300, y: 240, vx: 0, vy: 180 },
        { x: 400, y: 260, vx: 0, vy: 180 },
        { x: 150, y: 300, vx: 0, vy: 180 },
        { x: 350, y: 320, vx: 0, vy: 180 },
      ],
      enemies: [{ x: 410, y: 260 }],
      pickups: [],
      overdrive: 100,
      timeSec: 2,
    });
    expect(out.dirX).toBeGreaterThan(0.4);
    expect(out.triggerOverdrive).toBe(true);
  });
});
