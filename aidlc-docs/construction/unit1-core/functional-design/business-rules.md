# Business Rules — Unit 1: Core Game Logic

---

## BR-01: SRS Wall Kick Data

### TSZJL Kick Data (all pieces except I and O)
Offset tests for each rotation transition. Test in order; first valid position wins.

| From → To | Test 1 | Test 2 | Test 3 | Test 4 | Test 5 |
|-----------|--------|--------|--------|--------|--------|
| 0 → 1 | (0,0) | (-1,0) | (-1,-1) | (0,+2) | (-1,+2) |
| 1 → 0 | (0,0) | (+1,0) | (+1,+1) | (0,-2) | (+1,-2) |
| 1 → 2 | (0,0) | (+1,0) | (+1,+1) | (0,-2) | (+1,-2) |
| 2 → 1 | (0,0) | (-1,0) | (-1,-1) | (0,+2) | (-1,+2) |
| 2 → 3 | (0,0) | (+1,0) | (+1,-1) | (0,+2) | (+1,+2) |
| 3 → 2 | (0,0) | (-1,0) | (-1,+1) | (0,-2) | (-1,-2) |
| 3 → 0 | (0,0) | (-1,0) | (-1,-1) | (0,+2) | (-1,+2) |
| 0 → 3 | (0,0) | (+1,0) | (+1,+1) | (0,-2) | (+1,-2) |

*Note: (dx, dy) where positive x = right, positive y = down*

### I-Piece Kick Data

| From → To | Test 1 | Test 2 | Test 3 | Test 4 | Test 5 |
|-----------|--------|--------|--------|--------|--------|
| 0 → 1 | (0,0) | (-2,0) | (+1,0) | (-2,+1) | (+1,-2) |
| 1 → 0 | (0,0) | (+2,0) | (-1,0) | (+2,-1) | (-1,+2) |
| 1 → 2 | (0,0) | (-1,0) | (+2,0) | (-1,-2) | (+2,+1) |
| 2 → 1 | (0,0) | (+1,0) | (-2,0) | (+1,+2) | (-2,-1) |
| 2 → 3 | (0,0) | (+2,0) | (-1,0) | (+2,-1) | (-1,+2) |
| 3 → 2 | (0,0) | (-2,0) | (+1,0) | (-2,+1) | (+1,-2) |
| 3 → 0 | (0,0) | (+1,0) | (-2,0) | (+1,+2) | (-2,-1) |
| 0 → 3 | (0,0) | (-1,0) | (+2,0) | (-1,-2) | (+2,+1) |

### O-Piece
- O-piece does not rotate (all rotations are identical shape)
- No kick data needed

---

## BR-02: Scoring Rules (Guideline)

### Line Clear Points

| Clear Type | Base Points | Formula |
|-----------|-------------|---------|
| Single | 100 | 100 × level |
| Double | 300 | 300 × level |
| Triple | 500 | 500 × level |
| Tetris | 800 | 800 × level |
| T-Spin Mini | 100 | 100 × level |
| T-Spin Mini Single | 200 | 200 × level |
| T-Spin Single | 800 | 800 × level |
| T-Spin Double | 1200 | 1200 × level |
| T-Spin Triple | 1600 | 1600 × level |
| Perfect Clear | 3500 | 3500 × level (bonus, added on top of line clear) |

### Back-to-Back Multiplier
- Activates on consecutive Tetris or T-Spin line clears
- Multiplier: 1.5× (applies to second and subsequent difficult clears)
- Breaks on any non-difficult clear (single, double, triple without T-Spin)
- T-Spin Mini clears DO count as difficult for B2B purposes

### Combo Bonus
- combo starts at -1 (inactive)
- On each line-clearing placement: combo += 1
- On non-clearing placement: combo = -1
- Bonus: 50 × combo × level (combo must be >= 1)
- Example: 1st clear = combo 0 (no bonus), 2nd consecutive = combo 1 (50×1×level), etc.

### Drop Points
- Soft drop: 1 point per cell descended
- Hard drop: 2 points per cell descended

---

## BR-03: T-Spin Detection (3-Corner Rule)

