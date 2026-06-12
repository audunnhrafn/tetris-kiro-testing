/**
 * Game constants for Modern Tetris
 */

/** Grid dimensions */
export const GRID_COLS = 10;
export const GRID_ROWS = 22; // 20 visible + 2 hidden spawn rows
export const VISIBLE_ROWS = 20;
export const HIDDEN_ROWS = 2;

/** Timing (ms) */
export const TICK_RATE = 1000 / 60; // ~16.67ms per logic tick
export const LOCK_DELAY = 500; // ms before piece locks
export const MAX_LOCK_RESETS = 15;

/** DAS/ARR defaults (ms) */
export const DEFAULT_DAS = 133;
export const DEFAULT_ARR = 10;

/** Scoring */
export const SOFT_DROP_POINTS = 1; // per cell
export const HARD_DROP_POINTS = 2; // per cell
export const COMBO_BONUS_BASE = 50;
export const BACK_TO_BACK_MULTIPLIER = 1.5;
export const PERFECT_CLEAR_BONUS = 3500;

/** Level progression */
export const LINES_PER_LEVEL = 10;

/** Piece types */
export const PIECE_TYPES = ['I', 'O', 'T', 'S', 'Z', 'J', 'L'];

/** Rotation states */
export const ROTATION_COUNT = 4;

/** Game status */
export const STATUS = Object.freeze({
  MENU: 'menu',
  PLAYING: 'playing',
  PAUSED: 'paused',
  GAME_OVER: 'gameOver',
});

/** Spawn position */
export const SPAWN_X = 3;
export const SPAWN_Y = 0;

/** Actions */
export const ACTIONS = Object.freeze({
  MOVE_LEFT: 'moveLeft',
  MOVE_RIGHT: 'moveRight',
  ROTATE_CW: 'rotateCW',
  ROTATE_CCW: 'rotateCCW',
  SOFT_DROP: 'softDrop',
  HARD_DROP: 'hardDrop',
  HOLD: 'hold',
  PAUSE: 'pause',
});

/** Next piece preview count */
export const NEXT_PREVIEW_COUNT = 5;
