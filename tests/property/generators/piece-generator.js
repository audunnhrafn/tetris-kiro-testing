import * as fc from 'fast-check';
import { PIECE_TYPES, GRID_COLS, ROTATION_COUNT } from '../../../src/constants.js';

/** Generate a valid piece type */
export const pieceTypeArb = fc.constantFrom(...PIECE_TYPES);

/** Generate a valid rotation state (0-3) */
export const rotationArb = fc.integer({ min: 0, max: ROTATION_COUNT - 1 });

/** Generate a valid piece with position within reasonable bounds */
export const pieceArb = fc.record({
  type: pieceTypeArb,
  x: fc.integer({ min: -2, max: GRID_COLS + 1 }), // Allow slightly out of bounds for testing
  y: fc.integer({ min: -2, max: 22 }),
  rotation: rotationArb,
});

/** Generate a piece guaranteed to be within board bounds */
export const inBoundsPieceArb = fc.record({
  type: pieceTypeArb,
  x: fc.integer({ min: 0, max: GRID_COLS - 4 }), // Ensure 4-wide piece fits
  y: fc.integer({ min: 0, max: 18 }), // Leave room for 4-tall piece
  rotation: rotationArb,
});

/** Generate a piece at spawn position */
export const spawnPieceArb = pieceTypeArb.map((type) => ({
  type,
  x: 3,
  y: 0,
  rotation: 0,
}));
