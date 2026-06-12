/**
 * Gravity Speed Table
 * Maps level to milliseconds per row drop.
 * Based on Tetris Guideline gravity curve.
 * Formula approximation: speed = 1000 * (0.8 - (level-1) * 0.007) ^ (level-1)
 */

const GRAVITY_TABLE = Object.freeze([
  // Index 0 unused (levels start at 1)
  0,
  // Level 1-15
  1000, 793, 618, 473, 355, 262, 190, 135, 94, 64,
  43, 28, 18, 11, 7,
  // Level 16-18
  5, 5, 5,
  // Level 19-28
  3, 3, 3, 3, 3, 3, 3, 3, 3, 3,
  // Level 29+
  2,
]);

/**
 * Get gravity speed (ms per row) for a given level.
 * @param {number} level - Current level (1-based)
 * @returns {number} Milliseconds between gravity drops
 */
export function getGravitySpeed(level) {
  if (level <= 0) return GRAVITY_TABLE[1];
  if (level >= GRAVITY_TABLE.length) return GRAVITY_TABLE[GRAVITY_TABLE.length - 1];
  return GRAVITY_TABLE[level];
}

/**
 * Get level from total lines cleared.
 * @param {number} totalLines - Total lines cleared
 * @returns {number} Current level (1-based)
 */
export function getLevelFromLines(totalLines) {
  return Math.floor(totalLines / 10) + 1;
}
