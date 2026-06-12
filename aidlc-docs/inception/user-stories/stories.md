# User Stories — Modern Tetris Browser Game

Stories organized by feature area. Each story follows the format:
**As a [persona], I want [action], so that [benefit].**

Priority: **High** = Core to game function | **Medium** = Important for experience | **Low** = Nice-to-have polish

---

## 1. Core Gameplay

### US-1.1: Piece Spawning
**Priority**: High  
**Personas**: All  
**As a** player, **I want** pieces to spawn at the top of the playfield in a fair sequence, **so that** I can plan my moves knowing the distribution is balanced.

**Acceptance Criteria**:
- Pieces spawn at the top-center of the 10x20 grid (rows 21-22, hidden above visible area)
- 7-bag randomizer ensures all 7 piece types appear before any repeats
- Spawn orientation follows Tetris Guideline (piece-specific initial rotation state)
- If spawn position is blocked, game over is triggered

---

### US-1.2: Piece Movement
**Priority**: High  
**Personas**: All  
**As a** player, **I want** to move pieces left and right smoothly, **so that** I can position them precisely where I want.

**Acceptance Criteria**:
- Piece moves one cell per input (or auto-repeats with DAS/ARR)
- DAS: initial delay before auto-repeat starts (default 133ms, configurable 50-300ms)
- ARR: repeat rate once DAS fires (default 10ms, configurable 0-100ms)
- Piece cannot move into occupied cells or beyond playfield boundaries
- Movement feels instant and responsive (< 16ms input-to-visual delay)

---

### US-1.3: Piece Rotation (SRS)
**Priority**: High  
**Personas**: All  
**As a** player, **I want** pieces to rotate using the Super Rotation System, **so that** I can perform wall kicks and fit pieces into tight spaces.

**Acceptance Criteria**:
- Clockwise and counter-clockwise rotation supported
- SRS wall kick tables applied when basic rotation is blocked
- All 5 kick test positions attempted in order before rotation fails
- I-piece, O-piece, and TSZJL-pieces use their respective SRS kick data
- Rotation is instantaneous (single frame)

---

### US-1.4: Classic Rotation Mode
**Priority**: Medium  
**Personas**: Alex (casual)  
**As a** casual player, **I want** the option to use simple rotation without wall kicks, **so that** the game feels familiar to classic Tetris.

**Acceptance Criteria**:
- Selectable in settings (SRS is default)
- Rotation simply rotates piece in-place; if blocked, rotation fails (no kick attempts)
- Setting persists between sessions

---

### US-1.5: Gravity and Piece Descent
**Priority**: High  
**Personas**: All  
**As a** player, **I want** pieces to fall at a speed matching my current level, **so that** the game gets progressively more challenging.

**Acceptance Criteria**:
- Gravity follows Tetris Guideline speed curve (level 1: 1G/60 frames, increasing per level)
- Piece moves down one row per gravity tick
- Speed increases are smooth and predictable per level
- At high levels (15+), gravity approaches or exceeds 1 cell/frame (20G)

---

### US-1.6: Soft Drop
**Priority**: High  
**Personas**: All  
**As a** player, **I want** to accelerate piece descent by holding down, **so that** I can place pieces faster and earn bonus points.

**Acceptance Criteria**:
- Holding soft drop key moves piece down at 20x normal gravity (minimum 1 cell per frame at any level)
- Awards 1 point per cell dropped
- Piece stops soft-dropping when key is released
- Piece does not instantly lock on contact — lock delay still applies

---

### US-1.7: Hard Drop
**Priority**: High  
**Personas**: All  
**As a** player, **I want** to instantly drop a piece to its landing position, **so that** I can play quickly and earn drop points.

**Acceptance Criteria**:
- Pressing hard drop key instantly moves piece to lowest valid position and locks it
- Awards 2 points per cell dropped
- Piece locks immediately (no lock delay after hard drop)
- Visual trail effect shows the drop path

