# Business Logic Model — Unit 2: UI and Rendering

## Overview
Unit 2 is a presentation layer — it reads game state and renders it to the DOM. No business logic decisions are made here; all game logic is in Unit 1.

---

## Rendering Flow (called each animation frame)

```
1. GameRenderer.renderBoard(state.board)
   - Update grid cells: set CSS class based on cell value (piece type → color)
   - Only update cells that changed since last render (dirty tracking)

2. GameRenderer.renderCurrentPiece(state.currentPiece)
   - Position piece cells in grid using absolute positioning or grid placement
   - Apply neon glow class for piece type color

3. GameRenderer.renderGhostPiece(ghostPosition, piece)
   - Semi-transparent version at landing position
   - Only show if settings.ghostPiece is enabled

4. UIRenderer.updateScore/Level/Lines(state)
   - Update text content of score/level/lines elements
   - Animate score changes (CSS transition on number change)

5. UIRenderer.renderNextQueue(nextPieces)
   - Render 5 mini-piece previews in side panel

6. UIRenderer.renderHoldPiece(holdPiece, holdAvailable)
   - Render held piece (or empty) with availability indicator
```

---

## Screen State Machine

```
MainMenu → GameScreen (on "Start Game")
GameScreen → PauseOverlay (on pause)
PauseOverlay → GameScreen (on resume)
GameScreen → GameOverScreen (on game over)
GameOverScreen → MainMenu (on "Main Menu")
GameOverScreen → GameScreen (on "Play Again")
MainMenu → SettingsScreen (on "Settings")
SettingsScreen → MainMenu (on back)
MainMenu → HighScoresScreen (on "High Scores")
HighScoresScreen → MainMenu (on back)
```

---

## Animation System

All animations use CSS keyframes + JavaScript class toggling:

| Animation | Trigger | Duration | CSS Approach |
|-----------|---------|----------|--------------|
| Line clear particles | Lines cleared | 600ms | Dynamic DOM elements with keyframe animation |
| Screen shake | Tetris (4 lines) | 150ms | CSS transform on container |
| T-Spin flash | T-Spin detected | 300ms | Background flash overlay |
| Combo counter | Combo >= 1 | 800ms | Scale + fade text element |
| Level-up pulse | Level increased | 500ms | Overlay opacity pulse |
| Hard drop trail | Hard drop | 200ms | Vertical line elements, fade out |
| Piece lock highlight | Piece locks | 200ms | Brief brightness increase |
| Perfect clear | Board empty | 1500ms | Full-screen particle burst |
| Game over | Game ends | 2000ms | Board fills gray from bottom |

---

## Neon/Cyberpunk Theme Specification

### Color Palette
| Element | Color | CSS Variable |
|---------|-------|-------------|
| Background | #0a0015 (deep purple/black) | --bg-primary |
| Grid lines | #1a0033 with glow | --grid-color |
| I-piece | #00ffff (cyan) | --piece-I |
| O-piece | #ffff00 (yellow) | --piece-O |
| T-piece | #cc00ff (purple) | --piece-T |
| S-piece | #00ff66 (green) | --piece-S |
| Z-piece | #ff0044 (red) | --piece-Z |
| J-piece | #0066ff (blue) | --piece-J |
| L-piece | #ff8800 (orange) | --piece-L |
| UI text | #e0e0ff | --text-primary |
| UI accent | #00ffff | --accent |
| Ghost piece | rgba(255,255,255,0.2) | --ghost |

### Glow Effects
- Pieces: `box-shadow: 0 0 8px var(--piece-color), 0 0 16px var(--piece-color)`
- Grid cells: subtle inner glow on filled cells
- UI borders: neon glow on panel borders
- Text: `text-shadow: 0 0 10px var(--accent)`

---

## DOM Structure

```html
<div id="app" data-testid="app">
  <!-- Main Menu -->
  <div id="main-menu" data-testid="main-menu">...</div>
  
  <!-- Game Screen -->
  <div id="game-screen" data-testid="game-screen" hidden>
    <div id="hold-panel" data-testid="hold-panel">...</div>
    <div id="playfield-container" data-testid="playfield-container">
      <div id="playfield" data-testid="playfield">
        <!-- 200 cells (10x20 visible) -->
      </div>
    </div>
    <div id="side-panel" data-testid="side-panel">
      <div id="next-panel" data-testid="next-panel">...</div>
      <div id="score-panel" data-testid="score-panel">...</div>
    </div>
  </div>
  
  <!-- Overlays -->
  <div id="pause-overlay" data-testid="pause-overlay" hidden>...</div>
  <div id="game-over-overlay" data-testid="game-over-overlay" hidden>...</div>
  
  <!-- Other Screens -->
  <div id="settings-screen" data-testid="settings-screen" hidden>...</div>
  <div id="highscores-screen" data-testid="highscores-screen" hidden>...</div>
</div>
```

---

## Responsive Layout Strategy

- Desktop: 3-column layout (hold | playfield | side panel)
- Tablet: Same layout, smaller cell size
- Mobile (< 640px): Stack vertically, playfield centered, panels above/below
- Cell size: CSS custom property `--cell-size` adjusted via media queries
- Minimum viewport: 320px width
