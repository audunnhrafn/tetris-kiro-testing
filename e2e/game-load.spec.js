// @ts-check
import { test, expect } from '@playwright/test';

test.describe('Game Loading', () => {
  test('page loads without errors', async ({ page }) => {
    const errors = [];
    page.on('pageerror', (err) => errors.push(err.message));

    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');

    expect(errors).toHaveLength(0);
  });

  test('page has correct title', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle('Modern Tetris');
  });

  test('app container is present', async ({ page }) => {
    await page.goto('/');
    const app = page.locator('[data-testid="app"]');
    await expect(app).toBeVisible();
  });

  test('no console errors on page load', async ({ page }) => {
    const consoleErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });

    await page.goto('/');
    await page.waitForTimeout(1000); // Wait for any async initialization

    expect(consoleErrors).toHaveLength(0);
  });

  test('CSS stylesheets are loaded', async ({ page }) => {
    await page.goto('/');
    const sheets = await page.evaluate(() => document.styleSheets.length);
    expect(sheets).toBeGreaterThanOrEqual(3); // main.css, animations.css, responsive.css
  });

  test('ES module script loads correctly', async ({ page }) => {
    await page.goto('/');
    const scriptModule = page.locator('script[type="module"]');
    await expect(scriptModule).toHaveAttribute('src', 'src/main.js');
  });
});
