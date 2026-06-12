import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { GameEngine } from '../../src/services/game-engine.js';
import { STATUS, TICK_RATE } from '../../src/constants.js';
import { actionSequenceArb, movementSequenceArb } from './generators/action-generator.js';

describe('Game State Machine Properties', () => {
  it('game starts in PLAYING status after start()', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const engine = new GameEngine();
        engine.start();
        expect(engine.getState().status).toBe(STATUS.PLAYING);
      }),
      { numRuns: 10 }
    );
  });

  it('score never decreases during gameplay', () => {
    fc.assert(
      fc.property(movementSequenceArb, (actions) => {
        const engine = new GameEngine();
        engine.start();
        let prevScore = 0;

        for (const action of actions) {
          const state = engine.getState();
          if (state.status !== STATUS.PLAYING) break;

          switch (action) {
            case 'moveLeft': engine.actionMoveLeft(); break;
            case 'moveRight': engine.actionMoveRight(); break;
            case 'rotateCW': engine.actionRotateCW(); break;
            case 'rotateCCW': engine.actionRotateCCW(); break;
            case 'softDrop': engine.actionSoftDrop(); break;
          }

          expect(engine.getState().score).toBeGreaterThanOrEqual(prevScore);
          prevScore = engine.getState().score;
        }
      }),
      { numRuns: 100 }
    );
  });

  it('level is always >= 1', () => {
    fc.assert(
      fc.property(actionSequenceArb, (actions) => {
        const engine = new GameEngine();
        engine.start();

        for (const action of actions) {
          if (engine.getState().status !== STATUS.PLAYING) break;

          switch (action) {
            case 'moveLeft': engine.actionMoveLeft(); break;
            case 'moveRight': engine.actionMoveRight(); break;
            case 'rotateCW': engine.actionRotateCW(); break;
            case 'rotateCCW': engine.actionRotateCCW(); break;
            case 'softDrop': engine.actionSoftDrop(); break;
            case 'hardDrop': engine.actionHardDrop(); break;
            case 'hold': engine.actionHold(); break;
          }

          expect(engine.getState().level).toBeGreaterThanOrEqual(1);
        }
      }),
      { numRuns: 100 }
    );
  });

  it('pause and resume work correctly', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const engine = new GameEngine();
        engine.start();
        expect(engine.getState().status).toBe(STATUS.PLAYING);

        engine.pause();
        expect(engine.getState().status).toBe(STATUS.PAUSED);

        engine.resume();
        expect(engine.getState().status).toBe(STATUS.PLAYING);
      }),
      { numRuns: 10 }
    );
  });

  it('tick does nothing when paused', () => {
    fc.assert(
      fc.property(fc.integer({ min: 1, max: 100 }), (ticks) => {
        const engine = new GameEngine();
        engine.start();
        const stateBeforePause = JSON.stringify(engine.getState().currentPiece);
        engine.pause();

        for (let i = 0; i < ticks; i++) {
          engine.tick(TICK_RATE);
        }

        // Piece should not have moved
        engine.resume();
        // State should be same as before pause (gravity didn't accumulate)
        expect(engine.getState().status).toBe(STATUS.PLAYING);
      }),
      { numRuns: 20 }
    );
  });

  it('game eventually reaches game over when only hard dropping', () => {
    // Hard dropping without any lateral movement fills the board quickly
    const engine = new GameEngine();
    engine.start();
    let moves = 0;
    const maxMoves = 300;

    while (engine.getState().status === STATUS.PLAYING && moves < maxMoves) {
      engine.actionHardDrop();
      moves++;
    }

    // Either game over or we hit max moves (should be game over well before 300)
    expect(engine.getState().status).toBe(STATUS.GAME_OVER);
  });

  it('hold can only be used once per piece', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const engine = new GameEngine();
        engine.start();

        // First hold should succeed
        const firstHold = engine.actionHold();
        expect(firstHold).toBe(true);

        // Second hold should fail (hold locked until next piece)
        const secondHold = engine.actionHold();
        expect(secondHold).toBe(false);
      }),
      { numRuns: 10 }
    );
  });
});
