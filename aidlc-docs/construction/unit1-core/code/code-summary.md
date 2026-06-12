# Code Summary — Unit 1: Core Game Logic

## Generated Files

### Source Code (src/)
| File | Purpose | Lines |
|------|---------|-------|
| `src/constants.js` | Game constants (grid, timing, actions) | ~55 |
| `src/data/piece-shapes.js` | Tetrimino shapes for all rotations | ~140 |
| `src/data/srs-kick-tables.js` | SRS wall kick offset data | ~55 |
| `src/data/scoring-tables.js` | Scoring point values and rules | ~55 |
| `src/data/gravity-table.js` | Gravity speed per level | ~45 |
| `src/models/piece.js` | Piece factory and cell lookup | ~45 |
| `src/models/game-state.js` | GameState factory, empty board | ~35 |
| `src/models/settings.js` | Default settings, validation | ~65 |
| `src/models/score-record.js` | Score record schema, validation, sanitization | ~65 |
| `src/services/board-service.js` | Collision, locking, line clear, T-Spin detection | ~130 |
| `src/services/piece-service.js` | Movement, SRS rotation, 7-bag, hard drop | ~155 |
| `src/services/score-service.js` | Scoring calculations, combos, B2B, levels | ~85 |
| `src/services/game-engine.js` | Game loop, orchestration, state management | ~235 |

### Tests (tests/)
| File | Type | Tests |
|------|------|-------|
| `tests/unit/board-service.test.js` | Example-based | 11 |
| `tests/unit/piece-service.test.js` | Example-based | 14 |
| `tests/unit/score-service.test.js` | Example-based | 22 |
| `tests/unit/game-engine.test.js` | Example-based | 15 |
| `tests/property/piece-rotation.property.js` | PBT | 5 |
| `tests/property/board-operations.property.js` | PBT | 7 |
| `tests/property/scoring.property.js` | PBT | 11 |
| `tests/property/bag-randomizer.property.js` | PBT | 6 |
| `tests/property/game-state-machine.property.js` | PBT | 7 |
| `tests/property/generators/piece-generator.js` | Generator | — |
| `tests/property/generators/board-generator.js` | Generator | — |
| `tests/property/generators/action-generator.js` | Generator | — |

**Total**: 111 tests (all passing)

### Configuration
| File | Purpose |
|------|---------|
| `package.json` | Project config, dev dependencies |
| `vitest.config.js` | Test runner configuration |

## Story Coverage

| Story | Status | Implementation |
|-------|--------|----------------|
| US-1.1 Piece Spawning | ✅ | piece-service.js (spawnPiece, 7-bag) |
| US-1.2 Piece Movement | ✅ | piece-service.js (moveLeft/Right/Down, DAS/ARR in controllers) |
| US-1.3 Piece Rotation (SRS) | ✅ | piece-service.js (rotateCW/CCW with kicks) |
| US-1.4 Classic Rotation | ✅ | piece-service.js (rotateClassicCW/CCW) |
| US-1.5 Gravity | ✅ | game-engine.js (tick gravity), gravity-table.js |
| US-1.6 Soft Drop | ✅ | game-engine.js (actionSoftDrop) |
| US-1.7 Hard Drop | ✅ | piece-service.js (hardDropPosition), game-engine.js |
| US-1.8 Line Clearing | ✅ | board-service.js (getCompletedRows, clearRows) |
| US-1.9 Lock Delay | ✅ | game-engine.js (lock delay management) |
| US-1.10 Game Over | ✅ | game-engine.js (_gameOver, spawn validation) |
| US-2.1 Hold Piece | ✅ | game-engine.js (actionHold) |
| US-2.3 Next Preview | ✅ | piece-service.js (previewNextPieces) |
| US-2.4 T-Spin Detection | ✅ | board-service.js (detectTSpin) |
| US-2.5 Back-to-Back | ✅ | score-service.js (updateBackToBack) |
| US-2.6 Combo System | ✅ | score-service.js (updateCombo, calculateComboBonus) |
| US-2.7 Perfect Clear | ✅ | board-service.js (isPerfectClear), score-service.js |

## Architecture Decisions Implemented
- Fixed timestep game loop with accumulator pattern
- Pure service functions (PieceService, BoardService, ScoreService operate on passed-in data)
- GameEngine holds mutable state, services transform it
- Static data tables for SRS kicks, shapes, scoring, gravity (Object.freeze)
- Zero production dependencies
- ES Modules throughout
