/**
 * SRS Wall Kick Offset Data
 *
 * Each entry is an array of 5 offset tests [dx, dy] for a rotation transition.
 * Positive x = right, positive y = down (screen coordinates).
 * Key format: "fromRotation>toRotation"
 */

/** Kick data for T, S, Z, J, L pieces */
export const KICK_DATA_TSZJL = Object.freeze({
  '0>1': [[0, 0], [-1, 0], [-1, -1], [0, 2], [-1, 2]],
  '1>0': [[0, 0], [1, 0], [1, 1], [0, -2], [1, -2]],
  '1>2': [[0, 0], [1, 0], [1, 1], [0, -2], [1, -2]],
  '2>1': [[0, 0], [-1, 0], [-1, -1], [0, 2], [-1, 2]],
  '2>3': [[0, 0], [1, 0], [1, -1], [0, 2], [1, 2]],
  '3>2': [[0, 0], [-1, 0], [-1, 1], [0, -2], [-1, -2]],
  '3>0': [[0, 0], [-1, 0], [-1, -1], [0, 2], [-1, 2]],
  '0>3': [[0, 0], [1, 0], [1, 1], [0, -2], [1, -2]],
});

/** Kick data for I piece */
export const KICK_DATA_I = Object.freeze({
  '0>1': [[0, 0], [-2, 0], [1, 0], [-2, 1], [1, -2]],
  '1>0': [[0, 0], [2, 0], [-1, 0], [2, -1], [-1, 2]],
  '1>2': [[0, 0], [-1, 0], [2, 0], [-1, -2], [2, 1]],
  '2>1': [[0, 0], [1, 0], [-2, 0], [1, 2], [-2, -1]],
  '2>3': [[0, 0], [2, 0], [-1, 0], [2, -1], [-1, 2]],
  '3>2': [[0, 0], [-2, 0], [1, 0], [-2, 1], [1, -2]],
  '3>0': [[0, 0], [1, 0], [-2, 0], [1, 2], [-2, -1]],
  '0>3': [[0, 0], [-1, 0], [2, 0], [-1, -2], [2, 1]],
});

/**
 * Get kick offsets for a rotation transition.
 * @param {string} type - Piece type
 * @param {number} fromRotation - Current rotation (0-3)
 * @param {number} toRotation - Target rotation (0-3)
 * @returns {Array<[number, number]>} Array of [dx, dy] offsets to test
 */
export function getKickOffsets(type, fromRotation, toRotation) {
  const key = `${fromRotation}>${toRotation}`;
  if (type === 'I') {
    return KICK_DATA_I[key] || [[0, 0]];
  }
  if (type === 'O') {
    return [[0, 0]]; // O-piece doesn't kick
  }
  return KICK_DATA_TSZJL[key] || [[0, 0]];
}
