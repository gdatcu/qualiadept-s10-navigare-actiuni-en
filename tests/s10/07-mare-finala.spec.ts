import { test, expect } from '@playwright/test';

test.describe('Task Tracker v1.1 – S10 regression', () => {
  test.beforeEach(async ({ page }) => {
    const promo = page.getByTestId('close-promo-btn');
    await page.addLocatorHandler(promo, async (button) => {
      await button.click();
    });
    await page.goto('/');
    await expect(page.getByTestId('task-list').locator('.task-item')).toHaveCount(5);
  });

  test.describe('navigation', () => {
    test('the page has the correct title and runs version 1.1', async ({ page }) => {
      await expect(page).toHaveTitle('QA Task Tracker Pro');
      await expect(page.locator('body')).toHaveAttribute('data-app-version', '1.1');
    });

    test('reloading brings back the 5 tasks from the server', async ({ page }) => {
      await page.getByTestId('input-task-name').fill('Disappears on reload');
      await page.getByTestId('submit-task-btn').click();
      await expect(page.getByTestId('task-list')).toContainText('Disappears on reload');
      await page.reload();
      await expect(page.getByTestId('task-list').locator('.task-item')).toHaveCount(5);
    });
  });

  test.describe('form', () => {
    test('the emptied field shows the error', async ({ page }) => {
      const input = page.getByTestId('input-task-name');
      await input.fill('x');
      await input.clear();
      await expect(page.getByTestId('error-message')).toHaveText('Numele task-ului nu poate fi gol!');
      await expect(page.getByTestId('submit-task-btn')).toBeDisabled();
    });

    test('Enter saves the task with the chosen priority', async ({ page }) => {
      const select = page.getByTestId('select-task-priority');
      await page.getByTestId('input-task-name').fill('Saved with Enter');
      await select.selectOption('low');
      await page.getByTestId('input-task-name').press('Enter');

      const lastRow = page.getByTestId('task-list').locator('.task-item').last();
      await expect(lastRow).toContainText('Saved with Enter');
      await expect(lastRow).toHaveAttribute('data-priority', 'low');
      await expect(select).toHaveValue('medium');
      await expect(page.getByTestId('input-task-name')).toHaveValue('');
    });
  });

  test.describe('list', () => {
    test('the checkbox completes and reopens a task', async ({ page }) => {
      const checkbox = page.getByTestId('checkbox-task-3');
      await checkbox.check();
      await expect(page.locator('.task-title').nth(2)).toHaveClass(/completed/);
      await checkbox.uncheck();
      await expect(page.locator('.task-title').nth(2)).not.toHaveClass(/completed/);
    });

    test('clicking the title checks the checkbox', async ({ page }) => {
      await page.locator('.task-title').first().click();
      await expect(page.getByTestId('checkbox-task-1')).toBeChecked();
    });

    test('deleting removes the row from the DOM', async ({ page }) => {
      await page.getByTestId('delete-btn-5').click();
      await expect(page.getByTestId('delete-btn-5')).not.toBeAttached();
      await expect(page.getByTestId('task-list').locator('.task-item')).toHaveCount(4);
    });
  });
});
