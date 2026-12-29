import { test, expect } from '@playwright/test';

test.describe('Reloading the page', () => {
  test.beforeEach(async ({ page }) => {
    const promo = page.getByTestId('close-promo-btn');
    await page.addLocatorHandler(promo, async (button) => {
      await button.click();
    });
    await page.goto('/');
  });

  test('after reload, the list returns to the 5 tasks from the server', async ({ page }) => {
    const rows = page.getByTestId('task-list').locator('.task-item');
    await expect(rows).toHaveCount(5);

    await page.getByTestId('input-task-name').fill('Task that disappears');
    await page.getByTestId('submit-task-btn').click();
    await expect(rows).toHaveCount(6);

    await page.reload();

    await expect(rows).toHaveCount(5);
    await expect(page.getByTestId('task-list')).not.toContainText('Task that disappears');
  });

  test('two added tasks disappear after reload', async ({ page }) => {
    const rows = page.getByTestId('task-list').locator('.task-item');
    await expect(rows).toHaveCount(5);

    for (const name of ['First temporary', 'Second temporary']) {
      await page.getByTestId('input-task-name').fill(name);
      await page.getByTestId('submit-task-btn').click();
      await expect(page.getByTestId('task-list')).toContainText(name);
    }
    await expect(rows).toHaveCount(7);

    await page.reload();

    await expect(rows).toHaveCount(5);
    await expect(rows.first()).toContainText('delectus aut autem');
  });
});
