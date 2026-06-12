# Requirements Verification Questions

Please answer the following questions to help clarify the requirements for your modern Tetris game. Fill in your choice after each [Answer]: tag.

---

## Question 1
What modern Tetris movement and rotation system should be implemented?

A) Super Rotation System (SRS) — the standard used in official Tetris games since ~2001 (wall kicks, floor kicks)
B) Classic rotation — simpler rotation without wall kicks
C) Both — SRS by default with option to switch to classic
X) Other (please describe after [Answer]: tag below)

[Answer]: 

---

## Question 2
Which modern Tetris features are most important to you? (Choose the set that best matches)

A) Full modern feature set: Hold piece, Next piece preview (3-6 pieces), Ghost piece, T-spin detection, Back-to-back bonus, Combo system, Hard drop, Soft drop, Lock delay
B) Core modern features: Hold piece, Next piece preview (3 pieces), Ghost piece, Hard drop, Soft drop, Lock delay
C) Minimal modern: Next piece preview (1 piece), Hard drop, Soft drop
X) Other (please describe after [Answer]: tag below)

[Answer]: 

---

## Question 3
What scoring system should be used?

A) Guideline scoring — official Tetris scoring (points for singles/doubles/triples/tetris, T-spins, combos, back-to-back, soft/hard drop points)
B) Simplified scoring — points based on lines cleared and level only
C) Custom competitive scoring — with separate scoring for different clear types displayed in real-time
X) Other (please describe after [Answer]: tag below)

[Answer]: 

---

## Question 4
What game modes should be available?

A) Marathon only (endless with increasing speed/levels)
B) Marathon + Sprint (40-line clear race) + Ultra (time-limited high score)
C) Marathon + Sprint + Ultra + Versus AI
X) Other (please describe after [Answer]: tag below)

[Answer]: 

---

## Question 5
How should high scores be stored?

A) Local storage only (browser localStorage, per-device)
B) Local storage with export/import capability (share scores)
C) Backend server with online leaderboard (requires server setup)
X) Other (please describe after [Answer]: tag below)

[Answer]: 

---

## Question 6
What kind of animations and visual effects do you want?

A) Full effects: Line clear particle explosions, T-spin flash, combo counter animations, level-up effects, screen shake on Tetris clears, smooth piece locking animations
B) Moderate effects: Line clear animations, combo text pop-ups, smooth piece movement, level-up notification
C) Minimal effects: Line clear fade/flash, basic piece drop animation
X) Other (please describe after [Answer]: tag below)

[Answer]: 

---

## Question 7
What visual style/theme should the game have?

A) Modern neon/cyberpunk aesthetic (glowing pieces, dark background, neon grid lines)
B) Clean minimalist design (solid colors, white/light background, simple grid)
C) Classic retro style with modern touches (pixel-inspired but smooth, classic Tetris colors)
D) Customizable themes (let the player pick from multiple themes)
X) Other (please describe after [Answer]: tag below)

[Answer]: 

---

## Question 8
Should the game include audio/music?

A) Yes — background music + sound effects (piece rotation, drop, line clear, game over, level up)
B) Sound effects only (no background music)
C) No audio (visual only)
X) Other (please describe after [Answer]: tag below)

[Answer]: 

---

## Question 9
What input methods should be supported?

A) Keyboard only (arrow keys + customizable key bindings)
B) Keyboard + touch/swipe controls (mobile-friendly)
C) Keyboard + gamepad/controller support
D) All of the above (keyboard + touch + gamepad)
X) Other (please describe after [Answer]: tag below)

[Answer]: 

---

## Question 10
What technology approach do you prefer for the browser implementation?

A) Vanilla JavaScript + HTML5 Canvas (no frameworks, lightweight)
B) Vanilla JavaScript + DOM-based rendering (CSS animations for effects)
C) A lightweight game library (e.g., Phaser, PixiJS) for rendering and effects
X) Other (please describe after [Answer]: tag below)

[Answer]: 

---

## Question 11: Security Extensions
Should security extension rules be enforced for this project?

A) Yes — enforce all SECURITY rules as blocking constraints (recommended for production-grade applications)
B) No — skip all SECURITY rules (suitable for PoCs, prototypes, and experimental projects)
X) Other (please describe after [Answer]: tag below)

[Answer]: 

---

## Question 12: Property-Based Testing Extension
Should property-based testing (PBT) rules be enforced for this project?

A) Yes — enforce all PBT rules as blocking constraints (recommended for projects with business logic, data transformations, serialization, or stateful components)
B) Partial — enforce PBT rules only for pure functions and serialization round-trips (suitable for projects with limited algorithmic complexity)
C) No — skip all PBT rules (suitable for simple CRUD applications, UI-only projects, or thin integration layers with no significant business logic)
X) Other (please describe after [Answer]: tag below)

[Answer]: 

---