---

### US-1.8: Line Clearing
**Priority**: High  
**Personas**: All  
**As a** player, **I want** completed rows to be cleared from the board, **so that** I can keep playing and earn points.

**Acceptance Criteria**:
- Any completely filled row is detected after piece locks
- Multiple rows can clear simultaneously (1-4 lines)
- Rows above cleared lines collapse downward
- Line clear animation plays before collapse (particle effects, flash)
- Lines cleared counter increments

---

### US-1.9: Lock Delay
**Priority**: High  
**Personas**: Kenji, Riley  
**As an** experienced player, **I want** a lock delay after my piece lands, **so that** I can still rotate or slide it before it locks.

**Acceptance Criteria**:
- 0.5 second delay after piece contacts surface before locking
- Timer resets on any successful movement or rotation (slide or rotate)
- Maximum 15 resets per piece (prevents infinite stalling)
- After max resets or timer expiry, piece locks immediately
- Visual indicator shows lock delay progress (piece flashes or changes opacity)

---

### US-1.10: Game Over
**Priority**: High  
**Personas**: All  
**As a** player, **I want** a clear game over state when pieces reach the top, **so that** I know my game has ended and can see my final score.

**Acceptance Criteria**:
- Game over triggers when a new piece cannot spawn in its starting position
- Game over animation plays (board fills/fades effect)
- Final score, level, and lines displayed prominently
- Option to enter name if score qualifies for leaderboard
- "Play Again" and "Return to Menu" options available

---

## 2. Advanced Mechanics

### US-2.1: Hold Piece
**Priority**: High  
**Personas**: All  
**As a** player, **I want** to hold a piece for later use, **so that** I can save useful pieces and manage my stack better.

**Acceptance Criteria**:
- Pressing hold key swaps current piece with held piece (or stores if empty)
- Can only hold once per piece placement (hold locks until next piece drops)
- Held piece displayed in dedicated UI panel
- Visual indicator shows when hold is available (bright) vs locked (dimmed)
- Swapped piece spawns at default position/rotation

---

### US-2.2: Ghost Piece
**Priority**: High  
**Personas**: All  
**As a** player, **I want** to see a ghost piece showing where my piece will land, **so that** I can make accurate placements without guessing.

**Acceptance Criteria**:
- Semi-transparent outline shows piece's landing position
- Updates in real-time as piece moves or rotates
- Ghost is visually distinct from active piece (lower opacity, outline only)
- Can be toggled off in settings (for experienced players who find it distracting)

---

### US-2.3: Next Piece Preview
**Priority**: High  
**Personas**: All  
**As a** player, **I want** to see the next 5 upcoming pieces, **so that** I can plan my placements strategically.

**Acceptance Criteria**:
- Next 5 pieces displayed in a vertical queue (right panel)
- Each preview piece shown in its spawn rotation
- Queue updates immediately when current piece spawns
- Pieces are clearly visible and distinguishable by color and shape

---

### US-2.4: T-Spin Detection
**Priority**: Medium  
**Personas**: Kenji  
**As an** experienced player, **I want** T-Spins to be detected and rewarded, **so that** I'm incentivized to use advanced techniques.

**Acceptance Criteria**:
- T-Spin detected using 3-corner rule: at least 3 of 4 corners adjacent to T-piece center are occupied
- T-Spin Mini detected: T-Spin where the last movement was a kick and fewer than 2 front corners are filled
- T-Spin Single/Double/Triple scored according to lines cleared during T-Spin
- Visual indicator displays "T-SPIN" text with flash effect when detected
- Sound effect plays on T-Spin detection

---

### US-2.5: Back-to-Back Bonus
**Priority**: Medium  
**Personas**: Kenji  
**As an** experienced player, **I want** consecutive difficult clears to award a bonus, **so that** maintaining a streak of Tetris/T-Spin clears is rewarded.

