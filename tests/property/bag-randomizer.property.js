import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { PIECE_TYPES } from '../../src/constants.js';
import { shuffleBag, createBagState, getNextFromBag, previewNextPieces } from '../../src/services/piece-service.js';

describe('7-Bag Randomizer Properties', () => {
  it('shuffled bag always contains exactly 7 pieces', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const bag = shuffleBag();
        expect(bag).toHaveLength(7);
      }),
      { numRuns: 100 }
    );
  });

  it('shuffled bag contains exactly one of each piece type', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const bag = shuffleBag();
        const sorted = [...bag].sort();
        const expected = [...PIECE_TYPES].sort();
        expect(sorted).toEqual(expected);
      }),
      { numRuns: 100 }
    );
  });

  it('drawing 7 pieces from a bag yields one of each type', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        let bagState = createBagState();
        const drawn = [];
        for (let i = 0; i < 7; i++) {
          const { type, bagState: newState } = getNextFromBag(bagState);
          drawn.push(type);
          bagState = newState;
        }
        const sorted = [...drawn].sort();
        const expected = [...PIECE_TYPES].sort();
        expect(sorted).toEqual(expected);
      }),
      { numRuns: 100 }
    );
  });

  it('drawing 14 pieces yields two complete sets', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        let bagState = createBagState();
        const drawn = [];
        for (let i = 0; i < 14; i++) {
          const { type, bagState: newState } = getNextFromBag(bagState);
          drawn.push(type);
          bagState = newState;
        }
        // First 7 should be a complete set
        const first7 = [...drawn.slice(0, 7)].sort();
        const second7 = [...drawn.slice(7, 14)].sort();
        const expected = [...PIECE_TYPES].sort();
        expect(first7).toEqual(expected);
        expect(second7).toEqual(expected);
      }),
      { numRuns: 50 }
    );
  });

  it('preview returns correct number of pieces without consuming them', () => {
    fc.assert(
      fc.property(fc.integer({ min: 1, max: 10 }), (count) => {
        const bagState = createBagState();
        const preview = previewNextPieces(bagState, count);
        expect(preview.length).toBeLessThanOrEqual(count);
        // Drawing should give same first piece as preview
        const { type } = getNextFromBag(bagState);
        expect(type).toBe(preview[0]);
      }),
      { numRuns: 50 }
    );
  });

  it('every piece type appears at least once in any window of 14 consecutive pieces', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        let bagState = createBagState();
        const drawn = [];
        for (let i = 0; i < 28; i++) {
          const { type, bagState: newState } = getNextFromBag(bagState);
          drawn.push(type);
          bagState = newState;
        }
        // Check every window of 14
        for (let start = 0; start <= drawn.length - 14; start++) {
          const window = drawn.slice(start, start + 14);
          for (const pieceType of PIECE_TYPES) {
            expect(window).toContain(pieceType);
          }
        }
      }),
      { numRuns: 30 }
    );
  });
});
