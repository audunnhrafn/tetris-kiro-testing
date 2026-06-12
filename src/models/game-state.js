import { GRID_COLS, GRID_ROWS, STATUS, LOCK_DELAY } from '../constants.js';

/**
 * Create an empty game board.
 * @returns {number[][]} 2D array [row][col], 0 = empty
 */
export function createEmptyBoard() {
  return Array.from({ length: GRID_ROWS }, () => new Array(GRID_COLS).fill(0));
}

/**
 * Create initial game state.
 * @returns {object} Fresh game state
 */
export function createInitialState() {
  return {
    board: createEmptyBoard(),
    currentPiece: null,
    nextQueue: [],
    holdPiece: null,
    holdAvailable: true,
    score: 0,
    level: 1,
    linesCleared: 0,
    combo: -1,
    backToBack: false,
    lockDelay: {
      timer: LOCK_DELAY,
      resets: 0,
      active: false,
    },
    status: STATUS.MENU,
    gravity: {
      accumulator: 0,
      speed: 1000, // Will be set from gravity table on game start
    },
    lastAction: null, // Track last action for T-Spin detection
    lastKickIndex: -1, // Track which kick test was used (for T-Spin Mini)
  };
}
