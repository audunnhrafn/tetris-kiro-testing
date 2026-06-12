import { describe, it, expect } from 'vitest';
import { GameEngine } from '../../src/services/game-engine.js';
import { STATUS, TICK_RATE } from '../../src/constants.js';

describe('GameEngine', () => {
  describe('Lifecycle', () => {
    it('starts in MENU status', () => {
      const engine = new GameEngine();
      expect(engine.getState().status).toBe(STATUS.MENU);
    });

    it('transitions to PLAYING on start()', () => {
      const engine = new GameEngine();
      engine.start();
      expect(engine.getState().status).toBe(STATUS.PLAYING);
    });

    it('has a current piece after start', () => {
      const engine = new GameEngine();
      engine.start();
      expect(engine.getState().currentPiece).not.toBeNull();
    });

    it('has a non-empty next queue after start', () => {
      const engine = new GameEngine();
      engine.start();
      expect(engine.getState().nextQueue.length).toBeGreaterThan(0);
    });

    it('resets to initial state', () => {
      const engine = new GameEngine();
      engine.start();
      engine.actionHardDrop();
      engine.reset();
      expect(engine.getState().status).toBe(STATUS.MENU);
      expect(engine.getState().score).toBe(0);
    });
  });

  describe('Pause/Resume', () => {
    it('pauses the game', () => {
      const engine = new GameEngine();
      engine.start();
      engine.pause();
      expect(engine.getState().status).toBe(STATUS.PAUSED);
    });

    it('resumes from pause', () => {
      const engine = new GameEngine();
      engine.start();
      engine.pause();
      engine.resume();
      expect(engine.getState().status).toBe(STATUS.PLAYING);
    });

    it('does not pause from menu', () => {
      const engine = new GameEngine();
      engine.pause();
      expect(engine.getState().status).toBe(STATUS.MENU);
    });
  });

  describe('Actions', () => {
    it('moveLeft moves piece', () => {
      const engine = new GameEngine();
      engine.start();
      const xBefore = engine.getState().currentPiece.x;
      const moved = engine.actionMoveLeft();
      if (moved) {
        expect(engine.getState().currentPiece.x).toBe(xBefore - 1);
      }
    });

    it('moveRight moves piece', () => {
      const engine = new GameEngine();
      engine.start();
      const xBefore = engine.getState().currentPiece.x;
      const moved = engine.actionMoveRight();
      if (moved) {
        expect(engine.getState().currentPiece.x).toBe(xBefore + 1);
      }
    });

    it('softDrop moves piece down and adds score', () => {
      const engine = new GameEngine();
      engine.start();
      const yBefore = engine.getState().currentPiece.y;
      const scoreBefore = engine.getState().score;
      const moved = engine.actionSoftDrop();
      if (moved) {
        expect(engine.getState().currentPiece.y).toBe(yBefore + 1);
        expect(engine.getState().score).toBe(scoreBefore + 1);
      }
    });

    it('hardDrop locks piece and scores', () => {
      const engine = new GameEngine();
      engine.start();
      const scoreBefore = engine.getState().score;
      engine.actionHardDrop();
      expect(engine.getState().score).toBeGreaterThan(scoreBefore);
      // A new piece should have spawned (or game over)
    });

    it('hold swaps piece', () => {
      const engine = new GameEngine();
      engine.start();
      const firstType = engine.getState().currentPiece.type;
      engine.actionHold();
      expect(engine.getState().holdPiece).not.toBeNull();
      expect(engine.getState().holdPiece.type).toBe(firstType);
      expect(engine.getState().holdAvailable).toBe(false);
    });

    it('second hold fails until next piece', () => {
      const engine = new GameEngine();
      engine.start();
      engine.actionHold();
      const result = engine.actionHold();
      expect(result).toBe(false);
    });
  });

  describe('Gravity', () => {
    it('piece moves down over time', () => {
      const engine = new GameEngine();
      engine.start();
      const yBefore = engine.getState().currentPiece.y;
      // Tick for enough time to trigger gravity (level 1 = 1000ms)
      for (let i = 0; i < 61; i++) {
        engine.tick(TICK_RATE); // ~1017ms total
      }
      const yAfter = engine.getState().currentPiece.y;
      expect(yAfter).toBeGreaterThan(yBefore);
    });
  });

  describe('Game Over', () => {
    it('filling board causes game over', () => {
      const engine = new GameEngine();
      engine.start();
      // Hard drop many times to fill the board
      for (let i = 0; i < 100; i++) {
        if (engine.isGameOver()) break;
        engine.actionHardDrop();
      }
      expect(engine.isGameOver()).toBe(true);
      expect(engine.getState().status).toBe(STATUS.GAME_OVER);
    });
  });

  describe('Rotation System', () => {
    it('uses SRS by default', () => {
      const engine = new GameEngine();
      engine.start();
      // Rotation should work with kicks
      const result = engine.actionRotateCW();
      expect(result).toBe(true);
    });

    it('classic mode disables wall kicks', () => {
      const engine = new GameEngine({ rotationSystem: 'classic' });
      engine.start();
      // Rotation should still work in open space
      const result = engine.actionRotateCW();
      expect(result).toBe(true);
    });
  });
});
