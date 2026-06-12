// @ts-check
import { test, expect } from '@playwright/test';

test.describe('Pause Menu', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    // Start game and dismiss controls hint
    await page.locator('[data-testid="menu-start-btn"]').click();
    await page.keyboard.press('Space');
    await page.waitForTimeout(300);
  });

  test('Escape key shows pause overlay', async ({ page }) => {
    await page.keyboard.press('Escape');

    const pauseOverlay = page.locator('[data-testid="pause-overlay"]');
    await expect(pauseOverlay).toBeVisible();
  });

  test('pause overlay shows PAUSED heading', async ({ page }) => {
    await page.keyboard.press('Escape');

    const heading = page.locator('[data-testid="pause-overlay"] h2');
    await expect(heading).toHaveText('PAUSED');
  });

  test('pause overlay has Resume button', async ({ page }) => {
    await page.keyboard.press('Escape');

    const btn = page.locator('[data-testid="pause-resume-btn"]');
    await expect(btn).toBeVisible();
    await expect(btn).toHaveText('RESUME');
  });

  test('pause overlay has Restart button', async ({ page }) => {
    await page.keyboard.press('Escape');

    const btn = page.locator('[data-testid="pause-restart-btn"]');
    await expect(btn).toBeVisible();
    await expect(btn).toHaveText('RESTART');
  });

  test('pause overlay has Quit button', async ({ page }) => {
    await page.keyboard.press('Escape');

    const btn = page.locator('[data-testid="pause-quit-btn"]');
    await expect(btn).toBeVisible();
    await expect(btn).toHaveText('QUIT TO MENU');
  });

  test('Resume button hides pause overlay', async ({ page }) => {
    await page.keyboard.press('Escape');
    await expect(page.locator('[data-testid="pause-overlay"]')).toBeVisible();

    await page.locator('[data-testid="pause-resume-btn"]').click();
    await expect(page.locator('[data-testid="pause-overlay"]')).toBeHidden();
  });

  test('Escape while paused resumes game', async ({ page }) => {
    await page.keyboard.press('Escape');
    await expect(page.locator('[data-testid="pause-overlay"]')).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(page.locator('[data-testid="pause-overlay"]')).toBeHidden();
  });

  test('Quit button returns to main menu', async ({ page }) => {
    await page.keyboard.press('Escape');
    await page.locator('[data-testid="pause-quit-btn"]').click();

    await expect(page.locator('[data-testid="main-menu"]')).toBeVisible();
    await expect(page.locator('[data-testid="game-screen"]')).toBeHidden();
    await expect(page.locator('[data-testid="pause-overlay"]')).toBeHidden();
  });

  test('Restart button starts a fresh game', async ({ page }) => {
    // Play a bit first
    await page.keyboard.press('Space'); // hard drop
    await page.waitForTimeout(100);

    // Pause and restart
    await page.keyboard.press('Escape');
    await page.locator('[data-testid="pause-restart-btn"]').click();
    await page.waitForTimeout(300);

    // Score should reset to 0 (or be very low since restart starts fresh)
    const scoreText = await page.locator('[data-testid="score-value"]').textContent();
    const score = parseInt(scoreText.replace(/,/g, ''));
    expect(score).toBe(0);
  });

  test('game does not progress while paused (score stays same)', async ({ page }) => {
    await page.keyboard.press('Escape');

    const scoreBefore = await page.locator('[data-testid="score-value"]').textContent();
    await page.waitForTimeout(500);
    const scoreAfter = await page.locator('[data-testid="score-value"]').textContent();

    expect(scoreBefore).toBe(scoreAfter);
  });
});
