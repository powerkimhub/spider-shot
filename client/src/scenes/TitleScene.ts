import Phaser from 'phaser';
import { GAME_HEIGHT, GAME_WIDTH } from '../config/constants';
import { overlayManager } from '../ui/OverlayManager';
import { presenceClient } from '../systems/PresenceClient';
import { soundEngine } from '../systems/SoundEngine';

export class TitleScene extends Phaser.Scene {
  private bgGraphics!: Phaser.GameObjects.Graphics;
  private gridOffset = 0;
  private stars: Array<{ x: number; y: number; speed: number; size: number; alpha: number }> = [];
  private showcaseSpider!: Phaser.GameObjects.Image;
  private showcaseTimer = 0;
  private showcaseLevel = 1;

  constructor() {
    super({ key: 'TitleScene' });
  }

  public create(): void {
    soundEngine.stopBgm();
    if (this.input.keyboard) {
      this.input.keyboard.clearCaptures();
      this.input.keyboard.enabled = false;
    }
    this.bgGraphics = this.add.graphics();
    this.stars = [];
    for (let i = 0; i < 60; i++) {
      this.stars.push({
        x: Phaser.Math.Between(0, GAME_WIDTH),
        y: Phaser.Math.Between(0, GAME_HEIGHT),
        speed: Phaser.Math.FloatBetween(24, 95),
        size: Phaser.Math.FloatBetween(1, 2.6),
        alpha: Phaser.Math.FloatBetween(0.25, 0.85),
      });
    }

    this.showcaseSpider = this.add
      .image(GAME_WIDTH / 2, 130, 'spider-lv1')
      .setScale(0.7)
      .setAlpha(0.28);

    this.openMenu();
  }

  private openMenu(): void {
    presenceClient.update({
      playerId: overlayManager.getSavedPlayerId(),
      state: 'title',
      level: 0,
      spiderLevel: 0,
    });
    overlayManager.showTitleMenu({
      onStart: (playerId) => {
        presenceClient.update({
          playerId,
          state: 'playing',
          level: 1,
          spiderLevel: 1,
        });
        this.scene.start('GameScene', { playerId, demoMode: false });
      },
      onOpenDemo: (draftPlayerId) => {
        presenceClient.update({
          playerId: draftPlayerId,
          state: 'demo',
          level: 1,
          spiderLevel: 1,
        });
        overlayManager.showDemoIntroBriefing({
          onStartAutoPlay: () => {
            this.scene.start('GameScene', { playerId: draftPlayerId, demoMode: true });
          },
          onCancel: () => {
            this.openMenu();
          },
        });
      },
      onOpenLeaderboard: (currentPlayerId) => {
        overlayManager.showLeaderboardModal(currentPlayerId, () => {
          this.openMenu();
        });
      },
    });
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(0.05, delta / 1000);
    this.gridOffset = (this.gridOffset + dt * 48) % 48;

    this.bgGraphics.clear();
    this.bgGraphics.fillGradientStyle(0x040b1d, 0x040b1d, 0x0c1e42, 0x0c1e42, 1);
    this.bgGraphics.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    // Subtle cyber mesh lines
    this.bgGraphics.lineStyle(1, 0x38bdf8, 0.14);
    for (let x = 0; x <= GAME_WIDTH; x += 45) {
      this.bgGraphics.lineBetween(x, 0, x, GAME_HEIGHT);
    }
    for (let y = this.gridOffset; y <= GAME_HEIGHT; y += 48) {
      this.bgGraphics.lineBetween(0, y, GAME_WIDTH, y);
    }

    for (const s of this.stars) {
      s.y += s.speed * dt;
      if (s.y > GAME_HEIGHT) {
        s.y = -4;
        s.x = Phaser.Math.Between(0, GAME_WIDTH);
      }
      this.bgGraphics.fillStyle(0xe0f2fe, s.alpha);
      this.bgGraphics.fillCircle(s.x, s.y, s.size);
    }

    // Cycle showcase spider evolution in background
    this.showcaseTimer += delta;
    if (this.showcaseTimer > 2200) {
      this.showcaseTimer = 0;
      this.showcaseLevel = (this.showcaseLevel % 6) + 1;
      this.showcaseSpider.setTexture(`spider-lv${this.showcaseLevel}`);
    }
    this.showcaseSpider.y = 128 + Math.sin(this.time.now * 0.0025) * 12;
  }
}
