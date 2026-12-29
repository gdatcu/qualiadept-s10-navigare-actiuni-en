import { test, expect } from '@playwright/test';

test('the Ridicată priority can be chosen in three forms', async ({ page }) => {
  const promo = page.getByTestId('close-promo-btn');
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
  await page.goto('/');
  const select = page.getByTestId('select-task-priority');

  for (const option of ['Ridicată', { value: 'high' }, { index: 2 }]) {
    await select.selectOption('medium');
    await select.selectOption(option);
    await expect(select).toHaveValue('high');
  }
});
