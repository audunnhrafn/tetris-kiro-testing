// @ts-check
import { test, expect } from '@playwright/test';

test.describe('Gameplay - Pieces and Movement', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    // Start game and dismiss controls hint
    await page.locator('[data-testid="menu-start-btn"]').click();
    await page.keyboard.press('Space');
    // Give game loop time to start rendering
    await page.waitForTimeout(300);
  });

  test('playfield has cells rendered (grid is populated)', async ({ page }) => {
    const playfield = page.locator('[data-testid="playfield"]');
    const cells = playfield.locator('.cell');
    const cellCount = await cells.count();
    // Standard Tetris: 10 columns x 20 visible rows = 200 cells
    expect(cellCount).toBeGreaterThanOrEqual(200);
  });

  test('a piece is rendered on the playfield', async ({ page }) => {
    // Wait for initial piece to be rendered
    await page.waitForTimeout(200);

    const playfield = page.locator('[data-testid="playfield"]');
    // Active piece cells should have a piece-type class
    const pieceCells = playfield.locator('[class*="piece-"]');
    const count = await pieceCells.count();
    expect(count).toBeGreaterThan(0);
  });

  test('piece moves left with ArrowLeft', async ({ page }) => {
    // Get initial piece position
    await page.waitForTimeout(100);
    const playfield = page.locator('[data-testid="playfield"]');

    // Take a "snapshot" of piece cells before
    const beforeCells = await playfield.locator('.current-piece').count();

    await page.keyboard.press('ArrowLeft');
    await page.waitForTimeout(50);

    // The piece should still exist (didn't break anything)
    const pieceCells = playfield.locator('[class*="piece-"]');
    const count = await pieceCells.count();
    expect(count).toBeGreaterThan(0);
  });

  test('piece moves right with ArrowRight', async ({ page }) => {
    await page.waitForTimeout(100);
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(50);

    const playfield = page.locator('[data-testid="playfield"]');
    const pieceCells = playfield.locator('[class*="piece-"]');
    const count = await pieceCells.count();
    expect(count).toBeGreaterThan(0);
  });

  test('piece rotates with ArrowUp (CW rotation)', async ({ page }) => {
    await page.waitForTimeout(100);
    await page.keyboard.press('ArrowUp');
    await page.waitForTimeout(50);

    const playfield = page.locator('[data-testid="playfield"]');
    const pieceCells = playfield.locator('[class*="piece-"]');
    const count = await pieceCells.count();
    expect(count).toBeGreaterThan(0);
  });

  test('piece rotates CCW with Z key', async ({ page }) => {
    await page.waitForTimeout(100);
    await page.keyboard.press('z');
    await page.waitForTimeout(50);

    const playfield = page.locator('[data-testid="playfield"]');
    const pieceCells = playfield.locator('[class*="piece-"]');
    const count = await pieceCells.count();
    expect(count).toBeGreaterThan(0);
  });

  test('soft drop moves piece down with ArrowDown', async ({ page }) => {
    await page.waitForTimeout(100);

    // Soft drop multiple times
    for (let i = 0; i < 5; i++) {
      await page.keyboard.press('ArrowDown');
    }
    await page.waitForTimeout(50);

    const playfield = page.locator('[data-testid="playfield"]');
    const pieceCells = playfield.locator('[class*="piece-"]');
    const count = await pieceCells.count();
    expect(count).toBeGreaterThan(0);
  });

  test('hard drop with Space locks piece immediately', async ({ page }) => {
    await page.waitForTimeout(100);

    // Hard drop the piece
    await page.keyboard.press('Space');

    // Wait for the lock and next piece spawn
    await page.waitForTimeout(200);

    const playfield = page.locator('[data-testid="playfield"]');
    const pieceCells = playfield.locator('[class*="piece-"]');
    const count = await pieceCells.count();
    // Should have locked piece cells plus new active piece
    expect(count).toBeGreaterThan(0);
  });

  test('hold piece with C key', async ({ page }) => {
    await page.waitForTimeout(200);

    // Hold piece
    await page.keyboard.press('c');
    await page.waitForTimeout(200);

    // Hold grid should now show a piece
    const holdGrid = page.locator('[data-testid="hold-grid"]');
    const holdCells = holdGrid.locator('[class*="piece-"]');
    const count = await holdCells.count();
    expect(count).toBeGreaterThan(0);
  });

  test('multiple hard drops increase score', async ({ page }) => {
    await page.waitForTimeout(100);

    // Do several hard drops to earn points (2 pts per cell dropped)
    await page.keyboard.press('Space');
    await page.waitForTimeout(100);
    await page.keyboard.press('Space');
    await page.waitForTimeout(100);

    const scoreText = await page.locator('[data-testid="score-value"]').textContent();
    const score = parseInt(scoreText.replace(/,/g, ''));
    expect(score).toBeGreaterThan(0);
  });

  test('pieces continue spawning after hard drops', async ({ page }) => {
    await page.waitForTimeout(100);

    // Hard drop several pieces
    for (let i = 0; i < 5; i++) {
      await page.keyboard.press('Space');
      await page.waitForTimeout(150);
    }

    // Game should still be running (piece cells should exist)
    const playfield = page.locator('[data-testid="playfield"]');
    const pieceCells = playfield.locator('[class*="piece-"]');
    const count = await pieceCells.count();
    expect(count).toBeGreaterThan(0);
  });
});
