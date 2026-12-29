import { test, expect } from '@playwright/test';

test.describe('Test cases TC-101…TC-103', () => {
  test.beforeEach(async ({ page }) => {
    const promo = page.getByTestId('close-promo-btn');
    await page.addLocatorHandler(promo, async (button) => {
      await button.click();
    });
    await page.goto('/');
    await expect(page.getByTestId('task-list').locator('.task-item')).toHaveCount(5);
  });

  test('TC-101: the Scăzută priority appears on the new row', async ({ page }) => {
    const select = page.getByTestId('select-task-priority');
    await page.getByTestId('input-task-name').fill('Reading the documentation');
    await select.selectOption({ label: 'Scăzută' });
    await page.getByTestId('submit-task-btn').click();

    const lastRow = page.getByTestId('task-list').locator('.task-item').last();
    await expect(lastRow.locator('.priority-badge')).toHaveText('Scăzută');
    await expect(select).toHaveValue('medium');
  });

  test('TC-102: checking completes only the chosen task', async ({ page }) => {
    await page.getByTestId('checkbox-task-2').check();
    await expect(page.locator('.task-title').nth(1)).toHaveCSS('text-decoration-line', 'line-through');
    await expect(page.locator('.task-title.completed')).toHaveCount(1);
  });

  test('TC-103: the emptied field does not allow saving', async ({ page }) => {
    const input = page.getByTestId('input-task-name');
    await input.fill('Something');
    await input.clear();
    await expect(page.getByTestId('error-message')).toBeVisible();
    await expect(page.getByTestId('submit-task-btn')).toBeDisabled();
  });
});
