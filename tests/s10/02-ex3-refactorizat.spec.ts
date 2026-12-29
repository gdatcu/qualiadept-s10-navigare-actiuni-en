import { test, expect } from '@playwright/test';

test('the main page stays correct after reloading', async ({ page, baseURL }) => {
  const promo = page.getByTestId('close-promo-btn');
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
  const rows = page.getByTestId('task-list').locator('.task-item');

  await page.goto('/');
  await expect(page).toHaveURL(`${baseURL}/`);
  await expect(rows).toHaveCount(5);

  await page.reload();
  await expect(page).toHaveTitle('QA Task Tracker Pro');
  await expect(rows).toHaveCount(5);
});
