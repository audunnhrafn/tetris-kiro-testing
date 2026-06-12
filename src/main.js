import { TICK_RATE, STATUS, ACTIONS } from './constants.js';
import { GameEngine } from './services/game-engine.js';
import { GameRenderer } from './views/game-renderer.js';
import { UIRenderer } from './views/ui-renderer.js';
import { AnimationService } from './services/animation-service.js';
import { getGhostPosition } from './services/piece-service.js';
import { createDefaultSettings, validateSettings } from './models/settings.js';

/**
 * App — main entry point. Bootstraps and wires all components.
 */
class App {
  constructor() {
    this.settings = createDefaultSettings();
    this.engine = null;
    this.gameRenderer = null;
    this.uiRenderer = null;
    this.animationService = null;
    this.lastTime = 0;
    this.running = false;
    this.accumulator = 0;
  }

  init() {
    // Load settings from storage (placeholder until Unit 4)
    this._loadSettings();

    // Initialize renderers
    const playfield = document.getElementById('playfield');
    this.gameRenderer = new GameRenderer(playfield);
    this.uiRenderer = new UIRenderer();
    this.animationService = new AnimationService(this.settings);

    // Initialize engine with callbacks
    this.engine = new GameEngine({
      rotationSystem: this.settings.rotationSystem,
      onLineClear: (lines, rows, tSpin) => this._onLineClear(lines, rows, tSpin),
      onTSpin: (type) => this._onTSpin(type),
      onLevelUp: (level) => this._onLevelUp(level),
      onGameOver: (score, level, lines) => this._onGameOver(score, level, lines),
      onPerfectClear: () => this._onPerfectClear(),
      onCombo: (count) => this._onCombo(count),
      onPieceLock: (piece) => this._onPieceLock(piece),
      onHardDrop: (distance, piece) => this._onHardDrop(distance, piece),
    });

    // Apply settings to UI
    this.uiRenderer.applySettings(this.settings);

    // Bind UI events
    this._bindEvents();

    // Show main menu
    this.uiRenderer.showMainMenu();
  }

  // --- Game Loop ---

  _startGameLoop() {
    this.running = true;
    this.lastTime = performance.now();
    this.accumulator = 0;
    this._loop(this.lastTime);
  }

  _stopGameLoop() {
    this.running = false;
  }

  _loop(currentTime) {
    if (!this.running) return;

    const deltaTime = currentTime - this.lastTime;
    this.lastTime = currentTime;
    this.accumulator += deltaTime;

    // Fixed timestep logic updates
    while (this.accumulator >= TICK_RATE) {
      this.engine.tick(TICK_RATE);
      this.accumulator -= TICK_RATE;
    }

    // Render
    this._render();

    requestAnimationFrame((t) => this._loop(t));
  }

  _render() {
    const state = this.engine.getState();
    if (state.status !== STATUS.PLAYING) return;

    this.gameRenderer.renderBoard(state.board);

    if (state.currentPiece) {
      // Ghost piece
      if (this.settings.ghostPiece) {
        const ghost = getGhostPosition(state.currentPiece, state.board);
        this.gameRenderer.renderGhostPiece(ghost, state.currentPiece);
      }
      // Current piece
      this.gameRenderer.renderCurrentPiece(state.currentPiece);
    }

    // HUD
    this.uiRenderer.updateScore(state.score);
    this.uiRenderer.updateLevel(state.level);
    this.uiRenderer.updateLines(state.linesCleared);
    this.uiRenderer.updateCombo(state.combo);
    this.uiRenderer.updateBackToBack(state.backToBack);
    this.uiRenderer.renderNextQueue(state.nextQueue);
    this.uiRenderer.renderHoldPiece(state.holdPiece, state.holdAvailable);
  }

  // --- Game Actions ---

  startGame() {
    this.engine.start();
    this.uiRenderer.showGameScreen();
    this.uiRenderer.hideGameOver();
    this._startGameLoop();

    // Show controls hint on first play (placeholder — Unit 4 will check localStorage)
    if (!this._firstPlayShown) {
      this._firstPlayShown = true;
      this.uiRenderer.showControlsHint();
      // Dismiss on any key
      const dismiss = () => {
        this.uiRenderer.hideControlsHint();
        document.removeEventListener('keydown', dismiss);
      };
      document.addEventListener('keydown', dismiss);
    }
  }

  pauseGame() {
    this.engine.pause();
    this.uiRenderer.showPauseOverlay();
  }

  resumeGame() {
    this.engine.resume();
    this.uiRenderer.hidePauseOverlay();
  }

  quitToMenu() {
    this._stopGameLoop();
    this.engine.reset();
    this.uiRenderer.hidePauseOverlay();
    this.uiRenderer.hideGameOver();
    this.uiRenderer.showMainMenu();
  }

  // --- Callbacks ---

  _onLineClear(lines, rows, tSpin) {
    this.gameRenderer.markRowsClearing(rows);
    this.animationService.triggerLineClear(rows, lines);

    const clearNames = { 1: 'SINGLE', 2: 'DOUBLE', 3: 'TRIPLE', 4: 'TETRIS' };
    const prefix = tSpin !== 'none' ? `T-SPIN ${tSpin === 'mini' ? 'MINI ' : ''}` : '';
    const clearText = prefix + (clearNames[lines] || '');
    if (clearText) {
      this.animationService.showClearType(clearText);
    }

    this.uiRenderer.announce(`${clearText || lines + ' lines'} cleared`);
  }

