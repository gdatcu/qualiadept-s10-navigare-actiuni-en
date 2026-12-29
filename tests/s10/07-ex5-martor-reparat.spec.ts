import { test, expect } from '@playwright/test';

test('the urgent task appears with the correct label', async ({ page }) => {
  const promo = page.getByTestId('close-promo-btn');
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
  await page.goto('/');
  await expect(page.getByTestId('task-list').locator('.task-item')).toHaveCount(5);
  await page.getByTestId('input-task-name').fill('The Inspector witness');
  await page.getByTestId('select-task-priority').selectOption('high');
  await page.getByTestId('submit-task-btn').click();

  const lastRow = page.getByTestId('task-list').locator('.task-item').last();
  await expect(lastRow).toContainText('The Inspector witness');
  await expect(lastRow.locator('.priority-badge')).toHaveText('Ridicată');
  await lastRow.locator('.task-check').check();
  await expect(lastRow.locator('.task-check')).toBeChecked();
});
