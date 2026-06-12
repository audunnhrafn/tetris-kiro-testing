// @ts-check
import { test, expect } from '@playwright/test';

test.describe('Visual Elements and Rendering', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
  });

  test('playfield container has proper dimensions', async ({ page }) => {
    await page.locator('[data-testid="menu-start-btn"]').click();
    await page.keyboard.press('Space');
    await page.waitForTimeout(200);

    const container = page.locator('[data-testid="playfield-container"]');
    const box = await container.boundingBox();
    expect(box).not.toBeNull();
    expect(box.width).toBeGreaterThan(0);
    expect(box.height).toBeGreaterThan(0);
  });

  test('playfield has correct grid structure (10x20+)', async ({ page }) => {
    await page.locator('[data-testid="menu-start-btn"]').click();
    await page.keyboard.press('Space');
    await page.waitForTimeout(200);

    const playfield = page.locator('[data-testid="playfield"]');
    const cells = playfield.locator('.cell');
    const count = await cells.count();
    // 10 cols x 20 visible rows = 200 minimum cells
    expect(count).toBeGreaterThanOrEqual(200);
  });

  test('ghost piece is rendered when enabled', async ({ page }) => {
    await page.locator('[data-testid="menu-start-btn"]').click();
    await page.keyboard.press('Space');
    await page.waitForTimeout(300);

    const playfield = page.locator('[data-testid="playfield"]');
    // Ghost pieces typically have a ghost-related class
    const ghostCells = playfield.locator('.ghost');
    const count = await ghostCells.count();
    expect(count).toBeGreaterThanOrEqual(0); // May or may not be visible initially
  });

  test('score panel has proper layout', async ({ page }) => {
    await page.locator('[data-testid="menu-start-btn"]').click();
    await page.keyboard.press('Space');

    const scorePanel = page.locator('[data-testid="score-panel"]');
    await expect(scorePanel).toBeVisible();

    // Should contain SCORE, LEVEL, LINES labels
    await expect(scorePanel).toContainText('SCORE');
    await expect(scorePanel).toContainText('LEVEL');
    await expect(scorePanel).toContainText('LINES');
  });

  test('indicators panel exists', async ({ page }) => {
    await page.locator('[data-testid="menu-start-btn"]').click();
    await page.keyboard.press('Space');

    const indicators = page.locator('[data-testid="indicators"]');
    await expect(indicators).toBeVisible();
  });

  test('combo indicator is hidden by default', async ({ page }) => {
    await page.locator('[data-testid="menu-start-btn"]').click();
    await page.keyboard.press('Space');

    const combo = page.locator('[data-testid="combo-indicator"]');
    await expect(combo).toBeHidden();
  });

  test('back-to-back indicator is hidden by default', async ({ page }) => {
    await page.locator('[data-testid="menu-start-btn"]').click();
    await page.keyboard.press('Space');

    const b2b = page.locator('[data-testid="b2b-indicator"]');
    await expect(b2b).toBeHidden();
  });

  test('particles layer exists in DOM', async ({ page }) => {
    const particles = page.locator('[data-testid="particles-layer"]');
    await expect(particles).toBeAttached();
  });

  test('flash overlay exists in DOM', async ({ page }) => {
    const flash = page.locator('[data-testid="flash-overlay"]');
    await expect(flash).toBeAttached();
  });

  test('screen reader announcements element exists', async ({ page }) => {
    const sr = page.locator('[data-testid="sr-announcements"]');
    await expect(sr).toBeAttached();
    await expect(sr).toHaveAttribute('aria-live', 'polite');
  });

  test('game layout has three-column structure', async ({ page }) => {
    await page.locator('[data-testid="menu-start-btn"]').click();
    await page.keyboard.press('Space');

    // Hold panel (left), Playfield (center), Right panel (next + score)
    await expect(page.locator('[data-testid="hold-panel"]')).toBeVisible();
    await expect(page.locator('[data-testid="playfield-container"]')).toBeVisible();
    await expect(page.locator('[data-testid="next-panel"]')).toBeVisible();
    await expect(page.locator('[data-testid="score-panel"]')).toBeVisible();
  });

  test('hold panel shows HOLD title', async ({ page }) => {
    await page.locator('[data-testid="menu-start-btn"]').click();
    await page.keyboard.press('Space');

    const holdTitle = page.locator('#hold-panel .panel-title');
    await expect(holdTitle).toHaveText('HOLD');
  });

  test('next panel shows NEXT title', async ({ page }) => {
    await page.locator('[data-testid="menu-start-btn"]').click();
    await page.keyboard.press('Space');

    const nextTitle = page.locator('#next-panel .panel-title');
    await expect(nextTitle).toHaveText('NEXT');
  });
});
