# Unit of Work Dependencies — Modern Tetris Browser Game

## Implementation Order

```
Unit 1: Core Game Logic     ← Foundation (no dependencies)
         |
         v
Unit 2: UI and Rendering    ← Depends on Unit 1 (renders game state)
         |
         v
Unit 3: Input Controllers   ← Depends on Unit 1 (dispatches actions) + Unit 2 (touch zones)
         |
         v
Unit 4: Audio & Persistence ← Depends on Unit 1 (game events) + Unit 2 (UI integration)
```

---

## Dependency Matrix

| Unit | Depends On | Required By | Coupling Level |
|------|-----------|-------------|----------------|
| Unit 1: Core Game Logic | None | Units 2, 3, 4 | Foundation |
| Unit 2: UI and Rendering | Unit 1 | Units 3, 4 | Medium (reads state) |
| Unit 3: Input Controllers | Unit 1, Unit 2 | Unit 4 (minimal) | Low (provides actions) |
| Unit 4: Audio & Persistence | Unit 1, Unit 2 | None | Low (supplements) |

---

## Detailed Dependencies

### Unit 1 → Unit 2
- **Type**: Data dependency
- **What flows**: GameState (board, piece, score, level, etc.) flows to renderers
- **Interface**: GameEngine exposes getState() and calls renderer methods
- **Risk**: Low — clean interface, renderer is passive consumer

### Unit 1 → Unit 3
- **Type**: Action dependency
- **What flows**: Controllers provide action lists, GameEngine processes them
- **Interface**: Controllers implement getActions(): string[] polled each tick
- **Risk**: Low — simple polling interface, controllers are interchangeable

### Unit 1 → Unit 4
- **Type**: Event dependency
- **What flows**: Game events (line clear, game over, level up) trigger audio; scores saved on game over
- **Interface**: GameEngine calls AudioService.play*() and StorageService.saveHighScore()
- **Risk**: Low — optional dependency (game works without audio/storage)

### Unit 2 → Unit 3
- **Type**: DOM dependency
- **What flows**: TouchController needs game container element for gesture zones
- **Interface**: TouchController receives container HTMLElement reference
- **Risk**: Low — single element reference

### Unit 2 → Unit 4
- **Type**: UI integration
- **What flows**: UIRenderer shows high scores from StorageService, volume controls affect AudioService
- **Interface**: UIRenderer calls StorageService.getHighScores() and AudioService volume methods
- **Risk**: Low — read-only data flow for scores, simple method calls for audio

---

## Integration Strategy

### After Unit 1 (Core Game Logic)
- Game runs "headless" — all logic testable without DOM
- Validate with PBT: rotation, collision, scoring, randomizer
- Create a minimal console-based test harness (optional)

### After Unit 2 (UI and Rendering)
- Game is visually playable with temporary keyboard handling in GameEngine
- Basic arrow key controls hardcoded for testing during Unit 2 development
- Full visual experience visible (neon theme, animations, screens)

### After Unit 3 (Input Controllers)
- Game is fully playable with proper DAS/ARR, touch, and gamepad
- Remove any temporary input handling from Unit 2 integration testing
- All input methods operational

### After Unit 4 (Audio & Persistence)
- Game is complete — audio feedback, scores saved, settings persist
- Full end-to-end experience
- Ready for Build and Test phase

---

## Parallel Development Opportunities

While the implementation order is sequential (core first), some parallelization is possible:

- **Unit 2 CSS/styling** can be developed alongside Unit 1 (no logic dependency for pure CSS)
- **Unit 4 StorageService** (CRUD logic) can be developed alongside Unit 1 (pure localStorage operations independent of game)
- **Unit 4 AudioService** (sound synthesis) can be prototyped alongside Unit 1 (Web Audio API independent of game state)

However, **integration must follow the sequence**: Unit 1 → Unit 2 → Unit 3 → Unit 4.
