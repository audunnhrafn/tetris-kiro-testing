import { PIECE_TYPE_IDS } from '../data/piece-shapes.js';
import { getShapeCells } from '../data/piece-shapes.js';

/**
 * UIRenderer — handles HUD, menus, screens, and panels.
 */
export class UIRenderer {
  constructor() {
    // Cache DOM references
    this.screens = {
      mainMenu: document.getElementById('main-menu'),
      gameScreen: document.getElementById('game-screen'),
      settingsScreen: document.getElementById('settings-screen'),
      highscoresScreen: document.getElementById('highscores-screen'),
    };
    this.overlays = {
      pause: document.getElementById('pause-overlay'),
      gameOver: document.getElementById('game-over-overlay'),
      controlsHint: document.getElementById('controls-hint'),
    };
    this.stats = {
      score: document.getElementById('score-value'),
      level: document.getElementById('level-value'),
      lines: document.getElementById('lines-value'),
    };
    this.indicators = {
      combo: document.getElementById('combo-indicator'),
      b2b: document.getElementById('b2b-indicator'),
    };
    this.gameOver = {
      score: document.getElementById('final-score'),
      level: document.getElementById('final-level'),
      lines: document.getElementById('final-lines'),
      nameEntry: document.getElementById('name-entry'),
    };
    this.announcements = document.getElementById('sr-announcements');
  }

  // --- Screen Management ---

  showScreen(screenName) {
    Object.values(this.screens).forEach((s) => { s.hidden = true; });
    Object.values(this.overlays).forEach((o) => { o.hidden = true; });
    if (this.screens[screenName]) {
      this.screens[screenName].hidden = false;
    }
  }

  showMainMenu() { this.showScreen('mainMenu'); }
  showGameScreen() { this.showScreen('gameScreen'); }
  showSettings() { this.showScreen('settingsScreen'); }
  showHighScores() { this.showScreen('highscoresScreen'); }

  // --- Overlays ---

  showPauseOverlay() { this.overlays.pause.hidden = false; }
  hidePauseOverlay() { this.overlays.pause.hidden = true; }

  showGameOver(score, level, lines, isHighScore) {
    this.gameOver.score.textContent = score.toLocaleString();
    this.gameOver.level.textContent = level;
    this.gameOver.lines.textContent = lines;
    this.gameOver.nameEntry.hidden = !isHighScore;
    this.overlays.gameOver.hidden = false;
    this.announce(`Game over. Final score: ${score}. Level ${level}. ${lines} lines cleared.`);
  }

  hideGameOver() { this.overlays.gameOver.hidden = true; }

  showControlsHint() { this.overlays.controlsHint.hidden = false; }
  hideControlsHint() { this.overlays.controlsHint.hidden = true; }

  // --- HUD Updates ---

  updateScore(score) {
    this.stats.score.textContent = score.toLocaleString();
  }

  updateLevel(level) {
    this.stats.level.textContent = level;
  }

  updateLines(lines) {
    this.stats.lines.textContent = lines;
  }

  updateCombo(combo) {
    if (combo >= 1) {
      this.indicators.combo.textContent = `COMBO x${combo}`;
      this.indicators.combo.hidden = false;
    } else {
      this.indicators.combo.hidden = true;
    }
  }

  updateBackToBack(active) {
    this.indicators.b2b.hidden = !active;
  }

  // --- Next Queue ---

  renderNextQueue(pieces) {
    const container = document.querySelector('[data-testid="next-queue"]');
    if (!container) return;
    container.innerHTML = '';
    for (const piece of pieces) {
      const miniGrid = this._createMiniGrid(piece.type);
      container.appendChild(miniGrid);
    }
  }

  // --- Hold Piece ---

  renderHoldPiece(piece, available) {
    const grid = document.querySelector('[data-testid="hold-grid"]');
    if (!grid) return;
    grid.innerHTML = '';
    grid.style.opacity = available ? '1' : '0.4';
    if (piece) {
      this._fillMiniGrid(grid, piece.type);
    }
  }

  // --- High Scores ---

  renderHighScores(scores) {
    const tbody = document.querySelector('[data-testid="highscore-tbody"]');
    if (!tbody) return;
    tbody.innerHTML = '';
    scores.forEach((record, index) => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${index + 1}</td>
        <td>${this._escapeHtml(record.name)}</td>
        <td>${record.score.toLocaleString()}</td>
        <td>${record.level}</td>
        <td>${record.lines}</td>
        <td>${new Date(record.date).toLocaleDateString()}</td>
      `;
      tbody.appendChild(row);
    });
  }

  // --- Settings ---

  applySettings(settings) {
    const rotationEl = document.getElementById('setting-rotation');
    const dasEl = document.getElementById('setting-das');
    const arrEl = document.getElementById('setting-arr');
    const masterVolEl = document.getElementById('setting-master-vol');
    const musicVolEl = document.getElementById('setting-music-vol');
    const sfxVolEl = document.getElementById('setting-sfx-vol');
    const ghostEl = document.getElementById('setting-ghost');
    const shakeEl = document.getElementById('setting-shake');
    const reducedEl = document.getElementById('setting-reduced-motion');

    if (rotationEl) rotationEl.value = settings.rotationSystem;
    if (dasEl) { dasEl.value = settings.das; document.getElementById('das-value').textContent = settings.das; }
    if (arrEl) { arrEl.value = settings.arr; document.getElementById('arr-value').textContent = settings.arr; }
    if (masterVolEl) masterVolEl.value = settings.volume.master;
    if (musicVolEl) musicVolEl.value = settings.volume.music;
    if (sfxVolEl) sfxVolEl.value = settings.volume.sfx;
    if (ghostEl) ghostEl.checked = settings.ghostPiece;
    if (shakeEl) shakeEl.checked = settings.screenShake;
    if (reducedEl) reducedEl.checked = settings.reducedMotion;

    // Apply reduced motion class
    document.getElementById('app').classList.toggle('reduced-motion', settings.reducedMotion);
  }

  readSettings() {
    return {
      rotationSystem: document.getElementById('setting-rotation')?.value || 'srs',
      das: parseInt(document.getElementById('setting-das')?.value) || 133,
      arr: parseInt(document.getElementById('setting-arr')?.value) || 10,
      volume: {
        master: parseInt(document.getElementById('setting-master-vol')?.value) || 80,
        music: parseInt(document.getElementById('setting-music-vol')?.value) || 60,
        sfx: parseInt(document.getElementById('setting-sfx-vol')?.value) || 80,
      },
      ghostPiece: document.getElementById('setting-ghost')?.checked ?? true,
      screenShake: document.getElementById('setting-shake')?.checked ?? true,
      reducedMotion: document.getElementById('setting-reduced-motion')?.checked ?? false,
    };
  }

  // --- Accessibility ---

  announce(message) {
    if (this.announcements) {
      this.announcements.textContent = message;
    }
  }

  // --- Helpers ---

  _createMiniGrid(type) {
    const grid = document.createElement('div');
    grid.className = 'mini-grid';
    this._fillMiniGrid(grid, type);
    return grid;
  }

  _fillMiniGrid(grid, type) {
    grid.innerHTML = '';
    const cells = getShapeCells(type, 0);
    const typeId = PIECE_TYPE_IDS[type];
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 4; col++) {
        const cell = document.createElement('div');
        cell.className = 'cell';
        const isFilled = cells.some((c) => c.cx === col && c.cy === row);
        if (isFilled) {
          cell.classList.add(`piece-${typeId}`);
        }
        grid.appendChild(cell);
      }
    }
  }

  _escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }
}
