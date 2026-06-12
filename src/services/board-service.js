import { GRID_COLS, GRID_ROWS } from '../constants.js';
import { getPieceCells, getPieceTypeId } from '../models/piece.js';

/**
 * Check if a piece is in a valid position on the board.
 * @param {{type: string, x: number, y: number, rotation: number}} piece
 * @param {number[][]} board
 * @returns {boolean}
 */
export function isValidPosition(piece, board) {
  const cells = getPieceCells(piece);
  for (const { bx, by } of cells) {
    // Check horizontal bounds
    if (bx < 0 || bx >= GRID_COLS) return false;
    // Check below board
    if (by >= GRID_ROWS) return false;
    // Above board is OK (spawn area)
    if (by < 0) continue;
    // Check occupied
    if (board[by][bx] !== 0) return false;
  }
  return true;
}

/**
 * Check if a piece is resting on a surface (cannot move down).
 * @param {{type: string, x: number, y: number, rotation: number}} piece
 * @param {number[][]} board
 * @returns {boolean}
 */
export function isOnSurface(piece, board) {
  const movedDown = { ...piece, y: piece.y + 1 };
  return !isValidPosition(movedDown, board);
}

/**
 * Lock a piece into the board (write piece cells to board matrix).
 * Returns a new board (does not mutate input).
 * @param {number[][]} board
 * @param {{type: string, x: number, y: number, rotation: number}} piece
 * @returns {number[][]} New board with piece locked in
 */
export function lockPiece(board, piece) {
  const newBoard = board.map((row) => [...row]);
  const cells = getPieceCells(piece);
  const typeId = getPieceTypeId(piece.type);
  for (const { bx, by } of cells) {
    if (by >= 0 && by < GRID_ROWS && bx >= 0 && bx < GRID_COLS) {
      newBoard[by][bx] = typeId;
    }
  }
  return newBoard;
}

/**
 * Get indices of completed (fully filled) rows.
 * @param {number[][]} board
 * @returns {number[]} Array of row indices (sorted ascending)
 */
export function getCompletedRows(board) {
  const completed = [];
  for (let row = 0; row < GRID_ROWS; row++) {
    if (board[row].every((cell) => cell !== 0)) {
      completed.push(row);
    }
  }
  return completed;
}

/**
 * Clear completed rows and collapse rows above.
 * Returns a new board.
 * @param {number[][]} board
 * @param {number[]} rows - Row indices to clear (sorted ascending)
 * @returns {number[][]} New board with rows cleared and collapsed
 */
export function clearRows(board, rows) {
  if (rows.length === 0) return board;
  const rowSet = new Set(rows);
  // Filter out cleared rows
  const remaining = board.filter((_, idx) => !rowSet.has(idx));
  // Add empty rows at the top
  const emptyRows = Array.from({ length: rows.length }, () => new Array(GRID_COLS).fill(0));
  return [...emptyRows, ...remaining];
}

/**
 * Check if the board is completely empty (perfect clear).
 * @param {number[][]} board
 * @returns {boolean}
 */
export function isPerfectClear(board) {
  for (let row = 0; row < GRID_ROWS; row++) {
    for (let col = 0; col < GRID_COLS; col++) {
      if (board[row][col] !== 0) return false;
    }
  }
  return true;
}

/**
 * Detect T-Spin type after a T-piece rotation and lock.
 * Uses the 3-corner rule.
 * @param {{type: string, x: number, y: number, rotation: number}} piece
 * @param {number[][]} board
 * @param {string} lastAction - Must be 'rotateCW' or 'rotateCCW' for T-Spin
 * @param {number} lastKickIndex - Index of the kick test used (0-4), -1 if no kick
 * @returns {'none' | 'mini' | 'full'}
 */
export function detectTSpin(piece, board, lastAction, lastKickIndex) {
  // Must be T-piece
  if (piece.type !== 'T') return 'none';
  // Last action must be a rotation
  if (lastAction !== 'rotateCW' && lastAction !== 'rotateCCW') return 'none';

  // T-piece center is at (piece.x + 1, piece.y + 1) in the 4x4 bounding box
  const cx = piece.x + 1;
  const cy = piece.y + 1;

  // Check 4 diagonal corners
  const corners = [
    isOccupied(board, cx - 1, cy - 1), // A: top-left
    isOccupied(board, cx + 1, cy - 1), // B: top-right
    isOccupied(board, cx - 1, cy + 1), // C: bottom-left
    isOccupied(board, cx + 1, cy + 1), // D: bottom-right
  ];

  const filledCorners = corners.filter(Boolean).length;

  // Need at least 3 corners filled
  if (filledCorners < 3) return 'none';

  // Determine "front" corners based on rotation
  // Front corners are the two corners in the direction the T points
  let frontCornersFilled;
  switch (piece.rotation) {
    case 0: // T points up: front = A (top-left), B (top-right)
      frontCornersFilled = (corners[0] ? 1 : 0) + (corners[1] ? 1 : 0);
      break;
    case 1: // T points right: front = B (top-right), D (bottom-right)
      frontCornersFilled = (corners[1] ? 1 : 0) + (corners[3] ? 1 : 0);
      break;
    case 2: // T points down: front = C (bottom-left), D (bottom-right)
      frontCornersFilled = (corners[2] ? 1 : 0) + (corners[3] ? 1 : 0);
      break;
    case 3: // T points left: front = A (top-left), C (bottom-left)
      frontCornersFilled = (corners[0] ? 1 : 0) + (corners[2] ? 1 : 0);
      break;
    default:
      frontCornersFilled = 0;
  }

  // If used kick test 4 or 5 (index 3 or 4), it's always a T-Spin Mini
  // unless both front corners are filled
  if (lastKickIndex >= 3 && frontCornersFilled < 2) {
    return 'mini';
  }

  // Full T-Spin: both front corners filled
  if (frontCornersFilled === 2) return 'full';

  // T-Spin Mini: only one front corner filled (or kick 4/5 special case above)
  return 'mini';
}

/**
 * Check if a board cell is occupied (filled or out of bounds).
 * Out-of-bounds counts as occupied for T-Spin corner detection.
 */
function isOccupied(board, x, y) {
  if (x < 0 || x >= GRID_COLS) return true;
  if (y < 0 || y >= GRID_ROWS) return true;
  return board[y][x] !== 0;
}
