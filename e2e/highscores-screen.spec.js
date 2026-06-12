// @ts-check
import { test, expect } from '@playwright/test';

test.describe('High Scores Screen', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
  });

  test('clicking HIGH SCORES shows high scores screen', async ({ page }) => {
    await page.locator('[data-testid="menu-highscores-btn"]').click();

    await expect(page.locator('[data-testid="highscores-screen"]')).toBeVisible();
    await expect(page.locator('[data-testid="main-menu"]')).toBeHidden();
  });

  test('high scores screen has title', async ({ page }) => {
    await page.locator('[data-testid="menu-highscores-btn"]').click();

    const title = page.locator('#highscores-screen .screen-title');
    await expect(title).toHaveText('HIGH SCORES');
  });

  test('high scores table is present with headers', async ({ page }) => {
    await page.locator('[data-testid="menu-highscores-btn"]').click();

    const table = page.locator('[data-testid="highscore-table"]');
    await expect(table).toBeVisible();

    // Check table headers
    const headers = table.locator('thead th');
    const headerTexts = await headers.allTextContents();
    expect(headerTexts).toContain('#');
    expect(headerTexts).toContain('Name');
    expect(headerTexts).toContain('Score');
    expect(headerTexts).toContain('Level');
    expect(headerTexts).toContain('Lines');
    expect(headerTexts).toContain('Date');
  });

  test('EXPORT button is present', async ({ page }) => {
    await page.locator('[data-testid="menu-highscores-btn"]').click();

    const btn = page.locator('[data-testid="export-scores-btn"]');
    await expect(btn).toBeVisible();
    await expect(btn).toHaveText('EXPORT');
  });

  test('IMPORT button is present', async ({ page }) => {
    await page.locator('[data-testid="menu-highscores-btn"]').click();

    const btn = page.locator('[data-testid="import-scores-btn"]');
    await expect(btn).toBeVisible();
    await expect(btn).toHaveText('IMPORT');
  });

  test('CLEAR button is present', async ({ page }) => {
    await page.locator('[data-testid="menu-highscores-btn"]').click();

    const btn = page.locator('[data-testid="clear-scores-btn"]');
    await expect(btn).toBeVisible();
    await expect(btn).toHaveText('CLEAR');
  });

  test('BACK button returns to main menu', async ({ page }) => {
    await page.locator('[data-testid="menu-highscores-btn"]').click();
    await page.locator('[data-testid="scores-back-btn"]').click();

    await expect(page.locator('[data-testid="main-menu"]')).toBeVisible();
    await expect(page.locator('[data-testid="highscores-screen"]')).toBeHidden();
  });

  test('high scores table body starts empty (no previous scores)', async ({ page }) => {
    // Clear any previous data
    await page.evaluate(() => localStorage.clear());
    await page.reload();

    await page.locator('[data-testid="menu-highscores-btn"]').click();

    const tbody = page.locator('[data-testid="highscore-tbody"]');
    const rows = tbody.locator('tr');
    expect(await rows.count()).toBe(0);
  });
});
