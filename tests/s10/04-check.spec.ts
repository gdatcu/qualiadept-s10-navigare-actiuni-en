import { test, expect } from '@playwright/test';

test.describe('The completion checkbox (v1.1)', () => {
  test.beforeEach(async ({ page }) => {
    const promo = page.getByTestId('close-promo-btn');
    await page.addLocatorHandler(promo, async (button) => {
      await button.click();
    });
    await page.goto('/');
    await expect(page.getByTestId('task-list').locator('.task-item')).toHaveCount(5);
  });

  test('check() checks the task and marks it as completed', async ({ page }) => {
    const checkbox = page.getByTestId('checkbox-task-1');
    const title = page.locator('.task-title', { hasText: 'delectus aut autem' });
    await expect(checkbox).not.toBeChecked();

    await checkbox.check();

    await expect(checkbox).toBeChecked();
    await expect(title).toHaveClass(/completed/);
  });

  test('uncheck() cancels the completion', async ({ page }) => {
    const checkbox = page.getByTestId('checkbox-task-1');
    await checkbox.check();
    await checkbox.uncheck();
    await expect(checkbox).not.toBeChecked();
    await expect(page.locator('.task-title').first()).not.toHaveClass(/completed/);
  });

  test('setChecked() receives the desired state as a parameter', async ({ page }) => {
    const checkbox = page.getByTestId('checkbox-task-2');
    for (const state of [true, false, true]) {
      await checkbox.setChecked(state);
      await expect(checkbox).toBeChecked({ checked: state });
    }
  });

  test('clicking the title synchronizes the checkbox', async ({ page }) => {
    const title = page.locator('.task-title', { hasText: 'fugiat veniam minus' });
    const checkbox = page.getByTestId('checkbox-task-3');

    await title.click();
    await expect(title).toHaveClass(/completed/);
    await expect(checkbox).toBeChecked();

    await title.click();
    await expect(title).not.toHaveClass(/completed/);
    await expect(checkbox).not.toBeChecked();
  });
});
