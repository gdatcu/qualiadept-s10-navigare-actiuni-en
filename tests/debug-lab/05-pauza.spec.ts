import { test, expect } from '@playwright/test';

test('I stop right before deletion', async ({ page }) => {
  const promo = page.getByTestId('close-promo-btn');
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
  await page.goto('/');
  await page.getByTestId('checkbox-task-1').check();

  await page.pause();   // LOCAL ONLY: here you inspect the page, with Pick locator

  await page.getByTestId('delete-btn-1').click();
  await expect(page.getByTestId('delete-btn-1')).not.toBeAttached();
});
