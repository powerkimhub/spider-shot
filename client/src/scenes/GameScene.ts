import Phaser from 'phaser';
import { submitScore } from '../api/leaderboard';
import {
  GAME_HEIGHT,
  GAME_WIDTH,
  OVERDRIVE_DURATION_MS,
  OVERDRIVE_MAX,
  PLAYER_CORE_RADIUS,
  PLAYER_GRAZE_RADIUS,
  PLAYER_INVULN_MS,
} from '../config/constants';
import { getEvolutionForLevel, SpiderEvolution } from '../config/evolutions';
import {
  BossConfig,
  EnemyKind,
  getLevelScenario,
  LevelScenario,
  WaveSpawn,
} from '../config/levels';
import {
  applyUpgradeCard,
  createInitialModifiers,
  draftUpgradeChoices,
  UpgradeModifiers,
} from '../config/upgrades';
import { InputController } from '../systems/InputController';
import { ScoreSystem } from '../systems/ScoreSystem';
import { soundEngine } from '../systems/SoundEngine';
import { overlayManager, RunSummary } from '../ui/OverlayManager';
import { t } from '../i18n/translations';

interface PlayerBullet {
  sprite: Phaser.GameObjects.Image;
  vx: number;
  vy: number;
  damage: number;
  piercing: boolean;
  homing: boolean;
  hitSet: Set<object>;
}

interface EnemyBullet {
  sprite: Phaser.GameObjects.Image;
  vx: number;
  vy: number;
  radius: number;
  grazed: boolean;
}

interface EnemyEntity {
  sprite: Phaser.GameObjects.Image;
  kind: EnemyKind;
  hp: number;
  maxHp: number;
  radius: number;
  score: number;
  ageMs: number;
  fireCooldownMs: number;
  baseX: number;
  vx: number;
  vy: number;
  phase: number;
  hitFlashMs: number;
}

interface BossEntity {
  sprite: Phaser.GameObjects.Image;
  config: BossConfig;
  hp: number;
  maxHp: number;
  radius: number;
  ageMs: number;
  entered: boolean;
  fireTimerMs: number;
  altTimerMs: number;
  spiralAngle: number;
  hitFlashMs: number;
}

interface PickupEntity {
  sprite: Phaser.GameObjects.Image;
  kind: 'shard' | 'heal' | 'emp';
  vx: number;
  vy: number;
}

interface FloatingText {
  text: Phaser.GameObjects.Text;
  lifeMs: number;
  vy: number;
}

interface ScheduledSpawn {
  triggerMs: number;
  wave: WaveSpawn;
  spawned: boolean;
}

export class GameScene extends Phaser.Scene {
  private playerId = 'SpiderPilot';
  private currentLevel = 1;
  private scenario!: LevelScenario;
  private evolution!: SpiderEvolution;
  private modifiers: UpgradeModifiers = createInitialModifiers();
  private scoreSystem = new ScoreSystem();
  private campaignCleared = false;
  private runStartMs = 0;

  // Player state
  private player!: Phaser.GameObjects.Image;
  private coreDot!: Phaser.GameObjects.Arc;
  private grazeRing!: Phaser.GameObjects.Arc;
  private shieldAura!: Phaser.GameObjects.Arc;
  private orbitalDrones: Phaser.GameObjects.Image[] = [];
  private hp = 5;
  private maxHp = 5;
  private invulnMs = 0;
  private overdrive = 35;
  private overdriveActiveMs = 0;
  private fireTimerMs = 0;
  private homingTimerMs = 0;

  // World & entities
  private bgGraphics!: Phaser.GameObjects.Graphics;
  private fxGraphics!: Phaser.GameObjects.Graphics;
  private gridOffset = 0;
  private stars: Array<{ x: number; y: number; speed: number; size: number; alpha: number }> = [];
  private playerBullets: PlayerBullet[] = [];
  private enemyBullets: EnemyBullet[] = [];
  private enemies: EnemyEntity[] = [];
  private boss: BossEntity | null = null;
  private pickups: PickupEntity[] = [];
  private floatingTexts: FloatingText[] = [];

  // Level pacing
  private levelElapsedMs = 0;
  private scheduledSpawns: ScheduledSpawn[] = [];
  private bossTriggered = false;
  private bossFightStartMs = 0;
  private stageTransitioning = false;
  private paused = false;
  private gameOver = false;
  private pendingSpawnTimers: Phaser.Time.TimerEvent[] = [];

  // Input & HUD
  private inputCtrl!: InputController;
  private hudSpiderIcon!: Phaser.GameObjects.Image;
  private hudLevelText!: Phaser.GameObjects.Text;
  private hudEvoText!: Phaser.GameObjects.Text;
  private hudHpGraphics!: Phaser.GameObjects.Graphics;
  private hudScoreText!: Phaser.GameObjects.Text;
  private hudComboText!: Phaser.GameObjects.Text;
  private hudOdGraphics!: Phaser.GameObjects.Graphics;
  private hudOdLabel!: Phaser.GameObjects.Text;
  private odButtonBg!: Phaser.GameObjects.Arc;
  private odButtonText!: Phaser.GameObjects.Text;
  private bossBarGraphics!: Phaser.GameObjects.Graphics;
  private bossNameText!: Phaser.GameObjects.Text;
  private bannerText!: Phaser.GameObjects.Text;

  constructor() {
    super({ key: 'GameScene' });
  }

  public init(data: { playerId?: string }): void {
    this.playerId = data?.playerId?.trim() || 'SpiderPilot';
    this.currentLevel = 1;
    this.modifiers = createInitialModifiers();
    this.scoreSystem.reset();
    this.campaignCleared = false;
    this.hp = 5;
    this.maxHp = 5;
    this.invulnMs = 800;
    this.overdrive = 35;
    this.overdriveActiveMs = 0;
    this.paused = false;
    this.gameOver = false;
    this.stageTransitioning = false;
    this.boss = null;
    this.enemies = [];
    this.playerBullets = [];
    this.enemyBullets = [];
    this.pickups = [];
    this.floatingTexts = [];
    this.orbitalDrones = [];
    this.pendingSpawnTimers = [];
  }

  public create(): void {
    overlayManager.clear();
    this.runStartMs = performance.now();

    this.bgGraphics = this.add.graphics().setDepth(0);
    this.fxGraphics = this.add.graphics().setDepth(15);

    this.stars = [];
    for (let i = 0; i < 65; i++) {
      this.stars.push({
        x: Phaser.Math.Between(0, GAME_WIDTH),
        y: Phaser.Math.Between(0, GAME_HEIGHT),
        speed: Phaser.Math.FloatBetween(30, 125),
        size: Phaser.Math.FloatBetween(1, 2.5),
        alpha: Phaser.Math.FloatBetween(0.25, 0.85),
      });
    }

    this.evolution = getEvolutionForLevel(this.currentLevel);

    this.shieldAura = this.add
      .circle(GAME_WIDTH / 2, GAME_HEIGHT - 165, 38, 0x38bdf8, 0.08)
      .setStrokeStyle(2, 0x38bdf8, 0.45)
      .setDepth(18)
      .setVisible(false);

    this.player = this.add
      .image(GAME_WIDTH / 2, GAME_HEIGHT - 165, this.evolution.spriteKey)
      .setScale(this.evolution.displayScale)
      .setDepth(20);

    this.grazeRing = this.add
      .circle(this.player.x, this.player.y, PLAYER_GRAZE_RADIUS, 0x38bdf8, 0)
      .setStrokeStyle(1.5, 0x7dd3fc, 0.22)
      .setDepth(21);

    this.coreDot = this.add
      .circle(this.player.x, this.player.y, PLAYER_CORE_RADIUS, 0xfef08a, 0.9)
      .setStrokeStyle(2, 0xffffff, 0.95)
      .setDepth(22);

    this.syncOrbitalDrones();
    this.createHud();

    this.inputCtrl = new InputController(
      this,
      () => this.triggerOverdrive(),
      () => this.togglePause()
    );

    this.startLevel(this.currentLevel);
  }