**Acceptance Criteria**:
- Back-to-back activates on consecutive Tetris (4-line) or T-Spin clears without a "normal" clear in between
- 1.5× score multiplier applied to the second and subsequent difficult clears
- Visual "B2B" indicator shows current back-to-back streak count
- Streak breaks on any non-Tetris, non-T-Spin line clear
- Singles/Doubles/Triples without T-Spin break the streak

---

### US-2.6: Combo System
**Priority**: Medium  
**Personas**: Kenji  
**As an** experienced player, **I want** consecutive line-clearing placements to build a combo, **so that** I earn bonus points for sustained pressure.

**Acceptance Criteria**:
- Combo counter increments each time a piece clears at least one line
- Combo bonus: 50 × combo_count × level per clearing piece
- Combo resets to 0 when a piece is placed without clearing any lines
- Animated combo counter displays current streak (e.g., "COMBO x5")
- Escalating combo sound effect (pitch increases with combo count)

---

### US-2.7: Perfect Clear (All Clear)
**Priority**: Low  
**Personas**: Kenji  
**As an** experienced player, **I want** emptying the entire board to be recognized and heavily rewarded, **so that** I'm motivated to attempt this rare feat.

**Acceptance Criteria**:
- Detected when all cells are empty after a line clear
- Awards 3500 × level bonus points
- Special full-screen celebration animation plays
- "PERFECT CLEAR" text displayed prominently
- Unique sound effect plays

---

## 3. Scoring and Progression

### US-3.1: Real-Time Score Display
**Priority**: High  
**Personas**: All  
**As a** player, **I want** my score to update instantly during gameplay, **so that** I always know my current progress.

**Acceptance Criteria**:
- Score display updates immediately when points are earned
- Score animates/rolls up when large point values are added
- Score is always visible on game screen (not hidden by effects)
- Displays with thousands separators for readability (e.g., 1,234,567)

---

### US-3.2: Level Progression
**Priority**: High  
**Personas**: All  
**As a** player, **I want** to advance levels as I clear lines, **so that** I feel a sense of progression and increasing challenge.

**Acceptance Criteria**:
- Level advances every 10 lines cleared
- Starting level is 1
- Level-up triggers visual effect (pulse/flash across screen)
- Level-up chime sound plays
- Current level prominently displayed on game screen
- No maximum level (infinite progression)

---

### US-3.3: Guideline Scoring Feedback
**Priority**: Medium  
**Personas**: Kenji  
**As an** experienced player, **I want** to see exactly what type of clear I performed, **so that** I can verify my techniques are being recognized.

**Acceptance Criteria**:
- Text popup shows clear type on each line clear: "SINGLE", "DOUBLE", "TRIPLE", "TETRIS"
- T-Spin clears show: "T-SPIN MINI", "T-SPIN SINGLE", "T-SPIN DOUBLE", "T-SPIN TRIPLE"
- Back-to-back shows "B2B" prefix
- Points earned displayed near the clear location
- Text fades out after 1-2 seconds

---

## 4. Input Controls

### US-4.1: Keyboard Controls
**Priority**: High  
**Personas**: Alex, Kenji  
**As a** desktop player, **I want** responsive keyboard controls with sensible defaults, **so that** I can start playing immediately.

**Acceptance Criteria**:
- Default bindings: Left/Right (move), Up (rotate CW), Z (rotate CCW), Space (hard drop), Down (soft drop), C (hold), Escape (pause)
- All game actions mappable to keyboard keys
- Simultaneous key presses handled correctly
- No key conflicts or ghosting issues for standard layouts
- Key repeat uses DAS/ARR system (not OS key repeat)

---

### US-4.2: Customizable Key Bindings
**Priority**: Medium  
**Personas**: Kenji  
**As an** experienced player, **I want** to remap all controls to my preferred keys, **so that** I can use a layout that matches my muscle memory.

