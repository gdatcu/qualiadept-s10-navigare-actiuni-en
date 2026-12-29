import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  const promo = page.getByTestId('close-promo-btn');
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
});

test('the main page has the correct title and header', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Task Tracker/);
  await expect(page.locator('#logo')).toHaveText('QA Task Tracker');
  await expect(page.locator('#network-status')).toHaveText('API Online');
});

test('a campaign link keeps its parameter', async ({ page }) => {
  await page.goto('/?utm_source=newsletter');
  await expect(page).toHaveURL(/utm_source=newsletter/);
  await expect(page).toHaveTitle('QA Task Tracker Pro');
});
