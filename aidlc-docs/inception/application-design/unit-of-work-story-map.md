# Unit of Work — Story Mapping

## Story Assignment by Unit

---

## Unit 1: Core Game Logic (16 stories)

| Story ID | Title | Priority |
|----------|-------|----------|
| US-1.1 | Piece Spawning | High |
| US-1.2 | Piece Movement | High |
| US-1.3 | Piece Rotation (SRS) | High |
| US-1.4 | Classic Rotation Mode | Medium |
| US-1.5 | Gravity and Piece Descent | High |
| US-1.6 | Soft Drop | High |
| US-1.7 | Hard Drop | High |
| US-1.8 | Line Clearing | High |
| US-1.9 | Lock Delay | High |
| US-1.10 | Game Over | High |
| US-2.1 | Hold Piece | High |
| US-2.3 | Next Piece Preview | High |
| US-2.4 | T-Spin Detection | Medium |
| US-2.5 | Back-to-Back Bonus | Medium |
| US-2.6 | Combo System | Medium |
| US-2.7 | Perfect Clear | Low |

**Logic covered**: Piece movement/rotation/spawning, collision detection, board operations, line clearing, T-Spin detection, all scoring calculations, level progression, gravity speed curve, lock delay, game state machine, hold system, 7-bag randomizer.

---

## Unit 2: UI and Rendering (13 stories)

| Story ID | Title | Priority |
|----------|-------|----------|
| US-2.2 | Ghost Piece (visual) | High |
| US-3.1 | Real-Time Score Display | High |
| US-3.2 | Level Progression (visual) | High |
| US-3.3 | Guideline Scoring Feedback | Medium |
| US-5.1 | Neon Cyberpunk Theme | High |
| US-5.2 | Line Clear Effects | High |
| US-5.3 | T-Spin and Combo Indicators | Medium |
| US-5.4 | Piece Lock and Drop Effects | Medium |
| US-5.5 | Level-Up Effects | Medium |
| US-8.1 | Main Menu | High |
| US-8.2 | Pause and Resume | High |
| US-8.3 | Progressive Disclosure — Controls Hint | Medium |
| US-8.4 | Progressive Disclosure — Advanced Discovery | Low |

**Note**: US-2.2 (Ghost Piece) logic is in Unit 1 (PieceService.getGhostPosition), but the visual rendering is Unit 2. US-3.1/3.2 scoring logic is Unit 1, display is Unit 2. US-8.5 (Game Over screen) is split: logic in Unit 1, UI in Unit 2.

---

## Unit 3: Input Controllers (5 stories)

| Story ID | Title | Priority |
|----------|-------|----------|
| US-4.1 | Keyboard Controls | High |
| US-4.2 | Customizable Key Bindings | Medium |
| US-4.3 | DAS/ARR Configuration | Medium |
| US-4.4 | Touch Controls | High |
| US-4.5 | Gamepad Support | Medium |

**Logic covered**: All input detection, gesture recognition, DAS/ARR timing, key binding management, gamepad polling, input action translation.

---

## Unit 4: Audio and Persistence (10 stories)

| Story ID | Title | Priority |
|----------|-------|----------|
| US-5.6 | Background Music | Medium |
| US-5.7 | Sound Effects | High |
| US-5.8 | Audio Mute and Volume Controls | High |
| US-6.1 | Automatic Score Saving | High |
| US-6.2 | High Score Leaderboard | High |
| US-6.3 | Score Export | Medium |
| US-6.4 | Score Import | Medium |
| US-7.1 | Settings Persistence | High |
| US-7.2 | Rotation System Toggle | Medium |
| US-7.3 | Visual Settings | Low |

**Note**: US-7.2 and US-7.3 are settings UI (Unit 2 renders the UI), but the persistence and application of settings belongs to Unit 4. US-8.5 (Game Over) name entry + score saving is split: UI in Unit 2, save logic in Unit 4.

---

## Cross-Unit Stories

Some stories span multiple units. Primary unit is listed above; cross-unit work noted here:

| Story | Primary Unit | Secondary Unit(s) | Split |
|-------|-------------|-------------------|-------|
| US-2.2 Ghost Piece | Unit 2 (visual) | Unit 1 (position calc) | Logic vs rendering |
| US-3.1 Score Display | Unit 2 (display) | Unit 1 (calculation) | Display vs logic |
| US-3.2 Level Progression | Unit 2 (visual effect) | Unit 1 (level calc) | Display vs logic |
| US-8.2 Pause/Resume | Unit 2 (overlay) | Unit 1 (state mgmt) | UI vs state |
| US-8.5 Game Over | Unit 2 (screen) | Unit 1 (detection), Unit 4 (save) | UI vs logic vs persistence |
| US-7.2 Rotation Toggle | Unit 4 (persistence) | Unit 2 (settings UI), Unit 1 (rotation logic) | Storage vs UI vs logic |

---

## Coverage Validation

**Total user stories**: 33  
**Stories assigned to Unit 1**: 16  
**Stories assigned to Unit 2**: 13  
**Stories assigned to Unit 3**: 5  
**Stories assigned to Unit 4**: 10  
**Total assignments**: 44 (some stories counted in multiple units due to cross-unit splits)  
**Unassigned stories**: 0 ✓

All 33 stories are covered. US-8.5 (Game Over and Replay) is covered across Units 1, 2, and 4.