**Acceptance Criteria**:
- Settings screen allows rebinding every game action
- Conflict detection prevents two actions on same key
- Key binding changes saved to localStorage and persist between sessions
- Reset to defaults option available
- Binding UI shows current key assignments clearly

---

### US-4.3: DAS/ARR Configuration
**Priority**: Medium  
**Personas**: Kenji  
**As a** competitive player, **I want** to configure DAS and ARR timing precisely, **so that** I can match my preferred movement speed.

**Acceptance Criteria**:
- DAS configurable from 50ms to 300ms via slider (default 133ms)
- ARR configurable from 0ms to 100ms via slider (default 10ms)
- ARR of 0ms means instant movement to wall (one frame travel)
- Changes apply immediately (testable in settings or game)
- Settings persist between sessions

---

### US-4.4: Touch Controls
**Priority**: High  
**Personas**: Alex, Sam  
**As a** mobile player, **I want** intuitive touch/swipe controls, **so that** I can play comfortably on my phone.

**Acceptance Criteria**:
- Swipe left/right: move piece in swipe direction
- Swipe down: soft drop
- Swipe up or tap top area: hard drop
- Tap left half of screen: rotate counter-clockwise
- Tap right half of screen: rotate clockwise
- Long press / dedicated button: hold piece
- Touch zones clearly indicated (subtle overlay or first-time hint)
- Controls feel responsive with < 16ms touch-to-action delay

---

### US-4.5: Gamepad Support
**Priority**: Medium  
**Personas**: Riley  
**As a** gamepad player, **I want** my controller to be automatically detected and work with standard button mappings, **so that** I can play without configuration.

**Acceptance Criteria**:
- Gamepads auto-detected when connected (Gamepad API)
- Default mapping: D-pad/stick (move), A/Cross (rotate CW), B/Circle (rotate CCW), RB/R1 (hold), Start (pause)
- Supports Xbox, PlayStation, and generic controller layouts
- D-pad uses DAS/ARR system for auto-repeat
- Menu navigation works with D-pad and face buttons
- Visual indicator shows when gamepad is connected

---

## 5. Visual and Audio Experience

### US-5.1: Neon Cyberpunk Theme
**Priority**: High  
**Personas**: All  
**As a** player, **I want** the game to have a striking neon/cyberpunk visual style, **so that** playing feels immersive and visually exciting.

**Acceptance Criteria**:
- Dark background (deep purple/black gradient)
- Pieces rendered with neon glow effects (CSS box-shadow, text-shadow)
- Grid lines with subtle neon glow
- Piece colors: cyan (I), yellow (O), purple (T), green (S), red (Z), blue (J), orange (L)
- UI elements (score, level, buttons) styled with neon borders and glow
- Consistent color palette across all screens

---

### US-5.2: Line Clear Effects
**Priority**: High  
**Personas**: All  
**As a** player, **I want** satisfying visual effects when I clear lines, **so that** I feel rewarded for good play.

**Acceptance Criteria**:
- Particle explosion effect on cleared rows (CSS-animated particles scatter outward)
- Flash/highlight on the row before clearing
- Smooth collapse animation for rows above (not instant snap)
- Effect intensity scales with number of lines (4-line Tetris is most dramatic)
- Screen shake on Tetris clears (subtle, 100-200ms duration)
- Effects respect "reduced motion" setting when enabled

---

### US-5.3: T-Spin and Combo Indicators
**Priority**: Medium  
**Personas**: Kenji  
**As an** experienced player, **I want** T-Spins and combos to have special visual indicators, **so that** I get clear feedback on my advanced techniques.

**Acceptance Criteria**:
- T-Spin: flash effect on the T-piece + "T-SPIN" text with glow animation
- Combo counter: animated number that scales up and fades ("COMBO x3", "COMBO x4"...)
- Back-to-back: "B2B" badge that persists while streak is active
- Perfect Clear: full-screen celebration with particle burst
- All indicators positioned to not obstruct gameplay

