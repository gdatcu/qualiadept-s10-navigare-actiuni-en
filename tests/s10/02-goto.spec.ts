import { test, expect } from '@playwright/test';

test.describe('Relative navigation on Task Tracker', () => {
  test.beforeEach(async ({ page }) => {
    const promo = page.getByTestId('close-promo-btn');
    await page.addLocatorHandler(promo, async (button) => {
      await button.click();
    });
  });

  test('goto("/") opens the main page', async ({ page, baseURL }) => {
    await page.goto('/');
    await expect(page).toHaveURL(`${baseURL}/`);
    await expect(page).toHaveTitle('QA Task Tracker Pro');
  });

  test('the parameters in the address are preserved', async ({ page }) => {
    await page.goto('/?sursa=curs&sesiune=10');
    await expect(page).toHaveURL(/\?sursa=curs&sesiune=10$/);
    await expect(page.getByTestId('task-list').locator('.task-item')).toHaveCount(5);
  });
});
