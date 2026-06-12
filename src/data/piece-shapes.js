/**
 * Pre-computed Tetrimino shapes for all 4 rotation states.
 * Each shape is a 4x4 matrix where non-zero = filled cell.
 * Cell values correspond to piece type (1-7) for coloring.
 *
 * Piece type mapping: I=1, O=2, T=3, S=4, Z=5, J=6, L=7
 */

export const PIECE_TYPE_IDS = Object.freeze({
  I: 1,
  O: 2,
  T: 3,
  S: 4,
  Z: 5,
  J: 6,
  L: 7,
});

/**
 * Shape data indexed by type then rotation (0-3).
 * Each shape is a flat array of 16 values (4x4 grid, row-major).
 */
export const SHAPES = Object.freeze({
  I: [
    // Rotation 0
    [0, 0, 0, 0,
     1, 1, 1, 1,
     0, 0, 0, 0,
     0, 0, 0, 0],
    // Rotation 1
    [0, 0, 1, 0,
     0, 0, 1, 0,
     0, 0, 1, 0,
     0, 0, 1, 0],
    // Rotation 2
    [0, 0, 0, 0,
     0, 0, 0, 0,
     1, 1, 1, 1,
     0, 0, 0, 0],
    // Rotation 3
    [0, 1, 0, 0,
     0, 1, 0, 0,
     0, 1, 0, 0,
     0, 1, 0, 0],
  ],
  O: [
    // All rotations identical for O-piece
    [0, 0, 0, 0,
     0, 2, 2, 0,
     0, 2, 2, 0,
     0, 0, 0, 0],
    [0, 0, 0, 0,
     0, 2, 2, 0,
     0, 2, 2, 0,
     0, 0, 0, 0],
    [0, 0, 0, 0,
     0, 2, 2, 0,
     0, 2, 2, 0,
     0, 0, 0, 0],
    [0, 0, 0, 0,
     0, 2, 2, 0,
     0, 2, 2, 0,
     0, 0, 0, 0],
  ],
  T: [
    // Rotation 0
    [0, 0, 0, 0,
     0, 3, 0, 0,
     3, 3, 3, 0,
     0, 0, 0, 0],
    // Rotation 1
    [0, 0, 0, 0,
     0, 3, 0, 0,
     0, 3, 3, 0,
     0, 3, 0, 0],
    // Rotation 2
    [0, 0, 0, 0,
     0, 0, 0, 0,
     3, 3, 3, 0,
     0, 3, 0, 0],
    // Rotation 3
    [0, 0, 0, 0,
     0, 3, 0, 0,
     3, 3, 0, 0,
     0, 3, 0, 0],
  ],
  S: [
    // Rotation 0
    [0, 0, 0, 0,
     0, 4, 4, 0,
     4, 4, 0, 0,
     0, 0, 0, 0],
    // Rotation 1
    [0, 0, 0, 0,
     0, 4, 0, 0,
     0, 4, 4, 0,
     0, 0, 4, 0],
    // Rotation 2
    [0, 0, 0, 0,
     0, 0, 0, 0,
     0, 4, 4, 0,
     4, 4, 0, 0],
    // Rotation 3
    [0, 0, 0, 0,
     4, 0, 0, 0,
     4, 4, 0, 0,
     0, 4, 0, 0],
  ],
  Z: [
    // Rotation 0
    [0, 0, 0, 0,
     5, 5, 0, 0,
     0, 5, 5, 0,
     0, 0, 0, 0],
    // Rotation 1
    [0, 0, 0, 0,
     0, 0, 5, 0,
     0, 5, 5, 0,
     0, 5, 0, 0],
    // Rotation 2
    [0, 0, 0, 0,
     0, 0, 0, 0,
     5, 5, 0, 0,
     0, 5, 5, 0],
    // Rotation 3
    [0, 0, 0, 0,
     0, 5, 0, 0,
     5, 5, 0, 0,
     5, 0, 0, 0],
  ],
  J: [
    // Rotation 0
    [0, 0, 0, 0,
     6, 0, 0, 0,
     6, 6, 6, 0,
     0, 0, 0, 0],
    // Rotation 1
    [0, 0, 0, 0,
     0, 6, 6, 0,
     0, 6, 0, 0,
     0, 6, 0, 0],
    // Rotation 2
    [0, 0, 0, 0,
     0, 0, 0, 0,
     6, 6, 6, 0,
     0, 0, 6, 0],
    // Rotation 3
    [0, 0, 0, 0,
     0, 6, 0, 0,
     0, 6, 0, 0,
     6, 6, 0, 0],
  ],
  L: [
    // Rotation 0
    [0, 0, 0, 0,
     0, 0, 7, 0,
     7, 7, 7, 0,
     0, 0, 0, 0],
    // Rotation 1
    [0, 0, 0, 0,
     0, 7, 0, 0,
     0, 7, 0, 0,
     0, 7, 7, 0],
    // Rotation 2
    [0, 0, 0, 0,
     0, 0, 0, 0,
     7, 7, 7, 0,
     7, 0, 0, 0],
    // Rotation 3
    [0, 0, 0, 0,
     7, 7, 0, 0,
     0, 7, 0, 0,
     0, 7, 0, 0],
  ],
});

/**
 * Get shape matrix cells as coordinate array.
 * Returns array of {cx, cy} for filled cells in the 4x4 grid.
 * @param {string} type - Piece type (I, O, T, S, Z, J, L)
 * @param {number} rotation - Rotation state (0-3)
 * @returns {Array<{cx: number, cy: number}>}
 */
export function getShapeCells(type, rotation) {
  const shape = SHAPES[type][rotation];
  const cells = [];
  for (let i = 0; i < 16; i++) {
    if (shape[i] !== 0) {
      cells.push({ cx: i % 4, cy: Math.floor(i / 4) });
    }
  }
  return cells;
}
