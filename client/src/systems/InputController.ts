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

const DOUBLE_TAP_WINDOW_MS = 280;
const DOUBLE_TAP_MAX_DIST_PX = 48;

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
  private frameDragDx = 0;
  private frameDragDy = 0;
  private lastTapTime = 0;
  private lastTapX = 0;
  private lastTapY = 0;

  private onOverdriveCallback: () => void;
  private onPauseCallback: () => void;

  private boundPointerDown?: (
    pointer: Phaser.Input.Pointer,
    currentlyOver: Phaser.GameObjects.GameObject[]
  ) => void;
  private boundPointerMove?: (pointer: Phaser.Input.Pointer) => void;
  private boundPointerUp?: (pointer: Phaser.Input.Pointer) => void;
  private boundOverdriveKey?: () => void;
  private boundPauseKey?: () => void;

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

  private isFormElementFocused(): boolean {
    const tag = (document.activeElement as HTMLElement | null)?.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
  }

  private bindInputs(): void {
    const kb = this.scene.input.keyboard;
    this.boundOverdriveKey = () => {
      if (!this.isFormElementFocused()) this.onOverdriveCallback();
    };
    this.boundPauseKey = () => {
      if (!this.isFormElementFocused()) this.onPauseCallback();
    };

    if (kb) {
      kb.enabled = true;
      // Never globally capture printable keys (W/A/S/D/P/X) so HTML inputs always receive them cleanly.
      this.cursors = kb.addKeys(
        {
          up: Phaser.Input.Keyboard.KeyCodes.UP,
          down: Phaser.Input.Keyboard.KeyCodes.DOWN,
          left: Phaser.Input.Keyboard.KeyCodes.LEFT,
          right: Phaser.Input.Keyboard.KeyCodes.RIGHT,
          space: Phaser.Input.Keyboard.KeyCodes.SPACE,
          shift: Phaser.Input.Keyboard.KeyCodes.SHIFT,
        },
        false
      ) as Phaser.Types.Input.Keyboard.CursorKeys;
      this.keyW = kb.addKey(Phaser.Input.Keyboard.KeyCodes.W, false);
      this.keyA = kb.addKey(Phaser.Input.Keyboard.KeyCodes.A, false);
      this.keyS = kb.addKey(Phaser.Input.Keyboard.KeyCodes.S, false);
      this.keyD = kb.addKey(Phaser.Input.Keyboard.KeyCodes.D, false);
      this.keyShift = this.cursors.shift;
      this.keySpace = this.cursors.space;
      this.keyX = kb.addKey(Phaser.Input.Keyboard.KeyCodes.X, false);
      this.keyP = kb.addKey(Phaser.Input.Keyboard.KeyCodes.P, false);
      this.keyEsc = kb.addKey(Phaser.Input.Keyboard.KeyCodes.ESC, false);

      this.keySpace.on('down', this.boundOverdriveKey);
      this.keyX.on('down', this.boundOverdriveKey);
      this.keyP.on('down', this.boundPauseKey);
      this.keyEsc.on('down', this.boundPauseKey);
    }

    // Prevent browser context menu on right-click and bind right-click to Overdrive.
    this.scene.input.mouse?.disableContextMenu();

    this.boundPointerDown = (
      pointer: Phaser.Input.Pointer,
      currentlyOver: Phaser.GameObjects.GameObject[]
    ) => {
      if (currentlyOver.length > 0) {
        return;
      }
      if (pointer.rightButtonDown()) {
        this.onOverdriveCallback();
        return;
      }

      // Require both time window AND spatial proximity so fast re-drags do not misfire EMP.
      if (pointer.wasTouch) {
        const now = performance.now();
        const tapDist = Math.hypot(pointer.x - this.lastTapX, pointer.y - this.lastTapY);
        if (now - this.lastTapTime < DOUBLE_TAP_WINDOW_MS && tapDist <= DOUBLE_TAP_MAX_DIST_PX) {
          this.onOverdriveCallback();
          this.lastTapTime = 0;
        } else {
          this.lastTapTime = now;
          this.lastTapX = pointer.x;
          this.lastTapY = pointer.y;
        }
      }

      if (this.activePointerId === null) {
        this.activePointerId = pointer.id;
        this.lastPointerX = pointer.x;
        this.lastPointerY = pointer.y;
        this.frameDragDx = 0;
        this.frameDragDy = 0;
      }
    };

    this.boundPointerMove = (pointer: Phaser.Input.Pointer) => {
      if (this.activePointerId === pointer.id && pointer.isDown) {
        const sensitivity = pointer.wasTouch ? MOBILE_DRAG_SENSITIVITY : 1.05;
        this.frameDragDx += (pointer.x - this.lastPointerX) * sensitivity;
        this.frameDragDy += (pointer.y - this.lastPointerY) * sensitivity;
        this.lastPointerX = pointer.x;
        this.lastPointerY = pointer.y;
      }
    };

    this.boundPointerUp = (pointer: Phaser.Input.Pointer) => {
      if (this.activePointerId === pointer.id) {
        this.activePointerId = null;
        // Stop immediately on finger/mouse release with zero floaty drift.
        this.frameDragDx = 0;
        this.frameDragDy = 0;
      }
    };

    this.scene.input.on('pointerdown', this.boundPointerDown);
    this.scene.input.on('pointermove', this.boundPointerMove);
    this.scene.input.on('pointerup', this.boundPointerUp);
    this.scene.input.on('pointerupoutside', this.boundPointerUp);
  }

  public resetPointerState(): void {
    this.activePointerId = null;
    this.frameDragDx = 0;
    this.frameDragDy = 0;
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
      this.frameDragDx = 0;
      this.frameDragDy = 0;
    } else if (this.frameDragDx !== 0 || this.frameDragDy !== 0) {
      // Snappy 1:1 tracking clamped per frame to fair cross-platform max speed (no residual drift).
      const maxStep = PLAYER_MAX_SPEED * 1.45 * dt;
      const dist = Math.hypot(this.frameDragDx, this.frameDragDy);
      if (dist > maxStep && dist > 0) {
        moveX = (this.frameDragDx / dist) * maxStep;
        moveY = (this.frameDragDy / dist) * maxStep;
      } else {
        moveX = this.frameDragDx;
        moveY = this.frameDragDy;
      }
      this.frameDragDx = 0;
      this.frameDragDy = 0;
    }

    const nextX = Phaser.Math.Clamp(player.x + moveX, PLAYER_BOUNDS.minX, PLAYER_BOUNDS.maxX);
    const nextY = Phaser.Math.Clamp(player.y + moveY, PLAYER_BOUNDS.minY, PLAYER_BOUNDS.maxY);

    const actualVx = dt > 0 ? (nextX - player.x) / dt : 0;
    const actualVy = dt > 0 ? (nextY - player.y) / dt : 0;

    player.setPosition(nextX, nextY);

    return { vx: actualVx, vy: actualVy, isFocus };
  }

  public destroy(): void {
    this.resetPointerState();
    if (this.boundOverdriveKey) {
      this.keySpace?.off('down', this.boundOverdriveKey);
      this.keyX?.off('down', this.boundOverdriveKey);
    }
    if (this.boundPauseKey) {
      this.keyP?.off('down', this.boundPauseKey);
      this.keyEsc?.off('down', this.boundPauseKey);
    }
    if (this.scene.input.keyboard) {
      this.scene.input.keyboard.clearCaptures();
      this.scene.input.keyboard.removeAllKeys(true);
    }
    if (this.boundPointerDown) {
      this.scene.input.off('pointerdown', this.boundPointerDown);
    }
    if (this.boundPointerMove) {
      this.scene.input.off('pointermove', this.boundPointerMove);
    }
    if (this.boundPointerUp) {
      this.scene.input.off('pointerup', this.boundPointerUp);
      this.scene.input.off('pointerupoutside', this.boundPointerUp);
    }
  }
}
