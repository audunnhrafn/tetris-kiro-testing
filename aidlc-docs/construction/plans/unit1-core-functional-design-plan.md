# Functional Design Plan — Unit 1: Core Game Logic

## Context
Unit 1 covers all game logic: models, game engine, piece service, board service, and score service. The business rules are well-defined by the Tetris Guideline specification and requirements document — no clarification questions needed.

## Execution Steps

- [x] Step 1: Define domain entities (GameState, Piece, board matrix)
- [x] Step 2: Define business logic model (game loop, piece lifecycle, line clearing flow)
- [x] Step 3: Define business rules (SRS kick tables, scoring formulas, gravity curve, lock delay, 7-bag, T-Spin detection)
- [x] Step 4: Identify PBT-testable properties (per PBT-01)
- [x] Step 5: Validate completeness against Unit 1 stories

## Rationale for No Questions
All Unit 1 business logic is defined by:
- Tetris Guideline specification (SRS, scoring, gravity, 7-bag)
- Requirements document FR-01 through FR-08
- User stories US-1.1 through US-2.7
- Application design component-methods.md

No ambiguity exists in the game rules — they are industry-standard.
