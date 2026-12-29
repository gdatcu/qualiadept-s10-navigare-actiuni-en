import { test, expect } from '@playwright/test';

test.describe('Task Tracker – the add form', () => {
  test.beforeEach(async ({ page }) => {
    const promo = page.getByTestId('close-promo-btn');
    await page.addLocatorHandler(promo, async (button) => {
      await button.click();
    });
    await page.goto('/');
    await expect(page.getByTestId('task-list').locator('.task-item')).toHaveCount(5);
  });

  test.afterEach(async ({ page }, testInfo) => {
    console.log(`[${testInfo.status}] ${testInfo.title} – final URL: ${page.url()}`);
  });

  test('the Salvează button starts disabled', async ({ page }) => {
    await expect(page.getByTestId('submit-task-btn')).toBeDisabled();
  });

  test('a valid task is saved and the field is cleared', async ({ page }) => {
    await page.getByTestId('input-task-name').fill('Organising tests with describe');
    await page.getByTestId('submit-task-btn').click();
    await expect(page.getByTestId('task-list')).toContainText('Organising tests with describe');
    await expect(page.getByTestId('input-task-name')).toHaveValue('');
  });

  test.describe('with a task added by me', () => {
    test.beforeEach(async ({ page }) => {
      await page.getByTestId('input-task-name').fill('Task prepared in hook');
      await page.getByTestId('submit-task-btn').click();
      await expect(page.getByTestId('task-list')).toContainText('Task prepared in hook');
    });

    test('the task appears last in the list', async ({ page }) => {
      const rows = page.getByTestId('task-list').locator('.task-item');
      await expect(rows).toHaveCount(6);
      await expect(rows.last()).toContainText('Task prepared in hook');
    });

    test('the task can be marked as completed', async ({ page }) => {
      const title = page.locator('.task-title', { hasText: 'Task prepared in hook' });
      await title.click();
      await expect(title).toHaveClass(/completed/);
    });
  });

  test.afterEach(async ({ page }, testInfo) => {
    if (testInfo.status !== testInfo.expectedStatus) {
      await testInfo.attach('screenshot on failure', {
        body: await page.screenshot(),
        contentType: 'image/png',
      });
    }
  });
});
