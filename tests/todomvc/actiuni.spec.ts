import { test, expect, type Page } from '@playwright/test';

const addTodos = async (page: Page, texts: string[]): Promise<void> => {
  const input = page.getByPlaceholder('What needs to be done?');
  for (const text of texts) {
    await input.fill(text);
    await input.press('Enter');
  }
};

test.beforeEach(async ({ page }) => {
  await page.goto('./');          // baseURL: https://demo.playwright.dev/todomvc/
});

test.describe('TodoMVC – editing', () => {
  test('double-click, fill and Enter save the new text', async ({ page }) => {
    await addTodos(page, ['Old text']);
    await page.getByTestId('todo-item').dblclick();
    const editor = page.getByTestId('todo-item').getByRole('textbox', { name: 'Edit' });
    await editor.fill('New text');
    await editor.press('Enter');
    await expect(page.getByTestId('todo-title')).toHaveText(['New text']);
  });

  test('Escape cancels the editing', async ({ page }) => {
    await addTodos(page, ['Old text']);
    await page.getByTestId('todo-item').dblclick();
    const editor = page.getByTestId('todo-item').getByRole('textbox', { name: 'Edit' });
    await editor.fill('Not saved');
    await editor.press('Escape');
    await expect(page.getByTestId('todo-title')).toHaveText(['Old text']);
  });
});

test.describe('TodoMVC – completing', () => {
  test.beforeEach(async ({ page }) => {
    await addTodos(page, ['One', 'Two', 'Three']);
  });

  test('Mark all as complete checks and unchecks everything', async ({ page }) => {
    const toggleAll = page.getByLabel('Mark all as complete');
    await toggleAll.check();
    await expect(page.getByTestId('todo-item')).toHaveClass(['completed', 'completed', 'completed']);
    await toggleAll.uncheck();
    await expect(page.getByTestId('todo-item')).toHaveClass(['', '', '']);
  });

  test('Clear completed removes only the completed items', async ({ page }) => {
    await page.getByTestId('todo-item').nth(1).getByRole('checkbox').check();
    await page.getByRole('button', { name: 'Clear completed' }).click();
    await expect(page.getByTestId('todo-title')).toHaveText(['One', 'Three']);
  });

  test('the filters and the Back button', async ({ page }) => {
    await page.getByTestId('todo-item').first().getByRole('checkbox').check();
    await page.getByRole('link', { name: 'All' }).click();
    await page.getByRole('link', { name: 'Completed' }).click();
    await expect(page).toHaveURL(/#\/completed$/);
    await expect(page.getByTestId('todo-title')).toHaveText(['One']);

    await page.goBack();
    await expect(page).toHaveURL(/#\/$/);
    await expect(page.getByTestId('todo-item')).toHaveCount(3);
  });

  test('the counter decreases after checking', async ({ page }) => {
    await expect(page.getByTestId('todo-count')).toContainText('3 items left');
    await page.getByTestId('todo-item').first().getByRole('checkbox').check();
    await expect(page.getByTestId('todo-count')).toContainText('2 items left');
  });
});
