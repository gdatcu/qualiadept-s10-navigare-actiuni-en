import { test, expect } from '@playwright/test';

test.describe('Emptying the field', () => {
  test.beforeEach(async ({ page }) => {
    const promo = page.getByTestId('close-promo-btn');
    await page.addLocatorHandler(promo, async (button) => {
      await button.click();
    });
    await page.goto('/');
  });

  test('clear() shows the error and blocks saving', async ({ page }) => {
    const input = page.getByTestId('input-task-name');
    await input.fill('Temporary text');
    await expect(page.getByTestId('submit-task-btn')).toBeEnabled();

    await input.clear();

    await expect(input).toBeEmpty();
    await expect(page.getByTestId('error-message')).toHaveText('Numele task-ului nu poate fi gol!');
    await expect(page.getByTestId('submit-task-btn')).toBeDisabled();
  });

  test('the spaces around the name are removed on save', async ({ page }) => {
    const rows = page.getByTestId('task-list').locator('.task-item');
    await expect(rows).toHaveCount(5);

    await page.getByTestId('input-task-name').fill('   Task with spaces   ');
    await page.getByTestId('submit-task-btn').click();

    const title = rows.last().locator('.task-title');
    await expect(title).toHaveJSProperty('textContent', 'Task with spaces');
  });
});
