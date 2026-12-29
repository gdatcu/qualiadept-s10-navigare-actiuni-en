import { test, expect } from '@playwright/test';

test('three tasks saved with Enter appear in order', async ({ page }) => {
  const promo = page.getByTestId('close-promo-btn');
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
  await page.goto('/');
  const rows = page.getByTestId('task-list').locator('.task-item');
  await expect(rows).toHaveCount(5);

  const names = ['One', 'Two', 'Three'];
  const input = page.getByTestId('input-task-name');
  for (const n of names) {
    await input.fill(n);
    await input.press('Enter');
    await expect(page.getByTestId('task-list')).toContainText(n);
  }

  await expect(rows).toHaveCount(8);
  await expect(rows.nth(5)).toContainText('One');
  await expect(rows.nth(6)).toContainText('Two');
  await expect(rows.nth(7)).toContainText('Three');
});
