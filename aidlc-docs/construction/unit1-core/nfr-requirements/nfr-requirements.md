# NFR Requirements — Unit 1: Core Game Logic

---

## Performance Requirements

### PERF-01: Game Loop Timing
- Game logic tick MUST complete within 2ms per tick (budget: 16.67ms per frame, logic is 12% of frame budget)
- No garbage collection pressure: minimize allocations in hot path (tick loop)
- Pre-allocate piece shapes, kick tables, and scoring data as static constants

### PERF-02: Collision Detection
- isValidPosition() called multiple times per tick (gravity, input actions, ghost piece)
- Must complete in < 0.1ms per call
- Optimize: early-exit on first collision found, check only piece cells (not full board scan)

### PERF-03: Data Structures
- Board: flat array preferred (number[220]) or 2D array (number[22][10]) — profile to decide
- Piece shapes: pre-computed for all rotations (lookup table, no runtime rotation computation)
- Avoid object creation in tick loop (reuse piece objects, use coordinate tuples)

### PERF-04: Determinism
- Fixed timestep ensures deterministic behavior regardless of frame rate
- All timing uses accumulated tick count, not wall clock (no Date.now() in game logic)
- Random seed for 7-bag uses Math.random() (non-deterministic but fast)

---

## Testing Requirements

### TEST-01: Property-Based Testing Framework (PBT-09)
- **Framework**: fast-check (JavaScript PBT library)
- **Test Runner**: Vitest (fast, ES module native, watch mode)
- **Rationale**: fast-check integrates with Vitest, supports custom generators, automatic shrinking, seed-based reproducibility

### TEST-02: PBT Coverage Requirements
Per PBT-01 (properties identified in functional design):

| Property Category | Target Functions | Test Type |
|---|---|---|
| Round-trip | Rotation (4×CW = identity) | PBT-02 |
| Invariant | 7-bag (size=7, all types), line clear (width preserved) | PBT-03 |
| Invariant | Score (monotonically increasing), board (valid state) | PBT-03 |
| Idempotency | clearRows (already clear board) | PBT-04 |
| Oracle | Scoring (verify against published table values) | PBT-05 |
| Oracle | Gravity speed (verify against guideline curve) | PBT-05 |
| Stateful | Game state machine (valid transitions, combo tracking) | PBT-06 |

### TEST-03: Generator Requirements (PBT-07)
Custom generators needed for:
- **Board generator**: Generate valid board states (partial fills, near-complete rows, empty, full)
- **Piece generator**: Generate valid pieces (random type, position within bounds, valid rotation)
- **Action sequence generator**: Generate valid game action sequences for stateful testing
- **Score state generator**: Generate valid score/combo/B2B state combinations

### TEST-04: Example-Based Tests (PBT-10)
Alongside PBT, example-based tests for:
- Known T-Spin setups (specific board states that produce T-Spins)
- Known SRS kick scenarios (documented edge cases)
- Specific scoring calculations (regression pinning)
- Game over scenarios (specific board states)
- 7-bag: verify no immediate repeats across bag boundaries

### TEST-05: Shrinking and Reproducibility (PBT-08)
- fast-check shrinking enabled (default behavior, do not override)
- Seed logged on failure for reproduction
- CI configuration logs seed on every run
- Fixed seed option available for deterministic CI runs

---

## Security Requirements (applicable to Unit 1)

### SEC-01: Input Validation (SECURITY-05)
- Settings values validated on load: DAS (50-300), ARR (0-100), volume (0-100)
- ScoreRecord validated: score >= 0, level >= 1, lines >= 0, name max 20 chars
- Reject any data that doesn't match expected types (number, string, boolean)
- No eval() or dynamic code execution anywhere in game logic

### SEC-02: Error Handling (SECURITY-15)
- All external data access (localStorage reads passed to Unit 1) validated before use
- Corrupted settings fall back to defaults (fail safe, not fail open)
- Invalid piece types or positions never crash the game (defensive checks)
- Global error boundary in game engine: catch unexpected errors, log, reset to safe state

### SEC-03: No Secrets (SECURITY-12)
- No hardcoded credentials, API keys, or secrets (N/A for pure client-side game logic)
- Verified: Unit 1 has no network calls, no authentication, no external services

---

## Code Quality Requirements

### QUAL-01: Module Design
- ES modules (import/export) for all files
- No circular dependencies between modules
- Pure functions preferred (input → output, no side effects)
- GameState as single mutable state container (services transform it)

### QUAL-02: Constants and Configuration
- All magic numbers extracted to constants.js or data files
- Timing values (tick rate, lock delay, DAS defaults) as named constants
- Scoring tables, kick tables, gravity table as importable data modules

### QUAL-03: Error Handling
- Services return null/undefined for "operation failed" (not exceptions)
- GameEngine catches and handles all service return values
- No unhandled edge cases in collision detection or rotation

---

## Security Compliance Summary (SECURITY rules)

| Rule | Status | Rationale |
|------|--------|-----------|
| SECURITY-01 | N/A | No data stores in Unit 1 (localStorage is Unit 4) |
| SECURITY-02 | N/A | No network intermediaries |
| SECURITY-03 | N/A | No deployed application (client-side, logging in Unit 4) |
| SECURITY-04 | N/A | No HTTP endpoints (HTML serving is deployment concern) |
| SECURITY-05 | Compliant | Input validation on all data consumed by game logic |
| SECURITY-06 | N/A | No IAM policies |
| SECURITY-07 | N/A | No network configuration |
| SECURITY-08 | N/A | No application endpoints or auth |
| SECURITY-09 | Compliant | No default credentials, no error exposure to users |
| SECURITY-10 | Compliant | Dependencies pinned (package-lock.json), fast-check + vitest from npm |
| SECURITY-11 | Compliant | Separation of concerns (game logic isolated), defensive coding |
| SECURITY-12 | N/A | No authentication in game |
| SECURITY-13 | N/A | No deserialization of untrusted data (storage validation is Unit 4) |
| SECURITY-14 | N/A | No server-side logging/alerting |
| SECURITY-15 | Compliant | Error handling with fail-safe defaults, global error boundary |

## PBT Compliance Summary

| Rule | Status | Rationale |
|------|--------|-----------|
| PBT-01 | Compliant | Properties identified in business-rules.md |
| PBT-02 | Compliant | Round-trip tests planned (rotation) |
| PBT-03 | Compliant | Invariant tests planned (bag, board, score) |
| PBT-04 | Compliant | Idempotency tests planned (clearRows) |
| PBT-05 | Compliant | Oracle tests planned (scoring, gravity) |
| PBT-06 | Compliant | Stateful tests planned (game state machine) |
| PBT-07 | Compliant | Custom generators specified |
| PBT-08 | Compliant | Shrinking enabled, seed logging planned |
| PBT-09 | Compliant | fast-check selected, documented below in tech stack |
| PBT-10 | Compliant | Example-based tests alongside PBT |
