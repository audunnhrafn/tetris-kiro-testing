import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { inBoundsPieceArb } from './generators/piece-generator.js';
import { emptyBoardArb } from './generators/board-generator.js';
import { rotateCW, rotateCCW } from '../../src/services/piece-service.js';
import { isValidPosition } from '../../src/services/board-service.js';
import { createEmptyBoard } from '../../src/models/game-state.js';

describe('Piece Rotation Properties', () => {
  it('rotating CW 4 times returns to original state (on empty board)', () => {
    const board = createEmptyBoard();
    fc.assert(
      fc.property(inBoundsPieceArb, (piece) => {
        // Skip if initial position is invalid
        if (!isValidPosition(piece, board)) return;

        let current = piece;
        for (let i = 0; i < 4; i++) {
          const result = rotateCW(current, board);
          if (!result) return; // Skip if rotation blocked
          current = result.piece;
        }
        // After 4 CW rotations, piece should return to original rotation
        expect(current.rotation).toBe(piece.rotation);
      }),
      { numRuns: 500 }
    );
  });

  it('rotating CCW 4 times returns to original state (on empty board)', () => {
    const board = createEmptyBoard();
    fc.assert(
      fc.property(inBoundsPieceArb, (piece) => {
        if (!isValidPosition(piece, board)) return;

        let current = piece;
        for (let i = 0; i < 4; i++) {
          const result = rotateCCW(current, board);
          if (!result) return;
          current = result.piece;
        }
        expect(current.rotation).toBe(piece.rotation);
      }),
      { numRuns: 500 }
    );
  });

  it('CW followed by CCW returns to original rotation (on empty board)', () => {
    const board = createEmptyBoard();
    fc.assert(
      fc.property(inBoundsPieceArb, (piece) => {
        if (!isValidPosition(piece, board)) return;

        const cwResult = rotateCW(piece, board);
        if (!cwResult) return;

        const ccwResult = rotateCCW(cwResult.piece, board);
        if (!ccwResult) return;

        expect(ccwResult.piece.rotation).toBe(piece.rotation);
      }),
      { numRuns: 500 }
    );
  });

  it('rotation result is always a valid position (if not null)', () => {
    fc.assert(
      fc.property(inBoundsPieceArb, emptyBoardArb, (piece, board) => {
        const result = rotateCW(piece, board);
        if (result) {
          expect(isValidPosition(result.piece, board)).toBe(true);
        }
      }),
      { numRuns: 500 }
    );
  });

  it('kick index is always 0-4 when rotation succeeds', () => {
    const board = createEmptyBoard();
    fc.assert(
      fc.property(inBoundsPieceArb, (piece) => {
        if (!isValidPosition(piece, board)) return;
        const result = rotateCW(piece, board);
        if (result) {
          expect(result.kickIndex).toBeGreaterThanOrEqual(0);
          expect(result.kickIndex).toBeLessThanOrEqual(4);
        }
      }),
      { numRuns: 500 }
    );
  });
});
