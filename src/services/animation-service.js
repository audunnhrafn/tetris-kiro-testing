import { HIDDEN_ROWS } from '../constants.js';

/**
 * AnimationService — manages CSS animations and particle effects.
 */
export class AnimationService {
  constructor(settings = {}) {
    this.reducedMotion = settings.reducedMotion || false;
    this.screenShakeEnabled = settings.screenShake !== false;
    this.particlesLayer = document.getElementById('particles-layer');
    this.flashOverlay = document.getElementById('flash-overlay');
    this.playfieldContainer = document.getElementById('playfield-container');
  }

  updateSettings(settings) {
    this.reducedMotion = settings.reducedMotion || false;
    this.screenShakeEnabled = settings.screenShake !== false;
  }

  isReducedMotion() {
    if (this.reducedMotion) return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  // --- Line Clear Effects ---

  triggerLineClear(rows, lineCount) {
    if (this.isReducedMotion()) return;

    // Spawn particles for each cleared row
    for (const row of rows) {
      this._spawnParticles(row, lineCount);
    }

    // Screen shake on Tetris (4 lines)
    if (lineCount === 4 && this.screenShakeEnabled) {
      this.triggerScreenShake(1);
    }
  }

  triggerScreenShake(intensity = 1) {
    if (this.isReducedMotion() || !this.screenShakeEnabled) return;
    if (!this.playfieldContainer) return;

    this.playfieldContainer.classList.remove('shaking');
    // Force reflow to restart animation
    void this.playfieldContainer.offsetWidth;
    this.playfieldContainer.classList.add('shaking');
    setTimeout(() => {
      this.playfieldContainer.classList.remove('shaking');
    }, 150);
  }

  // --- T-Spin Flash ---

  triggerTSpin() {
    if (this.isReducedMotion()) return;
    this._triggerFlash('tspin');
    this._showClearType('T-SPIN');
  }

  // --- Combo ---

  triggerCombo(count) {
    if (this.isReducedMotion()) return;
    this._showComboText(count);
  }

  // --- Back-to-Back ---

  triggerBackToBack() {
    // B2B indicator is handled by UIRenderer
  }

  // --- Level Up ---

  triggerLevelUp(level) {
    if (this.isReducedMotion()) return;
    this._triggerFlash('level-up');
  }

  // --- Perfect Clear ---

  triggerPerfectClear() {
    if (this.isReducedMotion()) return;
    const text = document.createElement('div');
    text.className = 'perfect-clear-text';
    text.textContent = 'PERFECT CLEAR';
    document.body.appendChild(text);
    setTimeout(() => text.remove(), 1500);
  }

  // --- Hard Drop Trail ---

  triggerHardDropTrail(fromY, toY, x) {
    if (this.isReducedMotion()) return;
    if (!this.playfieldContainer) return;

    const cellSize = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--cell-size')) || 28;
    const visibleFromY = Math.max(0, (fromY - HIDDEN_ROWS)) * cellSize;
    const visibleToY = (toY - HIDDEN_ROWS) * cellSize;
    const height = visibleToY - visibleFromY;

    if (height <= 0) return;

    const trail = document.createElement('div');
    trail.className = 'drop-trail';
    trail.style.left = `${x * cellSize}px`;
    trail.style.top = `${visibleFromY}px`;
    trail.style.height = `${height}px`;
    this.playfieldContainer.appendChild(trail);
    setTimeout(() => trail.remove(), 200);
  }

  // --- Piece Lock ---

  triggerPieceLock(piece) {
    // Handled by GameRenderer.markPieceLocked
  }

  // --- Game Over ---

  triggerGameOver() {
    if (this.isReducedMotion()) return;
    if (!this.playfieldContainer) return;

    const curtain = document.createElement('div');
    curtain.className = 'game-over-curtain';
    this.playfieldContainer.appendChild(curtain);
    setTimeout(() => curtain.remove(), 2000);
  }

  // --- Score Feedback ---

  showScorePopup(text, x, y) {
    if (this.isReducedMotion()) return;
    if (!this.playfieldContainer) return;

    const cellSize = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--cell-size')) || 28;
    const popup = document.createElement('div');
    popup.className = 'score-popup';
    popup.textContent = text;
    popup.style.left = `${x * cellSize}px`;
    popup.style.top = `${(y - HIDDEN_ROWS) * cellSize}px`;
    this.playfieldContainer.appendChild(popup);
    setTimeout(() => popup.remove(), 1000);
  }

  showClearType(text) {
    this._showClearType(text);
  }

  // --- Internal ---

  _triggerFlash(className) {
    if (!this.flashOverlay) return;
    this.flashOverlay.className = 'flash-overlay';
    void this.flashOverlay.offsetWidth;
    this.flashOverlay.classList.add(className);
    setTimeout(() => {
      this.flashOverlay.className = 'flash-overlay';
    }, 500);
  }

  _showClearType(text) {
    if (!this.playfieldContainer) return;
    const el = document.createElement('div');
    el.className = 'clear-type-text';
    el.textContent = text;
    this.playfieldContainer.appendChild(el);
    setTimeout(() => el.remove(), 1500);
  }

  _showComboText(count) {
    if (!this.playfieldContainer) return;
    const el = document.createElement('div');
    el.className = 'combo-text';
    el.textContent = `COMBO x${count}`;
    el.style.top = '40%';
    el.style.left = '50%';
    el.style.transform = 'translate(-50%, -50%)';
    this.playfieldContainer.appendChild(el);
    setTimeout(() => el.remove(), 800);
  }

  _spawnParticles(row, intensity) {
    if (!this.particlesLayer) return;
    const cellSize = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--cell-size')) || 28;
    const visibleRow = row - HIDDEN_ROWS;
    const y = visibleRow * cellSize + cellSize / 2;
    const colors = ['var(--piece-I)', 'var(--piece-T)', 'var(--piece-S)', 'var(--piece-Z)', 'var(--accent)'];
    const count = 8 + intensity * 4;

    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      const x = Math.random() * (10 * cellSize);
      particle.style.left = `${x}px`;
      particle.style.top = `${y}px`;
      particle.style.background = colors[Math.floor(Math.random() * colors.length)];
      particle.style.setProperty('--px', `${(Math.random() - 0.5) * 200}px`);
      particle.style.setProperty('--py', `${(Math.random() - 0.5) * 150}px`);
      this.particlesLayer.appendChild(particle);
      setTimeout(() => particle.remove(), 600);
    }
  }
}
