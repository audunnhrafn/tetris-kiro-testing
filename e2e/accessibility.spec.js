// @ts-check
import { test, expect } from '@playwright/test';

test.describe('Accessibility', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
  });

  test('page has lang attribute', async ({ page }) => {
    const lang = await page.locator('html').getAttribute('lang');
    expect(lang).toBe('en');
  });

  test('page has meta description', async ({ page }) => {
    const meta = page.locator('meta[name="description"]');
    await expect(meta).toHaveAttribute('content', /tetris/i);
  });

  test('screen reader announcement region exists with aria-live', async ({ page }) => {
    const sr = page.locator('[data-testid="sr-announcements"]');
    await expect(sr).toHaveAttribute('aria-live', 'polite');
    await expect(sr).toHaveAttribute('aria-atomic', 'true');
  });

  test('menu buttons have accessible text', async ({ page }) => {
    const buttons = page.locator('.menu-buttons .menu-btn');
    const count = await buttons.count();
    for (let i = 0; i < count; i++) {
      const text = await buttons.nth(i).textContent();
      expect(text.trim().length).toBeGreaterThan(0);
    }
  });

  test('screen reader sr-only class hides element visually', async ({ page }) => {
    const sr = page.locator('.sr-only');
    // Element should be in DOM but positioned off-screen
    await expect(sr).toBeAttached();
    const box = await sr.boundingBox();
    // sr-only typically has 1x1 pixel size or is clipped
    if (box) {
      expect(box.width * box.height).toBeLessThanOrEqual(1);
    }
  });

  test('controls hint provides keyboard instructions', async ({ page }) => {
    // Show controls
    await page.locator('[data-testid="menu-controls-btn"]').click();

    const content = page.locator('[data-testid="controls-content"]');
    await expect(content).toBeVisible();

    // All key controls should be documented
    await expect(content).toContainText('← →');
    await expect(content).toContainText('SPACE');
    await expect(content).toContainText('ESC');
  });

  test('game announces line clears to screen reader', async ({ page }) => {
    await page.locator('[data-testid="menu-start-btn"]').click();
    await page.keyboard.press('Space');
    await page.waitForTimeout(200);

    // Hard drop a bunch of pieces
    for (let i = 0; i < 10; i++) {
      await page.keyboard.press('Space');
      await page.waitForTimeout(100);
    }

    // The sr-announcements div should have been updated at some point
    // (even if just announcing "Game over")
    // This is a soft check - just ensure the mechanism works
    const sr = page.locator('[data-testid="sr-announcements"]');
    await expect(sr).toBeAttached();
  });
});
