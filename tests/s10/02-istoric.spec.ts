import { test, expect } from '@playwright/test';

// Only this file runs on TodoMVC. Watch out for the trailing / (see 2.1)
test.use({ baseURL: 'https://demo.playwright.dev/todomvc/' });

test('the Back and Forward buttons change the displayed filter', async ({ page }) => {
  await page.goto('./');
  const input = page.getByPlaceholder('What needs to be done?');
  for (const text of ['Writing tests', 'Reading the documentation']) {
    await input.fill(text);
    await input.press('Enter');
  }
  await page.getByTestId('todo-item').first().getByRole('checkbox').check();
  const items = page.getByTestId('todo-item');

  await page.getByRole('link', { name: 'All' }).click();
  await page.getByRole('link', { name: 'Active' }).click();
  await expect(page).toHaveURL(/#\/active$/);
  await expect(items).toHaveCount(1);

  await page.goBack();
  await expect(page).toHaveURL(/#\/$/);
  await expect(items).toHaveCount(2);

  await page.goForward();
  await expect(page).toHaveURL(/#\/active$/);
  await expect(items).toHaveCount(1);
});

test('two steps back go through Active and reach All', async ({ page }) => {
  await page.goto('./');
  const input = page.getByPlaceholder('What needs to be done?');
  for (const text of ['Writing tests', 'Reading the documentation', 'Running in CI']) {
    await input.fill(text);
    await input.press('Enter');
  }
  await page.getByTestId('todo-item').first().getByRole('checkbox').check();
  const items = page.getByTestId('todo-item');

  await page.getByRole('link', { name: 'All' }).click();
  await page.getByRole('link', { name: 'Active' }).click();
  await page.getByRole('link', { name: 'Completed' }).click();
  await expect(page).toHaveURL(/#\/completed$/);
  await expect(items).toHaveCount(1);

  await page.goBack();
  await expect(page).toHaveURL(/#\/active$/);
  await expect(items).toHaveCount(2);

  await page.goBack();
  await expect(page).toHaveURL(/#\/$/);
  await expect(items).toHaveCount(3);
});
