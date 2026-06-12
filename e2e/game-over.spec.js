// @ts-check
import { test, expect } from '@playwright/test';

test.describe('Game Over', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    // Start game and dismiss controls hint
    await page.locator('[data-testid="menu-start-btn"]').click();
    await page.keyboard.press('Space');
    await page.waitForTimeout(200);
  });

  test('game over triggers when board fills up', async ({ page }) => {
    // Rapidly hard-drop pieces to fill the board and trigger game over
    // This is a brute force approach - keep dropping until game over appears
    for (let i = 0; i < 50; i++) {
      await page.keyboard.press('Space'); // hard drop
      await page.waitForTimeout(50);

      // Check if game over appeared
      const gameOver = page.locator('[data-testid="game-over-overlay"]');
      if (await gameOver.isVisible()) break;
    }

    // Wait for the game over animation delay (1500ms in code)
    await page.waitForTimeout(2000);

    const gameOverOverlay = page.locator('[data-testid="game-over-overlay"]');
    await expect(gameOverOverlay).toBeVisible();
  });

  test('game over shows GAME OVER heading', async ({ page }) => {
    // Fill the board
    for (let i = 0; i < 50; i++) {
      await page.keyboard.press('Space');
      await page.waitForTimeout(50);
      const gameOver = page.locator('[data-testid="game-over-overlay"]');
      if (await gameOver.isVisible()) break;
    }
    await page.waitForTimeout(2000);

    const heading = page.locator('[data-testid="game-over-overlay"] h2');
    await expect(heading).toHaveText('GAME OVER');
  });

  test('game over shows final score stats', async ({ page }) => {
    for (let i = 0; i < 50; i++) {
      await page.keyboard.press('Space');
      await page.waitForTimeout(50);
      const gameOver = page.locator('[data-testid="game-over-overlay"]');
      if (await gameOver.isVisible()) break;
    }
    await page.waitForTimeout(2000);

    await expect(page.locator('[data-testid="final-score"]')).toBeVisible();
    await expect(page.locator('[data-testid="final-level"]')).toBeVisible();
    await expect(page.locator('[data-testid="final-lines"]')).toBeVisible();
  });

  test('game over has PLAY AGAIN button', async ({ page }) => {
    for (let i = 0; i < 50; i++) {
      await page.keyboard.press('Space');
      await page.waitForTimeout(50);
      const gameOver = page.locator('[data-testid="game-over-overlay"]');
      if (await gameOver.isVisible()) break;
    }
    await page.waitForTimeout(2000);

    const btn = page.locator('[data-testid="play-again-btn"]');
    await expect(btn).toBeVisible();
    await expect(btn).toHaveText('PLAY AGAIN');
  });

  test('game over has MAIN MENU button', async ({ page }) => {
    for (let i = 0; i < 50; i++) {
      await page.keyboard.press('Space');
      await page.waitForTimeout(50);
      const gameOver = page.locator('[data-testid="game-over-overlay"]');
      if (await gameOver.isVisible()) break;
    }
    await page.waitForTimeout(2000);

    const btn = page.locator('[data-testid="return-menu-btn"]');
    await expect(btn).toBeVisible();
    await expect(btn).toHaveText('MAIN MENU');
  });

  test('PLAY AGAIN starts a new game', async ({ page }) => {
    for (let i = 0; i < 50; i++) {
      await page.keyboard.press('Space');
      await page.waitForTimeout(50);
      const gameOver = page.locator('[data-testid="game-over-overlay"]');
      if (await gameOver.isVisible()) break;
    }
    await page.waitForTimeout(2000);

    await page.locator('[data-testid="play-again-btn"]').click();
    await page.waitForTimeout(300);

    // Game over should be hidden, game screen should be visible
    await expect(page.locator('[data-testid="game-over-overlay"]')).toBeHidden();
    await expect(page.locator('[data-testid="game-screen"]')).toBeVisible();
  });

  test('MAIN MENU returns to menu', async ({ page }) => {
    for (let i = 0; i < 50; i++) {
      await page.keyboard.press('Space');
      await page.waitForTimeout(50);
      const gameOver = page.locator('[data-testid="game-over-overlay"]');
      if (await gameOver.isVisible()) break;
    }
    await page.waitForTimeout(2000);

    await page.locator('[data-testid="return-menu-btn"]').click();

    await expect(page.locator('[data-testid="main-menu"]')).toBeVisible();
    await expect(page.locator('[data-testid="game-over-overlay"]')).toBeHidden();
  });

  test('final score is greater than 0 after playing', async ({ page }) => {
    for (let i = 0; i < 50; i++) {
      await page.keyboard.press('Space');
      await page.waitForTimeout(50);
      const gameOver = page.locator('[data-testid="game-over-overlay"]');
      if (await gameOver.isVisible()) break;
    }
    await page.waitForTimeout(2000);

    const scoreText = await page.locator('[data-testid="final-score"]').textContent();
    const score = parseInt(scoreText.replace(/,/g, ''));
    expect(score).toBeGreaterThan(0);
  });
});
