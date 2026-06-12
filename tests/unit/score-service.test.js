import { describe, it, expect } from 'vitest';
import {
  calculateLineClear, calculateComboBonus, calculateSoftDrop,
  calculateHardDrop, calculatePerfectClear,
  updateBackToBack, updateCombo, getGravitySpeed, getLevelFromLines,
} from '../../src/services/score-service.js';

describe('ScoreService', () => {
  describe('calculateLineClear', () => {
    it('single at level 1 = 100', () => {
      expect(calculateLineClear(1, 1, 'none', false)).toBe(100);
    });

    it('double at level 1 = 300', () => {
      expect(calculateLineClear(2, 1, 'none', false)).toBe(300);
    });

    it('triple at level 1 = 500', () => {
      expect(calculateLineClear(3, 1, 'none', false)).toBe(500);
    });

    it('tetris at level 1 = 800', () => {
      expect(calculateLineClear(4, 1, 'none', false)).toBe(800);
    });

    it('tetris at level 5 = 4000', () => {
      expect(calculateLineClear(4, 5, 'none', false)).toBe(4000);
    });

    it('T-Spin Double at level 1 = 1200', () => {
      expect(calculateLineClear(2, 1, 'full', false)).toBe(1200);
    });

    it('T-Spin Triple at level 1 = 1600', () => {
      expect(calculateLineClear(3, 1, 'full', false)).toBe(1600);
    });

    it('back-to-back tetris at level 1 = 1200 (800 * 1.5)', () => {
      expect(calculateLineClear(4, 1, 'none', true)).toBe(1200);
    });

    it('T-Spin Mini Single at level 1 = 200', () => {
      expect(calculateLineClear(1, 1, 'mini', false)).toBe(200);
    });
  });

  describe('calculateComboBonus', () => {
    it('combo 0 gives no bonus', () => {
      expect(calculateComboBonus(0, 1)).toBe(0);
    });

    it('combo -1 gives no bonus', () => {
      expect(calculateComboBonus(-1, 1)).toBe(0);
    });

    it('combo 1 at level 1 = 50', () => {
      expect(calculateComboBonus(1, 1)).toBe(50);
    });

    it('combo 3 at level 2 = 300', () => {
      expect(calculateComboBonus(3, 2)).toBe(300);
    });
  });

  describe('Drop points', () => {
    it('soft drop 5 cells = 5 points', () => {
      expect(calculateSoftDrop(5)).toBe(5);
    });

    it('hard drop 10 cells = 20 points', () => {
      expect(calculateHardDrop(10)).toBe(20);
    });
  });

  describe('Perfect clear', () => {
    it('perfect clear at level 1 = 3500', () => {
      expect(calculatePerfectClear(1)).toBe(3500);
    });

    it('perfect clear at level 3 = 10500', () => {
      expect(calculatePerfectClear(3)).toBe(10500);
    });
  });

  describe('updateBackToBack', () => {
    it('tetris activates B2B', () => {
      const { backToBack } = updateBackToBack(false, 4, 'none');
      expect(backToBack).toBe(true);
    });

    it('single breaks B2B', () => {
      const { backToBack } = updateBackToBack(true, 1, 'none');
      expect(backToBack).toBe(false);
    });

    it('T-Spin maintains B2B', () => {
      const { backToBack, wasBackToBack } = updateBackToBack(true, 2, 'full');
      expect(backToBack).toBe(true);
      expect(wasBackToBack).toBe(true);
    });
  });

  describe('updateCombo', () => {
    it('resets on no clear', () => {
      expect(updateCombo(5, 0)).toBe(-1);
    });

    it('increments on clear', () => {
      expect(updateCombo(-1, 1)).toBe(0);
      expect(updateCombo(0, 2)).toBe(1);
      expect(updateCombo(1, 1)).toBe(2);
    });
  });

  describe('Level and Gravity', () => {
    it('level 1 at 0 lines', () => {
      expect(getLevelFromLines(0)).toBe(1);
    });

    it('level 2 at 10 lines', () => {
      expect(getLevelFromLines(10)).toBe(2);
    });

    it('level 5 at 40 lines', () => {
      expect(getLevelFromLines(40)).toBe(5);
    });

    it('gravity speed decreases with level', () => {
      const speed1 = getGravitySpeed(1);
      const speed5 = getGravitySpeed(5);
      const speed10 = getGravitySpeed(10);
      expect(speed1).toBeGreaterThan(speed5);
      expect(speed5).toBeGreaterThan(speed10);
    });

    it('gravity at level 1 = 1000ms', () => {
      expect(getGravitySpeed(1)).toBe(1000);
    });
  });
});
