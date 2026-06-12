# Services — Modern Tetris Browser Game

## Service Layer Overview

Services contain all business logic and orchestration. Components communicate via direct method calls — no event bus. The GameEngine is the primary orchestrator that coordinates all other services during the game loop.

---

## Service Definitions

### GameEngine (Primary Orchestrator)
**Role**: Central coordinator — owns the game loop and delegates to specialized services  
**Owns**: Game loop timing, state transitions, action dispatch  
**Delegates to**: PieceService, BoardService, ScoreService, AudioService, AnimationService  
**Called by**: Controllers (via action methods), App (lifecycle)

**Orchestration Pattern**:
```
requestAnimationFrame loop:
  1. Calculate deltaTime
  2. Accumulate time for fixed timestep
  3. While accumulated >= TICK_RATE (1/60s):
     a. Poll controllers for actions
     b. Process actions (move/rotate/drop/hold)
     c. Apply gravity (move piece down)
     d. Check lock delay
     e. Handle line clearing + scoring
     f. Check game over
     g. Decrement accumulator
  4. Render current state (interpolated if needed)
```

---

### PieceService (Piece Management)
**Role**: All piece-related operations — movement, rotation, spawning  
**Owns**: 7-bag randomizer state, SRS kick tables, piece shape definitions  
**Dependencies**: None (pure logic, operates on passed-in data)  
**Called by**: GameEngine

**Key Behaviors**:
- Movement methods return new Piece (moved) or null (blocked)
- Rotation attempts all kick positions before returning null
- 7-bag ensures each piece type appears once per bag cycle

---

### BoardService (Board Management)
**Role**: Playfield operations — collision, locking, line clearing  
**Owns**: Board validation logic, T-Spin detection logic  
**Dependencies**: None (pure logic, operates on passed-in data)  
**Called by**: GameEngine, PieceService (via collision checks passed through)

**Key Behaviors**:
- Immutable board operations (return new board state, don't mutate)
- Line clear returns which rows were cleared for animation targeting
- T-Spin detection uses 3-corner rule on T-piece after rotation

---

### ScoreService (Scoring & Progression)
**Role**: All scoring calculations, level progression, gravity curve  
**Owns**: Scoring tables, gravity speed table, combo/B2B state  
**Dependencies**: None (pure calculation)  
**Called by**: GameEngine (after line clears)

**Key Behaviors**:
- Pure functions — given inputs, returns score values
- Level determines gravity speed (lookup table)
- B2B and combo are stateful across placements

---

### AudioService (Audio Playback)
**Role**: Web Audio API management, sound synthesis, music  
**Owns**: AudioContext, oscillator configurations, music patterns  
**Dependencies**: None (self-contained audio system)  
**Called by**: GameEngine (game events), UIRenderer (menu sounds)

**Key Behaviors**:
- Lazy initialization (AudioContext created on first user gesture)
- Synthesized sounds (no external audio file dependencies)
- Volume changes applied immediately to all active nodes

---

### StorageService (Persistence)
**Role**: localStorage read/write, data validation, export/import  
**Owns**: Storage keys, validation schemas  
**Dependencies**: None (browser localStorage API)  
**Called by**: GameEngine (save scores), UIRenderer (settings), App (initial load)

**Key Behaviors**:
- Validates all data on read (corrupted data falls back to defaults)
- Validates import data strictly (reject malformed/suspicious entries)
- Sanitizes player names (strip HTML tags, enforce max length)
- Handles storage quota errors gracefully

---

### AnimationService (Visual Effects)
**Role**: Trigger and manage CSS-based animations and particle effects  
**Owns**: Animation timelines, particle generation, shake state  
**Dependencies**: Settings (for reduced motion check)  
**Called by**: GameEngine (game events), GameRenderer (piece effects)

**Key Behaviors**:
- All effects are CSS class-based (add class, remove after duration)
- Particle effects use dynamically created DOM elements with CSS animations
- Screen shake uses CSS transform on game container
- Respects prefers-reduced-motion and user setting

---

## Service Interaction Summary

```
App (bootstrap)
 └── GameEngine (orchestrator)
      ├── PieceService (piece ops)
      ├── BoardService (board ops)
      ├── ScoreService (scoring)
      ├── AudioService (sound)
      ├── AnimationService (effects)
      ├── GameRenderer (board display)
      └── UIRenderer (HUD + screens)

Controllers → GameEngine (actions)
  ├── KeyboardController
  ├── TouchController
  └── GamepadController

StorageService ← App, GameEngine, UIRenderer (persistence)
```

---

## Service Lifecycle

1. **App Bootstrap**: Instantiate all services, inject dependencies, load settings from StorageService
2. **Menu State**: UIRenderer shows main menu, controllers active for menu navigation
3. **Game Start**: GameEngine.start() — reset state, spawn first piece, start loop
4. **Game Loop**: Fixed timestep tick + render each frame
5. **Game Over**: GameEngine detects top-out, triggers animations, checks high score, shows game over UI
6. **Cleanup**: On page unload, save any pending state