  private createHud(): void {
    // Top translucent bar
    this.add
      .rectangle(GAME_WIDTH / 2, 42, GAME_WIDTH, 84, 0x050b18, 0.78)
      .setDepth(40);
    this.add
      .line(GAME_WIDTH / 2, 84, 0, 0, GAME_WIDTH, 0, 0x38bdf8, 0.35)
      .setDepth(40);

    // Top-left: Evolving CB-Spider Badge + Level + HP
    this.add
      .circle(34, 42, 24, 0x0f172a, 0.95)
      .setStrokeStyle(2, 0x38bdf8, 0.7)
      .setDepth(41);
    this.hudSpiderIcon = this.add
      .image(34, 42, this.evolution.spriteKey)
      .setScale(0.3)
      .setDepth(42);

    this.hudLevelText = this.add
      .text(66, 14, 'LV.1 EDGE GATEWAY', {
        fontSize: '13px',
        fontStyle: 'bold',
        color: '#facc15',
      })
      .setDepth(42);

    this.hudEvoText = this.add
      .text(66, 31, this.evolution.koreanName, {
        fontSize: '11px',
        color: '#7dd3fc',
      })
      .setDepth(42);

    this.hudHpGraphics = this.add.graphics().setDepth(42);

    // Top-right: Score, Combo, Pause button
    this.hudScoreText = this.add
      .text(GAME_WIDTH - 56, 14, '0', {
        fontSize: '21px',
        fontStyle: 'bold',
        color: '#ffffff',
      })
      .setOrigin(1, 0)
      .setDepth(42);

    this.hudComboText = this.add
      .text(GAME_WIDTH - 56, 40, 'COMBO 0 · x1.00', {
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#fde047',
      })
      .setOrigin(1, 0)
      .setDepth(42);

    const pauseBtn = this.add
      .rectangle(GAME_WIDTH - 26, 36, 36, 36, 0x1e293b, 0.9)
      .setStrokeStyle(1.5, 0x64748b, 0.8)
      .setInteractive({ useHandCursor: true })
      .setDepth(43);
    this.add
      .text(GAME_WIDTH - 26, 36, '⏸', { fontSize: '16px', color: '#f8fafc' })
      .setOrigin(0.5)
      .setDepth(44);
    pauseBtn.on('pointerdown', () => this.togglePause());

    // Boss HP Bar (hidden until boss appears)
    this.bossBarGraphics = this.add.graphics().setDepth(43);
    this.bossNameText = this.add
      .text(GAME_WIDTH / 2, 95, '', {
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#fda4af',
        stroke: '#090d16',
        strokeThickness: 3,
      })
      .setOrigin(0.5, 0)
      .setDepth(44)
      .setVisible(false);

    // Center announcement banner
    this.bannerText = this.add
      .text(GAME_WIDTH / 2, GAME_HEIGHT * 0.36, '', {
        fontSize: '26px',
        fontStyle: 'bold',
        color: '#fde047',
        align: 'center',
        stroke: '#020617',
        strokeThickness: 6,
      })
      .setOrigin(0.5)
      .setDepth(50)
      .setAlpha(0);

    // Bottom Overdrive Bar & Tappable EMP Button
    this.hudOdGraphics = this.add.graphics().setDepth(42);
    this.hudOdLabel = this.add
      .text(18, GAME_HEIGHT - 44, 'WEB-PULSE EMP 35%', {
        fontSize: '11px',
        fontStyle: 'bold',
        color: '#7dd3fc',
      })
      .setDepth(43);

    this.odButtonBg = this.add
      .circle(GAME_WIDTH - 52, GAME_HEIGHT - 54, 34, 0x1e3a8a, 0.82)
      .setStrokeStyle(2.5, 0x38bdf8, 0.9)
      .setInteractive({ useHandCursor: true })
      .setDepth(44);
    this.odButtonText = this.add
      .text(GAME_WIDTH - 52, GAME_HEIGHT - 54, 'EMP\n35%', {
        fontSize: '11px',
        fontStyle: 'bold',
        color: '#e0f2fe',
        align: 'center',
      })
      .setOrigin(0.5)
      .setDepth(45);
    this.odButtonBg.on('pointerdown', () => this.triggerOverdrive());
  }

  private syncOrbitalDrones(): void {
    this.orbitalDrones.forEach((d) => d.destroy());
    this.orbitalDrones = [];
    for (let i = 0; i < this.evolution.orbitalDrones; i++) {
      const drone = this.add
        .image(this.player.x, this.player.y, 'drone-orb')
        .setScale(0.72)
        .setDepth(19);
      this.orbitalDrones.push(drone);
    }
  }

  private startLevel(levelNum: number): void {
    this.currentLevel = levelNum;
    this.scenario = getLevelScenario(levelNum);
    this.evolution = getEvolutionForLevel(levelNum);
    this.scoreSystem.startNewLevel();

    // Update CB-Spider sprite and HUD badge to the current level's evolved icon!
    const tr = t();
    const localizedEvoName = tr.evolutions[this.evolution.level]?.name || this.evolution.koreanName;
    const localizedStageName = this.scenario.isOverclock
      ? tr.overclockStageName(this.currentLevel)
      : tr.stageNames[this.currentLevel] || this.scenario.koreanName;

    this.player.setTexture(this.evolution.spriteKey);
    this.player.setScale(this.evolution.displayScale);
    this.hudSpiderIcon.setTexture(this.evolution.spriteKey);
    this.hudLevelText.setText(`LV.${this.currentLevel} ${this.scenario.name}`);
    this.hudEvoText.setText(`Lv.${this.evolution.level} ${localizedEvoName}`);
    this.hudEvoText.setColor(this.evolution.accentHex);
    this.shieldAura.setVisible(this.evolution.level >= 3);
    this.syncOrbitalDrones();

    // Recalculate max HP from base + evolution bonus + upgrades.
    this.maxHp = 5 + this.evolution.bonusMaxHp + this.modifiers.bonusMaxHp;
    this.hp = Math.min(this.maxHp, this.hp);

    this.levelElapsedMs = 0;
    this.bossTriggered = false;
    this.stageTransitioning = false;
    this.boss = null;
    this.bossNameText.setVisible(false);
    this.bossBarGraphics.clear();

    this.clearPendingTimers();
    this.scheduledSpawns = this.scenario.waves.map((wave) => ({
      triggerMs: wave.delaySec * 1000,
      wave,
      spawned: false,
    }));

    soundEngine.startBgm(this.currentLevel);
    this.showBanner(
      `LEVEL ${this.currentLevel}\n${localizedStageName}`,
      this.evolution.accentHex,
      2000
    );
  }

  private clearPendingTimers(): void {
    for (const t of this.pendingSpawnTimers) {
      t.remove(false);
    }
    this.pendingSpawnTimers = [];
  }

  private showBanner(message: string, colorHex: string, durationMs: number): void {
    this.tweens.killTweensOf(this.bannerText);
    this.bannerText.setText(message);
    this.bannerText.setColor(colorHex);
    this.bannerText.setScale(0.85);
    this.bannerText.setAlpha(0);

    this.tweens.add({
      targets: this.bannerText,
      alpha: 1,
      scale: 1,
      duration: 240,
      ease: 'Back.easeOut',
      onComplete: () => {
        this.time.delayedCall(Math.max(400, durationMs - 500), () => {
          this.tweens.add({
            targets: this.bannerText,
            alpha: 0,
            duration: 300,
          });
        });
      },
    });
  }