```
A T-Spin is detected when ALL of the following are true:
1. The locked piece is a T-piece
2. The last successful action was a rotation (CW or CCW)
3. At least 3 of the 4 diagonal corners adjacent to the T-piece center are occupied
   (by board edges or placed blocks)

Corner positions relative to T center (piece.x+1, piece.y+1):
  A = (center.x-1, center.y-1)  -- top-left
  B = (center.x+1, center.y-1)  -- top-right
  C = (center.x-1, center.y+1)  -- bottom-left
  D = (center.x+1, center.y+1)  -- bottom-right

T-Spin FULL: 3+ corners occupied AND both "front" corners occupied
T-Spin MINI: 3+ corners occupied AND only one "front" corner occupied
  OR: the last rotation used kick test 4 or 5 (special T-Spin Mini override)

"Front" corners depend on rotation state:
  Rotation 0 (T points up):    front = A, B (top corners)
  Rotation 1 (T points right): front = B, D (right corners)
  Rotation 2 (T points down):  front = C, D (bottom corners)
  Rotation 3 (T points left):  front = A, C (left corners)
```

---

## BR-04: Level and Gravity

### Level Progression
- Level = floor(totalLinesCleared / 10) + 1
- Starting level: 1
- No maximum level

### Gravity Speed Table (ms per row drop)

| Level | Speed (ms/row) | Approx. Cells/Second |
|-------|---------------|---------------------|
| 1 | 1000 | 1.0 |
| 2 | 793 | 1.3 |
| 3 | 618 | 1.6 |
| 4 | 473 | 2.1 |
| 5 | 355 | 2.8 |
| 6 | 262 | 3.8 |
| 7 | 190 | 5.3 |
| 8 | 135 | 7.4 |
| 9 | 94 | 10.6 |
| 10 | 64 | 15.6 |
| 11 | 43 | 23.3 |
| 12 | 28 | 35.7 |
| 13 | 18 | 55.6 |
| 14 | 11 | 90.9 |
| 15 | 7 | 142.9 |
| 16-18 | 5 | 200 |
| 19-28 | 3 | 333 |
| 29+ | 2 | 500 (near-instant) |

*Formula approximation: speed = 1000 × (0.8 - (level-1) × 0.007)^(level-1)*

---

## BR-05: Lock Delay Rules

- Lock delay duration: 500ms
- Lock delay activates when piece is "on surface" (cannot move down)
- Lock delay timer resets on any successful movement or rotation
- Maximum resets: 15 per piece
- After 15 resets OR timer reaches 0: piece locks immediately
- Hard drop bypasses lock delay entirely (instant lock)
- If piece moves off surface (e.g., line clears below it): lock delay deactivates

---

## BR-06: 7-Bag Randomizer Rules

- Generate a random permutation of all 7 piece types
- Deal pieces from this bag one at a time
- When bag is exhausted, generate new random permutation
- Guarantees: no piece type appears more than twice consecutively (across bag boundaries), every piece type appears at least once per 7 pieces
- Pre-generate next bag to allow 5+ piece preview

---

## BR-07: Hold System Rules

- Hold swaps current piece with held piece
- If hold is empty: store current piece, spawn next from queue
- Held piece resets to spawn position and rotation 0
- Hold can only be used once per piece (holdAvailable = false after use)
- holdAvailable resets to true when a new piece spawns from the queue
- Hold is NOT available during lock delay countdown (debatable — we allow it for better UX)

---

## BR-08: Game Over Conditions

- Game over triggers when a newly spawned piece overlaps with existing blocks
- Specifically: after spawning piece at (x=3, y=0, rotation=0), if isValidPosition returns false
- Lock out: game ends immediately when lock occurs above the visible playfield (row 1 or above)
- Block out: game ends when piece spawns in an occupied position

---

## Testable Properties (PBT-01)

### Round-Trip Properties (PBT-02)
- Rotation CW 4 times = identity (piece returns to original state)
- Rotation CCW 4 times = identity
- Score serialization → deserialization = original record
- Settings serialization → deserialization = original settings

### Invariant Properties (PBT-03)
- 7-bag: every bag of 7 contains exactly one of each piece type
- 7-bag: bag size always equals 7
- Line clear: board width unchanged (always 10)
- Line clear: total cells = original total cells - (cleared_rows × 10)
- Score: always >= 0 and monotonically increasing
- Level: always >= 1
- Collision detection: piece within bounds + no overlap = valid
- Lock piece: exactly the piece's cells are added to the board

### Idempotency Properties (PBT-04)
- clearRows(clearRows(board)) = clearRows(board) — already-cleared board stays cleared
- isValidPosition is deterministic: same inputs always return same result

### Commutativity Properties
- isValidPosition result is independent of check order (cells can be checked in any order)

### Oracle Properties (PBT-05)
- Gravity speed: verify against known Tetris Guideline values
- Score calculation: verify against published Tetris scoring tables

### Stateful Properties (PBT-06)
- Game state machine: valid transitions only (no invalid state reached from valid sequence of actions)
- Board + sequence of piece locks: board cell count increases by exactly piece cell count each lock (minus cleared cells)
- Combo counter: correctly increments on consecutive clears, resets on non-clear
