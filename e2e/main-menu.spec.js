// @ts-check
import { test, expect } from '@playwright/test';

test.describe('Main Menu', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
  });

  test('main menu is visible on load', async ({ page }) => {
    const menu = page.locator('[data-testid="main-menu"]');
    await expect(menu).toBeVisible();
  });

  test('game title is displayed', async ({ page }) => {
    const title = page.locator('.game-title');
    await expect(title).toBeVisible();
    await expect(title).toHaveText('TETRIS');
  });

  test('game subtitle is displayed', async ({ page }) => {
    const subtitle = page.locator('.game-subtitle');
    await expect(subtitle).toBeVisible();
    await expect(subtitle).toHaveText('NEON EDITION');
  });

  test('START GAME button is visible and clickable', async ({ page }) => {
    const btn = page.locator('[data-testid="menu-start-btn"]');
    await expect(btn).toBeVisible();
    await expect(btn).toHaveText('START GAME');
    await expect(btn).toBeEnabled();
  });

  test('HIGH SCORES button is visible and clickable', async ({ page }) => {
    const btn = page.locator('[data-testid="menu-highscores-btn"]');
    await expect(btn).toBeVisible();
    await expect(btn).toHaveText('HIGH SCORES');
    await expect(btn).toBeEnabled();
  });

  test('SETTINGS button is visible and clickable', async ({ page }) => {
    const btn = page.locator('[data-testid="menu-settings-btn"]');
    await expect(btn).toBeVisible();
    await expect(btn).toHaveText('SETTINGS');
    await expect(btn).toBeEnabled();
  });

  test('CONTROLS button is visible and clickable', async ({ page }) => {
    const btn = page.locator('[data-testid="menu-controls-btn"]');
    await expect(btn).toBeVisible();
    await expect(btn).toHaveText('CONTROLS');
    await expect(btn).toBeEnabled();
  });

  test('game screen is hidden initially', async ({ page }) => {
    const gameScreen = page.locator('[data-testid="game-screen"]');
    await expect(gameScreen).toBeHidden();
  });

  test('settings screen is hidden initially', async ({ page }) => {
    const settings = page.locator('[data-testid="settings-screen"]');
    await expect(settings).toBeHidden();
  });

  test('high scores screen is hidden initially', async ({ page }) => {
    const scores = page.locator('[data-testid="highscores-screen"]');
    await expect(scores).toBeHidden();
  });

  test('all overlays are hidden initially', async ({ page }) => {
    await expect(page.locator('[data-testid="pause-overlay"]')).toBeHidden();
    await expect(page.locator('[data-testid="game-over-overlay"]')).toBeHidden();
    await expect(page.locator('[data-testid="controls-hint"]')).toBeHidden();
  });
});
