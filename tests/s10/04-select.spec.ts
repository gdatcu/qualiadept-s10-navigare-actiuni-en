import { test, expect } from '@playwright/test';

test.describe('The priority select (v1.1)', () => {
  test.beforeEach(async ({ page }) => {
    const promo = page.getByTestId('close-promo-btn');
    await page.addLocatorHandler(promo, async (button) => {
      await button.click();
    });
    await page.goto('/');
    await expect(page.getByTestId('task-list').locator('.task-item')).toHaveCount(5);
  });

  test('the default priority is Medie', async ({ page }) => {
    const select = page.getByTestId('select-task-priority');
    await expect(select).toHaveValue('medium');
    await expect(select.locator('option:checked')).toHaveText('Medie');
  });

  test('selectOption accepts a value, a label or an index', async ({ page }) => {
    const select = page.getByTestId('select-task-priority');
    await select.selectOption('high');
    await expect(select).toHaveValue('high');
    await select.selectOption({ label: 'Scăzută' });
    await expect(select).toHaveValue('low');
    await select.selectOption({ index: 1 });
    await expect(select).toHaveValue('medium');
  });

  test('the new task gets the chosen priority', async ({ page }) => {
    const select = page.getByTestId('select-task-priority');
    await page.getByTestId('input-task-name').fill('Critical bug in production');
    await select.selectOption('high');
    await page.getByTestId('submit-task-btn').click();

    const lastRow = page.getByTestId('task-list').locator('.task-item').last();
    await expect(lastRow).toContainText('Critical bug in production');
    await expect(lastRow).toHaveAttribute('data-priority', 'high');
    await expect(lastRow.locator('.priority-badge')).toHaveText('Ridicată');
    await expect(select).toHaveValue('medium');     // the form resets to the default value
  });

  test('each priority is displayed correctly on the new row', async ({ page }) => {
    const rows = page.getByTestId('task-list').locator('.task-item');
    const testCases = [
      { value: 'low', label: 'Scăzută' },
      { value: 'medium', label: 'Medie' },
      { value: 'high', label: 'Ridicată' },
    ];

    for (const [i, testCase] of testCases.entries()) {
      await page.getByTestId('input-task-name').fill(`Task ${testCase.label}`);
      await page.getByTestId('select-task-priority').selectOption(testCase.value);
      await page.getByTestId('submit-task-btn').click();
      await expect(rows).toHaveCount(6 + i);

      const row = rows.nth(5 + i);
      await expect(row).toContainText(`Task ${testCase.label}`);
      await expect(row).toHaveAttribute('data-priority', testCase.value);
      await expect(row.locator('.priority-badge')).toHaveText(testCase.label);
    }
  });
});