  public update(_time: number, delta: number): void {
    if (this.paused || this.gameOver) return;
    const clampedDelta = Math.min(50, delta);
    const dt = clampedDelta / 1000;

    this.drawBackground(dt);

    if (this.stageTransitioning) {
      this.updateFloatingTexts(clampedDelta);
      this.drawHud();
      return;
    }

    this.levelElapsedMs += clampedDelta;
    this.scoreSystem.update(clampedDelta);

    // 1. Player movement & visual polish
    const move = this.inputCtrl.updatePlayerPosition(this.player, clampedDelta);
    const targetRot = Phaser.Math.Clamp(move.vx * 0.00045, -0.22, 0.22);
    this.player.rotation = Phaser.Math.Linear(this.player.rotation, targetRot, 0.18);
    this.coreDot.setPosition(this.player.x, this.player.y);
    this.coreDot.setAlpha(move.isFocus ? 1 : 0.72);
    this.grazeRing.setPosition(this.player.x, this.player.y);
    this.grazeRing.setStrokeStyle(
      move.isFocus ? 2 : 1.2,
      move.isFocus ? 0xfde047 : 0x7dd3fc,
      move.isFocus ? 0.55 : 0.22
    );

    if (this.shieldAura.visible) {
      this.shieldAura.setPosition(this.player.x, this.player.y);
      const pulse = 0.94 + Math.sin(this.time.now * 0.008) * 0.06;
      this.shieldAura.setScale(pulse);
    }

    // Update orbital drones (Lv.4 & Lv.5)
    for (let i = 0; i < this.orbitalDrones.length; i++) {
      const side = i === 0 ? -1 : 1;
      const bobY = Math.sin(this.time.now * 0.007 + i * Math.PI) * 8;
      this.orbitalDrones[i].setPosition(this.player.x + side * 44, this.player.y + 8 + bobY);
      this.orbitalDrones[i].rotation += dt * 2.5 * side;
    }

    // Invulnerability blink & Overdrive timer
    if (this.invulnMs > 0) {
      this.invulnMs = Math.max(0, this.invulnMs - clampedDelta);
      this.player.setAlpha(Math.floor(this.invulnMs / 75) % 2 === 0 ? 0.45 : 1);
    } else {
      this.player.setAlpha(1);
    }

    if (this.overdriveActiveMs > 0) {
      this.overdriveActiveMs = Math.max(0, this.overdriveActiveMs - clampedDelta);
    }

    // 2. Auto-Fire Weapons
    this.updateWeapons(clampedDelta);

    // 3. Wave & Boss director
    this.updateDirector();

    // 4. Update all active entities
    this.updatePlayerBullets(dt);
    this.updateEnemies(clampedDelta, dt);
    this.updateBoss(clampedDelta, dt);
    this.updateEnemyBullets(dt);
    this.updatePickups(dt);
    this.updateFloatingTexts(clampedDelta);

    // 5. Render Overdrive FX & HUD
    this.drawFx();
    this.drawHud();
  }

  private drawBackground(dt: number): void {
    const scrollSpeed = this.scenario.isOverclock ? 135 : 78 + this.currentLevel * 10;
    this.gridOffset = (this.gridOffset + dt * scrollSpeed) % 48;

    this.bgGraphics.clear();
    this.bgGraphics.fillGradientStyle(
      this.scenario.bgTop,
      this.scenario.bgTop,
      this.scenario.bgBottom,
      this.scenario.bgBottom,
      1
    );
    this.bgGraphics.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    // Scrolling multi-cloud grid
    this.bgGraphics.lineStyle(1, this.scenario.gridColor, 0.14);
    for (let x = 0; x <= GAME_WIDTH; x += 45) {
      this.bgGraphics.lineBetween(x, 0, x, GAME_HEIGHT);
    }
    for (let y = this.gridOffset; y <= GAME_HEIGHT; y += 48) {
      this.bgGraphics.lineBetween(0, y, GAME_WIDTH, y);
    }

    // Star/packet particles
    for (const s of this.stars) {
      s.y += s.speed * (1 + this.currentLevel * 0.1) * dt;
      if (s.y > GAME_HEIGHT) {
        s.y = -4;
        s.x = Phaser.Math.Between(0, GAME_WIDTH);
      }
      this.bgGraphics.fillStyle(0xe0f2fe, s.alpha);
      this.bgGraphics.fillCircle(s.x, s.y, s.size);
    }
  }

  private updateWeapons(deltaMs: number): void {
    this.fireTimerMs -= deltaMs;
    const effectiveInterval = Math.max(
      55,
      this.evolution.fireIntervalMs / this.modifiers.fireRateMult
    );

    if (this.fireTimerMs <= 0) {
      this.fireTimerMs = effectiveInterval;
      this.firePrimaryPattern();
    }

    const homingLevel = this.modifiers.homingLevel + (this.evolution.orbitalDrones > 0 ? 1 : 0);
    if (homingLevel > 0) {
      this.homingTimerMs -= deltaMs;
      const homingInterval = Math.max(260, 720 - homingLevel * 95);
      if (this.homingTimerMs <= 0) {
        this.homingTimerMs = homingInterval;
        this.fireHomingPackets(homingLevel);
      }
    }
  }

  private firePrimaryPattern(): void {
    const evo = this.evolution;
    const dmg = Math.round(evo.baseDamage * this.modifiers.damageMult);
    const speed = 780;
    const count = evo.shotCount;

    soundEngine.playShoot(evo.level);

    if (count === 1) {
      this.spawnPlayerBullet(this.player.x, this.player.y - 26, 0, -speed, dmg, false, false);
    } else if (count === 2) {
      this.spawnPlayerBullet(this.player.x - 14, this.player.y - 22, -16, -speed, dmg, false, false);
      this.spawnPlayerBullet(this.player.x + 14, this.player.y - 22, 16, -speed, dmg, false, false);
    } else {
      const halfSpread = Phaser.Math.DegToRad(evo.spreadDeg / 2);
      for (let i = 0; i < count; i++) {
        const t = count === 1 ? 0.5 : i / (count - 1);
        const angle = -Math.PI / 2 + Phaser.Math.Linear(-halfSpread, halfSpread, t);
        const vx = Math.cos(angle) * speed;
        const vy = Math.sin(angle) * speed;
        this.spawnPlayerBullet(this.player.x, this.player.y - 24, vx, vy, dmg, false, false);
      }
    }

    // Lv.5 Sovereign central piercing rail beam!
    if (evo.hasRailBeam) {
      this.spawnPlayerBullet(
        this.player.x,
        this.player.y - 34,
        0,
        -980,
        Math.round(dmg * 1.45),
        true,
        false
      );
    }
  }

  private fireHomingPackets(homingLevel: number): void {
    const dmg = Math.round((12 + homingLevel * 4) * this.modifiers.damageMult);
    const origins =
      this.orbitalDrones.length > 0
        ? this.orbitalDrones.map((d) => ({ x: d.x, y: d.y - 10 }))
        : [
            { x: this.player.x - 24, y: this.player.y - 10 },
            { x: this.player.x + 24, y: this.player.y - 10 },
          ];

    const shots = Math.min(origins.length, homingLevel >= 2 ? 2 : 1);
    for (let i = 0; i < shots; i++) {
      const o = origins[i % origins.length];
      this.spawnPlayerBullet(o.x, o.y, (i === 0 ? -1 : 1) * 90, -360, dmg, false, true);
    }
  }

  private spawnPlayerBullet(
    x: number,
    y: number,
    vx: number,
    vy: number,
    damage: number,
    piercing: boolean,
    homing: boolean
  ): void {
    const key = piercing ? 'bullet-rail' : homing ? 'bullet-homing' : 'bullet-player';
    const sprite = this.add.image(x, y, key).setDepth(16);
    if (!homing) {
      sprite.rotation = Math.atan2(vy, vx) + Math.PI / 2;
    }
    this.playerBullets.push({
      sprite,
      vx,
      vy,
      damage,
      piercing,
      homing,
      hitSet: new Set<object>(),
    });
  }

