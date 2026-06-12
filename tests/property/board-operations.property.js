import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { GRID_COLS, GRID_ROWS } from '../../src/constants.js';
import { boardWithCompleteRowsArb, sparseBoardArb } from './generators/board-generator.js';
import { inBoundsPieceArb } from './generators/piece-generator.js';
import {
  isValidPosition, lockPiece, getCompletedRows, clearRows, isPerfectClear,
} from '../../src/services/board-service.js';
import { createEmptyBoard } from '../../src/models/game-state.js';
import { getPieceCells } from '../../src/models/piece.js';

describe('Board Operations Properties', () => {
  it('board width is always GRID_COLS after clearRows', () => {
    fc.assert(
      fc.property(boardWithCompleteRowsArb, (board) => {
        const completed = getCompletedRows(board);
        if (completed.length === 0) return;
        const cleared = clearRows(board, completed);
        expect(cleared.length).toBe(GRID_ROWS);
        for (const row of cleared) {
          expect(row.length).toBe(GRID_COLS);
        }
      }),
      { numRuns: 200 }
    );
  });

  it('clearRows is idempotent (clearing already-cleared board does nothing)', () => {
    fc.assert(
      fc.property(boardWithCompleteRowsArb, (board) => {
        const completed1 = getCompletedRows(board);
        if (completed1.length === 0) return;
        const cleared1 = clearRows(board, completed1);
        const completed2 = getCompletedRows(cleared1);
        // After clearing, no new complete rows should appear (cleared rows become empty)
        // Unless rows above happened to be complete too — but cleared rows are empty
        const cleared2 = clearRows(cleared1, completed2);
        const completed3 = getCompletedRows(cleared2);
        expect(completed3.length).toBe(0);
      }),
      { numRuns: 200 }
    );
  });

  it('lockPiece adds exactly the piece cells to the board', () => {
    const board = createEmptyBoard();
    fc.assert(
      fc.property(inBoundsPieceArb, (piece) => {
        if (!isValidPosition(piece, board)) return;
        const locked = lockPiece(board, piece);
        const cells = getPieceCells(piece);
        let addedCount = 0;
        for (const { bx, by } of cells) {
          if (by >= 0 && by < GRID_ROWS && bx >= 0 && bx < GRID_COLS) {
            expect(locked[by][bx]).not.toBe(0);
            addedCount++;
          }
        }
        // Count total non-zero cells in locked board
        let totalFilled = 0;
        for (let r = 0; r < GRID_ROWS; r++) {
          for (let c = 0; c < GRID_COLS; c++) {
            if (locked[r][c] !== 0) totalFilled++;
          }
        }
        expect(totalFilled).toBe(addedCount);
      }),
      { numRuns: 300 }
    );
  });

  it('isValidPosition is deterministic (same inputs, same result)', () => {
    fc.assert(
      fc.property(inBoundsPieceArb, sparseBoardArb, (piece, board) => {
        const result1 = isValidPosition(piece, board);
        const result2 = isValidPosition(piece, board);
        expect(result1).toBe(result2);
      }),
      { numRuns: 300 }
    );
  });

  it('empty board has no completed rows', () => {
    const board = createEmptyBoard();
    expect(getCompletedRows(board)).toHaveLength(0);
  });

  it('empty board isPerfectClear returns true', () => {
    const board = createEmptyBoard();
    expect(isPerfectClear(board)).toBe(true);
  });

  it('board with any filled cell is not a perfect clear', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 0, max: GRID_ROWS - 1 }),
        fc.integer({ min: 0, max: GRID_COLS - 1 }),
        fc.integer({ min: 1, max: 7 }),
        (row, col, value) => {
          const board = createEmptyBoard();
          board[row][col] = value;
          expect(isPerfectClear(board)).toBe(false);
        }
      ),
      { numRuns: 100 }
    );
  });
});
