import { PIECE_TYPES, SPAWN_X, SPAWN_Y } from '../constants.js';
import { getShapeCells, PIECE_TYPE_IDS } from '../data/piece-shapes.js';

/**
 * Create a new piece.
 * @param {string} type - Piece type (I, O, T, S, Z, J, L)
 * @param {number} [x] - Column position (defaults to SPAWN_X)
 * @param {number} [y] - Row position (defaults to SPAWN_Y)
 * @param {number} [rotation] - Rotation state 0-3 (defaults to 0)
 * @returns {{type: string, x: number, y: number, rotation: number}}
 */
export function createPiece(type, x = SPAWN_X, y = SPAWN_Y, rotation = 0) {
  return { type, x, y, rotation };
}

/**
 * Get the filled cells of a piece in board coordinates.
 * @param {{type: string, x: number, y: number, rotation: number}} piece
 * @returns {Array<{bx: number, by: number}>} Board coordinates of filled cells
 */
export function getPieceCells(piece) {
  const shapeCells = getShapeCells(piece.type, piece.rotation);
  return shapeCells.map(({ cx, cy }) => ({
    bx: piece.x + cx,
    by: piece.y + cy,
  }));
}

/**
 * Get the piece type numeric ID for board cell storage.
 * @param {string} type - Piece type letter
 * @returns {number} Numeric ID (1-7)
 */
export function getPieceTypeId(type) {
  return PIECE_TYPE_IDS[type] || 0;
}

/**
 * Check if a string is a valid piece type.
 * @param {string} type
 * @returns {boolean}
 */
export function isValidPieceType(type) {
  return PIECE_TYPES.includes(type);
}
