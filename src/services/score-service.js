import {
  LINE_CLEAR_POINTS,
  TSPIN_POINTS,
  TSPIN_MINI_POINTS,
  PERFECT_CLEAR_BONUS,
  COMBO_BONUS_BASE,
  BACK_TO_BACK_MULTIPLIER,
  SOFT_DROP_POINTS_PER_CELL,
  HARD_DROP_POINTS_PER_CELL,
  isDifficultClear,
} from '../data/scoring-tables.js';
import { getGravitySpeed, getLevelFromLines } from '../data/gravity-table.js';

/**
 * Calculate points for a line clear.
 * @param {number} linesCleared - Number of lines cleared (1-4)
 * @param {number} level - Current level
 * @param {'none'|'mini'|'full'} tSpinType - T-Spin type
 * @param {boolean} isBackToBack - Whether B2B is active for this clear
 * @returns {number} Points earned
 */
export function calculateLineClear(linesCleared, level, tSpinType, isBackToBack) {
  let basePoints = 0;

  if (tSpinType === 'full') {
    basePoints = TSPIN_POINTS[`spin${linesCleared}`] || 0;
  } else if (tSpinType === 'mini') {
    basePoints = TSPIN_MINI_POINTS[`mini${linesCleared}`] || 0;
  } else {
    basePoints = LINE_CLEAR_POINTS[linesCleared] || 0;
  }

  let points = basePoints * level;

  // Apply back-to-back multiplier
  if (isBackToBack) {
    points = Math.floor(points * BACK_TO_BACK_MULTIPLIER);
  }

  return points;
}

/**
 * Calculate combo bonus.
 * @param {number} combo - Current combo count (must be >= 1 for bonus)
 * @param {number} level - Current level
 * @returns {number} Combo bonus points
 */
export function calculateComboBonus(combo, level) {
  if (combo < 1) return 0;
  return COMBO_BONUS_BASE * combo * level;
}

/**
 * Calculate soft drop points.
 * @param {number} cells - Number of cells soft-dropped
 * @returns {number}
 */
export function calculateSoftDrop(cells) {
  return cells * SOFT_DROP_POINTS_PER_CELL;
}

/**
 * Calculate hard drop points.
 * @param {number} cells - Number of cells hard-dropped
 * @returns {number}
 */
export function calculateHardDrop(cells) {
  return cells * HARD_DROP_POINTS_PER_CELL;
}

/**
 * Calculate perfect clear bonus.
 * @param {number} level - Current level
 * @returns {number}
 */
export function calculatePerfectClear(level) {
  return PERFECT_CLEAR_BONUS * level;
}

/**
 * Update back-to-back state after a clear.
 * @param {boolean} currentB2B - Current B2B state
 * @param {number} linesCleared - Lines cleared this move
 * @param {'none'|'mini'|'full'} tSpinType - T-Spin type
 * @returns {{ backToBack: boolean, wasBackToBack: boolean }}
 */
export function updateBackToBack(currentB2B, linesCleared, tSpinType) {
  const difficult = isDifficultClear(linesCleared, tSpinType);
  if (difficult) {
    // This clear IS difficult — B2B applies if already active
    return { backToBack: true, wasBackToBack: currentB2B };
  }
  // This clear is NOT difficult — breaks B2B
  return { backToBack: false, wasBackToBack: false };
}

/**
 * Update combo counter.
 * @param {number} currentCombo - Current combo (-1 = inactive)
 * @param {number} linesCleared - Lines cleared (0 = no clear)
 * @returns {number} New combo value
 */
export function updateCombo(currentCombo, linesCleared) {
  if (linesCleared > 0) {
    return currentCombo + 1;
  }
  return -1; // Reset on non-clearing placement
}

// Re-export gravity/level functions for convenience
export { getGravitySpeed, getLevelFromLines };
