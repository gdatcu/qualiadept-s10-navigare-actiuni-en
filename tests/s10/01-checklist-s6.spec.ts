import { test, expect } from '@playwright/test';

test.describe('Automated S6 checklist', () => {
  test.beforeEach(async ({ page }) => {
    const promo = page.getByTestId('close-promo-btn');
    await page.addLocatorHandler(promo, async (button) => {
      await button.click();
    });
    await page.goto('/');
  });

  test('test 1: the spinner disappears and 5 tasks appear', async ({ page }) => {
    await expect(page.getByTestId('loading-spinner')).toBeHidden();
    await expect(page.getByTestId('task-list').locator('.task-item')).toHaveCount(5);
  });

  test('test 2: the cleared field blocks the button and shows the error', async ({ page }) => {
    const input = page.getByTestId('input-task-name');
    await input.fill('Typing something');
    await input.fill('');
    await expect(page.getByTestId('submit-task-btn')).toBeDisabled();
    await expect(page.getByTestId('error-message')).toBeVisible();
    await expect(page.getByTestId('error-message')).toHaveText('Numele task-ului nu poate fi gol!');
  });
});
