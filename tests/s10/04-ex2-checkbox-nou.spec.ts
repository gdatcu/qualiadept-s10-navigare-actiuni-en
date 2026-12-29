import { test, expect } from '@playwright/test';

test('the checkbox of a new task works like the initial ones', async ({ page }) => {
  const promo = page.getByTestId('close-promo-btn');
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
  await page.goto('/');
  const rows = page.getByTestId('task-list').locator('.task-item');
  await expect(rows).toHaveCount(5);

  await page.getByTestId('input-task-name').fill('I check what I added');
  await page.getByTestId('submit-task-btn').click();

  const newRow = rows.last();
  await expect(newRow).toContainText('I check what I added');
  await newRow.locator('.task-check').check();
  await expect(newRow.locator('.task-check')).toBeChecked();
  await expect(newRow.locator('.task-title')).toHaveClass(/completed/);
});
