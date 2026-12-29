import { test, expect } from '@playwright/test';

// This file contains 4 intentional mistakes. Run it with --debug and find them.
test('the user saves a task with low priority', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('submit-task-btn').click();
  await page.getByTestId('input-task').fill('Find the bugs');
  await page.getByTestId('select-task-priority').selectOption('Scazuta');
  await expect(page.getByTestId('task-list')).toContainText('Find the bugs');
});
