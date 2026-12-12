import Phaser from 'phaser';
import {
  MOBILE_DRAG_SENSITIVITY,
  PLAYER_BOUNDS,
  PLAYER_FOCUS_SPEED,
  PLAYER_MAX_SPEED,
} from '../config/constants';

export interface MovementResult {
  vx: number;
  vy: number;
  isFocus: boolean;
}

export class InputController {
  private scene: Phaser.Scene;
  private cursors: Phaser.Types.Input.Keyboard.CursorKeys | null = null;
  private keyW: Phaser.Input.Keyboard.Key | null = null;
  private keyA: Phaser.Input.Keyboard.Key | null = null;
  private keyS: Phaser.Input.Keyboard.Key | null = null;
  private keyD: Phaser.Input.Keyboard.Key | null = null;
  private keyShift: Phaser.Input.Keyboard.Key | null = null;
  private keySpace: Phaser.Input.Keyboard.Key | null = null;
  private keyX: Phaser.Input.Keyboard.Key | null = null;
  private keyP: Phaser.Input.Keyboard.Key | null = null;
  private keyEsc: Phaser.Input.Keyboard.Key | null = null;

  private activePointerId: number | null = null;
  private lastPointerX = 0;
  private lastPointerY = 0;
  private pendingDragDx = 0;
  private pendingDragDy = 0;
  private lastTapTime = 0;

  private onOverdriveCallback: () => void;
  private onPauseCallback: () => void;

  constructor(
    scene: Phaser.Scene,
    onOverdrive: () => void,
    onPause: () => void
  ) {
    this.scene = scene;
    this.onOverdriveCallback = onOverdrive;
    this.onPauseCallback = onPause;
    this.bindInputs();
  }

  private bindInputs(): void {
    const kb = this.scene.input.keyboard;
    if (kb) {
      this.cursors = kb.createCursorKeys();
      this.keyW = kb.addKey(Phaser.Input.Keyboard.KeyCodes.W);
      this.keyA = kb.addKey(Phaser.Input.Keyboard.KeyCodes.A);
      this.keyS = kb.addKey(Phaser.Input.Keyboard.KeyCodes.S);
      this.keyD = kb.addKey(Phaser.Input.Keyboard.KeyCodes.D);
      this.keyShift = kb.addKey(Phaser.Input.Keyboard.KeyCodes.SHIFT);
      this.keySpace = kb.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
      this.keyX = kb.addKey(Phaser.Input.Keyboard.KeyCodes.X);
      this.keyP = kb.addKey(Phaser.Input.Keyboard.KeyCodes.P);
      this.keyEsc = kb.addKey(Phaser.Input.Keyboard.KeyCodes.ESC);

      this.keySpace.on('down', () => this.onOverdriveCallback());
      this.keyX.on('down', () => this.onOverdriveCallback());
      this.keyP.on('down', () => this.onPauseCallback());
      this.keyEsc.on('down', () => this.onPauseCallback());
    }

    // Prevent browser context menu on right-click and bind right-click to Overdrive.
    this.scene.input.mouse?.disableContextMenu();

    this.scene.input.on('pointerdown', (pointer: Phaser.Input.Pointer, currentlyOver: Phaser.GameObjects.GameObject[]) => {
      // Ignore clicks on interactive HUD buttons.
      if (currentlyOver.length > 0) {
        return;
      }
      if (pointer.rightButtonDown()) {
        this.onOverdriveCallback();
        return;
      }
      // Double-tap anywhere on screen triggers Overdrive on touch devices.
      const now = performance.now();
      if (pointer.wasTouch && now - this.lastTapTime < 280) {
        this.onOverdriveCallback();
        this.lastTapTime = 0;
      } else if (pointer.wasTouch) {
        this.lastTapTime = now;
      }

      if (this.activePointerId === null) {
        this.activePointerId = pointer.id;
        this.lastPointerX = pointer.x;
        this.lastPointerY = pointer.y;
      }
    });

    this.scene.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      if (this.activePointerId === pointer.id && pointer.isDown) {
        const sensitivity = pointer.wasTouch ? MOBILE_DRAG_SENSITIVITY : 1.05;
        this.pendingDragDx += (pointer.x - this.lastPointerX) * sensitivity;
        this.pendingDragDy += (pointer.y - this.lastPointerY) * sensitivity;
        this.lastPointerX = pointer.x;
        this.lastPointerY = pointer.y;
      }
    });

    const releasePointer = (pointer: Phaser.Input.Pointer) => {
      if (this.activePointerId === pointer.id) {
        this.activePointerId = null;
      }
    };
    this.scene.input.on('pointerup', releasePointer);
    this.scene.input.on('pointerupoutside', releasePointer);
  }

  public updatePlayerPosition(
    player: Phaser.GameObjects.Image,
    deltaMs: number
  ): MovementResult {
    const dt = Math.min(0.05, deltaMs / 1000);
    const isFocus = Boolean(this.keyShift?.isDown);
    const speed = isFocus ? PLAYER_FOCUS_SPEED : PLAYER_MAX_SPEED;

    let kx = 0;
    let ky = 0;
    if (this.cursors?.left.isDown || this.keyA?.isDown) kx -= 1;
    if (this.cursors?.right.isDown || this.keyD?.isDown) kx += 1;
    if (this.cursors?.up.isDown || this.keyW?.isDown) ky -= 1;
    if (this.cursors?.down.isDown || this.keyS?.isDown) ky += 1;

    let moveX = 0;
    let moveY = 0;

    if (kx !== 0 || ky !== 0) {
      const len = Math.hypot(kx, ky);
      moveX = (kx / len) * speed * dt;
      moveY = (ky / len) * speed * dt;
      this.pendingDragDx = 0;
      this.pendingDragDy = 0;
    } else if (this.pendingDragDx !== 0 || this.pendingDragDy !== 0) {
      // Clamp relative drag per frame to fair cross-platform max speed.
      const maxStep = PLAYER_MAX_SPEED * 1.35 * dt;
      const dist = Math.hypot(this.pendingDragDx, this.pendingDragDy);
      if (dist > maxStep && dist > 0) {
        moveX = (this.pendingDragDx / dist) * maxStep;
        moveY = (this.pendingDragDy / dist) * maxStep;
        this.pendingDragDx -= moveX;
        this.pendingDragDy -= moveY;
      } else {
        moveX = this.pendingDragDx;
        moveY = this.pendingDragDy;
        this.pendingDragDx = 0;
        this.pendingDragDy = 0;
      }
    }

    const nextX = Phaser.Math.Clamp(player.x + moveX, PLAYER_BOUNDS.minX, PLAYER_BOUNDS.maxX);
    const nextY = Phaser.Math.Clamp(player.y + moveY, PLAYER_BOUNDS.minY, PLAYER_BOUNDS.maxY);

    const actualVx = dt > 0 ? (nextX - player.x) / dt : 0;
    const actualVy = dt > 0 ? (nextY - player.y) / dt : 0;

    player.setPosition(nextX, nextY);

    return { vx: actualVx, vy: actualVy, isFocus };
  }

  public destroy(): void {
    this.activePointerId = null;
    this.pendingDragDx = 0;
    this.pendingDragDy = 0;
  }
}
