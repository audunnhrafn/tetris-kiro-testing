# Business Logic Model — Unit 1: Core Game Logic

## Game Loop (Fixed Timestep)

```
CONSTANTS:
  TICK_RATE = 1000/60 ms (~16.67ms per tick)

LOOP (requestAnimationFrame):
  deltaTime = currentTime - lastTime
  accumulator += deltaTime
  
  WHILE accumulator >= TICK_RATE:
    tick()                    // Fixed-rate logic update
    accumulator -= TICK_RATE
  
  render()                   // Variable-rate display update
```

### tick() — Single Logic Frame
```
IF status != 'playing': RETURN

1. Process input actions (from controllers)
   - For each action in getActions():
     - 'moveLeft' → attempt move left
     - 'moveRight' → attempt move right  
     - 'rotateCW' → attempt rotate clockwise
     - 'rotateCCW' → attempt rotate counter-clockwise
     - 'softDrop' → attempt move down + award 1 point
     - 'hardDrop' → execute hard drop
     - 'hold' → execute hold swap
     - 'pause' → set status = 'paused'

2. Apply gravity
   - gravity.accumulator += TICK_RATE
   - WHILE gravity.accumulator >= gravity.speed:
     - attempt moveDown(currentPiece)
     - IF successful: gravity.accumulator -= gravity.speed
     - IF blocked: break (piece is on surface)

3. Manage lock delay
   - IF piece is on surface AND lockDelay not active:
     - Start lock delay (timer = 500ms)
   - IF lockDelay.active:
     - lockDelay.timer -= TICK_RATE
     - IF lockDelay.timer <= 0:
       - lockPiece()

4. IF piece just locked:
   - Check and clear lines
   - Calculate score
   - Spawn next piece
   - IF spawn blocked: gameOver()
```

---

## Piece Lifecycle

```
1. SPAWN
   - Pull next piece from bag queue
   - Set position to spawn point (x=3, y=0)
   - Set rotation to 0
   - Refill queue from bag if needed
   - Reset holdAvailable = true
   - IF spawn position invalid: GAME OVER

2. ACTIVE (player controls piece)
   - Respond to movement/rotation actions
   - Apply gravity (automatic descent)
   - Track lock delay when on surface
   - Any successful move/rotate resets lock delay (up to 15 times)

3. LOCK
   - Write piece cells to board
   - Detect T-Spin (if T-piece and last action was rotation)
   - Check for completed lines
   - Clear lines, calculate score
   - Update combo, back-to-back
   - Return to step 1 (spawn next)
```

---

## Movement Logic

### Move Left/Right
```
INPUT: piece, board, direction (-1 or +1)
OUTPUT: new Piece (moved) or null (blocked)

newPiece = copy(piece)
newPiece.x += direction
IF isValidPosition(newPiece, board):
  IF lockDelay.active AND resets < 15:
    lockDelay.timer = 500  // reset timer
    lockDelay.resets += 1
  RETURN newPiece
ELSE:
  RETURN null
```

### Move Down (Gravity/Soft Drop)
```
INPUT: piece, board
OUTPUT: new Piece (moved) or null (on surface)

newPiece = copy(piece)
newPiece.y += 1
IF isValidPosition(newPiece, board):
  RETURN newPiece
ELSE:
  RETURN null  // piece is resting on surface
```

### Hard Drop
```
INPUT: piece, board
OUTPUT: { piece: Piece (at drop position), distance: number }

distance = 0
testPiece = copy(piece)
WHILE isValidPosition(testPiece with y+1, board):
  testPiece.y += 1
  distance += 1

// Lock immediately (no lock delay)
score += distance * 2
lockPiece(testPiece, board)
RETURN { piece: testPiece, distance }
```

---

## Rotation Logic (SRS)

