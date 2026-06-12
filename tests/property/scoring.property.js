import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import {
  calculateLineClear, calculateComboBonus, calculateSoftDrop,
  calculateHardDrop, calculatePerfectClear, updateCombo,
} from '../../src/services/score-service.js';
import { LINE_CLEAR_POINTS } from '../../src/data/scoring-tables.js';

describe('Scoring Properties', () => {
  it('line clear score is always >= 0', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 4 }),
        fc.integer({ min: 1, max: 50 }),
        fc.constantFrom('none', 'mini', 'full'),
        fc.boolean(),
        (lines, level, tSpin, b2b) => {
          const score = calculateLineClear(lines, level, tSpin, b2b);
          expect(score).toBeGreaterThanOrEqual(0);
        }
      ),
      { numRuns: 500 }
    );
  });

  it('higher level always gives equal or higher line clear score', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 4 }),
        fc.integer({ min: 1, max: 49 }),
        fc.constantFrom('none', 'mini', 'full'),
        fc.boolean(),
        (lines, level, tSpin, b2b) => {
          const scoreLow = calculateLineClear(lines, level, tSpin, b2b);
          const scoreHigh = calculateLineClear(lines, level + 1, tSpin, b2b);
          expect(scoreHigh).toBeGreaterThanOrEqual(scoreLow);
        }
      ),
      { numRuns: 300 }
    );
  });

  it('more lines cleared always gives equal or higher score (without T-Spin)', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 3 }),
        fc.integer({ min: 1, max: 30 }),
        (lines, level) => {
          const scoreLess = calculateLineClear(lines, level, 'none', false);
          const scoreMore = calculateLineClear(lines + 1, level, 'none', false);
          expect(scoreMore).toBeGreaterThanOrEqual(scoreLess);
        }
      ),
      { numRuns: 200 }
    );
  });

  it('back-to-back multiplier increases score', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 4 }),
        fc.integer({ min: 1, max: 30 }),
        fc.constantFrom('none', 'full'),
        (lines, level, tSpin) => {
          const normal = calculateLineClear(lines, level, tSpin, false);
          const b2b = calculateLineClear(lines, level, tSpin, true);
          expect(b2b).toBeGreaterThanOrEqual(normal);
        }
      ),
      { numRuns: 200 }
    );
  });

  it('oracle: single clear at level 1 = 100 points (no T-Spin, no B2B)', () => {
    expect(calculateLineClear(1, 1, 'none', false)).toBe(100);
  });

  it('oracle: tetris at level 1 = 800 points', () => {
    expect(calculateLineClear(4, 1, 'none', false)).toBe(800);
  });

  it('oracle: T-Spin Double at level 1 = 1200 points', () => {
    expect(calculateLineClear(2, 1, 'full', false)).toBe(1200);
  });

  it('combo bonus is always >= 0', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: -1, max: 20 }),
        fc.integer({ min: 1, max: 30 }),
        (combo, level) => {
          expect(calculateComboBonus(combo, level)).toBeGreaterThanOrEqual(0);
        }
      ),
      { numRuns: 200 }
    );
  });

  it('soft drop points = cells * 1', () => {
    fc.assert(
      fc.property(fc.integer({ min: 0, max: 20 }), (cells) => {
        expect(calculateSoftDrop(cells)).toBe(cells);
      }),
      { numRuns: 50 }
    );
  });

  it('hard drop points = cells * 2', () => {
    fc.assert(
      fc.property(fc.integer({ min: 0, max: 20 }), (cells) => {
        expect(calculateHardDrop(cells)).toBe(cells * 2);
      }),
      { numRuns: 50 }
    );
  });

  it('combo increments on consecutive clears, resets on non-clear', () => {
    fc.assert(
      fc.property(
        fc.array(fc.integer({ min: 0, max: 4 }), { minLength: 1, maxLength: 20 }),
        (clearSequence) => {
          let combo = -1;
          for (const lines of clearSequence) {
            combo = updateCombo(combo, lines);
            if (lines > 0) {
              expect(combo).toBeGreaterThanOrEqual(0);
            } else {
              expect(combo).toBe(-1);
            }
          }
        }
      ),
      { numRuns: 200 }
    );
  });
});
