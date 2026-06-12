import { DEFAULT_DAS, DEFAULT_ARR } from '../constants.js';

/**
 * Default game settings.
 * @returns {object}
 */
export function createDefaultSettings() {
  return {
    rotationSystem: 'srs',
    keyBindings: {
      moveLeft: 'ArrowLeft',
      moveRight: 'ArrowRight',
      rotateCW: 'ArrowUp',
      rotateCCW: 'KeyZ',
      softDrop: 'ArrowDown',
      hardDrop: 'Space',
      hold: 'KeyC',
      pause: 'Escape',
    },
    das: DEFAULT_DAS,
    arr: DEFAULT_ARR,
    volume: {
      master: 80,
      music: 60,
      sfx: 80,
    },
    ghostPiece: true,
    screenShake: true,
    reducedMotion: false,
  };
}

/**
 * Validate settings values and clamp to valid ranges.
 * @param {object} settings - Settings to validate
 * @returns {object} Validated settings (falls back to defaults for invalid values)
 */
export function validateSettings(settings) {
  const defaults = createDefaultSettings();
  if (!settings || typeof settings !== 'object') {
    return defaults;
  }

  return {
    rotationSystem:
      settings.rotationSystem === 'srs' || settings.rotationSystem === 'classic'
        ? settings.rotationSystem
        : defaults.rotationSystem,
    keyBindings:
      settings.keyBindings && typeof settings.keyBindings === 'object'
        ? { ...defaults.keyBindings, ...settings.keyBindings }
        : defaults.keyBindings,
    das: clampNumber(settings.das, 50, 300, defaults.das),
    arr: clampNumber(settings.arr, 0, 100, defaults.arr),
    volume: {
      master: clampNumber(settings.volume?.master, 0, 100, defaults.volume.master),
      music: clampNumber(settings.volume?.music, 0, 100, defaults.volume.music),
      sfx: clampNumber(settings.volume?.sfx, 0, 100, defaults.volume.sfx),
    },
    ghostPiece: typeof settings.ghostPiece === 'boolean' ? settings.ghostPiece : defaults.ghostPiece,
    screenShake: typeof settings.screenShake === 'boolean' ? settings.screenShake : defaults.screenShake,
    reducedMotion: typeof settings.reducedMotion === 'boolean' ? settings.reducedMotion : defaults.reducedMotion,
  };
}

function clampNumber(value, min, max, fallback) {
  if (typeof value !== 'number' || Number.isNaN(value)) return fallback;
  return Math.max(min, Math.min(max, Math.round(value)));
}
