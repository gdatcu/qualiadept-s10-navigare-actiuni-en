import { test, expect } from '@playwright/test';

test('the user saves a task with low priority', async ({ page }) => {
  const promo = page.getByTestId('close-promo-btn');
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
  await page.goto('/');
  await page.getByTestId('input-task-name').fill('Find the bugs');
  await page.getByTestId('select-task-priority').selectOption({ label: 'Scăzută' });
  await page.getByTestId('submit-task-btn').click();

  const lastRow = page.getByTestId('task-list').locator('.task-item').last();
  await expect(lastRow).toContainText('Find the bugs');
  await expect(lastRow).toHaveAttribute('data-priority', 'low');
});
