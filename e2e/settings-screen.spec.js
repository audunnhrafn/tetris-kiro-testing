// @ts-check
import { test, expect } from '@playwright/test';

test.describe('Settings Screen', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
  });

  test('clicking SETTINGS shows settings screen', async ({ page }) => {
    await page.locator('[data-testid="menu-settings-btn"]').click();

    await expect(page.locator('[data-testid="settings-screen"]')).toBeVisible();
    await expect(page.locator('[data-testid="main-menu"]')).toBeHidden();
  });

  test('settings screen has title', async ({ page }) => {
    await page.locator('[data-testid="menu-settings-btn"]').click();

    const title = page.locator('#settings-screen .screen-title');
    await expect(title).toHaveText('SETTINGS');
  });

  test('rotation system dropdown is present with options', async ({ page }) => {
    await page.locator('[data-testid="menu-settings-btn"]').click();

    const select = page.locator('[data-testid="setting-rotation"]');
    await expect(select).toBeVisible();

    // Check default value
    await expect(select).toHaveValue('srs');

    // Check options exist
    const options = select.locator('option');
    expect(await options.count()).toBe(2);
  });

  test('DAS slider is present with correct range', async ({ page }) => {
    await page.locator('[data-testid="menu-settings-btn"]').click();

    const slider = page.locator('[data-testid="setting-das"]');
    await expect(slider).toBeVisible();
    await expect(slider).toHaveAttribute('min', '50');
    await expect(slider).toHaveAttribute('max', '300');
  });

  test('ARR slider is present with correct range', async ({ page }) => {
    await page.locator('[data-testid="menu-settings-btn"]').click();

    const slider = page.locator('[data-testid="setting-arr"]');
    await expect(slider).toBeVisible();
    await expect(slider).toHaveAttribute('min', '0');
    await expect(slider).toHaveAttribute('max', '100');
  });

  test('DAS display updates when slider changes', async ({ page }) => {
    await page.locator('[data-testid="menu-settings-btn"]').click();

    const slider = page.locator('[data-testid="setting-das"]');
    const display = page.locator('[data-testid="das-display"]');

    // Change DAS value
    await slider.fill('200');
    await slider.dispatchEvent('input');

    await expect(display).toHaveText('200');
  });

  test('ARR display updates when slider changes', async ({ page }) => {
    await page.locator('[data-testid="menu-settings-btn"]').click();

    const slider = page.locator('[data-testid="setting-arr"]');
    const display = page.locator('[data-testid="arr-display"]');

    await slider.fill('50');
    await slider.dispatchEvent('input');

    await expect(display).toHaveText('50');
  });

  test('volume sliders are present', async ({ page }) => {
    await page.locator('[data-testid="menu-settings-btn"]').click();

    await expect(page.locator('[data-testid="setting-master-vol"]')).toBeVisible();
    await expect(page.locator('[data-testid="setting-music-vol"]')).toBeVisible();
    await expect(page.locator('[data-testid="setting-sfx-vol"]')).toBeVisible();
  });

  test('ghost piece checkbox is present and checked by default', async ({ page }) => {
    await page.locator('[data-testid="menu-settings-btn"]').click();

    const ghost = page.locator('[data-testid="setting-ghost"]');
    await expect(ghost).toBeVisible();
    await expect(ghost).toBeChecked();
  });

  test('screen shake checkbox is present and checked by default', async ({ page }) => {
    await page.locator('[data-testid="menu-settings-btn"]').click();

    const shake = page.locator('[data-testid="setting-shake"]');
    await expect(shake).toBeVisible();
    await expect(shake).toBeChecked();
  });

  test('reduced motion checkbox is present and unchecked by default', async ({ page }) => {
    await page.locator('[data-testid="menu-settings-btn"]').click();

    const reducedMotion = page.locator('[data-testid="setting-reduced-motion"]');
    await expect(reducedMotion).toBeVisible();
    await expect(reducedMotion).not.toBeChecked();
  });

  test('BACK button returns to main menu', async ({ page }) => {
    await page.locator('[data-testid="menu-settings-btn"]').click();
    await page.locator('[data-testid="settings-back-btn"]').click();

    await expect(page.locator('[data-testid="main-menu"]')).toBeVisible();
    await expect(page.locator('[data-testid="settings-screen"]')).toBeHidden();
  });

  test('settings persist after going back and returning', async ({ page }) => {
    await page.locator('[data-testid="menu-settings-btn"]').click();

    // Change a setting
    await page.locator('[data-testid="setting-ghost"]').uncheck();

    // Go back
    await page.locator('[data-testid="settings-back-btn"]').click();

    // Return to settings
    await page.locator('[data-testid="menu-settings-btn"]').click();

    // Ghost should still be unchecked (saved to localStorage)
    await expect(page.locator('[data-testid="setting-ghost"]')).not.toBeChecked();
  });
});
