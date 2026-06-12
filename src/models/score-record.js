/**
 * Create a new score record.
 * @param {object} params
 * @param {string} params.name - Player name (max 20 chars)
 * @param {number} params.score - Total score
 * @param {number} params.level - Level reached
 * @param {number} params.lines - Lines cleared
 * @param {string} [params.mode] - Game mode
 * @returns {object} Score record
 */
export function createScoreRecord({ name, score, level, lines, mode = 'marathon' }) {
  return {
    name: sanitizeName(name),
    score: Math.max(0, Math.floor(score)),
    level: Math.max(1, Math.floor(level)),
    lines: Math.max(0, Math.floor(lines)),
    date: new Date().toISOString(),
    mode,
  };
}

/**
 * Validate a score record object.
 * @param {object} record - Record to validate
 * @returns {{ valid: boolean, error?: string }}
 */
export function validateScoreRecord(record) {
  if (!record || typeof record !== 'object') {
    return { valid: false, error: 'Record must be an object' };
  }
  if (typeof record.name !== 'string' || record.name.length === 0) {
    return { valid: false, error: 'Name must be a non-empty string' };
  }
  if (record.name.length > 20) {
    return { valid: false, error: 'Name must be 20 characters or less' };
  }
  if (typeof record.score !== 'number' || record.score < 0 || !Number.isFinite(record.score)) {
    return { valid: false, error: 'Score must be a non-negative finite number' };
  }
  if (typeof record.level !== 'number' || record.level < 1 || !Number.isFinite(record.level)) {
    return { valid: false, error: 'Level must be a positive finite number' };
  }
  if (typeof record.lines !== 'number' || record.lines < 0 || !Number.isFinite(record.lines)) {
    return { valid: false, error: 'Lines must be a non-negative finite number' };
  }
  if (typeof record.date !== 'string') {
    return { valid: false, error: 'Date must be a string' };
  }
  if (typeof record.mode !== 'string') {
    return { valid: false, error: 'Mode must be a string' };
  }
  return { valid: true };
}

/**
 * Sanitize player name: strip HTML tags, trim, limit length.
 * @param {string} name
 * @returns {string}
 */
export function sanitizeName(name) {
  if (typeof name !== 'string') return 'Player';
  // Strip HTML/script tags
  const stripped = name.replace(/<[^>]*>/g, '');
  // Trim and limit length
  return stripped.trim().slice(0, 20) || 'Player';
}
