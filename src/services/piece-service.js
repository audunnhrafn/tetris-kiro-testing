import { PIECE_TYPES, ROTATION_COUNT, SPAWN_X, SPAWN_Y } from '../constants.js';
import { createPiece } from '../models/piece.js';
import { getKickOffsets } from '../data/srs-kick-tables.js';
import { isValidPosition } from './board-service.js';

/**
 * PieceService manages piece movement, rotation, and the 7-bag randomizer.
 */

// --- 7-Bag Randomizer ---

/**
 * Create a new bag state with two shuffled bags ready.
 * @returns {{ currentBag: string[], nextBag: string[] }}
 */
export function createBagState() {
  return {
    currentBag: shuffleBag(),
    nextBag: shuffleBag(),
  };
}

/**
 * Get the next piece from the bag and advance the bag state.
 * Returns the piece type and the new bag state.
 * @param {{ currentBag: string[], nextBag: string[] }} bagState
 * @returns {{ type: string, bagState: { currentBag: string[], nextBag: string[] } }}
 */
export function getNextFromBag(bagState) {
  let { currentBag, nextBag } = bagState;
  if (currentBag.length === 0) {
    currentBag = nextBag;
    nextBag = shuffleBag();
  }
  const type = currentBag[0];
  const newCurrentBag = currentBag.slice(1);
  return {
    type,
    bagState: { currentBag: newCurrentBag, nextBag },
  };
}

/**
 * Preview the next N pieces without consuming them.
 * @param {{ currentBag: string[], nextBag: string[] }} bagState
 * @param {number} count
 * @returns {string[]} Array of piece type strings
 */
export function previewNextPieces(bagState, count) {
  const combined = [...bagState.currentBag, ...bagState.nextBag];
  return combined.slice(0, count);
}

/**
 * Shuffle a new bag of 7 piece types (Fisher-Yates).
 * @returns {string[]}
 */
export function shuffleBag() {
  const bag = [...PIECE_TYPES];
  for (let i = bag.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [bag[i], bag[j]] = [bag[j], bag[i]];
  }
  return bag;
}

// --- Movement ---

/**
 * Attempt to move piece left.
 * @returns {object|null} New piece if successful, null if blocked.
 */
export function moveLeft(piece, board) {
  const moved = { ...piece, x: piece.x - 1 };
  return isValidPosition(moved, board) ? moved : null;
}

/**
 * Attempt to move piece right.
 * @returns {object|null} New piece if successful, null if blocked.
 */
export function moveRight(piece, board) {
  const moved = { ...piece, x: piece.x + 1 };
  return isValidPosition(moved, board) ? moved : null;
}

/**
 * Attempt to move piece down.
 * @returns {object|null} New piece if successful, null if on surface.
 */
export function moveDown(piece, board) {
  const moved = { ...piece, y: piece.y + 1 };
  return isValidPosition(moved, board) ? moved : null;
}

// --- Rotation (SRS) ---

/**
 * Rotate piece clockwise using SRS wall kicks.
 * @returns {{ piece: object, kickIndex: number } | null}
 *   Returns the rotated piece and which kick test succeeded, or null if all blocked.
 */
export function rotateCW(piece, board) {
  const toRotation = (piece.rotation + 1) % ROTATION_COUNT;
  return attemptRotation(piece, board, toRotation);
}

/**
 * Rotate piece counter-clockwise using SRS wall kicks.
 * @returns {{ piece: object, kickIndex: number } | null}
 */
export function rotateCCW(piece, board) {
  const toRotation = (piece.rotation + 3) % ROTATION_COUNT; // +3 = -1 mod 4
  return attemptRotation(piece, board, toRotation);
}

/**
 * Rotate piece clockwise without wall kicks (classic mode).
 * @returns {object|null}
 */
export function rotateClassicCW(piece, board) {
  const toRotation = (piece.rotation + 1) % ROTATION_COUNT;
  const rotated = { ...piece, rotation: toRotation };
  return isValidPosition(rotated, board) ? rotated : null;
}

/**
 * Rotate piece counter-clockwise without wall kicks (classic mode).
 * @returns {object|null}
 */
export function rotateClassicCCW(piece, board) {
  const toRotation = (piece.rotation + 3) % ROTATION_COUNT;
  const rotated = { ...piece, rotation: toRotation };
  return isValidPosition(rotated, board) ? rotated : null;
}

/**
 * Internal: attempt rotation with SRS kick tests.
 */
function attemptRotation(piece, board, toRotation) {
  const offsets = getKickOffsets(piece.type, piece.rotation, toRotation);
  for (let i = 0; i < offsets.length; i++) {
    const [dx, dy] = offsets[i];
    const kicked = { ...piece, rotation: toRotation, x: piece.x + dx, y: piece.y + dy };
    if (isValidPosition(kicked, board)) {
      return { piece: kicked, kickIndex: i };
    }
  }
  return null;
}

// --- Hard Drop ---

/**
 * Calculate the hard drop position (lowest valid position).
 * @returns {{ piece: object, distance: number }}
 */
export function hardDropPosition(piece, board) {
  let distance = 0;
  let current = piece;
  while (true) {
    const next = { ...current, y: current.y + 1 };
    if (!isValidPosition(next, board)) break;
    current = next;
    distance++;
  }
  return { piece: current, distance };
}

/**
 * Get the ghost piece position (y coordinate of hard drop landing).
 * @returns {{ x: number, y: number }}
 */
export function getGhostPosition(piece, board) {
  const { piece: dropped } = hardDropPosition(piece, board);
  return { x: dropped.x, y: dropped.y };
}

// --- Spawn ---

/**
 * Spawn a new piece at the default position.
 * @param {string} type
 * @returns {object}
 */
export function spawnPiece(type) {
  return createPiece(type, SPAWN_X, SPAWN_Y, 0);
}
