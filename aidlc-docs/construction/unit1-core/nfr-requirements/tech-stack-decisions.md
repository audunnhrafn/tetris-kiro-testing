# Tech Stack Decisions — Unit 1: Core Game Logic

---

## Runtime

| Category | Choice | Version | Rationale |
|----------|--------|---------|-----------|
| Language | JavaScript (ES2020+) | ES2020 | Requirements specify vanilla JS, no framework. ES2020 provides optional chaining, nullish coalescing, BigInt (if needed). |
| Module System | ES Modules | Native | Modern browsers support import/export natively. Clean dependency graph. |
| Target Runtime | Modern Browsers | Chrome 90+, Firefox 90+, Safari 15+, Edge 90+ | All support ES2020, ES modules, requestAnimationFrame |

---

## Testing

| Category | Choice | Version | Rationale |
|----------|--------|---------|-----------|
| Test Runner | Vitest | ^3.x (pin exact in lock file) | Fast, native ES module support, watch mode, Jest-compatible API. Lightweight. |
| PBT Framework | fast-check | ^4.x (pin exact in lock file) | PBT-09 requirement. Best JS PBT library. Custom generators, automatic shrinking, seed reproducibility. Integrates with Vitest. |
| Assertion Library | Vitest built-in (expect) | — | Included with Vitest, no additional dependency needed |

---

## Development Tools

| Category | Choice | Version | Rationale |
|----------|--------|---------|-----------|
| Package Manager | npm | Latest LTS | Standard, widely supported, generates package-lock.json for pinning |
| Bundler | None (dev) / esbuild (prod) | esbuild ^0.24 | No bundler needed for development (native ES modules). esbuild for optional production bundle (single file, tree-shaking). |
| Linter | ESLint | ^9.x | Code quality, catch common errors, enforce consistent style |
| Formatter | Prettier | ^3.x | Consistent code formatting |

---

## Dependency Management (SECURITY-10)

### Production Dependencies
- **None** — Unit 1 has zero production dependencies. All game logic is vanilla JavaScript.

### Development Dependencies
```json
{
  "devDependencies": {
    "vitest": "3.x.x",
    "fast-check": "4.x.x",
    "eslint": "9.x.x",
    "prettier": "3.x.x",
    "esbuild": "0.24.x"
  }
}
```

### Pinning Strategy
- All dependencies use exact versions in package.json (no ^ or ~)
- package-lock.json committed to version control
- npm audit run as part of build/test workflow

---

## Architecture Decisions

### Decision: No Build Step for Development
- **Context**: Vanilla JS with ES modules works natively in modern browsers
- **Decision**: Use native ES module imports during development (no bundler, no transpilation)
- **Rationale**: Faster dev loop, simpler debugging (source = runtime code), no build tool configuration
- **Trade-off**: Must use exact import paths with .js extensions

### Decision: Pure Functions for Services
- **Context**: Game services (PieceService, BoardService, ScoreService) need to be testable
- **Decision**: Services use pure functions where possible (input → output, no side effects)
- **Rationale**: PBT requires deterministic functions. Pure functions are trivial to test with generated inputs.
- **Trade-off**: GameEngine holds mutable state, services transform it on each call

### Decision: Static Data Tables
- **Context**: SRS kick tables, piece shapes, scoring values, gravity speeds are constants
- **Decision**: Store as frozen (Object.freeze) JavaScript data modules
- **Rationale**: Prevents accidental mutation, clear separation of data vs logic, easy to verify against published specs
- **Trade-off**: Slightly more files, but better organization

### Decision: No TypeScript
- **Context**: Requirements specify vanilla JavaScript
- **Decision**: Use JSDoc comments for type documentation (no .ts files, no compilation step)
- **Rationale**: User explicitly chose vanilla JS + DOM rendering. JSDoc provides IDE intellisense without build complexity.
- **Trade-off**: No compile-time type checking (mitigated by comprehensive tests including PBT)

---

## File Structure (Unit 1 scope)

```
tetris/
├── src/
│   ├── models/
│   │   ├── game-state.js
│   │   ├── piece.js
│   │   ├── score-record.js
│   │   └── settings.js
│   ├── services/
│   │   ├── game-engine.js
│   │   ├── piece-service.js
│   │   ├── board-service.js
│   │   └── score-service.js
│   ├── data/
│   │   ├── srs-kick-tables.js
│   │   ├── piece-shapes.js
│   │   ├── scoring-tables.js
│   │   └── gravity-table.js
│   └── constants.js
├── tests/
│   ├── unit/
│   │   ├── piece-service.test.js
│   │   ├── board-service.test.js
│   │   ├── score-service.test.js
│   │   └── game-engine.test.js
│   ├── property/
│   │   ├── piece-rotation.property.js
│   │   ├── board-operations.property.js
│   │   ├── scoring.property.js
│   │   ├── bag-randomizer.property.js
│   │   ├── game-state-machine.property.js
│   │   └── generators/
│   │       ├── piece-generator.js
│   │       ├── board-generator.js
│   │       └── action-generator.js
│   └── setup.js
├── package.json
├── vitest.config.js
├── .eslintrc.js
└── .prettierrc
```
