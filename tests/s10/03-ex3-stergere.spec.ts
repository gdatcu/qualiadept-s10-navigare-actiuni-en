import { test, expect } from '@playwright/test';

test('after deleting task 2, the rows are reordered', async ({ page }) => {
  const promo = page.getByTestId('close-promo-btn');
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
  await page.goto('/');
  const rows = page.getByTestId('task-list').locator('.task-item');
  await expect(rows).toHaveCount(5);

  await page.getByTestId('delete-btn-2').click();

  await expect(page.getByTestId('delete-btn-2')).not.toBeAttached();
  await expect(rows).toHaveCount(4);
  await expect(rows.nth(1)).toContainText('fugiat veniam minus');
});
