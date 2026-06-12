# Units of Work — Modern Tetris Browser Game

## Decomposition Strategy
- **Approach**: By architectural layer
- **Implementation Order**: Core first (playable game ASAP, then polish)
- **Deployment**: Single monolithic browser application
- **Units**: 4 logical development groupings

---

## Unit 1: Core Game Logic
**Scope**: Models + Services (game engine, piece management, board operations, scoring)  
**Implementation Order**: First (foundation everything else builds on)

### Included Components
| Component | Layer | Purpose |
|-----------|-------|---------|
| GameState | models | Game state data structure |
| Piece | models | Piece factory and shape data |
| ScoreRecord | models | Score entry schema |
| Settings | models | Settings schema and defaults |
| GameEngine | services | Game loop and orchestration |
| PieceService | services | Movement, rotation, spawning, 7-bag |
| BoardService | services | Collision, locking, line clearing, T-Spin |
| ScoreService | services | Scoring calculations, levels, gravity |

### Data Files
| File | Purpose |
|------|---------|
| srs-kick-tables.js | SRS wall kick data |
| piece-shapes.js | Tetrimino shape matrices |
| scoring-tables.js | Point values per clear type |
| gravity-table.js | Speed values per level |
| constants.js | Grid size, timing defaults |

### Responsibilities
- All game logic (movement, rotation, collision, line clearing)
- SRS wall kick system + classic rotation
- 7-bag randomizer
- Scoring system (all clear types, combos, B2B, perfect clear)
- Level progression and gravity curve
- Lock delay management
- Game state transitions (start, pause, resume, game over)
- Fixed timestep game loop (accumulator pattern)
- T-Spin detection (3-corner rule)

### Deliverables
- Fully testable game logic (no DOM dependency)
- Property-based tests for core algorithms (rotation, scoring, line clearing, randomizer)
- Example-based tests for specific scenarios
- Game can run "headless" (logic only, no rendering)

---

## Unit 2: UI and Rendering
**Scope**: Views + AnimationService (DOM rendering, visual effects, UI screens)  
**Implementation Order**: Second (needs Unit 1 to display game state)

### Included Components
| Component | Layer | Purpose |
|-----------|-------|---------|
| GameRenderer | views | Playfield + piece DOM rendering |
| UIRenderer | views | HUD, menus, screens, panels |
| AnimationService | services | CSS animations, particles, effects |

### Responsibilities
- Playfield grid rendering (10×20 DOM elements with neon styling)
- Current piece and ghost piece rendering
- Next queue and hold piece panels
- Score/level/lines HUD (real-time updates)
- Main menu, settings, high scores, game over screens
- Neon/cyberpunk theme (CSS styling, glows, gradients)
- Line clear particle effects
- Screen shake, T-Spin flash, combo counter animations
- Level-up pulse, hard drop trail, perfect clear celebration
- Game over animation
- Reduced motion support
- Responsive layout (mobile-friendly)
- Progressive disclosure hints (first-time controls overlay)

### Deliverables
- Complete visual presentation of game state
- All CSS animations and particle effects
- All UI screens (menu, settings, scores, game over, pause)
- Neon/cyberpunk theme applied across all elements
- Mobile-responsive layout

---

## Unit 3: Input Controllers
**Scope**: Controllers (keyboard, touch, gamepad with DAS/ARR)  
**Implementation Order**: Third (needs Unit 1 for action dispatch, Unit 2 for touch zones)

### Included Components
| Component | Layer | Purpose |
|-----------|-------|---------|
| KeyboardController | controllers | Keyboard input + DAS/ARR |
| TouchController | controllers | Touch/swipe gestures |
| GamepadController | controllers | Gamepad API polling |

### Responsibilities
- Keyboard event handling with DAS/ARR timing
- Configurable key bindings
- Simultaneous key press handling
- Touch/swipe gesture detection (move, rotate, drop, hold)
- Touch zone indicators
- Gamepad API polling and button mapping
- Auto-detect gamepad connection
- Support Xbox, PlayStation, generic controller layouts
- D-pad/stick DAS/ARR
- Menu navigation with all input methods
- Prevent browser defaults during gameplay

### Deliverables
- All three input methods working
- DAS/ARR system (configurable timing)
- Custom key binding support
- Touch controls with visual zones
- Gamepad auto-detection and multi-layout support

---

## Unit 4: Audio and Persistence
**Scope**: AudioService + StorageService (sound, music, localStorage, export/import)  
**Implementation Order**: Fourth (polish layer, game is playable without this)

### Included Components
| Component | Layer | Purpose |
|-----------|-------|---------|
| AudioService | services | Web Audio API, synthesis, music |
| StorageService | services | localStorage, export/import |

### Responsibilities
- Web Audio API initialization (user interaction requirement)
- Synthesized sound effects (rotate, move, drop, clear, etc.)
- Synthesized background music (chiptune/electronic style)
- Volume controls (master, music, SFX)
- Mute toggle
- Music intensity scaling with level
- localStorage read/write for scores and settings
- High score management (top 10, automatic detection)
- Score export to JSON (file download)
- Score import from JSON (validation, merge/replace)
- Settings persistence
- Progressive disclosure flag storage
- Input sanitization on all stored data
- Error handling for storage quota/disabled

### Deliverables
- Complete audio system with all sound effects
- Background music (synthesized)
- Volume controls and mute
- High score CRUD with validation
- Export/import functionality
- Settings persistence across sessions
- Security-compliant input handling

---

## Code Organization Strategy

```
tetris/
├── index.html              # Entry HTML
├── css/
│   ├── main.css            # Base styles + neon theme
│   ├── animations.css      # Keyframe animations + particle effects
│   └── responsive.css      # Mobile/responsive breakpoints
├── src/
│   ├── models/
│   │   ├── game-state.js
│   │   ├── piece.js
│   │   ├── score-record.js
│   │   └── settings.js
│   ├── services/
│   │   ├── game-engine.js
│   │   ├── piece-service.js
│   │   ├── board-service.js
│   │   ├── score-service.js
│   │   ├── audio-service.js
│   │   ├── storage-service.js
│   │   └── animation-service.js
│   ├── views/
│   │   ├── game-renderer.js
│   │   └── ui-renderer.js
│   ├── controllers/
│   │   ├── keyboard-controller.js
│   │   ├── touch-controller.js
│   │   └── gamepad-controller.js
│   ├── data/
│   │   ├── srs-kick-tables.js
│   │   ├── piece-shapes.js
│   │   ├── scoring-tables.js
│   │   └── gravity-table.js
│   ├── constants.js
│   └── main.js
├── tests/
│   ├── unit/
│   │   ├── piece-service.test.js
│   │   ├── board-service.test.js
│   │   ├── score-service.test.js
│   │   └── storage-service.test.js
│   ├── property/
│   │   ├── piece-rotation.property.js
│   │   ├── board-operations.property.js
│   │   ├── scoring.property.js
│   │   └── generators/
│   │       ├── piece-generator.js
│   │       └── board-generator.js
│   └── setup.js
├── package.json            # Dependencies (fast-check, vitest)
└── README.md
```
