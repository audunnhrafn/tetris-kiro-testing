import { GRID_COLS, VISIBLE_ROWS, HIDDEN_ROWS } from '../constants.js';
import { getPieceCells } from '../models/piece.js';

/**
 * GameRenderer — renders the playfield and pieces to the DOM.
 */
export class GameRenderer {
  constructor(playfieldElement) {
    this.playfield = playfieldElement;
    this.cells = [];
    this.previousBoard = null;
    this.previousPieceCells = [];
    this.previousGhostCells = [];
    this._createGrid();
  }

  _createGrid() {
    this.playfield.innerHTML = '';
    this.cells = [];
    for (let row = 0; row < VISIBLE_ROWS; row++) {
      for (let col = 0; col < GRID_COLS; col++) {
        const cell = document.createElement('div');
        cell.className = 'cell';
        cell.dataset.row = row;
        cell.dataset.col = col;
        this.playfield.appendChild(cell);
        this.cells.push(cell);
      }
    }
  }

  /**
   * Get cell DOM element at visible row/col.
   */
  _getCell(visibleRow, col) {
    if (visibleRow < 0 || visibleRow >= VISIBLE_ROWS || col < 0 || col >= GRID_COLS) return null;
    return this.cells[visibleRow * GRID_COLS + col];
  }

  /**
   * Render the board state (locked blocks only).
   */
  renderBoard(board) {
    for (let row = HIDDEN_ROWS; row < board.length; row++) {
      const visibleRow = row - HIDDEN_ROWS;
      for (let col = 0; col < GRID_COLS; col++) {
        const cell = this._getCell(visibleRow, col);
        if (!cell) continue;
        const value = board[row][col];
        // Remove all piece classes and re-apply
        this._setCellValue(cell, value);
      }
    }
  }

  /**
   * Render the current active piece.
   */
  renderCurrentPiece(piece) {
    // Clear previous piece cells
    for (const { cell } of this.previousPieceCells) {
      cell.classList.remove('current');
      // Only clear if not part of board
      if (!cell.dataset.boardValue || cell.dataset.boardValue === '0') {
        this._setCellValue(cell, 0);
      }
    }
    this.previousPieceCells = [];

    if (!piece) return;

    const pieceCells = getPieceCells(piece);
    for (const { bx, by } of pieceCells) {
      const visibleRow = by - HIDDEN_ROWS;
      const cell = this._getCell(visibleRow, bx);
      if (cell) {
        this._setCellPieceType(cell, piece.type);
        cell.classList.add('current');
        this.previousPieceCells.push({ cell });
      }
    }
  }

  /**
   * Render ghost piece (semi-transparent landing preview).
   */
  renderGhostPiece(ghostPosition, piece) {
    // Clear previous ghost
    for (const { cell } of this.previousGhostCells) {
      cell.classList.remove('ghost');
      if (!cell.dataset.boardValue || cell.dataset.boardValue === '0') {
        if (!cell.classList.contains('current')) {
          this._setCellValue(cell, 0);
        }
      }
    }
    this.previousGhostCells = [];

    if (!piece || !ghostPosition) return;

    const ghostPiece = { ...piece, x: ghostPosition.x, y: ghostPosition.y };
    const ghostCells = getPieceCells(ghostPiece);
    for (const { bx, by } of ghostCells) {
      const visibleRow = by - HIDDEN_ROWS;
      const cell = this._getCell(visibleRow, bx);
      if (cell && !cell.classList.contains('current')) {
        cell.classList.add('ghost');
        this.previousGhostCells.push({ cell });
      }
    }
  }

  /**
   * Mark cells as clearing (for animation).
   */
  markRowsClearing(rows) {
    for (const row of rows) {
      const visibleRow = row - HIDDEN_ROWS;
      for (let col = 0; col < GRID_COLS; col++) {
        const cell = this._getCell(visibleRow, col);
        if (cell) {
          cell.classList.add('clearing');
        }
      }
    }
    // Remove clearing class after animation
    setTimeout(() => {
      for (const row of rows) {
        const visibleRow = row - HIDDEN_ROWS;
        for (let col = 0; col < GRID_COLS; col++) {
          const cell = this._getCell(visibleRow, col);
          if (cell) {
            cell.classList.remove('clearing');
          }
        }
      }
    }, 300);
  }

  /**
   * Mark cells as just locked (brief highlight).
   */
  markPieceLocked(piece) {
    const pieceCells = getPieceCells(piece);
    for (const { bx, by } of pieceCells) {
      const visibleRow = by - HIDDEN_ROWS;
      const cell = this._getCell(visibleRow, bx);
      if (cell) {
        cell.classList.add('just-locked');
        setTimeout(() => cell.classList.remove('just-locked'), 200);
      }
    }
  }

  _setCellValue(cell, value) {
    // Remove all piece classes
    cell.className = 'cell';
    cell.dataset.boardValue = value;
    if (value > 0) {
      cell.classList.add(`piece-${value}`);
    }
  }

  _setCellPieceType(cell, type) {
    const typeMap = { I: 1, O: 2, T: 3, S: 4, Z: 5, J: 6, L: 7 };
    const value = typeMap[type] || 0;
    cell.className = 'cell';
    if (value > 0) {
      cell.classList.add(`piece-${value}`);
    }
  }
}
