// @ts-check
import { test, expect } from '@playwright/test';

test.describe('Starting a Game', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
  });

  test('clicking START GAME shows game screen', async ({ page }) => {
    await page.locator('[data-testid="menu-start-btn"]').click();

    const gameScreen = page.locator('[data-testid="game-screen"]');
    await expect(gameScreen).toBeVisible();

    const mainMenu = page.locator('[data-testid="main-menu"]');
    await expect(mainMenu).toBeHidden();
  });

  test('controls hint appears on first game start', async ({ page }) => {
    await page.locator('[data-testid="menu-start-btn"]').click();

    const controlsHint = page.locator('[data-testid="controls-hint"]');
    await expect(controlsHint).toBeVisible();
  });

  test('controls hint shows keyboard mappings', async ({ page }) => {
    await page.locator('[data-testid="menu-start-btn"]').click();

    const content = page.locator('[data-testid="controls-content"]');
    await expect(content).toContainText('Move');
    await expect(content).toContainText('Rotate');
    await expect(content).toContainText('Soft Drop');
    await expect(content).toContainText('Hard Drop');
    await expect(content).toContainText('Hold');
    await expect(content).toContainText('Pause');
  });

  test('controls hint dismissed by keypress', async ({ page }) => {
    await page.locator('[data-testid="menu-start-btn"]').click();

    const controlsHint = page.locator('[data-testid="controls-hint"]');
    await expect(controlsHint).toBeVisible();

    await page.keyboard.press('Space');
    await expect(controlsHint).toBeHidden();
  });

  test('playfield is visible after starting game', async ({ page }) => {
    await page.locator('[data-testid="menu-start-btn"]').click();
    await page.keyboard.press('Space'); // Dismiss controls hint

    const playfield = page.locator('[data-testid="playfield"]');
    await expect(playfield).toBeVisible();
  });

  test('score panel shows initial values', async ({ page }) => {
    await page.locator('[data-testid="menu-start-btn"]').click();
    // Use a non-action key to dismiss controls hint to avoid triggering hard drop
    await page.keyboard.press('Shift');
    await page.waitForTimeout(100);

    await expect(page.locator('[data-testid="score-value"]')).toHaveText('0');
    await expect(page.locator('[data-testid="level-value"]')).toHaveText('1');
    await expect(page.locator('[data-testid="lines-value"]')).toHaveText('0');
  });

  test('next piece panel is visible', async ({ page }) => {
    await page.locator('[data-testid="menu-start-btn"]').click();
    await page.keyboard.press('Space');

    const nextPanel = page.locator('[data-testid="next-panel"]');
    await expect(nextPanel).toBeVisible();
  });

  test('hold panel is visible', async ({ page }) => {
    await page.locator('[data-testid="menu-start-btn"]').click();
    await page.keyboard.press('Space');

    const holdPanel = page.locator('[data-testid="hold-panel"]');
    await expect(holdPanel).toBeVisible();
  });

  test('next queue shows upcoming pieces', async ({ page }) => {
    await page.locator('[data-testid="menu-start-btn"]').click();
    await page.keyboard.press('Space');

    // Wait for game loop to render
    await page.waitForTimeout(200);

    const nextQueue = page.locator('[data-testid="next-queue"]');
    const miniGrids = nextQueue.locator('.mini-grid');
    // Should show multiple upcoming pieces (up to 5 based on NEXT_PREVIEW_COUNT)
    const count = await miniGrids.count();
    expect(count).toBeGreaterThan(0);
  });
});
