import { test, expect } from '@playwright/test';

test.describe('fill and pressSequentially', () => {
  test.beforeEach(async ({ page }) => {
    const promo = page.getByTestId('close-promo-btn');
    await page.addLocatorHandler(promo, async (button) => {
      await button.click();
    });
    await page.goto('/');
  });

  test('fill writes the whole text and enables the button', async ({ page }) => {
    const input = page.getByTestId('input-task-name');
    await input.fill('Written with fill');
    await expect(input).toHaveValue('Written with fill');
    await expect(page.getByTestId('submit-task-btn')).toBeEnabled();
  });

  test('pressSequentially types letter by letter', async ({ page }) => {
    const input = page.getByTestId('input-task-name');
    await input.pressSequentially('Abc', { delay: 100 });   // 100 ms between keys
    await expect(input).toHaveValue('Abc');
    await expect(page.getByTestId('submit-task-btn')).toBeEnabled();
  });

  test('a second fill replaces the text', async ({ page }) => {
    const input = page.getByTestId('input-task-name');
    await input.fill('First version');
    await input.fill('Second version');
    await expect(input).toHaveValue('Second version');
  });

  test('deleting letter by letter shows the error', async ({ page }) => {
    const input = page.getByTestId('input-task-name');
    await input.pressSequentially('Test');
    for (let i = 0; i < 4; i++) {
      await input.press('Backspace');
    }
    await expect(input).toHaveValue('');
    await expect(page.getByTestId('error-message')).toBeVisible();
    await expect(page.getByTestId('submit-task-btn')).toBeDisabled();
  });
});