  _onTSpin(type) {
    this.animationService.triggerTSpin();
  }

  _onLevelUp(level) {
    this.animationService.triggerLevelUp(level);
    this.uiRenderer.announce(`Level ${level}`);
  }

  _onGameOver(score, level, lines) {
    this._stopGameLoop();
    this.animationService.triggerGameOver();
    // Small delay before showing overlay (let animation play)
    setTimeout(() => {
      const isHighScore = false; // Placeholder — Unit 4 will check
      this.uiRenderer.showGameOver(score, level, lines, isHighScore);
    }, 1500);
  }

  _onPerfectClear() {
    this.animationService.triggerPerfectClear();
    this.uiRenderer.announce('Perfect clear!');
  }

  _onCombo(count) {
    this.animationService.triggerCombo(count);
  }

  _onPieceLock(piece) {
    this.gameRenderer.markPieceLocked(piece);
  }

  _onHardDrop(distance, piece) {
    if (distance > 0) {
      this.animationService.triggerHardDropTrail(piece.y - distance, piece.y, piece.x);
    }
  }

  // --- Input (Temporary keyboard handler — Unit 3 will replace) ---

  _bindEvents() {
    // Menu buttons
    document.getElementById('btn-start')?.addEventListener('click', () => this.startGame());
    document.getElementById('btn-highscores')?.addEventListener('click', () => this.uiRenderer.showHighScores());
    document.getElementById('btn-settings')?.addEventListener('click', () => this.uiRenderer.showSettings());
    document.getElementById('btn-controls')?.addEventListener('click', () => this.uiRenderer.showControlsHint());

    // Pause buttons
    document.getElementById('btn-resume')?.addEventListener('click', () => this.resumeGame());
    document.getElementById('btn-restart')?.addEventListener('click', () => { this.uiRenderer.hidePauseOverlay(); this.startGame(); });
    document.getElementById('btn-quit')?.addEventListener('click', () => this.quitToMenu());

    // Game over buttons
    document.getElementById('btn-play-again')?.addEventListener('click', () => this.startGame());
    document.getElementById('btn-menu')?.addEventListener('click', () => this.quitToMenu());

    // Settings
    document.getElementById('btn-settings-back')?.addEventListener('click', () => {
      this._saveSettings();
      this.uiRenderer.showMainMenu();
    });
    document.getElementById('btn-scores-back')?.addEventListener('click', () => this.uiRenderer.showMainMenu());

    // DAS/ARR display update
    document.getElementById('setting-das')?.addEventListener('input', (e) => {
      document.getElementById('das-value').textContent = e.target.value;
    });
    document.getElementById('setting-arr')?.addEventListener('input', (e) => {
      document.getElementById('arr-value').textContent = e.target.value;
    });

    // Keyboard input (basic — Unit 3 will implement proper DAS/ARR)
    document.addEventListener('keydown', (e) => this._handleKeyDown(e));
  }

  _handleKeyDown(e) {
    const state = this.engine.getState();

    // Menu/overlay dismissal
    if (state.status === STATUS.MENU) return;

    if (state.status === STATUS.PAUSED) {
      if (e.code === 'Escape') {
        e.preventDefault();
        this.resumeGame();
      }
      return;
    }

    if (state.status !== STATUS.PLAYING) return;

    const bindings = this.settings.keyBindings;
    const code = e.code;

    if (code === bindings.moveLeft) { e.preventDefault(); this.engine.actionMoveLeft(); }
    else if (code === bindings.moveRight) { e.preventDefault(); this.engine.actionMoveRight(); }
    else if (code === bindings.rotateCW) { e.preventDefault(); this.engine.actionRotateCW(); }
    else if (code === bindings.rotateCCW) { e.preventDefault(); this.engine.actionRotateCCW(); }
    else if (code === bindings.softDrop) { e.preventDefault(); this.engine.actionSoftDrop(); }
    else if (code === bindings.hardDrop) { e.preventDefault(); this.engine.actionHardDrop(); }
    else if (code === bindings.hold) { e.preventDefault(); this.engine.actionHold(); }
    else if (code === bindings.pause) { e.preventDefault(); this.pauseGame(); }
  }

  // --- Settings (placeholder for Unit 4 StorageService) ---

  _loadSettings() {
    try {
      const stored = localStorage.getItem('tetris-settings');
      if (stored) {
        this.settings = validateSettings(JSON.parse(stored));
      }
    } catch {
      this.settings = createDefaultSettings();
    }
  }

  _saveSettings() {
    const uiSettings = this.uiRenderer.readSettings();
    this.settings = { ...this.settings, ...uiSettings };
    try {
      localStorage.setItem('tetris-settings', JSON.stringify(this.settings));
    } catch {
      // Storage not available — ignore
    }
    // Update engine rotation system
    if (this.engine) {
      this.engine.rotationSystem = this.settings.rotationSystem;
    }
    this.animationService.updateSettings(this.settings);
  }
}

// --- Bootstrap ---
const app = new App();
document.addEventListener('DOMContentLoaded', () => app.init());