  private updatePlayerBullets(dt: number): void {
    for (let i = this.playerBullets.length - 1; i >= 0; i--) {
      const b = this.playerBullets[i];

      if (b.homing) {
        const target = this.findNearestHostile(b.sprite.x, b.sprite.y);
        if (target) {
          const desiredAngle = Math.atan2(target.y - b.sprite.y, target.x - b.sprite.x);
          const currentSpeed = 580;
          const desiredVx = Math.cos(desiredAngle) * currentSpeed;
          const desiredVy = Math.sin(desiredAngle) * currentSpeed;
          b.vx = Phaser.Math.Linear(b.vx, desiredVx, 0.14);
          b.vy = Phaser.Math.Linear(b.vy, desiredVy, 0.14);
        }
      }

      b.sprite.x += b.vx * dt;
      b.sprite.y += b.vy * dt;

      if (
        b.sprite.y < -50 ||
        b.sprite.y > GAME_HEIGHT + 50 ||
        b.sprite.x < -50 ||
        b.sprite.x > GAME_WIDTH + 50
      ) {
        b.sprite.destroy();
        this.playerBullets.splice(i, 1);
        continue;
      }

      let consumed = false;

      // Check enemy collisions
      for (let j = this.enemies.length - 1; j >= 0; j--) {
        const e = this.enemies[j];
        if (b.hitSet.has(e)) continue;
        const dist = Phaser.Math.Distance.Between(b.sprite.x, b.sprite.y, e.sprite.x, e.sprite.y);
        if (dist <= e.radius + 10) {
          b.hitSet.add(e);
          this.damageEnemy(j, b.damage);
          if (!b.piercing) {
            consumed = true;
            break;
          }
        }
      }

      // Check boss collision
      if (!consumed && this.boss && !b.hitSet.has(this.boss)) {
        const dist = Phaser.Math.Distance.Between(
          b.sprite.x,
          b.sprite.y,
          this.boss.sprite.x,
          this.boss.sprite.y
        );
        if (dist <= this.boss.radius + 12) {
          b.hitSet.add(this.boss);
          this.damageBoss(b.damage);
          if (!b.piercing) {
            consumed = true;
          }
        }
      }

      if (consumed) {
        this.spawnSparkBurst(b.sprite.x, b.sprite.y, 0x7dd3fc, 3);
        b.sprite.destroy();
        this.playerBullets.splice(i, 1);
      }
    }
  }

  private findNearestHostile(x: number, y: number): { x: number; y: number } | null {
    let best: { x: number; y: number } | null = null;
    let bestDist = Infinity;
    for (const e of this.enemies) {
      if (e.sprite.y < 20) continue;
      const d = Phaser.Math.Distance.Between(x, y, e.sprite.x, e.sprite.y);
      if (d < bestDist) {
        bestDist = d;
        best = { x: e.sprite.x, y: e.sprite.y };
      }
    }
    if (this.boss && this.boss.entered) {
      const d = Phaser.Math.Distance.Between(x, y, this.boss.sprite.x, this.boss.sprite.y);
      if (d < bestDist) {
        best = { x: this.boss.sprite.x, y: this.boss.sprite.y };
      }
    }
    return best;
  }

  private updateDirector(): void {
    for (const s of this.scheduledSpawns) {
      if (!s.spawned && this.levelElapsedMs >= s.triggerMs) {
        s.spawned = true;
        this.spawnWave(s.wave);
      }
    }

    const allWavesSpawned = this.scheduledSpawns.every((s) => s.spawned);
    const earlyClearReady =
      allWavesSpawned && this.enemies.length === 0 && this.levelElapsedMs > 12000;

    if (
      !this.bossTriggered &&
      (this.levelElapsedMs >= this.scenario.bossDelaySec * 1000 || earlyClearReady)
    ) {
      this.bossTriggered = true;
      this.triggerBossEncounter();
    }
  }

  private spawnWave(wave: WaveSpawn): void {
    for (let i = 0; i < wave.count; i++) {
      const timer = this.time.delayedCall(i * wave.spacingMs, () => {
        if (this.gameOver || this.stageTransitioning) return;
        const x = this.computeFormationX(wave.formation, i, wave.count);
        this.spawnEnemy(wave.kind, x, -42);
      });
      this.pendingSpawnTimers.push(timer);
    }
  }

  private computeFormationX(
    formation: WaveSpawn['formation'],
    index: number,
    count: number
  ): number {
    const margin = 58;
    const usable = GAME_WIDTH - margin * 2;
    switch (formation) {
      case 'line':
        return count <= 1 ? GAME_WIDTH / 2 : margin + (usable * index) / (count - 1);
      case 'v': {
        const mid = (count - 1) / 2;
        const offset = (index - mid) * 76;
        return Phaser.Math.Clamp(GAME_WIDTH / 2 + offset, margin, GAME_WIDTH - margin);
      }
      case 'sides':
        return index % 2 === 0 ? 78 + (index % 3) * 32 : GAME_WIDTH - 78 - (index % 3) * 32;
      case 'center':
        return GAME_WIDTH / 2 + (index - (count - 1) / 2) * 110;
      case 'random':
      default:
        return Phaser.Math.Between(margin, GAME_WIDTH - margin);
    }
  }

  private spawnEnemy(kind: EnemyKind, x: number, y: number): void {
    const hpMult = this.scenario.hpMultiplier;
    let spriteKey = 'enemy-scout';
    let baseHp = 32;
    let radius = 22;
    let score = 200;
    let vy = 118;

    switch (kind) {
      case 'rogue-packet':
        spriteKey = 'enemy-scout';
        baseHp = 28;
        vy = 135;
        score = 180;
        break;
      case 'drift-ping':
        spriteKey = 'enemy-scout';
        baseHp = 30;
        vy = 125;
        score = 220;
        break;
      case 'edge-shielder':
        spriteKey = 'enemy-heavy';
        baseHp = 95;
        radius = 30;
        vy = 72;
        score = 450;
        break;
      case 'zombie-vm':
        spriteKey = 'enemy-turret';
        baseHp = 44;
        vy = 105;
        score = 280;
        break;
      case 'burst-worker':
        spriteKey = 'enemy-scout';
        baseHp = 46;
        vy = 92;
        score = 320;
        break;
      case 'spin-node':
        spriteKey = 'enemy-turret';
        baseHp = 92;
        radius = 27;
        vy = 66;
        score = 520;
        break;
      case 'snipe-proxy':
        spriteKey = 'enemy-sniper';
        baseHp = 48;
        vy = 108;
        score = 360;
        break;
      case 'lockin-turret':
        spriteKey = 'enemy-heavy';
        baseHp = 115;
        radius = 30;
        vy = 62;
        score = 560;
        break;
      case 'cloaked-dash':
        spriteKey = 'enemy-sniper';
        baseHp = 38;
        vy = 175;
        score = 340;
        break;
      case 'ddos-carrier':
        spriteKey = 'enemy-heavy';
        baseHp = 170;
        radius = 34;
        vy = 56;
        score = 780;
        break;
      case 'billing-mine':
        spriteKey = 'enemy-turret';
        baseHp = 52;
        vy = 116;
        score = 360;
        break;
      case 'mirror-stalker':
        spriteKey = 'enemy-sniper';
        baseHp = 64;
        vy = 86;
        score = 420;
        break;
      case 'core-sentinel':
        spriteKey = 'enemy-heavy';
        baseHp = 185;
        radius = 34;
        vy = 60;
        score = 880;
        break;
    }

    const hp = Math.round(baseHp * hpMult);
    const sprite = this.add.image(x, y, spriteKey).setScale(0.75).setDepth(17);

    this.enemies.push({
      sprite,
      kind,
      hp,
      maxHp: hp,
      radius,
      score,
      ageMs: 0,
      fireCooldownMs: Phaser.Math.Between(900, 1550),
      baseX: x,
      vx: 0,
      vy,
      phase: Phaser.Math.FloatBetween(0, Math.PI * 2),
      hitFlashMs: 0,
    });
  }