---

### US-5.4: Piece Lock and Drop Effects
**Priority**: Medium  
**Personas**: All  
**As a** player, **I want** smooth animations when pieces lock and drop, **so that** the game feels polished and responsive.

**Acceptance Criteria**:
- Hard drop: vertical trail effect showing drop path (fades quickly)
- Piece lock: brief highlight/flash on locked piece (200ms)
- Smooth piece movement (CSS transitions for lateral movement)
- Ghost piece slightly pulses or animates to stay visible

---

### US-5.5: Level-Up Effects
**Priority**: Medium  
**Personas**: All  
**As a** player, **I want** a noticeable effect when I level up, **so that** I feel a sense of achievement and notice the difficulty increase.

**Acceptance Criteria**:
- Screen-wide pulse/flash effect (subtle color overlay that fades, 500ms)
- Level number animates (scale up + glow)
- Background gradient subtly shifts or intensifies at higher levels
- Effect is distinct from line clear effects

---

### US-5.6: Background Music
**Priority**: Medium  
**Personas**: Alex, Sam  
**As a** player, **I want** engaging background music that matches the cyberpunk theme, **so that** the audio enhances the immersive experience.

**Acceptance Criteria**:
- Synthesized or royalty-free chiptune/electronic music
- Music generated via Web Audio API or loaded as small audio files
- Tempo increases or music intensifies at higher levels
- Music loops seamlessly
- Separate volume control for music (0-100)
- Music respects mute toggle
- Audio context starts only after first user interaction (browser policy)

---

### US-5.7: Sound Effects
**Priority**: High  
**Personas**: All  
**As a** player, **I want** clear sound effects for game actions, **so that** I get audio feedback confirming my inputs and events.

**Acceptance Criteria**:
- Piece rotate: short click/snap sound
- Piece move: subtle tick sound
- Soft drop: light descending tone (per cell or continuous)
- Hard drop: satisfying slam/thud sound
- Line clear: ascending chime (varies by 1/2/3/4 lines — more dramatic for more lines)
- T-Spin: special whoosh/impact sound
- Combo: escalating pitch sound for each consecutive combo
- Level up: triumphant chime
- Game over: descending tone/sad sound
- Separate SFX volume control (0-100)
- All sounds generated via Web Audio API (no external file dependencies)

---

### US-5.8: Audio Mute and Volume Controls
**Priority**: High  
**Personas**: All  
**As a** player, **I want** to control audio volume or mute entirely, **so that** I can play in situations where sound isn't appropriate.

**Acceptance Criteria**:
- Master volume control (affects all audio)
- Music volume control (independent)
- SFX volume control (independent)
- Quick mute toggle (keyboard shortcut: M)
- Volume settings persist between sessions
- Mute icon in game UI shows current state

---

## 6. High Scores and Persistence

### US-6.1: Automatic Score Saving
**Priority**: High  
**Personas**: All  
**As a** player, **I want** my high scores saved automatically, **so that** I can track my progress without manual intervention.

**Acceptance Criteria**:
- Top 10 scores per game mode stored in localStorage
- New high score automatically detected at game over
- Player prompted for name entry if score qualifies (max 20 characters)
- Score entry includes: name, score, level, lines cleared, ISO date
- Scores persist across browser sessions
- Input sanitized to prevent XSS (strip HTML/script tags from name)

---

### US-6.2: High Score Leaderboard
**Priority**: High  
**Personas**: All  
**As a** player, **I want** to view a leaderboard of my best games, **so that** I can see my improvement over time.

**Acceptance Criteria**:
- Leaderboard displays top 10 scores in table format
- Columns: Rank, Name, Score, Level, Lines, Date
- Sorted by score descending
- Current game's score highlighted if it appears on board
- Accessible from main menu and game over screen
- Clear/readable font with good contrast

