import Phaser from 'phaser';
import { SPIDER_EVOLUTIONS } from '../config/evolutions';

export class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BootScene' });
  }

  public preload(): void {
    // Load high-DPI SVG sprites for all 6 evolving CB-Spider forms (Lv.1..Lv.6+).
    for (const evo of SPIDER_EVOLUTIONS) {
      this.load.svg(evo.spriteKey, evo.spriteUrl, { width: 160, height: 160 });
    }

    // Load enemy, boss, and orbital drone SVG sprites.
    this.load.svg('drone-orb', './assets/sprites/drone-orb.svg', { width: 44, height: 44 });
    this.load.svg('enemy-scout', './assets/sprites/enemy-scout.svg', { width: 72, height: 72 });
    this.load.svg('enemy-heavy', './assets/sprites/enemy-heavy.svg', { width: 96, height: 96 });
    this.load.svg('enemy-turret', './assets/sprites/enemy-turret.svg', { width: 72, height: 72 });
    this.load.svg('enemy-sniper', './assets/sprites/enemy-sniper.svg', { width: 72, height: 72 });
    this.load.svg('boss-frame', './assets/sprites/boss-frame.svg', { width: 220, height: 148 });
    this.load.svg('boss-singularity', './assets/sprites/boss-singularity.svg', { width: 252, height: 168 });
  }

  public create(): void {
    this.createProceduralTextures();
    this.scene.start('TitleScene');
  }

  private createProceduralTextures(): void {
    // Player cyan plasma bolt
    const g = this.add.graphics();
    g.fillStyle(0x38bdf8, 0.45);
    g.fillRoundedRect(0, 0, 12, 28, 6);
    g.fillStyle(0xe0f2fe, 0.95);
    g.fillRoundedRect(3, 3, 6, 22, 3);
    g.generateTexture('bullet-player', 12, 28);
    g.clear();

    // Sovereign piercing rail beam
    g.fillStyle(0xfacc15, 0.5);
    g.fillRoundedRect(0, 0, 18, 44, 8);
    g.fillStyle(0xffffff, 0.98);
    g.fillRoundedRect(5, 3, 8, 38, 4);
    g.generateTexture('bullet-rail', 18, 44);
    g.clear();

    // Homing purple/cyan micro-packet
    g.fillStyle(0xc084fc, 0.55);
    g.fillCircle(9, 9, 9);
    g.fillStyle(0xffffff, 1);
    g.fillCircle(9, 9, 4.5);
    g.generateTexture('bullet-homing', 18, 18);
    g.clear();

    // High-contrast neon red enemy bullet with bright white core
    g.fillStyle(0xf43f5e, 0.55);
    g.fillCircle(10, 10, 10);
    g.fillStyle(0xfb7185, 1);
    g.fillCircle(10, 10, 7);
    g.fillStyle(0xffffff, 1);
    g.fillCircle(10, 10, 3.8);
    g.generateTexture('bullet-enemy', 20, 20);
    g.clear();

    // Large amber-magenta hazard orb
    g.fillStyle(0xf59e0b, 0.5);
    g.fillCircle(14, 14, 14);
    g.fillStyle(0xef4444, 1);
    g.fillCircle(14, 14, 10);
    g.fillStyle(0xfef08a, 1);
    g.fillCircle(14, 14, 5.2);
    g.generateTexture('bullet-enemy-big', 28, 28);
    g.clear();

    // Data Shard pickup (cyan diamond)
    g.fillStyle(0x38bdf8, 0.95);
    g.fillPoints(
      [
        { x: 10, y: 1 },
        { x: 19, y: 10 },
        { x: 10, y: 19 },
        { x: 1, y: 10 },
      ],
      true
    );
    g.fillStyle(0xe0f2fe, 1);
    g.fillCircle(10, 10, 3.5);
    g.generateTexture('pickup-shard', 20, 20);
    g.clear();

    // Nano Repair pickup (green cross)
    g.fillStyle(0x16a34a, 0.95);
    g.fillCircle(12, 12, 11);
    g.fillStyle(0x86efac, 1);
    g.fillRect(10, 5, 4, 14);
    g.fillRect(5, 10, 14, 4);
    g.generateTexture('pickup-heal', 24, 24);
    g.clear();

    // Overdrive Cell pickup (gold core)
    g.fillStyle(0xd97706, 0.95);
    g.fillCircle(12, 12, 11);
    g.fillStyle(0xfef08a, 1);
    g.fillPoints(
      [
        { x: 13, y: 4 },
        { x: 7, y: 13 },
        { x: 12, y: 13 },
        { x: 11, y: 20 },
        { x: 17, y: 11 },
        { x: 12, y: 11 },
      ],
      true
    );
    g.generateTexture('pickup-emp', 24, 24);
    g.clear();

    // Spark particle
    g.fillStyle(0xffffff, 1);
    g.fillCircle(4, 4, 4);
    g.generateTexture('particle-spark', 8, 8);
    g.destroy();
  }
}
