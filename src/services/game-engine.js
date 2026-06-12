import { TICK_RATE, STATUS, LOCK_DELAY, MAX_LOCK_RESETS, NEXT_PREVIEW_COUNT } from '../constants.js';
import { createInitialState } from '../models/game-state.js';
import { createPiece } from '../models/piece.js';
import {
  createBagState, getNextFromBag, previewNextPieces,
  moveLeft, moveRight, moveDown,
  rotateCW, rotateCCW, rotateClassicCW, rotateClassicCCW,
  hardDropPosition, spawnPiece,
} from './piece-service.js';
import {
  isValidPosition, isOnSurface, lockPiece,
  getCompletedRows, clearRows, isPerfectClear, detectTSpin,
} from './board-service.js';
import {
  calculateLineClear, calculateComboBonus,
  calculateSoftDrop, calculateHardDrop, calculatePerfectClear,
  updateBackToBack, updateCombo, getGravitySpeed, getLevelFromLines,
} from './score-service.js';

/**
 * GameEngine — core game loop orchestrator.
 * Manages game state and delegates to services.
 */
export class GameEngine {
  constructor(options = {}) {
    this.state = createInitialState();
    this.bagState = createBagState();
    this.rotationSystem = options.rotationSystem || 'srs';
    this.callbacks = {
      onLineClear: options.onLineClear || null,
      onTSpin: options.onTSpin || null,
      onLevelUp: options.onLevelUp || null,
      onGameOver: options.onGameOver || null,
      onPerfectClear: options.onPerfectClear || null,
      onCombo: options.onCombo || null,
      onPieceLock: options.onPieceLock || null,
      onHardDrop: options.onHardDrop || null,
    };
  }

  /** Start a new game */
  start() {
    this.state = createInitialState();
    this.bagState = createBagState();
    this.state.status = STATUS.PLAYING;
    this.state.gravity.speed = getGravitySpeed(1);
    this._spawnNextPiece();
  }

  /** Pause the game */
  pause() {
    if (this.state.status === STATUS.PLAYING) {
      this.state.status = STATUS.PAUSED;
    }
  }

  /** Resume from pause */
  resume() {
    if (this.state.status === STATUS.PAUSED) {
      this.state.status = STATUS.PLAYING;
    }
  }

  /** Reset to initial state */
  reset() {
    this.state = createInitialState();
    this.bagState = createBagState();
  }

  /** Get current game state (read-only snapshot) */
  getState() {
    return this.state;
  }

  /** Check if game is over */
  isGameOver() {
    return this.state.status === STATUS.GAME_OVER;
  }

  /**
   * Fixed timestep logic tick.
   * @param {number} deltaTime - Time elapsed in ms since last tick
   */
  tick(deltaTime) {
    if (this.state.status !== STATUS.PLAYING) return;
    if (!this.state.currentPiece) return;

    // Apply gravity
    this.state.gravity.accumulator += deltaTime;
    while (this.state.gravity.accumulator >= this.state.gravity.speed) {
      this.state.gravity.accumulator -= this.state.gravity.speed;
      const moved = moveDown(this.state.currentPiece, this.state.board);
      if (moved) {
        this.state.currentPiece = moved;
        // Piece moved off surface — deactivate lock delay
        if (!isOnSurface(moved, this.state.board)) {
          this.state.lockDelay.active = false;
        }
      } else {
        // Piece on surface, gravity can't move it further
        this.state.gravity.accumulator = 0;
        break;
      }
    }

    // Manage lock delay
    if (isOnSurface(this.state.currentPiece, this.state.board)) {
      if (!this.state.lockDelay.active) {
        this.state.lockDelay.active = true;
        this.state.lockDelay.timer = LOCK_DELAY;
      } else {
        this.state.lockDelay.timer -= deltaTime;
        if (this.state.lockDelay.timer <= 0) {
          this._lockCurrentPiece();
        }
      }
    } else {
      this.state.lockDelay.active = false;
    }
  }

  // --- Player Actions ---

  actionMoveLeft() {
    if (this.state.status !== STATUS.PLAYING || !this.state.currentPiece) return false;
    const moved = moveLeft(this.state.currentPiece, this.state.board);
    if (moved) {
      this.state.currentPiece = moved;
      this.state.lastAction = 'moveLeft';
      this._resetLockDelay();
      return true;
    }
    return false;
  }

  actionMoveRight() {
    if (this.state.status !== STATUS.PLAYING || !this.state.currentPiece) return false;
    const moved = moveRight(this.state.currentPiece, this.state.board);
    if (moved) {
      this.state.currentPiece = moved;
      this.state.lastAction = 'moveRight';
      this._resetLockDelay();
      return true;
    }
    return false;
  }

  actionRotateCW() {
    if (this.state.status !== STATUS.PLAYING || !this.state.currentPiece) return false;
    let result;
    if (this.rotationSystem === 'classic') {
      const rotated = rotateClassicCW(this.state.currentPiece, this.state.board);
      result = rotated ? { piece: rotated, kickIndex: -1 } : null;
    } else {
      result = rotateCW(this.state.currentPiece, this.state.board);
    }
    if (result) {
      this.state.currentPiece = result.piece;
      this.state.lastAction = 'rotateCW';
      this.state.lastKickIndex = result.kickIndex;
      this._resetLockDelay();
      return true;
    }
    return false;
  }

  actionRotateCCW() {
    if (this.state.status !== STATUS.PLAYING || !this.state.currentPiece) return false;
    let result;
    if (this.rotationSystem === 'classic') {
      const rotated = rotateClassicCCW(this.state.currentPiece, this.state.board);
      result = rotated ? { piece: rotated, kickIndex: -1 } : null;
    } else {
      result = rotateCCW(this.state.currentPiece, this.state.board);
    }
    if (result) {
      this.state.currentPiece = result.piece;
      this.state.lastAction = 'rotateCCW';
      this.state.lastKickIndex = result.kickIndex;
      this._resetLockDelay();
      return true;
    }
    return false;
  }