  private updateEnemies(deltaMs: number, dt: number): void {
    const bSpeed = 230 * this.scenario.bulletSpeedMultiplier;

    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i];
      e.ageMs += deltaMs;

      if (e.hitFlashMs > 0) {
        e.hitFlashMs -= deltaMs;
        if (e.hitFlashMs <= 0) {
          e.sprite.clearTint();
        }
      }

      // Archetype movement patterns
      switch (e.kind) {
        case 'drift-ping':
          e.sprite.x = Phaser.Math.Clamp(
            e.baseX + Math.sin(e.ageMs * 0.004 + e.phase) * 78,
            34,
            GAME_WIDTH - 34
          );
          e.sprite.y += e.vy * dt;
          break;
        case 'mirror-stalker':
          e.sprite.x = Phaser.Math.Linear(e.sprite.x, this.player.x, 1.8 * dt);
          e.sprite.y += e.vy * dt;
          break;
        case 'cloaked-dash':
          e.sprite.alpha = 0.55 + Math.abs(Math.sin(e.ageMs * 0.009)) * 0.45;
          e.sprite.y += e.vy * dt;
          break;
        case 'spin-node':
        case 'billing-mine':
          e.sprite.rotation += dt * 2.2;
          e.sprite.y += e.vy * dt;
          break;
        default:
          e.sprite.y += e.vy * dt;
          break;
      }

      // Enemy firing logic
      e.fireCooldownMs -= deltaMs;
      if (e.fireCooldownMs <= 0 && e.sprite.y > 40 && e.sprite.y < GAME_HEIGHT * 0.72) {
        this.fireEnemyPattern(e, bSpeed);
      }

      // Direct collision with player core
      const playerDist = Phaser.Math.Distance.Between(
        e.sprite.x,
        e.sprite.y,
        this.player.x,
        this.player.y
      );
      if (playerDist < e.radius + PLAYER_CORE_RADIUS) {
        this.damagePlayer();
      }

