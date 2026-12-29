import { test, expect } from '@playwright/test';

test('an urgent task is created, completed, reopened and deleted', async ({ page }) => {
  const promo = page.getByTestId('close-promo-btn');
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
  await page.goto('/');
  const rows = page.getByTestId('task-list').locator('.task-item');
  await expect(rows).toHaveCount(5);

  await test.step('I create the urgent task', async () => {
    await page.getByTestId('input-task-name').fill('Full cycle');
    await page.getByTestId('select-task-priority').selectOption('high');
    await page.getByTestId('submit-task-btn').click();
    await expect(rows.last()).toHaveAttribute('data-priority', 'high');
  });

  const checkbox = rows.last().locator('.task-check');
  await test.step('I complete it and reopen it', async () => {
    await checkbox.check();
    await expect(checkbox).toBeChecked();
    await checkbox.uncheck();
    await expect(checkbox).not.toBeChecked();
  });

  await test.step('I delete it', async () => {
    await rows.last().getByRole('button', { name: 'Șterge' }).click();
    await expect(rows).toHaveCount(5);
    await expect(page.getByTestId('task-list')).not.toContainText('Full cycle');
  });
});
