import { test, expect } from '@playwright/test';
import { closePromoAutomatically } from '../helpers/chaos';

test.describe('Task Tracker – navigation', { tag: '@smoke' }, () => {
  test.beforeEach(async ({ page }) => {
    await closePromoAutomatically(page);
  });

  test('the home page opens relative to baseURL', async ({ page, baseURL }) => {
    const response = await page.goto('/');
    expect(response?.status()).toBe(200);
    await expect(page).toHaveURL(`${baseURL}/`);
    await expect(page).toHaveTitle('QA Task Tracker Pro');
    await expect(page.locator('body')).toHaveAttribute('data-app-version', '1.1');
  });

  test('the address parameters do not change the content', async ({ page }) => {
    await page.goto('/?utm_source=laborator');
    await expect(page).toHaveURL(/utm_source=laborator/);
    await expect(page.getByTestId('task-list').locator('.task-item')).toHaveCount(5);
  });

  test('reload brings back the list from the server', async ({ page }) => {
    await page.goto('/');
    const rows = page.getByTestId('task-list').locator('.task-item');
    await expect(rows).toHaveCount(5);
    await page.getByTestId('input-task-name').fill('Temporary');
    await page.getByTestId('submit-task-btn').click();
    await expect(rows).toHaveCount(6);

    await page.reload();
    await expect(rows).toHaveCount(5);
    await expect(rows.first()).toContainText('delectus aut autem');
  });
});