### SRS Rotation Algorithm
```
INPUT: piece, board, direction (CW or CCW)
OUTPUT: new Piece (rotated + kicked) or null (all kicks blocked)

newRotation = (piece.rotation + direction) mod 4
basicPiece = copy(piece) with rotation = newRotation

// Try basic rotation first
IF isValidPosition(basicPiece, board):
  RETURN basicPiece

// Try wall kicks (5 tests per rotation transition)
kickData = getKickData(piece.type, piece.rotation, newRotation)
FOR EACH (dx, dy) IN kickData:
  kickedPiece = copy(basicPiece) with x += dx, y += dy
  IF isValidPosition(kickedPiece, board):
    IF lockDelay.active AND resets < 15:
      lockDelay.timer = 500
      lockDelay.resets += 1
    RETURN kickedPiece

RETURN null  // All kick tests failed
```

### Classic Rotation Algorithm
```
INPUT: piece, board, direction
OUTPUT: new Piece (rotated) or null (blocked)

newRotation = (piece.rotation + direction) mod 4
rotatedPiece = copy(piece) with rotation = newRotation

IF isValidPosition(rotatedPiece, board):
  RETURN rotatedPiece
ELSE:
  RETURN null  // No kicks attempted
```

---

## Line Clearing Flow

```
INPUT: board (after piece locked)
OUTPUT: { clearedBoard, rowsCleared, isPerfectClear }

1. Scan all rows (bottom to top)
2. Identify completed rows (all 10 cells non-zero)
3. Remove completed rows
4. Shift all rows above down by number of cleared rows
5. Insert empty rows at top
6. Check if entire board is empty (perfect clear)
7. RETURN results
```

---

## Hold System

```
INPUT: currentPiece, holdPiece, holdAvailable
OUTPUT: { newCurrentPiece, newHoldPiece, holdAvailable: false }

IF NOT holdAvailable: RETURN (no change — hold locked)

IF holdPiece is null:
  // First hold: store current, spawn from queue
  newHoldPiece = createPiece(currentPiece.type)  // reset position/rotation
  newCurrentPiece = spawnFromQueue()
ELSE:
  // Swap: store current, use held
  newHoldPiece = createPiece(currentPiece.type)
  newCurrentPiece = createPiece(holdPiece.type)  // spawn at default position
  
holdAvailable = false  // Lock until next piece spawns
RETURN { newCurrentPiece, newHoldPiece, holdAvailable }
```

---

## 7-Bag Randomizer

```
STATE: currentBag[], nextBag[]

INIT:
  currentBag = shuffle(['I','O','T','S','Z','J','L'])
  nextBag = shuffle(['I','O','T','S','Z','J','L'])

getNextPiece():
  IF currentBag is empty:
    currentBag = nextBag
    nextBag = shuffle(['I','O','T','S','Z','J','L'])
  RETURN currentBag.shift()

getPreviewPieces(count):
  // Return next N pieces without consuming them
  preview = [...currentBag, ...nextBag]
  RETURN preview.slice(0, count)
```

---

## Collision Detection

```
isValidPosition(piece, board):
  shape = getShapeMatrix(piece.type, piece.rotation)
  FOR EACH cell (cx, cy) in shape where cell != 0:
    boardX = piece.x + cx
    boardY = piece.y + cy
    
    // Check boundaries
    IF boardX < 0 OR boardX >= 10: RETURN false
    IF boardY >= 22: RETURN false  // Below board
    IF boardY < 0: CONTINUE       // Above board is OK (spawn area)
    
    // Check occupied cells
    IF board[boardY][boardX] != 0: RETURN false
  
  RETURN true
```

---

## Game Over Detection

```
// After spawning new piece
IF NOT isValidPosition(newPiece, board):
  status = 'gameOver'
  // Trigger game over sequence
```

---

## State Transitions

```
menu → playing     (user starts game)
playing → paused   (user pauses)
paused → playing   (user resumes)
playing → gameOver (piece can't spawn)
gameOver → menu    (user returns to menu)
gameOver → playing (user plays again / reset)
```
