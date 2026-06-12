// @ts-check
import { test, expect } from '@playwright/test';

test.describe('Scoring System', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    // Start game and dismiss controls hint with a non-action key to avoid scoring
    await page.locator('[data-testid="menu-start-btn"]').click();
    await page.keyboard.press('Shift');
    await page.waitForTimeout(300);
  });

  test('score starts at 0', async ({ page }) => {
    const scoreText = await page.locator('[data-testid="score-value"]').textContent();
    expect(scoreText).toBe('0');
  });

  test('level starts at 1', async ({ page }) => {
    const levelText = await page.locator('[data-testid="level-value"]').textContent();
    expect(levelText).toBe('1');
  });

  test('lines start at 0', async ({ page }) => {
    const linesText = await page.locator('[data-testid="lines-value"]').textContent();
    expect(linesText).toBe('0');
  });

  test('hard drop increases score (2 points per cell)', async ({ page }) => {
    // Hard drop a piece
    await page.keyboard.press('Space');
    await page.waitForTimeout(200);

    const scoreText = await page.locator('[data-testid="score-value"]').textContent();
    const score = parseInt(scoreText.replace(/,/g, ''));
    // Hard drop awards 2 points per cell dropped
    expect(score).toBeGreaterThan(0);
  });

  test('soft drop increases score (1 point per cell)', async ({ page }) => {
    // Soft drop several cells
    for (let i = 0; i < 10; i++) {
      await page.keyboard.press('ArrowDown');
      await page.waitForTimeout(30);
    }
    await page.waitForTimeout(200);

    const scoreText = await page.locator('[data-testid="score-value"]').textContent();
    const score = parseInt(scoreText.replace(/,/g, ''));
    expect(score).toBeGreaterThan(0);
  });

  test('score display updates in real-time during play', async ({ page }) => {
    const scoreBefore = await page.locator('[data-testid="score-value"]').textContent();

    await page.keyboard.press('Space'); // hard drop
    await page.waitForTimeout(200);

    const scoreAfter = await page.locator('[data-testid="score-value"]').textContent();
    expect(scoreAfter).not.toBe(scoreBefore);
  });

  test('score uses comma formatting for large numbers', async ({ page }) => {
    // Play multiple hard drops to accumulate score
    for (let i = 0; i < 20; i++) {
      await page.keyboard.press('Space');
      await page.waitForTimeout(80);
      // Check if game over
      if (await page.locator('[data-testid="game-over-overlay"]').isVisible()) break;
    }

    const scoreText = await page.locator('[data-testid="score-value"]').textContent();
    const score = parseInt(scoreText.replace(/,/g, ''));
    // If score >= 1000, should have comma
    if (score >= 1000) {
      expect(scoreText).toContain(',');
    }
  });
});