  actionSoftDrop() {
    if (this.state.status !== STATUS.PLAYING || !this.state.currentPiece) return false;
    const moved = moveDown(this.state.currentPiece, this.state.board);
    if (moved) {
      this.state.currentPiece = moved;
      this.state.score += calculateSoftDrop(1);
      this.state.lastAction = 'softDrop';
      // Reset gravity accumulator on soft drop
      this.state.gravity.accumulator = 0;
      return true;
    }
    return false;
  }

  actionHardDrop() {
    if (this.state.status !== STATUS.PLAYING || !this.state.currentPiece) return false;
    const { piece: dropped, distance } = hardDropPosition(this.state.currentPiece, this.state.board);
    this.state.score += calculateHardDrop(distance);
    this.state.currentPiece = dropped;
    this.state.lastAction = 'hardDrop';
    this.callbacks.onHardDrop?.(distance, dropped);
    this._lockCurrentPiece();
    return true;
  }

  actionHold() {
    if (this.state.status !== STATUS.PLAYING || !this.state.currentPiece) return false;
    if (!this.state.holdAvailable) return false;

    const currentType = this.state.currentPiece.type;

    if (this.state.holdPiece === null) {
      // First hold — store current, spawn from queue
      this.state.holdPiece = createPiece(currentType);
      this._spawnNextPiece();
    } else {
      // Swap
      const holdType = this.state.holdPiece.type;
      this.state.holdPiece = createPiece(currentType);
      this.state.currentPiece = spawnPiece(holdType);
      // Check if swapped piece is valid
      if (!isValidPosition(this.state.currentPiece, this.state.board)) {
        this._gameOver();
        return false;
      }
    }

    this.state.holdAvailable = false;
    this.state.lockDelay.active = false;
    this.state.lockDelay.resets = 0;
    this.state.gravity.accumulator = 0;
    return true;
  }

  // --- Internal Methods ---

  _spawnNextPiece() {
    const { type, bagState } = getNextFromBag(this.bagState);
    this.bagState = bagState;
    this.state.currentPiece = spawnPiece(type);
    this.state.holdAvailable = true;
    this.state.lockDelay.active = false;
    this.state.lockDelay.resets = 0;
    this.state.lockDelay.timer = LOCK_DELAY;
    this.state.gravity.accumulator = 0;
    this.state.lastAction = null;
    this.state.lastKickIndex = -1;

    // Update next queue for preview
    this.state.nextQueue = previewNextPieces(this.bagState, NEXT_PREVIEW_COUNT)
      .map((t) => createPiece(t));

    // Check game over
    if (!isValidPosition(this.state.currentPiece, this.state.board)) {
      this._gameOver();
    }
  }

  _lockCurrentPiece() {
    const piece = this.state.currentPiece;
    if (!piece) return;

    // Lock piece into board
    this.state.board = lockPiece(this.state.board, piece);
    this.callbacks.onPieceLock?.(piece);

    // Detect T-Spin
    const tSpinType = detectTSpin(
      piece, this.state.board, this.state.lastAction, this.state.lastKickIndex
    );
    if (tSpinType !== 'none') {
      this.callbacks.onTSpin?.(tSpinType);
    }

    // Check for completed lines
    const completedRows = getCompletedRows(this.state.board);
    const linesCleared = completedRows.length;

    if (linesCleared > 0) {
      // Clear lines
      this.state.board = clearRows(this.state.board, completedRows);

      // Update combo
      this.state.combo = updateCombo(this.state.combo, linesCleared);
      if (this.state.combo >= 1) {
        this.callbacks.onCombo?.(this.state.combo);
      }

      // Update back-to-back
      const { backToBack, wasBackToBack } = updateBackToBack(
        this.state.backToBack, linesCleared, tSpinType
      );
      this.state.backToBack = backToBack;

      // Calculate score
      const lineClearPoints = calculateLineClear(linesCleared, this.state.level, tSpinType, wasBackToBack);
      const comboPoints = calculateComboBonus(this.state.combo, this.state.level);
      this.state.score += lineClearPoints + comboPoints;

      // Check perfect clear
      if (isPerfectClear(this.state.board)) {
        this.state.score += calculatePerfectClear(this.state.level);
        this.callbacks.onPerfectClear?.();
      }

      // Update lines and level
      const previousLevel = this.state.level;
      this.state.linesCleared += linesCleared;
      this.state.level = getLevelFromLines(this.state.linesCleared);
      this.state.gravity.speed = getGravitySpeed(this.state.level);

      if (this.state.level > previousLevel) {
        this.callbacks.onLevelUp?.(this.state.level);
      }

      this.callbacks.onLineClear?.(linesCleared, completedRows, tSpinType);
    } else {
      // No lines cleared — reset combo
      this.state.combo = updateCombo(this.state.combo, 0);
    }

    // Spawn next piece
    this.state.currentPiece = null;
    this._spawnNextPiece();
  }

  _resetLockDelay() {
    if (this.state.lockDelay.active && this.state.lockDelay.resets < MAX_LOCK_RESETS) {
      this.state.lockDelay.timer = LOCK_DELAY;
      this.state.lockDelay.resets++;
    }
  }

  _gameOver() {
    this.state.status = STATUS.GAME_OVER;
    this.callbacks.onGameOver?.(this.state.score, this.state.level, this.state.linesCleared);
  }

  /** Get next piece preview types */
  getNextPreview() {
    return previewNextPieces(this.bagState, NEXT_PREVIEW_COUNT);
  }
}
