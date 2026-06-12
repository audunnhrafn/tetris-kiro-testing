# Domain Entities — Unit 1: Core Game Logic

## Entity: Board (Playfield)
- 2D matrix: 10 columns × 22 rows (top 2 hidden above visible area)
- Cell values: 0 (empty) or 1-7 (piece type for color)
- Row 0 = top hidden, Row 21 = bottom visible
- Visible area: rows 2-21 (20 rows)

## Entity: Piece (Tetrimino)
- **type**: One of 'I', 'O', 'T', 'S', 'Z', 'J', 'L'
- **x**: Column position (left edge of bounding box)
- **y**: Row position (top edge of bounding box)
- **rotation**: 0, 1, 2, 3 (spawn=0, CW increments)

### Piece Shapes (4×4 bounding box, rotation state 0)
```
I:  . . . .    O:  . . . .    T:  . . . .
    X X X X        . X X .        . X . .
    . . . .        . X X .        X X X .
    . . . .        . . . .        . . . .

S:  . . . .    Z:  . . . .    J:  . . . .    L:  . . . .
    . X X .        X X . .        X . . .        . . X .
    X X . .        . X X .        X X X .        X X X .
    . . . .        . . . .        . . . .        . . . .
```

### Spawn Position
- All pieces spawn at x=3, y=0 (centered in 10-wide grid)
- Spawn rotation: 0 (initial orientation as shown above)

## Entity: GameState
```
{
  board: number[22][10]
  currentPiece: Piece | null
  nextQueue: Piece[]           // Always maintains 5+ pieces
  holdPiece: Piece | null
  holdAvailable: boolean       // Reset to true on each new piece spawn
  score: number                // Total accumulated score
  level: number                // Current level (1-based)
  linesCleared: number         // Total lines cleared
  combo: number                // Current combo count (-1 = no active combo)
  backToBack: boolean          // B2B active flag
  lockDelay: {
    timer: number              // Countdown in ms (starts at 500)
    resets: number             // Number of resets used (max 15)
    active: boolean            // Whether lock delay is ticking
  }
  status: 'menu' | 'playing' | 'paused' | 'gameOver'
  gravity: {
    accumulator: number        // Time accumulated toward next drop
    speed: number              // Current gravity speed (ms per row)
  }
}
```

## Entity: BagState (internal to PieceService)
```
{
  currentBag: string[]         // Remaining pieces in current bag
  nextBag: string[]            // Pre-generated next bag for seamless queue
}
```

## Entity: ScoreRecord
```
{
  name: string                 // Max 20 chars, HTML-sanitized
  score: number                // >= 0
  level: number                // >= 1
  lines: number                // >= 0
  date: string                 // ISO 8601
  mode: 'marathon'
}
```

## Entity: Settings
```
{
  rotationSystem: 'srs' | 'classic'
  keyBindings: {
    moveLeft: string
    moveRight: string
    rotateCW: string
    rotateCCW: string
    softDrop: string
    hardDrop: string
    hold: string
    pause: string
  }
  das: number                  // 50-300 ms
  arr: number                  // 0-100 ms
  volume: {
    master: number             // 0-100
    music: number              // 0-100
    sfx: number                // 0-100
  }
  ghostPiece: boolean
  screenShake: boolean
  reducedMotion: boolean
}
```

## Entity Relationships
```
GameState
├── contains → Board (1)
├── contains → currentPiece: Piece (0..1)
├── contains → nextQueue: Piece[] (5+)
├── contains → holdPiece: Piece (0..1)
└── produces → ScoreRecord (on game over, if high score)

PieceService
├── manages → BagState (internal)
└── creates → Piece instances

Settings
└── configures → Game behavior (rotation, timing, audio)
```
