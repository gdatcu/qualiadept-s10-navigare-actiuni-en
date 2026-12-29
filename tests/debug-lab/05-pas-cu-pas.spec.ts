import { test, expect } from '@playwright/test';

test('an urgent task, walked through step by step in the Inspector', async ({ page }) => {
  const promo = page.getByTestId('close-promo-btn');
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
  await page.goto('/');                                                   // step 1
  await page.getByTestId('input-task-name').fill('Debugged in the Inspector'); // step 2
  await page.getByTestId('select-task-priority').selectOption('high');    // step 3
  await page.getByTestId('submit-task-btn').click();                      // step 4
  const lastRow = page.getByTestId('task-list').locator('.task-item').last();
  await expect(lastRow).toContainText('Debugged in the Inspector');       // step 5
  await lastRow.locator('.task-check').check();                           // step 6
  await expect(lastRow.locator('.task-title')).toHaveClass(/completed/);  // step 7
});
