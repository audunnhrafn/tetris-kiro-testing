# Components — Modern Tetris Browser Game

## Architecture Overview

Layer-based organization with direct method calls between components. Game loop uses requestAnimationFrame with fixed timestep (60 ticks/sec deterministic logic, render at display refresh rate).

```
src/
├── models/          # Pure data and state (no side effects)
├── services/        # Business logic and orchestration
├── views/           # DOM rendering and visual output
├── controllers/     # Input handling and user interaction
└── main.js          # Application entry point and bootstrap
```

---

## Component Definitions

### Models Layer

#### 1. GameState
**Purpose**: Holds all mutable game state as a plain data structure  
**Responsibilities**:
- Store playfield matrix (10×22, top 2 rows hidden)
- Store current piece (type, position, rotation)
- Store next queue (7+ pieces from bag)
- Store hold piece and hold-available flag
- Store score, level, lines cleared
- Store combo counter, back-to-back flag
- Store lock delay timer and reset counter
- Store game status (menu, playing, paused, gameOver)

#### 2. Piece
**Purpose**: Represents a Tetrimino with its shape, position, and rotation  
**Responsibilities**:
- Store piece type (I, O, T, S, Z, J, L)
- Store position (x, y on grid)
- Store rotation state (0, 1, 2, 3)
- Provide shape data for current rotation (4×4 matrix)

#### 3. ScoreRecord
**Purpose**: Data structure for high score entries  
**Responsibilities**:
- Store name, score, level, lines, date, mode
- Provide serialization/deserialization for localStorage

#### 4. Settings
**Purpose**: Stores all user-configurable options  
**Responsibilities**:
- Store rotation system choice (SRS/classic)
- Store key bindings map
- Store DAS/ARR values
- Store volume settings (master, music, SFX)
- Store visual toggles (ghost, screenShake, reducedMotion)

---

### Services Layer

#### 5. GameEngine
**Purpose**: Core game loop and orchestration of all game logic  
**Responsibilities**:
- Run fixed-timestep game loop (accumulator pattern)
- Coordinate gravity ticks (move piece down)
- Delegate piece movement/rotation to PieceService
- Delegate line clearing to BoardService
- Delegate scoring to ScoreService
- Manage game state transitions (start, pause, resume, gameOver)
- Manage lock delay timer

#### 6. PieceService
**Purpose**: Handles piece movement, rotation, and spawning  
**Responsibilities**:
- Spawn new pieces from bag
- Move piece left/right/down with collision detection
- Rotate piece with SRS wall kick tables
- Rotate piece with classic rotation (no kicks)
- Execute hard drop (find lowest valid position)
- Calculate ghost piece position
- Manage 7-bag randomizer

#### 7. BoardService
**Purpose**: Manages the playfield and line clearing  
**Responsibilities**:
- Check collision (piece vs board boundaries and placed blocks)
- Lock piece into board (write piece cells to matrix)
- Detect and clear completed lines
- Return number of lines cleared and clear positions
- Detect perfect clear (all cells empty)

#### 8. ScoreService
**Purpose**: Calculates and tracks scoring  
**Responsibilities**:
- Calculate points for line clears (single/double/triple/tetris)
- Calculate T-Spin bonuses (mini, single, double, triple)
- Track and apply back-to-back multiplier
- Track and calculate combo bonus
- Award soft drop and hard drop points
- Award perfect clear bonus
- Determine level from total lines cleared
- Determine gravity speed from level

#### 9. AudioService
**Purpose**: Manages all audio playback via Web Audio API  
**Responsibilities**:
- Initialize AudioContext (on first user interaction)
- Generate/play sound effects (rotate, move, drop, clear, etc.)
- Generate/play background music (synthesized)
- Control volume (master, music, SFX)
- Handle mute toggle
- Respect browser autoplay policy

#### 10. StorageService
**Purpose**: Handles localStorage persistence  
**Responsibilities**:
- Save/load high scores
- Save/load settings
- Save/load progressive disclosure flags
- Export scores to JSON (download file)
- Import scores from JSON (validate and merge/replace)
- Handle storage errors gracefully (quota exceeded, disabled)

#### 11. AnimationService
**Purpose**: Manages visual effects and CSS animations  
**Responsibilities**:
- Trigger line clear particle effects
- Trigger screen shake
- Trigger T-Spin flash
- Trigger combo counter animations
- Trigger level-up pulse
- Trigger hard drop trail
- Trigger perfect clear celebration
- Trigger game over animation
- Respect reduced motion setting

---

### Views Layer

#### 12. GameRenderer
**Purpose**: Renders the playfield and pieces to the DOM  
**Responsibilities**:
- Render playfield grid (10×20 visible cells)
- Render current piece at position
- Render ghost piece
- Render locked blocks with neon glow styling
- Update DOM efficiently (diff-based or targeted updates)
- Apply neon/cyberpunk theme styling

#### 13. UIRenderer
**Purpose**: Renders UI panels (score, next, hold, menus)  
**Responsibilities**:
- Render score/level/lines display (real-time updates)
- Render next piece queue (5 pieces)
- Render hold piece panel
- Render combo/B2B indicators
- Render main menu screen
- Render settings screen
- Render high scores screen
- Render game over screen
- Render pause overlay
- Render first-time controls hint

---

### Controllers Layer

#### 14. KeyboardController
**Purpose**: Handles keyboard input with DAS/ARR  
**Responsibilities**:
- Listen for keydown/keyup events
- Implement DAS (delayed auto shift) timing
- Implement ARR (auto repeat rate)
- Map key codes to game actions via configurable bindings
- Handle simultaneous key presses
- Prevent browser default key behaviors during game

#### 15. TouchController
**Purpose**: Handles touch/swipe input for mobile  
**Responsibilities**:
- Detect swipe direction (left, right, down, up)
- Detect tap zones (left half = CCW, right half = CW)
- Detect long press for hold
- Translate gestures to game actions
- Display touch zone indicators

#### 16. GamepadController
**Purpose**: Handles gamepad/controller input  
**Responsibilities**:
- Poll connected gamepads (Gamepad API)
- Map buttons/axes to game actions
- Implement DAS/ARR for D-pad/stick
- Support Xbox, PlayStation, generic layouts
- Auto-detect gamepad connection/disconnection

---

### Entry Point

#### 17. App (main.js)
**Purpose**: Bootstrap and wire all components together  
**Responsibilities**:
- Instantiate all services, views, and controllers
- Wire dependencies (inject references)
- Initialize settings from storage
- Set up game loop (requestAnimationFrame)
- Handle application lifecycle (start, cleanup)
