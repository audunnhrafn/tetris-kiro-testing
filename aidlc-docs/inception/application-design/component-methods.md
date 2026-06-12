# Component Methods — Modern Tetris Browser Game

Method signatures for each component. Detailed business rules will be defined in Functional Design (CONSTRUCTION phase).

---

## Models

### GameState
```javascript
// Pure data object — no methods, just properties
{
  board: number[][]          // 10×22 matrix (0=empty, 1-7=piece type)
  currentPiece: Piece | null
  nextQueue: Piece[]         // 5+ pieces
  holdPiece: Piece | null
  holdAvailable: boolean
  score: number
  level: number
  linesCleared: number
  combo: number
  backToBack: boolean
  lockDelay: { timer: number, resets: number }
  status: 'menu' | 'playing' | 'paused' | 'gameOver'
  gravity: { accumulator: number, speed: number }
}
```

### Piece
```javascript
// Factory function
createPiece(type: string, x?: number, y?: number, rotation?: number): Piece

// Piece shape lookup
getShapeMatrix(type: string, rotation: number): number[][]
```

### ScoreRecord
```javascript
{
  name: string       // max 20 chars, sanitized
  score: number      // >= 0
  level: number      // >= 1
  lines: number      // >= 0
  date: string       // ISO 8601
  mode: string       // 'marathon'
}
```

### Settings
```javascript
{
  rotationSystem: 'srs' | 'classic'
  keyBindings: { [action: string]: string }
  das: number        // ms, 50-300
  arr: number        // ms, 0-100
  volume: { master: number, music: number, sfx: number }  // 0-100
  ghostPiece: boolean
  screenShake: boolean
  reducedMotion: boolean
}
```

---

## Services

### GameEngine
```javascript
class GameEngine {
  constructor(pieceService, boardService, scoreService, audioService, animationService, renderer, uiRenderer)
  
  // Lifecycle
  start(): void                    // Begin new game
  pause(): void                    // Pause current game
  resume(): void                   // Resume paused game
  reset(): void                    // Reset to initial state
  
  // Game loop
  tick(deltaTime: number): void    // Fixed timestep update (called at 60Hz)
  render(): void                   // Render current frame (called at display rate)
  
  // Actions (called by controllers)
  moveLeft(): void
  moveRight(): void
  rotateClockwise(): void
  rotateCounterClockwise(): void
  softDrop(): void
  hardDrop(): void
  holdPiece(): void
  
  // State queries
  getState(): GameState
  isGameOver(): boolean
}
```

### PieceService
```javascript
class PieceService {
  constructor()
  
  // Spawning
  spawnPiece(): Piece                                    // Get next piece from bag
  refillBag(): void                                      // Generate new 7-bag permutation
  getNextPieces(count: number): Piece[]                  // Preview next N pieces
  
  // Movement
  moveLeft(piece: Piece, board: number[][]): Piece | null    // Returns moved piece or null if blocked
  moveRight(piece: Piece, board: number[][]): Piece | null
  moveDown(piece: Piece, board: number[][]): Piece | null
  
  // Rotation
  rotateCW(piece: Piece, board: number[][]): Piece | null    // SRS with wall kicks
  rotateCCW(piece: Piece, board: number[][]): Piece | null
  rotateClassicCW(piece: Piece, board: number[][]): Piece | null   // No wall kicks
  rotateClassicCCW(piece: Piece, board: number[][]): Piece | null
  
  // Positioning
  hardDropPosition(piece: Piece, board: number[][]): Piece   // Calculate final drop position
  getGhostPosition(piece: Piece, board: number[][]): { x: number, y: number }
}
```

### BoardService
```javascript
class BoardService {
  constructor()
  
  // Board operations
  createEmptyBoard(): number[][]
  lockPiece(board: number[][], piece: Piece): number[][]    // Write piece to board
  
  // Collision detection
  isValidPosition(piece: Piece, board: number[][]): boolean
  isOnSurface(piece: Piece, board: number[][]): boolean     // Is piece resting on something?
  
  // Line clearing
  getCompletedRows(board: number[][]): number[]              // Row indices that are full
  clearRows(board: number[][], rows: number[]): number[][]   // Remove rows, collapse above
  isPerfectClear(board: number[][]): boolean                 // All cells empty?
  
  // T-Spin detection
  isTSpin(piece: Piece, board: number[][], lastAction: string): 'none' | 'mini' | 'full'
}
```

### ScoreService
```javascript
class ScoreService {
  constructor()
  
  // Score calculation
  calculateLineClear(lines: number, level: number, tSpin: string, backToBack: boolean): number
  calculateComboBonus(combo: number, level: number): number
  calculateSoftDrop(cells: number): number
  calculateHardDrop(cells: number): number
  calculatePerfectClear(level: number): number
  
  // Progression
  getLevelFromLines(totalLines: number): number
  getGravitySpeed(level: number): number                // Frames per cell drop
  
  // State management
  updateBackToBack(clearType: string): boolean          // Returns new B2B state
  updateCombo(linesCleared: number, currentCombo: number): number
}
```

