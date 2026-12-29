import { test, expect } from '@playwright/test';

test.use({ baseURL: 'https://demo.playwright.dev/todomvc/' });

test.describe('TodoMVC – editing an item', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('./');
    const input = page.getByPlaceholder('What needs to be done?');
    await input.fill('Initial text');
    await input.press('Enter');
  });

  test('Enter saves the edited text', async ({ page }) => {
    await page.getByTestId('todo-item').dblclick();
    const editor = page.getByTestId('todo-item').getByRole('textbox', { name: 'Edit' });
    await editor.fill('Edited text');
    await editor.press('Enter');
    await expect(page.getByTestId('todo-title')).toHaveText(['Edited text']);
  });

  test('Escape cancels the editing', async ({ page }) => {
    await page.getByTestId('todo-item').dblclick();
    const editor = page.getByTestId('todo-item').getByRole('textbox', { name: 'Edit' });
    await editor.fill('Must not be saved');
    await editor.press('Escape');
    await expect(page.getByTestId('todo-title')).toHaveText(['Initial text']);
  });
});
