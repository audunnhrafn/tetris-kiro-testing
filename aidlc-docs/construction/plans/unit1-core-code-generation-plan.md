# Code Generation Plan — Unit 1: Core Game Logic

## Unit Context
- **Unit**: Core Game Logic (models + services + data)
- **Project Type**: Greenfield monolith
- **Code Location**: Workspace root `/Users/audunnh/Documents/private/tetris-kiro-testing/`
- **Structure**: `src/` for application code, `tests/` for tests
- **Stories Covered**: US-1.1 through US-1.10, US-2.1, US-2.3 through US-2.7

## Dependencies
- None (Unit 1 is the foundation with no external dependencies)

## Tech Stack
- Vanilla JavaScript ES2020+, ES Modules
- Vitest for testing, fast-check for PBT
- No production dependencies

---

## Generation Steps

### Step 1: Project Setup
- [x] Create `package.json` with project metadata and dev dependencies (vitest, fast-check, eslint, prettier)
- [x] Create `vitest.config.js` with test configuration
- [x] Create `src/constants.js` with game constants (grid dimensions, timing defaults, action names)

### Step 2: Data Files
- [x] Create `src/data/piece-shapes.js` — All 7 Tetrimino shapes for all 4 rotations (pre-computed 4×4 matrices)
- [x] Create `src/data/srs-kick-tables.js` — Complete SRS wall kick offset data (TSZJL + I-piece)
- [x] Create `src/data/scoring-tables.js` — Point values for all clear types
- [x] Create `src/data/gravity-table.js` — Speed values per level (ms per row)

### Step 3: Models
- [x] Create `src/models/piece.js` — Piece factory, getShapeMatrix(), piece type enum
- [x] Create `src/models/game-state.js` — createInitialState() factory, state structure
- [x] Create `src/models/settings.js` — Default settings, settings schema
- [x] Create `src/models/score-record.js` — Score record structure, validation

### Step 4: Board Service
- [x] Create `src/services/board-service.js` — createEmptyBoard(), isValidPosition(), isOnSurface(), lockPiece(), getCompletedRows(), clearRows(), isPerfectClear(), isTSpin()
- [x] Implements: collision detection, line clearing, T-Spin 3-corner rule

### Step 5: Piece Service
- [x] Create `src/services/piece-service.js` — moveLeft(), moveRight(), moveDown(), rotateCW(), rotateCCW(), rotateClassicCW(), rotateClassicCCW(), hardDropPosition(), getGhostPosition(), spawnPiece(), 7-bag randomizer
- [x] Implements: SRS rotation with kick table lookups, classic rotation, bag management

### Step 6: Score Service
- [x] Create `src/services/score-service.js` — calculateLineClear(), calculateComboBonus(), calculateSoftDrop(), calculateHardDrop(), calculatePerfectClear(), getLevelFromLines(), getGravitySpeed(), updateBackToBack(), updateCombo()
- [x] Implements: all Guideline scoring formulas, level/gravity progression

### Step 7: Game Engine
- [x] Create `src/services/game-engine.js` — GameEngine class with start(), pause(), resume(), reset(), tick(), render(), moveLeft(), moveRight(), rotateCW(), rotateCCW(), softDrop(), hardDrop(), holdPiece(), getState()
- [x] Implements: fixed timestep game loop, piece lifecycle, lock delay management, state transitions, hold system
- [x] Integrates: PieceService, BoardService, ScoreService

### Step 8: PBT Generators
- [x] Create `tests/property/generators/piece-generator.js` — Generate valid pieces (type, position, rotation)
- [x] Create `tests/property/generators/board-generator.js` — Generate valid board states (empty, partial fill, near-complete rows)
- [x] Create `tests/property/generators/action-generator.js` — Generate valid action sequences

### Step 9: Property-Based Tests
- [x] Create `tests/property/piece-rotation.property.js` — Round-trip (4×CW = identity), rotation validity
- [x] Create `tests/property/board-operations.property.js` — Line clear invariants (width, cell count), collision determinism
- [x] Create `tests/property/scoring.property.js` — Score monotonicity, oracle against tables
- [x] Create `tests/property/bag-randomizer.property.js` — Bag invariants (size=7, all types present)
- [x] Create `tests/property/game-state-machine.property.js` — Valid state transitions, combo tracking

### Step 10: Unit Tests (Example-Based)
- [x] Create `tests/unit/board-service.test.js` — Specific collision scenarios, known line clear patterns, T-Spin setups
- [x] Create `tests/unit/piece-service.test.js` — Known SRS kick scenarios, bag edge cases
- [x] Create `tests/unit/score-service.test.js` — Specific scoring calculations, B2B/combo scenarios
- [x] Create `tests/unit/game-engine.test.js` — Game lifecycle, lock delay, game over detection

### Step 11: Test Setup
- [x] Create `tests/setup.js` — Vitest global setup (if needed)
- [x] Verify all tests can be discovered by Vitest

### Step 12: Documentation
- [x] Create `aidlc-docs/construction/unit1-core/code/code-summary.md` — Summary of generated files, story coverage, architecture decisions

---

## Story Traceability

| Step | Stories Implemented |
|------|-------------------|
| Step 2 | Data foundation for US-1.3, US-1.4, US-1.5, US-3.2 |
| Step 3 | US-1.1 (piece spawning data), state management foundation |
| Step 4 | US-1.8 (line clearing), US-1.10 (game over detection), US-2.4 (T-Spin), US-2.7 (perfect clear) |
| Step 5 | US-1.1, US-1.2, US-1.3, US-1.4, US-1.6, US-1.7, US-2.1, US-2.3 |
| Step 6 | US-2.4, US-2.5, US-2.6, US-2.7, US-3.1 (scoring logic), US-3.2 (level logic) |
| Step 7 | US-1.5, US-1.9, US-1.10, US-2.1 (hold orchestration), game loop |
| Steps 8-11 | PBT + unit test coverage for all above |
