import { test, expect } from '@playwright/test';

test('the user adds a task and sees it at the end of the list', async ({ page }) => {
  // ARRANGE – the Chaos pop-up (S6) appears any time between 2 and 6 s: we close it automatically
  const promo = page.getByTestId('close-promo-btn');
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
  await page.goto('/');
  const rows = page.getByTestId('task-list').locator('.task-item');
  await expect(rows).toHaveCount(5);              // the initial data has arrived

  // ACT
  await page.getByTestId('input-task-name').fill('First hand-written test');
  await page.getByTestId('submit-task-btn').click();

  // ASSERT
  await expect(rows).toHaveCount(6);
  await expect(rows.last()).toContainText('First hand-written test');
});

test('the Salvează button starts disabled and becomes enabled at the first letter', async ({ page }) => {
  // ARRANGE
  const promo = page.getByTestId('close-promo-btn');
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
  await page.goto('/');
  const saveButton = page.getByTestId('submit-task-btn');
  await expect(saveButton).toBeDisabled();

  // ACT
  await page.getByTestId('input-task-name').fill('A');

  // ASSERT
  await expect(saveButton).toBeEnabled();
  await expect(page.getByTestId('error-message')).toBeHidden();
});