---

### US-6.3: Score Export
**Priority**: Medium  
**Personas**: Kenji  
**As a** competitive player, **I want** to export my scores to a JSON file, **so that** I can share them or back them up.

**Acceptance Criteria**:
- Export button on high scores screen
- Downloads a JSON file with all stored scores
- Filename includes date (e.g., `tetris-scores-2026-06-11.json`)
- JSON format is human-readable and well-structured
- Includes game mode and version metadata

---

### US-6.4: Score Import
**Priority**: Medium  
**Personas**: Kenji  
**As a** player, **I want** to import scores from a JSON file, **so that** I can restore backups or transfer scores between devices.

**Acceptance Criteria**:
- Import button on high scores screen
- File picker accepts .json files only
- Validates imported data structure (rejects malformed/invalid data)
- Validates data types (score must be integer ≥ 0, level ≥ 1, etc.)
- Rejects entries with invalid or suspicious data (XSS attempts, extreme values)
- Confirmation dialog before overwriting existing scores
- Option to merge or replace existing scores
- Error message on invalid file format

---

## 7. Settings and Customization

### US-7.1: Settings Persistence
**Priority**: High  
**Personas**: All  
**As a** player, **I want** my settings to be remembered between sessions, **so that** I don't have to reconfigure every time I play.

**Acceptance Criteria**:
- All settings stored in localStorage
- Settings loaded on game start
- Default values used if no saved settings exist
- Settings schema validated on load (corrupted data falls back to defaults)

---

### US-7.2: Rotation System Toggle
**Priority**: Medium  
**Personas**: Alex  
**As a** player, **I want** to switch between SRS and Classic rotation in settings, **so that** I can choose my preferred play style.

**Acceptance Criteria**:
- Toggle/dropdown in settings: "SRS (Modern)" / "Classic"
- Change takes effect on next piece (not mid-piece)
- Setting persists between sessions
- Brief description of each mode visible in settings

---

### US-7.3: Visual Settings
**Priority**: Low  
**Personas**: All  
**As a** player, **I want** to toggle visual effects like ghost piece and screen shake, **so that** I can customize my experience.

**Acceptance Criteria**:
- Ghost piece: on/off toggle (default: on)
- Screen shake: on/off toggle (default: on)
- Reduced motion: on/off toggle (respects OS prefers-reduced-motion by default)
- When reduced motion is on, all particle/shake effects are disabled; line clears use simple fade

---

## 8. Game Flow

### US-8.1: Main Menu
**Priority**: High  
**Personas**: All  
**As a** player, **I want** a clear main menu with options to start playing or access other features, **so that** I can navigate the game easily.

**Acceptance Criteria**:
- Game title displayed with neon styling
- "Start Game" button (prominent, primary action)
- "High Scores" button
- "Settings" button
- "Controls" info button (shows key mappings)
- Menu navigable by keyboard (Tab/Enter), touch, and gamepad
- Neon-themed styling consistent with game aesthetic

---

### US-8.2: Pause and Resume
**Priority**: High  
**Personas**: All  
**As a** player, **I want** to pause and resume the game, **so that** I can take breaks without losing my progress.

**Acceptance Criteria**:
- Escape key (keyboard), Start button (gamepad), or pause button (touch) pauses game
- Pause overlay dims the playfield (hides piece positions to prevent "pausing to think")
- "Resume", "Restart", and "Quit to Menu" options on pause screen
- Game timer stops while paused (relevant for future timed modes)
- All input processing stops while paused except unpause action

---

### US-8.3: Progressive Disclosure — First-Time Controls Hint
**Priority**: Medium  
**Personas**: Alex, Sam  
**As a** new player, **I want** to see a brief controls guide on my first game, **so that** I know how to play without reading a manual.

