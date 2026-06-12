# Requirements Document — Modern Tetris Browser Game

## Intent Analysis

- **User Request**: Create a modern Tetris game with all new-age features, running in browser via JavaScript, with high scores, automatic score updates, and cool animations on line clears.
- **Request Type**: New Project (Greenfield)
- **Scope Estimate**: Multiple Components (game engine, rendering, scoring, audio, input, persistence, animations)
- **Complexity Estimate**: Complex — full modern Tetris mechanics, multiple input methods, full audio/visual treatment, property-based testing

---

## Functional Requirements

### FR-01: Core Tetris Gameplay
- Standard 10x20 playfield grid
- 7 standard Tetriminos (I, O, T, S, Z, J, L) with canonical colors
- 7-bag randomizer (random permutation of all 7 pieces per bag) to ensure fair piece distribution
- Gravity-based piece descent with level-based speed increases
- Piece locking after landing with lock delay (0.5s reset on movement/rotation, max 15 resets)
- Line clearing when a row is completely filled
- Game over when a new piece cannot spawn

### FR-02: Rotation System
- Super Rotation System (SRS) as default — includes wall kicks and floor kicks per official Tetris Guideline kick tables
- Classic rotation mode available as player-selectable option (simple rotation without wall kicks)
- T-Spin detection: recognize T-Spins (mini, single, double, triple) using the 3-corner rule

### FR-03: Modern Movement Features
- **Hard Drop**: Instantly drop piece to landing position
- **Soft Drop**: Accelerated downward movement (20x normal speed)
- **Hold Piece**: Store current piece for later use (one hold per piece drop)
- **Ghost Piece**: Semi-transparent preview showing where piece will land
- **Next Piece Preview**: Display next 5 pieces from the bag queue
- **DAS (Delayed Auto Shift)**: Configurable initial delay before auto-repeat (default: 133ms)
- **ARR (Auto Repeat Rate)**: Configurable repeat rate for held keys (default: 10ms)

### FR-04: Scoring System (Guideline Scoring)
- **Single line clear**: 100 × level
- **Double line clear**: 300 × level
- **Triple line clear**: 500 × level
- **Tetris (4 lines)**: 800 × level
- **T-Spin Mini**: 100 × level
- **T-Spin Single**: 800 × level
- **T-Spin Double**: 1200 × level
- **T-Spin Triple**: 1600 × level
- **Back-to-Back bonus**: 1.5× multiplier for consecutive Tetris or T-Spin clears
- **Combo system**: 50 × combo_count × level for each consecutive line-clearing piece
- **Soft Drop**: 1 point per cell
- **Hard Drop**: 2 points per cell
- **Perfect Clear (All Clear)**: 3500 × level bonus when entire board is empty after clear

### FR-05: Level and Speed Progression
- Marathon mode: Start at level 1, advance every 10 lines cleared
- Speed increases per level following Tetris Guideline gravity curve
- No maximum level (continues infinitely with increasing difficulty)

### FR-06: Game Mode — Marathon
- Endless gameplay with progressive difficulty
- Score, level, and lines tracked
- Game ends on top-out (piece cannot spawn)

### FR-07: High Score System
- Store top 10 high scores per game mode in browser localStorage
- Each score entry includes: player name, score, level reached, lines cleared, date
- Scores update automatically during gameplay (real-time score display)
- Export scores to JSON file for sharing/backup
- Import scores from JSON file to restore
- Input validation on import (reject malformed or tampered data)

### FR-08: Hold System
- Player can hold current piece once per piece placement
- Held piece displayed in dedicated UI panel
- Visual indicator when hold is available vs locked

---

## Non-Functional Requirements

### NFR-01: Performance
- Target 60 FPS rendering at all times
- Input latency under 16ms (one frame)
- Smooth animations without frame drops
- Efficient DOM updates (minimize reflows/repaints)

### NFR-02: Browser Compatibility
- Support modern browsers: Chrome 90+, Firefox 90+, Safari 15+, Edge 90+
- Responsive layout (minimum 320px viewport width for mobile)
- Works on desktop and mobile devices

### NFR-03: Accessibility
- Keyboard-navigable menus
- High contrast mode option
- Screen reader announcements for game state changes (game over, level up)
- Configurable key bindings for all controls
- Respect prefers-reduced-motion for animations

### NFR-04: Security (per SECURITY extension)
- Input validation on all user-provided data (name entry, score import)
- No eval() or unsafe dynamic code execution
- Content Security Policy headers when served
- XSS prevention on score display (sanitize player names)
- No hardcoded secrets or credentials
- Secure localStorage access with error handling

### NFR-05: Technology Stack
- Vanilla JavaScript (ES2020+, no frameworks)
- DOM-based rendering with CSS animations and transitions
- HTML5 for structure
- CSS3 for styling, animations, and effects
- Web Audio API for sound effects and music
- Gamepad API for controller support
- Touch events API for mobile controls
- localStorage API for persistence

### NFR-06: Code Quality
- Modular architecture with ES modules
- Property-based testing with fast-check (per PBT extension)
- Example-based unit tests alongside PBT
- Clean separation of concerns (game logic, rendering, input, audio)

