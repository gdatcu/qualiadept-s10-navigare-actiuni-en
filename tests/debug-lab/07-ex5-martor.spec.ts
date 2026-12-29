import { test, expect } from '@playwright/test';

test('the urgent task appears with the correct label', async ({ page }) => {
  const promo = page.getByTestId('close-promo-btn');
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
  await page.goto('/');
  await page.getByTestId('input-task-name').fill('The Inspector witness');
  await page.getByTestId('select-task-priority').selectOption('high');
  await page.getByTestId('submit-task-btn').click();
  const lastRow = page.getByTestId('task-list').locator('.task-item').last();
  await expect(lastRow.locator('.priority-badge')).toHaveText('Mare');
  await page.getByTestId('checkbox-task-6').check();
});
