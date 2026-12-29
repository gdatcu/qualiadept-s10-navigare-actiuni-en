import { test, expect } from '@playwright/test';
import { closePromoAutomatically } from '../helpers/chaos';

test.describe('Task Tracker – the Chaos pop-up', () => {
  for (const moment of [2_000, 4_000, 6_000]) {
    test(`the flow succeeds even when time advances ${moment} ms`, async ({ page }) => {
      await page.clock.install();
      await closePromoAutomatically(page);
      await page.goto('/');
      await expect(page.getByTestId('task-list').locator('.task-item')).toHaveCount(5);

      await page.clock.fastForward(moment);
      await page.getByTestId('input-task-name').fill(`I survive at ${moment} ms`);
      await page.getByTestId('select-task-priority').selectOption('high');
      await page.getByTestId('submit-task-btn').click();
      await expect(page.getByTestId('task-list')).toContainText(`I survive at ${moment} ms`);
    });
  }

  test('without a handler, fill and selectOption work, but the click is blocked', async ({ page }) => {
    await page.clock.install();
    await page.goto('/');
    await expect(page.getByTestId('task-list').locator('.task-item')).toHaveCount(5);
    await page.clock.fastForward(6_000);
    await expect(page.getByTestId('promo-overlay')).toBeVisible();

    await page.getByTestId('input-task-name').fill('Under the overlay');    // does not check "receives events"
    await page.getByTestId('select-task-priority').selectOption('low');     // neither does selectOption
    await expect(page.getByTestId('submit-task-btn').click({ timeout: 2_000 })).rejects.toThrow();

    await page.getByTestId('close-promo-btn').click();
    await page.getByTestId('submit-task-btn').click();
    await expect(page.getByTestId('task-list')).toContainText('Under the overlay');
  });
});
