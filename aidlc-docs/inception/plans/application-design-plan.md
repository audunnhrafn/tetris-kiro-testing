# Application Design Plan — Modern Tetris Browser Game

## Overview
This plan identifies the main functional components, their interfaces, service layer orchestration, and dependency relationships for the Tetris game.

---

## Design Questions

### Question 1
How should the game modules be organized in the file system?

A) Flat structure — all modules in a single `src/` directory (e.g., `src/game.js`, `src/renderer.js`, `src/input.js`)
B) Feature-grouped — modules organized by feature domain (e.g., `src/core/`, `src/rendering/`, `src/input/`, `src/audio/`)
C) Layer-based — organized by architectural layer (e.g., `src/models/`, `src/services/`, `src/views/`, `src/controllers/`)
X) Other (please describe after [Answer]: tag below)

[Answer]: c

---

### Question 2
What communication pattern should components use?

A) Event-driven — components communicate via a central event bus (publish/subscribe). Loose coupling, components don't directly reference each other.
B) Direct method calls — components hold references and call methods directly. Simple, explicit, easy to trace.
C) Hybrid — event bus for cross-cutting concerns (score updates, level changes, audio triggers) and direct calls for core game loop (engine → renderer).
X) Other (please describe after [Answer]: tag below)

[Answer]: b

---

### Question 3
How should the game loop be structured?

A) requestAnimationFrame-based with fixed timestep game logic (deterministic physics at 60 ticks/sec, render at display refresh rate)
B) requestAnimationFrame-based with variable timestep (delta-time based, simpler but less deterministic)
C) setInterval for game logic + requestAnimationFrame for rendering (separated concerns but potentially less smooth)
X) Other (please describe after [Answer]: tag below)

[Answer]: a

---

## Design Execution Steps

After questions are answered:

- [x] Step 1: Define core components and their responsibilities
- [x] Step 2: Define component method signatures and interfaces
- [x] Step 3: Define service layer and orchestration patterns
- [x] Step 4: Map component dependencies and data flow
- [x] Step 5: Create consolidated application design document
- [x] Step 6: Validate design completeness against requirements and stories
