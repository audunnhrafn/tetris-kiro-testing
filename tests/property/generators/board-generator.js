import * as fc from 'fast-check';
import { GRID_COLS, GRID_ROWS } from '../../../src/constants.js';

/** Generate an empty board */
export const emptyBoardArb = fc.constant(
  Array.from({ length: GRID_ROWS }, () => new Array(GRID_COLS).fill(0))
);

/** Generate a board cell value (0 = empty, 1-7 = piece type) */
const cellArb = fc.integer({ min: 0, max: 7 });

/** Generate a random board with some filled cells (sparse) */
export const sparseBoardArb = fc.array(
  fc.array(cellArb, { minLength: GRID_COLS, maxLength: GRID_COLS }),
  { minLength: GRID_ROWS, maxLength: GRID_ROWS }
);

/** Generate a board with some complete rows (for testing line clears) */
export const boardWithCompleteRowsArb = fc.tuple(
  fc.integer({ min: 1, max: 4 }), // number of complete rows
  fc.array(fc.integer({ min: GRID_ROWS - 8, max: GRID_ROWS - 1 }), { minLength: 1, maxLength: 4 })
).map(([count, rowPositions]) => {
  const board = Array.from({ length: GRID_ROWS }, () => new Array(GRID_COLS).fill(0));
  const uniqueRows = [...new Set(rowPositions)].slice(0, count);
  for (const row of uniqueRows) {
    if (row >= 0 && row < GRID_ROWS) {
      // Fill entire row with random piece type IDs
      for (let col = 0; col < GRID_COLS; col++) {
        board[row][col] = Math.floor(Math.random() * 7) + 1;
      }
    }
  }
  return board;
});

/**
 * Generate a board where the top rows (spawn area) are clear.
 * Useful for testing piece spawning.
 */
export const playableBoardArb = fc.array(
  fc.array(cellArb, { minLength: GRID_COLS, maxLength: GRID_COLS }),
  { minLength: GRID_ROWS, maxLength: GRID_ROWS }
).map((board) => {
  // Ensure top 4 rows are empty (spawn area)
  for (let row = 0; row < 4; row++) {
    board[row] = new Array(GRID_COLS).fill(0);
  }
  return board;
});
