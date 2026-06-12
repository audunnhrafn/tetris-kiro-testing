# Component Dependencies — Modern Tetris Browser Game

## Dependency Matrix

| Component | Depends On | Depended On By |
|-----------|-----------|----------------|
| GameState (model) | — | GameEngine, Renderers |
| Piece (model) | — | PieceService, BoardService, GameEngine, Renderers |
| ScoreRecord (model) | — | StorageService, UIRenderer |
| Settings (model) | — | All controllers, AudioService, AnimationService, StorageService |
| GameEngine | PieceService, BoardService, ScoreService, AudioService, AnimationService, GameRenderer, UIRenderer | App, Controllers |
| PieceService | — | GameEngine |
| BoardService | — | GameEngine |
| ScoreService | — | GameEngine |
| AudioService | — | GameEngine, UIRenderer |
| StorageService | — | App, GameEngine, UIRenderer |
| AnimationService | Settings | GameEngine |
| GameRenderer | — | GameEngine |
| UIRenderer | — | GameEngine, App |
| KeyboardController | — | App (wired to GameEngine) |
| TouchController | — | App (wired to GameEngine) |
| GamepadController | — | App (wired to GameEngine) |
| App | All components | — (entry point) |

---

## Dependency Graph

```
+------------------+
|       App        |  (entry point - creates and wires everything)
+------------------+
         |
         | creates + injects
         v
+------------------+     +-------------------+     +-------------------+
| KeyboardCtrl     |---->|                   |     |  StorageService   |
+------------------+     |                   |     +-------------------+
+------------------+     |    GameEngine     |            ^
| TouchController  |---->|   (orchestrator)  |            |
+------------------+     |                   |       load/save
+------------------+     |                   |            |
| GamepadCtrl      |---->|                   |     +------+------+
+------------------+     +-------------------+     | App/Engine/ |
                                  |                | UIRenderer  |
              +-------------------+-------------------+
              |         |         |         |         |
              v         v         v         v         v
        +---------+ +-------+ +-------+ +-------+ +----------+
        | Piece   | | Board | | Score | | Audio | | Animation|
        | Service | | Svc   | | Svc   | | Svc   | | Service  |
        +---------+ +-------+ +-------+ +-------+ +----------+
                                                        |
              +------------------------------------------+
              |                    |
              v                    v
        +------------+      +------------+
        | Game       |      | UI         |
        | Renderer   |      | Renderer   |
        +------------+      +------------+
```

---

## Data Flow

### Game Tick Flow (per fixed timestep)
```
1. Controllers.getActions() → action list
2. GameEngine processes actions:
   - move/rotate → PieceService.move*(piece, board) → new piece or null
   - hard drop → PieceService.hardDropPosition() → lock
   - hold → swap piece, PieceService.spawnPiece()
3. GameEngine applies gravity:
   - PieceService.moveDown(piece, board) → moved or landed
4. If piece landed + lock delay expired:
   - BoardService.lockPiece(board, piece) → new board
   - BoardService.isTSpin() → tSpin type
   - BoardService.getCompletedRows() → cleared rows
   - BoardService.clearRows() → new board
   - ScoreService.calculateLineClear() → points
   - ScoreService.updateCombo/BackToBack() → state
   - AnimationService.triggerLineClear(rows)
   - AudioService.playLineClear(count)
   - PieceService.spawnPiece() → next piece
5. GameEngine checks game over (spawn blocked)
```

### Render Flow (per animation frame)
```
1. GameRenderer.renderBoard(state.board)
2. GameRenderer.renderCurrentPiece(state.currentPiece)
3. GameRenderer.renderGhostPiece(ghostPosition, piece)
4. UIRenderer.updateScore(state.score)
5. UIRenderer.updateLevel(state.level)
6. UIRenderer.updateLines(state.linesCleared)
7. UIRenderer.renderNextQueue(nextPieces)
8. UIRenderer.renderHoldPiece(state.holdPiece, state.holdAvailable)
```

### Settings Flow
```
1. App loads settings from StorageService on startup
2. Settings passed to controllers (DAS/ARR, key bindings)
3. Settings passed to AnimationService (reduced motion)
4. Settings passed to AudioService (volumes)
5. UIRenderer.onSettingsChange → StorageService.saveSettings()
6. Controllers/services updated with new settings in real-time
```

---

## Communication Pattern

**Direct Method Calls** — All communication is synchronous, explicit method invocation:
- GameEngine calls service methods and gets return values
- Controllers provide action lists when polled by GameEngine
- No event bus, no pub/sub, no callbacks for core game logic
- UIRenderer uses callbacks only for user input in menus (settings changes, name entry)

**Benefits of this approach**:
- Easy to trace execution flow (no hidden event chains)
- Deterministic behavior (important for fixed-timestep game)
- Simple debugging (step through calls linearly)
- No event ordering issues

---

## Instantiation Order

```javascript
// 1. Models/Config (no dependencies)
const settings = storageService.getSettings();

// 2. Services (independent)
const pieceService = new PieceService();
const boardService = new BoardService();
const scoreService = new ScoreService();
const audioService = new AudioService();
const storageService = new StorageService();

// 3. Services (with dependencies)
const animationService = new AnimationService(settings);

// 4. Views
const gameRenderer = new GameRenderer(document.getElementById('game'));
const uiRenderer = new UIRenderer(document.getElementById('app'));

// 5. Engine (depends on services + views)
const engine = new GameEngine(
  pieceService, boardService, scoreService,
  audioService, animationService,
  gameRenderer, uiRenderer
);

// 6. Controllers (independent, wired to engine)
const keyboardCtrl = new KeyboardController(settings.keyBindings, settings.das, settings.arr);
const touchCtrl = new TouchController(document.getElementById('game'));
const gamepadCtrl = new GamepadController(settings.das, settings.arr);

// 7. Wire controllers to engine (App handles this)
```
