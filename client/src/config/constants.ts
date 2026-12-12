export const GAME_WIDTH = 540;
export const GAME_HEIGHT = 960;

export const PLAYER_BOUNDS = {
  minX: 34,
  maxX: GAME_WIDTH - 34,
  minY: 96,
  maxY: GAME_HEIGHT - 54,
} as const;

// Shared speed cap across keyboard, mouse, and mobile drag for fair cross-platform ranking.
export const PLAYER_MAX_SPEED = 450;
export const PLAYER_FOCUS_SPEED = 200;
export const MOBILE_DRAG_SENSITIVITY = 1.25;

// Modern bullet-hell core hitbox + graze ring radii (pixels).
export const PLAYER_CORE_RADIUS = 6;
export const PLAYER_GRAZE_RADIUS = 28;
export const PLAYER_INVULN_MS = 1350;

export const OVERDRIVE_MAX = 100;
export const OVERDRIVE_DURATION_MS = 1600;
export const OVERDRIVE_BULLET_CANCEL_SCORE = 75;

export const COMBO_DECAY_MS = 3200;
export const MAX_COMBO_MULTIPLIER = 5.0;

export const STORAGE_KEYS = {
  playerId: 'cb_spider_overdrive_player_id',
  muted: 'cb_spider_overdrive_muted',
} as const;

export const PLAYER_ID_REGEX = /^[A-Za-z0-9가-힣ㄱ-ㅎㅏ-ㅣ_-]{2,16}$/;
