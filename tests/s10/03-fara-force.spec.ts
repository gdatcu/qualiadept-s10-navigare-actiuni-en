import { test, expect } from '@playwright/test';

test('the save flow succeeds without force and without a hard wait', async ({ page }) => {
  const promo = page.getByTestId('close-promo-btn');
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
  await page.goto('/');
  await expect(page.getByTestId('task-list').locator('.task-item')).toHaveCount(5);

  await page.getByTestId('input-task-name').fill('No shortcuts');
  await page.getByTestId('submit-task-btn').click();   // waits on its own for it to be enabled

  await expect(page.getByTestId('task-list')).toContainText('No shortcuts');
});