      // Remove off-screen
      if (e.sprite.y > GAME_HEIGHT + 70) {
        e.sprite.destroy();
        this.enemies.splice(i, 1);
      }
    }
  }

  private fireEnemyPattern(e: EnemyEntity, baseSpeed: number): void {
    const x = e.sprite.x;
    const y = e.sprite.y + 14;
    const aimAngle = Math.atan2(this.player.y - y, this.player.x - x);

    switch (e.kind) {
      case 'rogue-packet':
      case 'drift-ping':
        this.spawnEnemyBullet(x, y, Math.cos(aimAngle) * baseSpeed, Math.sin(aimAngle) * baseSpeed);
        e.fireCooldownMs = 1750;
        break;
      case 'edge-shielder':
        this.spawnFanBullets(x, y, Math.PI / 2, 3, 0.32, baseSpeed * 0.95);
        e.fireCooldownMs = 1650;
        break;
      case 'burst-worker':
      case 'mirror-stalker':
        this.spawnFanBullets(x, y, aimAngle, 3, 0.16, baseSpeed * 1.05);
        e.fireCooldownMs = 1550;
        break;
      case 'snipe-proxy':
        this.spawnEnemyBullet(
          x,
          y,
          Math.cos(aimAngle) * baseSpeed * 1.45,
          Math.sin(aimAngle) * baseSpeed * 1.45,
          true
        );
        e.fireCooldownMs = 1600;
        break;
      case 'spin-node':
      case 'lockin-turret':
        this.spawnRingBullets(x, y, 8, e.ageMs * 0.002, baseSpeed * 0.82);
        e.fireCooldownMs = 1800;
        break;
      case 'ddos-carrier':
      case 'core-sentinel':
        this.spawnFanBullets(x, y, aimAngle, 5, 0.2, baseSpeed * 0.96, true);
        e.fireCooldownMs = 1500;
        break;
      case 'zombie-vm':
      case 'billing-mine':
      case 'cloaked-dash':
        this.spawnEnemyBullet(x, y, 0, baseSpeed * 1.05);
        e.fireCooldownMs = 1850;
        break;
    }
  }

  private damageEnemy(index: number, damage: number): void {
    const e = this.enemies[index];
    e.hp -= damage;
    e.hitFlashMs = 70;
    e.sprite.setTintFill(0xffffff);
    soundEngine.playHit();

    if (e.hp <= 0) {
      const x = e.sprite.x;
      const y = e.sprite.y;
      const kind = e.kind;
      const gained = this.scoreSystem.recordKill(e.score, this.modifiers.scoreBonusMult);
      this.addOverdrive(3.8);
      this.spawnFloatingText(x, y, `+${gained}`, '#fde047');
      this.spawnSparkBurst(x, y, 0xfb7185, 10);
      soundEngine.playEnemyExplode(e.maxHp >= 100);

      // Death-burst enemies scatter warning projectiles!
      if (kind === 'zombie-vm') {
        this.spawnRingBullets(x, y, 4, Math.PI / 4, 195 * this.scenario.bulletSpeedMultiplier);
      } else if (kind === 'billing-mine') {
        this.spawnRingBullets(x, y, 8, 0, 205 * this.scenario.bulletSpeedMultiplier);
      }

      // Drop loot
      this.spawnPickup(x, y, 'shard');
      const roll = Math.random();
      if (roll < 0.08 && this.hp < this.maxHp) {
        this.spawnPickup(x + 14, y, 'heal');
      } else if (roll < 0.17) {
        this.spawnPickup(x - 14, y, 'emp');
      }

      e.sprite.destroy();
      this.enemies.splice(index, 1);
    }
  }

  private triggerBossEncounter(): void {
    soundEngine.playBossWarning();
    this.showBanner(
      `⚠ WARNING ⚠\n${this.scenario.boss.name}\n${this.scenario.boss.subtitle}`,
      '#fb7185',
      2200
    );

    const timer = this.time.delayedCall(2000, () => {
      if (this.gameOver || this.stageTransitioning) return;
      const cfg = this.scenario.boss;
      const sprite = this.add
        .image(GAME_WIDTH / 2, -95, cfg.spriteKey)
        .setScale(0.92)
        .setDepth(18);

      this.boss = {
        sprite,
        config: cfg,
        hp: cfg.hp,
        maxHp: cfg.hp,
        radius: 64,
        ageMs: 0,
        entered: false,
        fireTimerMs: 900,
        altTimerMs: 2400,
        spiralAngle: 0,
        hitFlashMs: 0,
      };
      this.bossFightStartMs = performance.now();
      this.bossNameText
        .setText(`${cfg.name} — ${cfg.subtitle}`)
        .setVisible(true);
    });
    this.pendingSpawnTimers.push(timer);
  }

  private updateBoss(deltaMs: number, dt: number): void {
    const boss = this.boss;
    if (!boss) return;

    boss.ageMs += deltaMs;
    if (boss.hitFlashMs > 0) {
      boss.hitFlashMs -= deltaMs;
      if (boss.hitFlashMs <= 0) {
        boss.sprite.clearTint();
      }
    }

    // Entrance glide
    if (!boss.entered) {
      boss.sprite.y = Phaser.Math.Linear(boss.sprite.y, 195, 3.2 * dt);
      if (Math.abs(boss.sprite.y - 195) < 4) {
        boss.entered = true;
      }
      return;
    }

    const hpRatio = boss.hp / boss.maxHp;
    const isPhase2 = hpRatio <= 0.55;
    const isPhase3 = boss.config.patternId === 5 && hpRatio <= 0.33;

    // Boss horizontal hover movement
    const swaySpeed = isPhase3 ? 0.0022 : isPhase2 ? 0.0017 : 0.0012;
    const swayAmp = isPhase2 ? 155 : 120;
    boss.sprite.x = GAME_WIDTH / 2 + Math.sin(boss.ageMs * swaySpeed) * swayAmp;
    boss.sprite.y = 195 + Math.cos(boss.ageMs * 0.002) * 18;

    const bSpeed = 235 * this.scenario.bulletSpeedMultiplier;
    const x = boss.sprite.x;
    const y = boss.sprite.y + 30;
    const aimAngle = Math.atan2(this.player.y - y, this.player.x - x);

    boss.fireTimerMs -= deltaMs;
    boss.altTimerMs -= deltaMs;

    if (boss.fireTimerMs <= 0) {
      switch (boss.config.patternId) {
        case 1:
          // NAT-CRUSHER: dual port fans + phase 2 ring
          this.spawnFanBullets(x - 48, y, Math.PI / 2, 5, 0.24, bSpeed * 0.92);
          this.spawnFanBullets(x + 48, y, Math.PI / 2, 5, 0.24, bSpeed * 0.92);
          boss.fireTimerMs = isPhase2 ? 980 : 1250;
          break;
        case 2:
          // FORK-BOMB: spread volley + periodic VM drone summon
          this.spawnFanBullets(x, y, aimAngle, isPhase2 ? 7 : 5, 0.2, bSpeed * 0.96, true);
          boss.fireTimerMs = isPhase2 ? 900 : 1180;
          break;
        case 3:
          // BGP-HIJACKER: rotating double spiral from 3 nodes
          boss.spiralAngle += 0.38;
          this.spawnRingBullets(x, y, isPhase2 ? 8 : 6, boss.spiralAngle, bSpeed * 0.9);
          boss.fireTimerMs = isPhase2 ? 420 : 560;
          break;
        case 4:
          // THROTTLE-LORD: side lane walls + center aimed burst
          this.spawnEnemyBullet(x - 90, y, 0, bSpeed * 1.15, true);
          this.spawnEnemyBullet(x + 90, y, 0, bSpeed * 1.15, true);
          this.spawnFanBullets(x, y, aimAngle, isPhase2 ? 7 : 5, 0.18, bSpeed);
          boss.fireTimerMs = isPhase2 ? 760 : 980;
          break;
        case 5:
          // MONOLITH-ZERO: 3-phase singularity mandala
          boss.spiralAngle += isPhase3 ? 0.32 : 0.24;
          this.spawnRingBullets(
            x,
            y,
            isPhase3 ? 12 : isPhase2 ? 10 : 8,
            boss.spiralAngle,
            bSpeed * (isPhase3 ? 1.05 : 0.92),
            isPhase3
          );
          boss.fireTimerMs = isPhase3 ? 440 : isPhase2 ? 540 : 680;
          break;
      }
    }

    if (boss.altTimerMs <= 0) {
      if (boss.config.patternId === 2 && this.enemies.length < 4) {
        this.spawnEnemy('rogue-packet', x - 65, y);
        this.spawnEnemy('rogue-packet', x + 65, y);
        boss.altTimerMs = 4200;
      } else if (boss.config.patternId === 5 && isPhase2) {
        this.spawnFanBullets(x - 62, y, aimAngle, 3, 0.16, bSpeed * 1.15, true);
        this.spawnFanBullets(x + 62, y, aimAngle, 3, 0.16, bSpeed * 1.15, true);
        boss.altTimerMs = isPhase3 ? 1500 : 2200;
      } else if (isPhase2) {
        this.spawnRingBullets(x, y, 10, boss.ageMs * 0.003, bSpeed * 0.84);
        boss.altTimerMs = 2600;
      } else {
        this.spawnFanBullets(x, y, aimAngle, 3, 0.18, bSpeed * 1.08);
        boss.altTimerMs = 2800;
      }
    }
  }

  private damageBoss(damage: number): void {
    if (!this.boss || !this.boss.entered) return;
    this.boss.hp -= damage;
    this.boss.hitFlashMs = 55;
    this.boss.sprite.setTintFill(0xffffff);
    soundEngine.playHit();

    if (this.boss.hp <= 0) {
      this.handleBossDefeated();
    }
  }

  private handleBossDefeated(): void {
    const boss = this.boss;
    if (!boss) return;
    this.stageTransitioning = true;
    this.clearPendingTimers();

    const bx = boss.sprite.x;
    const by = boss.sprite.y;
    const bossScore = boss.config.score;
    const bossFightSec = (performance.now() - this.bossFightStartMs) / 1000;

    boss.sprite.destroy();
    this.boss = null;
    this.bossNameText.setVisible(false);
    this.bossBarGraphics.clear();

    // Clear all remaining enemies and bullets into score bonuses!
    const canceled = this.enemyBullets.length;
    for (const eb of this.enemyBullets) {
      this.spawnSparkBurst(eb.sprite.x, eb.sprite.y, 0x38bdf8, 2);
      eb.sprite.destroy();
    }
    this.enemyBullets = [];
    this.scoreSystem.recordBulletCancel(canceled, this.modifiers.scoreBonusMult);

    for (const e of this.enemies) {
      this.spawnSparkBurst(e.sprite.x, e.sprite.y, 0xfacc15, 6);
      e.sprite.destroy();
    }
    this.enemies = [];

    const gained = this.scoreSystem.recordKill(bossScore, this.modifiers.scoreBonusMult);
    this.spawnFloatingText(bx, by, `BOSS CLEAR +${gained}`, '#fde047');
    this.spawnSparkBurst(bx, by, 0xfde047, 28);
    this.spawnSparkBurst(bx, by, 0x38bdf8, 20);
    this.cameras.main.shake(320, 0.015);
    this.cameras.main.flash(260, 255, 250, 205);
    soundEngine.playEnemyExplode(true);

    const bonus = this.scoreSystem.applyLevelClearBonus(this.currentLevel, bossFightSec);
    const isCampaignVictory = this.currentLevel === 5;
    if (isCampaignVictory) {
      this.campaignCleared = true;
    }

    this.time.delayedCall(950, () => {
      if (this.gameOver) return;
      soundEngine.playEvolution();
      const choices = draftUpgradeChoices(3);
      const nextLevel = this.currentLevel + 1;

      overlayManager.showEvolutionDraft({
        clearedLevel: this.currentLevel,
        nextLevel,
        bonus,
        choices,
        isCampaignVictory,
        onSelectUpgrade: (picked) => {
          this.modifiers = applyUpgradeCard(this.modifiers, picked.id);
          const nextEvo = getEvolutionForLevel(nextLevel);
          this.maxHp = 5 + nextEvo.bonusMaxHp + this.modifiers.bonusMaxHp;
          // Heal +1 HP on level clear plus any Cloud Shield heal.
          this.hp = Math.min(this.maxHp, this.hp + 1 + this.modifiers.healHp);
          if (this.modifiers.instantOverdrive > 0) {
            this.addOverdrive(this.modifiers.instantOverdrive);
          }
          this.startLevel(nextLevel);
        },
        onFinishCampaign: () => {
          this.finishRun(true);
        },
      });
    });
  }

  private spawnEnemyBullet(
    x: number,
    y: number,
    vx: number,
    vy: number,
    big = false
  ): void {
    const sprite = this.add
      .image(x, y, big ? 'bullet-enemy-big' : 'bullet-enemy')
      .setDepth(19);
    this.enemyBullets.push({
      sprite,
      vx,
      vy,
      radius: big ? 9 : 6,
      grazed: false,
    });
  }

  private spawnFanBullets(
    x: number,
    y: number,
    centerAngle: number,
    count: number,
    stepRad: number,
    speed: number,
    big = false
  ): void {
    const start = centerAngle - ((count - 1) * stepRad) / 2;
    for (let i = 0; i < count; i++) {
      const a = start + i * stepRad;
      this.spawnEnemyBullet(x, y, Math.cos(a) * speed, Math.sin(a) * speed, big);
    }
  }

  private spawnRingBullets(
    x: number,
    y: number,
    count: number,
    angleOffset: number,
    speed: number,
    big = false
  ): void {
    for (let i = 0; i < count; i++) {
      const a = angleOffset + (i * Math.PI * 2) / count;
      this.spawnEnemyBullet(x, y, Math.cos(a) * speed, Math.sin(a) * speed, big);
    }
  }

  private updateEnemyBullets(dt: number): void {
    for (let i = this.enemyBullets.length - 1; i >= 0; i--) {
      const b = this.enemyBullets[i];
      b.sprite.x += b.vx * dt;
      b.sprite.y += b.vy * dt;

      if (
        b.sprite.x < -36 ||
        b.sprite.x > GAME_WIDTH + 36 ||
        b.sprite.y < -36 ||
        b.sprite.y > GAME_HEIGHT + 36
      ) {
        b.sprite.destroy();
        this.enemyBullets.splice(i, 1);
        continue;
      }

      const dist = Phaser.Math.Distance.Between(
        b.sprite.x,
        b.sprite.y,
        this.player.x,
        this.player.y
      );

      // Core Hitbox Collision
      if (dist <= b.radius + PLAYER_CORE_RADIUS) {
        b.sprite.destroy();
        this.enemyBullets.splice(i, 1);
        this.damagePlayer();
        continue;
      }

      // Near-Miss Graze Detection
      if (!b.grazed && this.invulnMs <= 0 && dist <= b.radius + PLAYER_GRAZE_RADIUS) {
        b.grazed = true;
        const gained = this.scoreSystem.recordGraze(this.modifiers.scoreBonusMult);
        this.addOverdrive(4.2);
        soundEngine.playGraze();
        this.spawnSparkBurst(this.player.x, this.player.y, 0x38bdf8, 4);
        this.spawnFloatingText(this.player.x + 18, this.player.y - 18, `GRAZE +${gained}`, '#38bdf8');
      }
    }
  }

  private damagePlayer(): void {
    if (this.invulnMs > 0 || this.overdriveActiveMs > 0 || this.gameOver) return;

    this.hp -= 1;
    this.invulnMs = PLAYER_INVULN_MS;
    this.scoreSystem.recordPlayerHit();
    soundEngine.playPlayerHit();
    this.cameras.main.shake(180, 0.012);
    this.cameras.main.flash(140, 244, 63, 94);
    this.spawnSparkBurst(this.player.x, this.player.y, 0xfb7185, 14);
    this.spawnFloatingText(this.player.x, this.player.y - 24, 'HIT!', '#fb7185');

    // Clear bullets immediately around player to prevent unfair double-hit.
    for (let i = this.enemyBullets.length - 1; i >= 0; i--) {
      const b = this.enemyBullets[i];
      if (Phaser.Math.Distance.Between(b.sprite.x, b.sprite.y, this.player.x, this.player.y) < 110) {
        b.sprite.destroy();
        this.enemyBullets.splice(i, 1);
      }
    }

    if (this.hp <= 0) {
      this.finishRun(this.campaignCleared);
    }
  }

  private addOverdrive(amount: number): void {
    this.overdrive = Math.min(
      OVERDRIVE_MAX,
      this.overdrive + amount * this.modifiers.overdriveChargeMult
    );
  }

  public triggerOverdrive(): void {
    if (this.paused || this.gameOver || this.stageTransitioning) return;
    if (this.overdrive < OVERDRIVE_MAX) return;

    this.overdrive = 0;
    this.overdriveActiveMs = OVERDRIVE_DURATION_MS;
    this.invulnMs = Math.max(this.invulnMs, OVERDRIVE_DURATION_MS + 350);
    soundEngine.playOverdrive();
    this.cameras.main.shake(260, 0.014);
    this.cameras.main.flash(200, 56, 189, 248);

    // Bullet Cancel: convert ALL enemy bullets into flying score Data Shards!
    const canceledCount = this.enemyBullets.length;
    for (const eb of this.enemyBullets) {
      this.spawnPickup(eb.sprite.x, eb.sprite.y, 'shard');
      this.spawnSparkBurst(eb.sprite.x, eb.sprite.y, 0x38bdf8, 2);
      eb.sprite.destroy();
    }
    this.enemyBullets = [];

    if (canceledCount > 0) {
      const gained = this.scoreSystem.recordBulletCancel(canceledCount, this.modifiers.scoreBonusMult);
      this.spawnFloatingText(
        this.player.x,
        this.player.y - 44,
        `WEB-PULSE! CANCEL ${canceledCount} (+${gained})`,
        '#fde047'
      );
    } else {
      this.spawnFloatingText(this.player.x, this.player.y - 44, 'WEB-PULSE OVERDRIVE!', '#38bdf8');
    }

    // Heavy EMP AoE damage to all enemies and boss
    const empDamage = Math.round((130 + this.evolution.level * 45) * this.modifiers.damageMult);
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      this.damageEnemy(i, empDamage);
    }
    if (this.boss && this.boss.entered) {
      this.damageBoss(empDamage * 1.4);
    }
  }

  private spawnPickup(x: number, y: number, kind: 'shard' | 'heal' | 'emp'): void {
    const key = kind === 'heal' ? 'pickup-heal' : kind === 'emp' ? 'pickup-emp' : 'pickup-shard';
    const sprite = this.add.image(x, y, key).setScale(0.9).setDepth(16);
    this.pickups.push({
      sprite,
      kind,
      vx: Phaser.Math.FloatBetween(-28, 28),
      vy: Phaser.Math.FloatBetween(-60, -20),
    });
  }

  private updatePickups(dt: number): void {
    const magnetRadius = 115 * this.modifiers.magnetRadiusMult;
    for (let i = this.pickups.length - 1; i >= 0; i--) {
      const p = this.pickups[i];
      p.vy = Math.min(180, p.vy + 220 * dt);

      const dist = Phaser.Math.Distance.Between(p.sprite.x, p.sprite.y, this.player.x, this.player.y);
      if (dist < magnetRadius || this.overdriveActiveMs > 0) {
        const angle = Math.atan2(this.player.y - p.sprite.y, this.player.x - p.sprite.x);
        p.vx = Math.cos(angle) * 520;
        p.vy = Math.sin(angle) * 520;
      }

      p.sprite.x += p.vx * dt;
      p.sprite.y += p.vy * dt;

      if (dist < 28) {
        soundEngine.playPickup();
        if (p.kind === 'shard') {
          const gained = this.scoreSystem.recordPickup(100, this.modifiers.scoreBonusMult);
          this.addOverdrive(1.5);
          this.spawnFloatingText(p.sprite.x, p.sprite.y, `+${gained}`, '#7dd3fc');
        } else if (p.kind === 'heal') {
          this.hp = Math.min(this.maxHp, this.hp + 1);
          this.spawnFloatingText(p.sprite.x, p.sprite.y, 'HP +1', '#4ade80');
        } else if (p.kind === 'emp') {
          this.addOverdrive(25);
          this.spawnFloatingText(p.sprite.x, p.sprite.y, 'EMP +25%', '#facc15');
        }
        p.sprite.destroy();
        this.pickups.splice(i, 1);
        continue;
      }

      if (p.sprite.y > GAME_HEIGHT + 40) {
        p.sprite.destroy();
        this.pickups.splice(i, 1);
      }
    }
  }

  private spawnSparkBurst(x: number, y: number, tint: number, count: number): void {
    for (let i = 0; i < count; i++) {
      const p = this.add.image(x, y, 'particle-spark').setTint(tint).setDepth(25);
      const angle = Phaser.Math.FloatBetween(0, Math.PI * 2);
      const dist = Phaser.Math.FloatBetween(18, 68);
      this.tweens.add({
        targets: p,
        x: x + Math.cos(angle) * dist,
        y: y + Math.sin(angle) * dist,
        alpha: 0,
        scale: 0.1,
        duration: Phaser.Math.Between(220, 420),
        onComplete: () => p.destroy(),
      });
    }
  }

  private spawnFloatingText(x: number, y: number, content: string, color: string): void {
    const text = this.add
      .text(x, y, content, {
        fontSize: '13px',
        fontStyle: 'bold',
        color,
        stroke: '#020617',
        strokeThickness: 3,
      })
      .setOrigin(0.5)
      .setDepth(35);
    this.floatingTexts.push({ text, lifeMs: 650, vy: -46 });
  }

  private updateFloatingTexts(deltaMs: number): void {
    const dt = deltaMs / 1000;
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const ft = this.floatingTexts[i];
      ft.lifeMs -= deltaMs;
      ft.text.y += ft.vy * dt;
      ft.text.setAlpha(Math.max(0, ft.lifeMs / 650));
      if (ft.lifeMs <= 0) {
        ft.text.destroy();
        this.floatingTexts.splice(i, 1);
      }
    }
  }

  private drawFx(): void {
    this.fxGraphics.clear();
    if (this.overdriveActiveMs > 0) {
      const progress = 1 - this.overdriveActiveMs / OVERDRIVE_DURATION_MS;
      const radius = 36 + progress * 460;
      const alpha = Math.max(0, 1 - progress);
      this.fxGraphics.lineStyle(4, 0x38bdf8, alpha * 0.9);
      this.fxGraphics.strokeCircle(this.player.x, this.player.y, radius);
      this.fxGraphics.lineStyle(2, 0xfde047, alpha * 0.75);
      this.fxGraphics.strokeCircle(this.player.x, this.player.y, radius * 0.72);
    }
  }

  private drawHud(): void {
    // Score & Combo
    this.hudScoreText.setText(this.scoreSystem.score.toLocaleString('en-US'));
    this.hudComboText.setText(
      `COMBO ${this.scoreSystem.combo} · x${this.scoreSystem.getMultiplier().toFixed(2)}`
    );

    // HP Pips
    this.hudHpGraphics.clear();
    for (let i = 0; i < this.maxHp; i++) {
      const px = 66 + i * 18;
      const py = 54;
      const filled = i < this.hp;
      this.hudHpGraphics.fillStyle(filled ? 0x4ade80 : 0x1e293b, filled ? 1 : 0.9);
      this.hudHpGraphics.fillRoundedRect(px, py, 14, 10, 3);
      this.hudHpGraphics.lineStyle(1, filled ? 0xbbf7d0 : 0x475569, 0.85);
      this.hudHpGraphics.strokeRoundedRect(px, py, 14, 10, 3);
    }

    // Overdrive Gauge
    const odRatio = Phaser.Math.Clamp(this.overdrive / OVERDRIVE_MAX, 0, 1);
    const odReady = odRatio >= 1;
    this.hudOdGraphics.clear();
    this.hudOdGraphics.fillStyle(0x0f172a, 0.85);
    this.hudOdGraphics.fillRoundedRect(18, GAME_HEIGHT - 26, 230, 12, 6);
    this.hudOdGraphics.fillStyle(odReady ? 0xfacc15 : 0x38bdf8, 1);
    this.hudOdGraphics.fillRoundedRect(18, GAME_HEIGHT - 26, Math.max(6, 230 * odRatio), 12, 6);
    this.hudOdGraphics.lineStyle(1.2, odReady ? 0xfef08a : 0x7dd3fc, 0.85);
    this.hudOdGraphics.strokeRoundedRect(18, GAME_HEIGHT - 26, 230, 12, 6);

    const tr = t();
    this.hudOdLabel.setText(
      odReady ? tr.overdriveReadyHud : tr.overdriveHud(Math.floor(this.overdrive))
    );
    this.hudOdLabel.setColor(odReady ? '#fde047' : '#7dd3fc');

    if (odReady) {
      const pulse = 1 + Math.sin(this.time.now * 0.012) * 0.08;
      this.odButtonBg.setScale(pulse);
      this.odButtonBg.setFillStyle(0xf59e0b, 0.95);
      this.odButtonBg.setStrokeStyle(3, 0xfef08a, 1);
      this.odButtonText.setText(tr.empReadyBtn);
      this.odButtonText.setColor('#090d16');
    } else {
      this.odButtonBg.setScale(1);
      this.odButtonBg.setFillStyle(0x1e3a8a, 0.72);
      this.odButtonBg.setStrokeStyle(2, 0x38bdf8, 0.7);
      this.odButtonText.setText(`EMP\n${Math.floor(this.overdrive)}%`);
      this.odButtonText.setColor('#e0f2fe');
    }

    // Boss HP Bar
    this.bossBarGraphics.clear();
    if (this.boss && this.boss.entered) {
      const barW = GAME_WIDTH - 64;
      const barX = 32;
      const barY = 114;
      const ratio = Phaser.Math.Clamp(this.boss.hp / this.boss.maxHp, 0, 1);
      this.bossBarGraphics.fillStyle(0x090d16, 0.88);
      this.bossBarGraphics.fillRoundedRect(barX, barY, barW, 12, 6);
      this.bossBarGraphics.fillStyle(0xf43f5e, 1);
      this.bossBarGraphics.fillRoundedRect(barX, barY, barW * ratio, 12, 6);
      this.bossBarGraphics.lineStyle(1.5, 0xfda4af, 0.9);
      this.bossBarGraphics.strokeRoundedRect(barX, barY, barW, 12, 6);
    }
  }

  private togglePause(): void {
    if (this.gameOver || this.stageTransitioning) return;
    this.paused = !this.paused;
    if (this.paused) {
      soundEngine.stopBgm();
      this.time.paused = true;
      overlayManager.showPauseMenu({
        onResume: () => {
          this.paused = false;
          this.time.paused = false;
          soundEngine.startBgm(this.currentLevel);
        },
        onQuitToTitle: () => {
          this.cleanupAndReturnToTitle();
        },
        onLanguageChanged: () => {
          const curTr = t();
          const evoName = curTr.evolutions[this.evolution.level]?.name || this.evolution.koreanName;
          this.hudEvoText.setText(`Lv.${this.evolution.level} ${evoName}`);
          this.drawHud();
        },
      });
    } else {
      overlayManager.clear();
      this.time.paused = false;
      soundEngine.startBgm(this.currentLevel);
    }
  }

  private finishRun(cleared: boolean): void {
    if (this.gameOver) return;
    this.gameOver = true;
    this.clearPendingTimers();
    soundEngine.stopBgm();

    const durationSec = Math.max(1, Math.round((performance.now() - this.runStartMs) / 1000));
    const summary: RunSummary = {
      playerId: this.playerId,
      score: this.scoreSystem.score,
      levelReached: this.currentLevel,
      spiderLevel: this.evolution.level,
      cleared,
      maxCombo: this.scoreSystem.maxCombo,
      grazeCount: this.scoreSystem.grazeCount,
      kills: this.scoreSystem.kills,
      durationSec,
    };

    const submitPromise = submitScore({
      playerId: summary.playerId,
      score: summary.score,
      levelReached: summary.levelReached,
      spiderLevel: summary.spiderLevel,
      cleared: summary.cleared,
      maxCombo: summary.maxCombo,
      grazeCount: summary.grazeCount,
      durationSec: summary.durationSec,
    });

    const reopenResult = () => {
      overlayManager.showGameOverModal(summary, submitPromise, {
        onRetry: () => {
          this.scene.restart({ playerId: this.playerId });
        },
        onOpenLeaderboard: () => {
          overlayManager.showLeaderboardModal(this.playerId, reopenResult);
        },
        onTitle: () => {
          this.cleanupAndReturnToTitle();
        },
      });
    };

    reopenResult();
  }

  private cleanupAndReturnToTitle(): void {
    this.clearPendingTimers();
    this.time.paused = false;
    soundEngine.stopBgm();
    this.inputCtrl?.destroy();
    this.scene.start('TitleScene');
  }
}
