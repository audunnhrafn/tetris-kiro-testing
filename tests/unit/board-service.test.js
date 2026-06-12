import { describe, it, expect } from 'vitest';
import {
  isValidPosition, isOnSurface, lockPiece,
  getCompletedRows, clearRows, isPerfectClear, detectTSpin,
} from '../../src/services/board-service.js';
import { createEmptyBoard } from '../../src/models/game-state.js';
import { GRID_COLS, GRID_ROWS } from '../../src/constants.js';

describe('BoardService', () => {
  describe('isValidPosition', () => {
    it('returns true for piece at spawn on empty board', () => {
      const board = createEmptyBoard();
      const piece = { type: 'T', x: 3, y: 0, rotation: 0 };
      expect(isValidPosition(piece, board)).toBe(true);
    });

    it('returns false when piece is out of left bound', () => {
      const board = createEmptyBoard();
      const piece = { type: 'I', x: -2, y: 5, rotation: 0 };
      expect(isValidPosition(piece, board)).toBe(false);
    });

    it('returns false when piece is out of right bound', () => {
      const board = createEmptyBoard();
      const piece = { type: 'I', x: 8, y: 5, rotation: 0 };
      expect(isValidPosition(piece, board)).toBe(false);
    });

    it('returns false when piece overlaps filled cell', () => {
      const board = createEmptyBoard();
      board[5][4] = 1; // Fill a cell
      const piece = { type: 'T', x: 3, y: 4, rotation: 0 }; // T-piece center at (4,5)
      expect(isValidPosition(piece, board)).toBe(false);
    });
  });

  describe('isOnSurface', () => {
    it('returns true when piece is at bottom', () => {
      const board = createEmptyBoard();
      // I-piece rotation 0 occupies row 1 (y+1), so at y=20 the piece row is at 21 (bottom)
      const piece = { type: 'I', x: 3, y: 20, rotation: 0 };
      expect(isOnSurface(piece, board)).toBe(true);
    });

    it('returns false when piece can still fall', () => {
      const board = createEmptyBoard();
      const piece = { type: 'T', x: 3, y: 5, rotation: 0 };
      expect(isOnSurface(piece, board)).toBe(false);
    });
  });

  describe('lockPiece', () => {
    it('writes piece cells to board', () => {
      const board = createEmptyBoard();
      const piece = { type: 'T', x: 3, y: 5, rotation: 0 };
      const locked = lockPiece(board, piece);
      // T-piece rotation 0 shape: row1=(0,3,0,0), row2=(3,3,3,0)
      // At x=3, y=5: cell at (4,6), and cells at (3,7),(4,7),(5,7)
      expect(locked[6][4]).toBe(3); // T type ID = 3
      expect(locked[7][3]).toBe(3);
      expect(locked[7][4]).toBe(3);
      expect(locked[7][5]).toBe(3);
    });

    it('does not mutate original board', () => {
      const board = createEmptyBoard();
      const piece = { type: 'T', x: 3, y: 5, rotation: 0 };
      lockPiece(board, piece);
      expect(board[5][4]).toBe(0); // Original unchanged
    });
  });

  describe('getCompletedRows / clearRows', () => {
    it('detects a single completed row', () => {
      const board = createEmptyBoard();
      for (let col = 0; col < GRID_COLS; col++) {
        board[GRID_ROWS - 1][col] = 1;
      }
      const completed = getCompletedRows(board);
      expect(completed).toEqual([GRID_ROWS - 1]);
    });

    it('clears rows and collapses above', () => {
      const board = createEmptyBoard();
      // Fill bottom row completely
      for (let col = 0; col < GRID_COLS; col++) {
        board[GRID_ROWS - 1][col] = 1;
      }
      // Put a block one row above
      board[GRID_ROWS - 2][0] = 2;

      const cleared = clearRows(board, [GRID_ROWS - 1]);
      // The block should have moved down one row
      expect(cleared[GRID_ROWS - 1][0]).toBe(2);
      // Top row should be empty
      expect(cleared[0].every((c) => c === 0)).toBe(true);
    });

    it('clears multiple rows simultaneously', () => {
      const board = createEmptyBoard();
      for (let col = 0; col < GRID_COLS; col++) {
        board[GRID_ROWS - 1][col] = 1;
        board[GRID_ROWS - 2][col] = 1;
      }
      const completed = getCompletedRows(board);
      expect(completed).toHaveLength(2);
      const cleared = clearRows(board, completed);
      expect(getCompletedRows(cleared)).toHaveLength(0);
    });
  });

  describe('detectTSpin', () => {
    it('returns none for non-T piece', () => {
      const board = createEmptyBoard();
      const piece = { type: 'I', x: 3, y: 5, rotation: 0 };
      expect(detectTSpin(piece, board, 'rotateCW', 0)).toBe('none');
    });

    it('returns none if last action was not rotation', () => {
      const board = createEmptyBoard();
      const piece = { type: 'T', x: 3, y: 5, rotation: 0 };
      expect(detectTSpin(piece, board, 'moveLeft', 0)).toBe('none');
    });

    it('detects T-Spin when 3 corners occupied', () => {
      const board = createEmptyBoard();
      // Set up T at rotation 0, center at (4, 6)
      // Fill 3 corners: top-left(3,5), top-right(5,5), bottom-left(3,7)
      board[5][3] = 1; // A: top-left of center
      board[5][5] = 1; // B: top-right of center
      board[7][3] = 1; // C: bottom-left of center
      const piece = { type: 'T', x: 3, y: 5, rotation: 0 };
      const result = detectTSpin(piece, board, 'rotateCW', 0);
      expect(result).not.toBe('none');
    });
  });
});