### AudioService
```javascript
class AudioService {
  constructor()
  
  // Initialization
  init(): void                          // Create AudioContext (call on user interaction)
  
  // Sound effects
  playMove(): void
  playRotate(): void
  playSoftDrop(): void
  playHardDrop(): void
  playLineClear(lines: number): void    // Varies by line count
  playTSpin(): void
  playCombo(count: number): void        // Escalating pitch
  playLevelUp(): void
  playGameOver(): void
  playPerfectClear(): void
  playMenuSelect(): void
  
  // Music
  startMusic(): void
  stopMusic(): void
  setMusicIntensity(level: number): void   // Tempo/intensity from level
  
  // Volume control
  setMasterVolume(value: number): void     // 0-100
  setMusicVolume(value: number): void
  setSfxVolume(value: number): void
  toggleMute(): void
  isMuted(): boolean
}
```

### StorageService
```javascript
class StorageService {
  constructor()
  
  // High scores
  getHighScores(mode: string): ScoreRecord[]
  saveHighScore(record: ScoreRecord, mode: string): boolean   // Returns true if top 10
  isHighScore(score: number, mode: string): boolean
  clearHighScores(mode: string): void
  
  // Export/Import
  exportScores(): string                    // Returns JSON string
  importScores(json: string): { success: boolean, error?: string }
  
  // Settings
  getSettings(): Settings
  saveSettings(settings: Settings): void
  
  // Progressive disclosure
  getDisclosureFlag(key: string): boolean
  setDisclosureFlag(key: string): void
  
  // First-time detection
  isFirstPlay(): boolean
  markFirstPlayComplete(): void
}
```

### AnimationService
```javascript
class AnimationService {
  constructor(settings: Settings)
  
  // Line clear effects
  triggerLineClear(rows: number[], lineCount: number): void    // Particles + flash
  triggerScreenShake(intensity: number): void                   // Subtle shake
  
  // Special effects
  triggerTSpin(): void                       // Flash effect
  triggerCombo(count: number): void          // Counter animation
  triggerBackToBack(): void                  // B2B badge
  triggerLevelUp(level: number): void        // Screen pulse
  triggerPerfectClear(): void                // Full-screen celebration
  triggerHardDropTrail(fromY: number, toY: number, x: number): void
  
  // Game state effects
  triggerPieceLock(piece: Piece): void       // Brief highlight
  triggerGameOver(): void                    // Board fill animation
  
  // Score feedback
  showScorePopup(text: string, x: number, y: number): void   // "+800" near clear
  showClearType(text: string): void          // "TETRIS", "T-SPIN DOUBLE"
  
  // Utility
  isReducedMotion(): boolean
}
```

---

## Views

### GameRenderer
```javascript
class GameRenderer {
  constructor(containerElement: HTMLElement)
  
  // Board rendering
  renderBoard(board: number[][]): void
  renderCurrentPiece(piece: Piece): void
  renderGhostPiece(position: { x: number, y: number }, piece: Piece): void
  clearPiece(): void
  
  // Grid
  createGrid(): void                         // Initial DOM creation
  updateCell(x: number, y: number, value: number): void
  
  // Theme
  getCellColor(pieceType: number): string
  applyGlowEffect(element: HTMLElement, color: string): void
}
```

### UIRenderer
```javascript
class UIRenderer {
  constructor(containerElement: HTMLElement)
  
  // Game HUD
  updateScore(score: number): void
  updateLevel(level: number): void
  updateLines(lines: number): void
  updateCombo(combo: number): void
  updateBackToBack(active: boolean): void
  
  // Panels
  renderNextQueue(pieces: Piece[]): void
  renderHoldPiece(piece: Piece | null, available: boolean): void
  
  // Screens
  showMainMenu(): void
  showGameScreen(): void
  showPauseOverlay(): void
  showGameOver(score: number, level: number, lines: number, isHighScore: boolean): void
  showHighScores(scores: ScoreRecord[]): void
  showSettings(settings: Settings): void
  showControlsHint(inputType: string): void
  
  // Settings UI
  onSettingsChange(callback: (settings: Settings) => void): void
  onNameSubmit(callback: (name: string) => void): void
  
  // Progressive disclosure
  showDiscoveryHint(text: string): void
}
```

---

## Controllers

### KeyboardController
```javascript
class KeyboardController {
  constructor(keyBindings: object, das: number, arr: number)
  
  // Lifecycle
  enable(): void                              // Start listening
  disable(): void                             // Stop listening
  
  // Configuration
  updateBindings(bindings: object): void
  updateDAS(ms: number): void
  updateARR(ms: number): void
  
  // Polling (called each tick)
  getActions(): string[]                      // Returns list of active actions this tick
  
  // DAS/ARR state
  tick(deltaTime: number): void               // Update DAS/ARR timers
}
```

### TouchController
```javascript
class TouchController {
  constructor(containerElement: HTMLElement)
  
  // Lifecycle
  enable(): void
  disable(): void
  
  // Gesture detection
  getActions(): string[]                      // Returns detected actions this frame
  
  // Configuration
  showTouchZones(show: boolean): void
}
```

### GamepadController
```javascript
class GamepadController {
  constructor(das: number, arr: number)
  
  // Lifecycle
  enable(): void
  disable(): void
  
  // Polling
  poll(): void                                // Read gamepad state
  getActions(): string[]                      // Returns active actions
  isConnected(): boolean
  
  // Events
  onConnect(callback: () => void): void
  onDisconnect(callback: () => void): void
  
  // DAS/ARR
  tick(deltaTime: number): void
}
```