---

## Visual and Audio Requirements

### VIS-01: Theme — Modern Neon/Cyberpunk
- Dark background (deep purple/black gradient)
- Neon-colored pieces with glow effects
- Neon grid lines with subtle glow
- Piece colors: bright neon variants (cyan, yellow, purple, green, red, blue, orange)
- UI elements with neon styling (borders, text, buttons)

### VIS-02: Animations — Full Effects
- **Line Clear**: Particle explosion effect, flash on cleared row, pieces above collapse smoothly
- **T-Spin**: Screen flash and special indicator text
- **Combo Counter**: Animated text showing combo count with scale/fade effect
- **Back-to-Back**: Visual indicator/banner
- **Level Up**: Screen-wide effect (pulse/flash)
- **Screen Shake**: Subtle shake on Tetris (4-line) clears
- **Piece Lock**: Smooth snap-into-place animation with brief highlight
- **Hard Drop**: Trail effect showing drop path
- **Perfect Clear**: Special full-screen celebration animation
- **Game Over**: Board fills/fades with game over overlay

### AUD-01: Audio System
- Background music (synthesized or royalty-free chiptune style)
- Sound effects: piece rotate, piece move, soft drop tick, hard drop slam, line clear (varied by number of lines), T-Spin sound, level up chime, game over sound, combo sound (escalating pitch)
- Volume controls (master, music, SFX separate)
- Mute toggle
- Audio plays via Web Audio API with proper context management (user interaction required to start)

---

## Input Requirements

### INP-01: Keyboard Controls
- Default bindings: Left/Right arrows (move), Up arrow (rotate CW), Z (rotate CCW), Space (hard drop), Down arrow (soft drop), C (hold), Escape (pause)
- Customizable key bindings via settings menu
- DAS and ARR configurable in settings
- Support simultaneous key presses

### INP-02: Touch Controls (Mobile)
- Swipe left/right to move
- Swipe down for soft drop
- Swipe up or tap for hard drop
- Tap left/right side for rotation
- Hold gesture for hold piece
- Touch zones configurable or clearly indicated

### INP-03: Gamepad Controls
- D-pad or left stick for movement
- Face buttons for rotation (A = CW, B = CCW)
- Shoulder button for hold
- Start/Options for pause
- Auto-detect connected gamepads
- Support multiple gamepad layouts (Xbox, PlayStation, generic)

---

## User Interface Requirements

### UI-01: Main Menu
- Game title with neon styling
- Start Game button
- High Scores button
- Settings button
- Controls reference

### UI-02: Game Screen Layout
- Central playfield (10x20 grid)
- Next pieces panel (right or top-right)
- Hold piece panel (left or top-left)
- Score display (real-time updating)
- Level display
- Lines cleared display
- Combo/Back-to-Back indicators
- Timer (for timed modes if added later)

### UI-03: Settings Screen
- Rotation system toggle (SRS / Classic)
- Key binding configuration
- DAS/ARR sliders
- Volume controls (master/music/SFX)
- Visual theme options (for future expansion)
- Ghost piece toggle
- Screen shake toggle
- Reduced motion option

### UI-04: Game Over Screen
- Final score display
- Level reached
- Lines cleared
- Name entry for high score (if qualifies)
- Play Again button
- Return to Menu button

### UI-05: High Scores Screen
- Top 10 leaderboard table
- Score, name, level, lines, date columns
- Export button (download JSON)
- Import button (upload JSON)
- Clear scores button (with confirmation)

---

## Data Requirements

### DAT-01: Score Record Schema
```json
{
  "name": "string (max 20 chars, sanitized)",
  "score": "integer (>= 0)",
  "level": "integer (>= 1)",
  "lines": "integer (>= 0)",
  "date": "ISO 8601 string",
  "mode": "string (marathon)"
}
```

### DAT-02: Settings Schema
```json
{
  "rotationSystem": "srs | classic",
  "keyBindings": { "moveLeft": "string", "moveRight": "string", ... },
  "das": "integer (ms, 50-300)",
  "arr": "integer (ms, 0-100)",
  "volume": { "master": "0-100", "music": "0-100", "sfx": "0-100" },
  "ghostPiece": "boolean",
  "screenShake": "boolean",
  "reducedMotion": "boolean"
}
```

### DAT-03: Game State (Internal)
- Playfield matrix (10x20 + hidden rows above)
- Current piece: type, position, rotation state
- Next queue (at least 5 pieces)
- Hold piece (or null)
- Hold available flag
- Score, level, lines cleared
- Combo counter
- Back-to-back flag
- Lock delay timer
- Game status (playing, paused, game over)

---

## Constraints

- No server-side infrastructure required (pure client-side application)
- Must work offline after initial load
- No external CDN dependencies in production (all assets bundled or generated)
- All audio must be synthesized or royalty-free with appropriate licensing
- Must not use eval(), innerHTML with unsanitized content, or other XSS vectors
- Total bundle size target: under 500KB (excluding generated audio)
