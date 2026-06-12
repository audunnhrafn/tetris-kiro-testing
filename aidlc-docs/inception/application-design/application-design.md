# Application Design — Modern Tetris Browser Game (Consolidated)

## Architecture Summary

**Organization**: Layer-based (`models/`, `services/`, `views/`, `controllers/`)  
**Communication**: Direct method calls (no event bus)  
**Game Loop**: requestAnimationFrame with fixed timestep (60 ticks/sec logic, render at display rate)  
**Technology**: Vanilla JavaScript ES2020+, DOM rendering, CSS animations, Web Audio API

---

## File Structure

```
src/
├── models/
│   ├── game-state.js       # GameState data structure
│   ├── piece.js            # Piece factory and shape data
│   ├── score-record.js     # Score entry schema
│   └── settings.js         # Settings schema and defaults
├── services/
│   ├── game-engine.js      # Core game loop and orchestration
│   ├── piece-service.js    # Movement, rotation, spawning, 7-bag
│   ├── board-service.js    # Collision, locking, line clearing, T-Spin
│   ├── score-service.js    # Scoring calculations, levels, gravity
│   ├── audio-service.js    # Web Audio API, synthesis, music
│   ├── storage-service.js  # localStorage persistence, export/import
│   └── animation-service.js # CSS animations, particles, effects
├── views/
│   ├── game-renderer.js    # Playfield + piece rendering
│   └── ui-renderer.js      # HUD, menus, screens, panels
├── controllers/
│   ├── keyboard-controller.js  # Keyboard + DAS/ARR
│   ├── touch-controller.js     # Touch/swipe gestures
│   └── gamepad-controller.js   # Gamepad API + button mapping
├── data/
│   ├── srs-kick-tables.js  # SRS wall kick data
│   ├── piece-shapes.js     # Tetrimino shape matrices
│   ├── scoring-tables.js   # Point values per clear type
│   └── gravity-table.js    # Speed values per level
├── main.js                 # Entry point, bootstrap, wiring
└── constants.js            # Shared constants (grid size, timing defaults)
```

---

## Component Summary (17 components)

| Layer | Component | Purpose |
|-------|-----------|---------|
| Models | GameState | Mutable game state data |
| Models | Piece | Tetrimino data + shape lookup |
| Models | ScoreRecord | High score entry structure |
| Models | Settings | User preferences structure |
| Services | GameEngine | Game loop orchestrator |
| Services | PieceService | Movement, rotation, spawning |
| Services | BoardService | Board operations, collision, T-Spin |
| Services | ScoreService | Scoring, levels, gravity |
| Services | AudioService | Sound effects + music |
| Services | StorageService | localStorage persistence |
| Services | AnimationService | Visual effects + particles |
| Views | GameRenderer | Playfield DOM rendering |
| Views | UIRenderer | UI panels, menus, screens |
| Controllers | KeyboardController | Keyboard input + DAS/ARR |
| Controllers | TouchController | Touch/swipe gestures |
| Controllers | GamepadController | Gamepad API polling |
| Entry | App (main.js) | Bootstrap and wiring |

---

## Key Design Decisions

### 1. Fixed Timestep Game Loop
- Game logic runs at exactly 60 ticks/sec regardless of display refresh rate
- Uses accumulator pattern: accumulate real time, consume in fixed steps
- Ensures deterministic behavior (gravity, DAS/ARR timing are frame-accurate)
- Rendering happens at display rate with possible interpolation

### 2. Direct Method Calls
- All component communication is synchronous method invocation
- GameEngine orchestrates — services are called and return results
- Controllers are polled each tick (not event-driven)
- Benefits: deterministic, easy to debug, no hidden event chains

### 3. Layer-Based Organization
- **Models**: Pure data structures, no logic
- **Services**: All business logic, stateless where possible (state in GameState)
- **Views**: DOM manipulation only, no business logic
- **Controllers**: Input translation only, no game logic
- Clear separation enables unit testing of services without DOM

### 4. Pure Service Functions
- PieceService, BoardService, ScoreService operate on passed-in data
- Return new values rather than mutating (where practical)
- Makes property-based testing straightforward (deterministic inputs → outputs)
- GameEngine holds the mutable state, services transform it

### 5. Data-Driven Configuration
- SRS kick tables, piece shapes, scoring values, gravity curve stored as data files
- Services read data tables rather than hardcoding values
- Easy to modify/extend game rules without changing logic code

---

## Dependency Summary

```
Controllers ──poll──> GameEngine ──calls──> Services ──return──> GameEngine ──calls──> Renderers
                           |
                           └── reads/writes ──> GameState
                           
StorageService <── load/save ── App, GameEngine, UIRenderer
```

- **No circular dependencies**: Strict layer hierarchy
- **GameEngine is the single orchestration point**: All game logic flows through it
- **Services are independent**: No service calls another service directly
- **Renderers are passive**: Called to display state, don't trigger logic

---

## Cross-References

- **Requirements**: See `aidlc-docs/inception/requirements/requirements.md`
- **User Stories**: See `aidlc-docs/inception/user-stories/stories.md`
- **Detailed component methods**: See `component-methods.md`
- **Dependency details**: See `component-dependency.md`
- **Service definitions**: See `services.md`
