import { test, expect } from '@playwright/test';

test('the user adds a task (steps in the report)', async ({ page }) => {
  const rows = page.getByTestId('task-list').locator('.task-item');

  await test.step('Preparing the application', async () => {
    const promo = page.getByTestId('close-promo-btn');
    await page.addLocatorHandler(promo, async (button) => {
      await button.click();
    });
    await page.goto('/');
    await expect(rows).toHaveCount(5);
  });

  await test.step('Adding the task', async () => {
    await page.getByTestId('input-task-name').fill('Task with steps');
    await page.getByTestId('submit-task-btn').click();
  });

  await test.step('Checking the list', async () => {
    await expect(rows).toHaveCount(6);
    await expect(rows.last()).toContainText('Task with steps');
  });
});
