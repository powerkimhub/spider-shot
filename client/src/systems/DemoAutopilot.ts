import { GAME_HEIGHT, GAME_WIDTH, PLAYER_BOUNDS } from '../config/constants';

export interface Point2D {
  x: number;
  y: number;
}

export interface ThreatBullet {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export interface DemoAutopilotInput {
  player: Point2D;
  bullets: readonly ThreatBullet[];
  enemies: readonly Point2D[];
  pickups: readonly Point2D[];
  overdrive: number;
  timeSec: number;
}

export interface DemoAutopilotOutput {
  dirX: number;
  dirY: number;
  triggerOverdrive: boolean;
}

// Pure AI steering controller for the live Attract/Demo Mode.
// Dodges incoming enemy projectiles, aligns beneath targets to fire, and collects nearby pickups.
export function computeDemoAutopilot(input: DemoAutopilotInput): DemoAutopilotOutput {
  const { player, bullets, enemies, pickups, overdrive, timeSec } = input;
  let forceX = 0;
  let forceY = 0;
  let closeDangerCount = 0;

  // 1. Repel strongly from nearby incoming enemy projectiles (look-ahead 0.22s).
  for (const b of bullets) {
    const predX = b.x + b.vx * 0.22;
    const predY = b.y + b.vy * 0.22;
    const dx = player.x - predX;
    const dy = player.y - predY;
    const dist = Math.hypot(dx, dy);

    if (dist < 105) {
      closeDangerCount++;
    }

    if (dist < 140) {
      const weight = Math.pow((140 - dist) / 140, 2) * 4.5;
      if (dist > 1) {
        forceX += (dx / dist) * weight;
        forceY += (dy / dist) * weight * 0.75;
      } else {
        forceX += player.x < GAME_WIDTH / 2 ? 3 : -3;
      }
    }
  }

  // 2. Soft boundary walls to stay in the center combat arena.
  const preferredY = GAME_HEIGHT - 185;
  if (player.x < PLAYER_BOUNDS.minX + 52) forceX += 2.2;
  if (player.x > PLAYER_BOUNDS.maxX - 52) forceX -= 2.2;
  if (player.y < GAME_HEIGHT * 0.52) forceY += 2.0;
  if (player.y > PLAYER_BOUNDS.maxY - 40) forceY -= 2.2;

  // 3. When not under heavy immediate dodge pressure, align under enemies or collect nearby loot.
  if (Math.hypot(forceX, forceY) < 1.35) {
    let targetX = GAME_WIDTH / 2 + Math.sin(timeSec * 1.4) * 120;
    let targetY = preferredY + Math.cos(timeSec * 1.1) * 28;

    // Prefer nearby pickup if safe.
    let bestPickupDist = 170;
    let chosenPickup: Point2D | null = null;
    for (const p of pickups) {
      if (p.y > GAME_HEIGHT * 0.42 && p.y < PLAYER_BOUNDS.maxY) {
        const d = Math.hypot(p.x - player.x, p.y - player.y);
        if (d < bestPickupDist) {
          bestPickupDist = d;
          chosenPickup = p;
        }
      }
    }

    if (chosenPickup) {
      targetX = chosenPickup.x;
      targetY = Math.max(GAME_HEIGHT * 0.56, chosenPickup.y);
    } else if (enemies.length > 0) {
      // Track lowest/most threatening hostile X coordinate to showcase firepower.
      let bestEnemy = enemies[0];
      for (const e of enemies) {
        if (e.y > bestEnemy.y) {
          bestEnemy = e;
        }
      }
      targetX = bestEnemy.x;
    }

    const toX = targetX - player.x;
    const toY = targetY - player.y;
    if (Math.abs(toX) > 14) {
      forceX += Math.sign(toX) * Math.min(1, Math.abs(toX) / 70);
    }
    if (Math.abs(toY) > 16) {
      forceY += Math.sign(toY) * Math.min(0.85, Math.abs(toY) / 70);
    }
  }

  const mag = Math.hypot(forceX, forceY);
  const dirX = mag > 0.08 ? forceX / mag : 0;
  const dirY = mag > 0.08 ? forceY / mag : 0;

  // Trigger dramatic WEB-PULSE EMP when gauge is full and enemy bullets are visible.
  const triggerOverdrive = overdrive >= 100 && (bullets.length >= 6 || closeDangerCount >= 2);

  return { dirX, dirY, triggerOverdrive };
}
