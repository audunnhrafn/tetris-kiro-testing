# Tech Stack Decisions — Unit 2: UI and Rendering

## Technology
- DOM-based rendering (CSS Grid for playfield)
- CSS Custom Properties for theming
- CSS Keyframe animations for effects
- CSS Transitions for smooth state changes
- JavaScript for DOM manipulation and animation triggers
- No CSS preprocessors (plain CSS)

## Performance Strategy
- Dirty tracking: only update DOM cells that changed
- RequestAnimationFrame for render loop (separate from logic tick)
- CSS containment (`contain: layout style paint`) on playfield
- Hardware-accelerated animations (transform, opacity only)
- Particle elements recycled from pool (not created/destroyed per animation)

## Accessibility
- Semantic HTML structure
- ARIA labels on interactive elements
- prefers-reduced-motion media query respected
- High contrast via neon-on-dark (inherently high contrast)
- Focus indicators on all interactive elements
- Screen reader announcements via aria-live regions

## Files
- `css/main.css` — Base styles, grid, theme variables, layout
- `css/animations.css` — All keyframe animations, particle styles
- `css/responsive.css` — Media queries for mobile/tablet
- `src/views/game-renderer.js` — Playfield rendering
- `src/views/ui-renderer.js` — UI panels, screens, menus
- `src/services/animation-service.js` — Animation trigger logic