**Acceptance Criteria**:
- On first-ever game start, a semi-transparent controls overlay appears briefly (5 seconds or dismiss on any input)
- Shows: movement keys, rotate, hard drop, soft drop, hold
- Adapts to current input method (shows keyboard keys, touch gestures, or gamepad buttons)
- Only shows once (flag stored in localStorage)
- Can be re-viewed from main menu "Controls" button

---

### US-8.4: Progressive Disclosure — Advanced Mechanics Discovery
**Priority**: Low  
**Personas**: Alex  
**As a** casual player, **I want** to gradually discover advanced mechanics through gameplay hints, **so that** I learn without being overwhelmed.

**Acceptance Criteria**:
- After first Tetris (4-line clear): brief "TETRIS!" celebration with extra emphasis
- After first accidental T-Spin: show subtle "T-SPIN! +[points]" with brief explanation tooltip
- After first combo (3+): show "COMBO x3! Keep it going!" message
- Hints appear once each (stored in localStorage), never repeat
- Hints are non-intrusive (don't pause gameplay, fade after 3 seconds)

---

### US-8.5: Game Over and Replay
**Priority**: High  
**Personas**: All  
**As a** player, **I want** a smooth transition from game over to either replaying or viewing my score, **so that** the experience feels complete and I can quickly play again.

**Acceptance Criteria**:
- Game over animation plays (board fills from bottom, fade to overlay)
- Final stats displayed: Score, Level, Lines, best clear type achieved
- If new high score: celebration effect + name entry prompt
- "Play Again" button (starts new game immediately)
- "Main Menu" button (returns to menu)
- Stats screen shows within 2 seconds of game over (animation is brief)

---

## Persona-Story Mapping

| Story | Alex (Casual) | Kenji (Experienced) | Sam (Mobile) | Riley (Gamepad) |
|-------|:---:|:---:|:---:|:---:|
| US-1.1 to US-1.10 (Core) | ✓ | ✓ | ✓ | ✓ |
| US-2.1 to US-2.3 (Hold/Ghost/Next) | ✓ | ✓ | ✓ | ✓ |
| US-2.4 to US-2.7 (T-Spin/B2B/Combo/PC) | | ✓ | | |
| US-3.1 to US-3.2 (Score/Level) | ✓ | ✓ | ✓ | ✓ |
| US-3.3 (Clear Feedback) | | ✓ | | |
| US-4.1 (Keyboard) | ✓ | ✓ | | |
| US-4.2 to US-4.3 (Custom Keys/DAS) | | ✓ | | |
| US-4.4 (Touch) | ✓ | | ✓ | |
| US-4.5 (Gamepad) | | | | ✓ |
| US-5.1 to US-5.5 (Visuals) | ✓ | ✓ | ✓ | ✓ |
| US-5.6 to US-5.8 (Audio) | ✓ | ✓ | ✓ | ✓ |
| US-6.1 to US-6.2 (Scores) | ✓ | ✓ | ✓ | ✓ |
| US-6.3 to US-6.4 (Export/Import) | | ✓ | | |
| US-7.1 to US-7.3 (Settings) | ✓ | ✓ | ✓ | ✓ |
| US-8.1 to US-8.2 (Menu/Pause) | ✓ | ✓ | ✓ | ✓ |
| US-8.3 to US-8.4 (Progressive) | ✓ | | ✓ | |
| US-8.5 (Game Over) | ✓ | ✓ | ✓ | ✓ |

---

## INVEST Compliance Verification

All stories verified against INVEST criteria:
- **Independent**: Each story can be implemented without strict dependency on others (core gameplay stories establish foundation, but each is self-contained)
- **Negotiable**: Acceptance criteria define "what" not "how" — implementation details flexible
- **Valuable**: Each story delivers player-visible value or essential game function
- **Estimable**: Scope is clear enough to estimate effort
- **Small**: Stories focused on single features/behaviors (no epic-sized stories)
- **Testable**: All acceptance criteria are verifiable through automated or manual testing
