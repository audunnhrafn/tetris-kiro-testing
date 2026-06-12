import * as fc from 'fast-check';
import { ACTIONS } from '../../../src/constants.js';

/** All possible game actions */
const ALL_ACTIONS = Object.values(ACTIONS);

/** Generate a single game action */
export const actionArb = fc.constantFrom(...ALL_ACTIONS);

/** Generate a sequence of game actions (for stateful testing) */
export const actionSequenceArb = fc.array(actionArb, { minLength: 1, maxLength: 50 });

/** Generate a short sequence of movement actions only (no hard drop/hold) */
export const movementSequenceArb = fc.array(
  fc.constantFrom(ACTIONS.MOVE_LEFT, ACTIONS.MOVE_RIGHT, ACTIONS.ROTATE_CW, ACTIONS.ROTATE_CCW, ACTIONS.SOFT_DROP),
  { minLength: 1, maxLength: 20 }
);
