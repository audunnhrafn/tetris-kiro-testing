/**
 * Tetris Guideline Scoring Tables
 * All point values are base values (multiplied by level at runtime).
 */

/** Points for line clears (without T-Spin) */
export const LINE_CLEAR_POINTS = Object.freeze({
  1: 100,   // Single
  2: 300,   // Double
  3: 500,   // Triple
  4: 800,   // Tetris
});

/** Points for T-Spin clears */
export const TSPIN_POINTS = Object.freeze({
  // T-Spin with 0 lines (just the spin itself)
  spin0: 400,
  // T-Spin with lines
  spin1: 800,    // T-Spin Single
  spin2: 1200,   // T-Spin Double
  spin3: 1600,   // T-Spin Triple
});

/** Points for T-Spin Mini clears */
export const TSPIN_MINI_POINTS = Object.freeze({
  mini0: 100,    // T-Spin Mini (no lines)
  mini1: 200,    // T-Spin Mini Single
});

/** Perfect clear bonus (added on top of line clear score) */
export const PERFECT_CLEAR_BONUS = 3500;

/** Combo bonus base (50 × combo × level) */
export const COMBO_BONUS_BASE = 50;

/** Back-to-back multiplier */
export const BACK_TO_BACK_MULTIPLIER = 1.5;

/** Drop points */
export const SOFT_DROP_POINTS_PER_CELL = 1;
export const HARD_DROP_POINTS_PER_CELL = 2;

/**
 * Determine if a clear type counts as "difficult" for back-to-back purposes.
 * Difficult clears: Tetris (4 lines), any T-Spin clear, T-Spin Mini clear.
 */
export function isDifficultClear(linesCleared, tSpinType) {
  if (tSpinType === 'full' || tSpinType === 'mini') {
    return true;
  }
  return linesCleared === 4;
}
