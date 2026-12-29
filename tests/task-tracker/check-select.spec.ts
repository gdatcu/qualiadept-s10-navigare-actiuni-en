import { test, expect } from '@playwright/test';
import { closePromoAutomatically } from '../helpers/chaos';

test.describe('Task Tracker – checkbox and select', () => {
  test.beforeEach(async ({ page }) => {
    await closePromoAutomatically(page);
    await page.goto('/');
    await expect(page.getByTestId('task-list').locator('.task-item')).toHaveCount(5);
  });

  test('setChecked applies a whole configuration', async ({ page }) => {
    const states = [false, true, true, false, true];
    for (const [i, state] of states.entries()) {
      await page.getByTestId(`checkbox-task-${i + 1}`).setChecked(state);
    }
    for (const [i, state] of states.entries()) {
      await expect(page.getByTestId(`checkbox-task-${i + 1}`)).toBeChecked({ checked: state });
    }
    await expect(page.locator('.task-title.completed')).toHaveCount(3);
  });

  test('check() is idempotent, click() toggles', async ({ page }) => {
    const checkbox = page.getByTestId('checkbox-task-4');
    await checkbox.check();
    await checkbox.check();
    await expect(checkbox).toBeChecked();
    await checkbox.click();
    await expect(checkbox).not.toBeChecked();
  });

  test('selectOption accepts all forms', async ({ page }) => {
    const select = page.getByTestId('select-task-priority');
    const forms = [
      { option: 'low', expected: 'low' },
      { option: 'Ridicată', expected: 'high' },
      { option: { value: 'medium' }, expected: 'medium' },
      { option: { label: 'Scăzută' }, expected: 'low' },
      { option: { index: 2 }, expected: 'high' },
    ];
    for (const { option, expected } of forms) {
      await select.selectOption(option);
      await expect(select).toHaveValue(expected);
    }
  });

  test('selectOption returns the selected value', async ({ page }) => {
    const values = await page.getByTestId('select-task-priority').selectOption({ label: 'Medie' });
    expect(values).toEqual(['medium']);
  });
});
