import { test, expect } from '@playwright/test';

test.use({ baseURL: 'https://demo.playwright.dev/todomvc/' });

test('checking “Mark all as complete” completes all items', async ({ page }) => {
  await page.goto('./');
  const input = page.getByPlaceholder('What needs to be done?');
  for (const text of ['One', 'Two', 'Three']) {
    await input.fill(text);
    await input.press('Enter');
  }

  const toggleAll = page.getByLabel('Mark all as complete');
  await toggleAll.check();
  await expect(page.getByTestId('todo-item')).toHaveClass(['completed', 'completed', 'completed']);

  await toggleAll.uncheck();
  await expect(page.getByTestId('todo-item')).toHaveClass(['', '', '']);
});
