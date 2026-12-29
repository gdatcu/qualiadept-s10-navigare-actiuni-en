import { test, expect } from '@playwright/test';

test.describe('check() vs. click() on a checkbox', () => {
  test.beforeEach(async ({ page }) => {
    const promo = page.getByTestId('close-promo-btn');
    await page.addLocatorHandler(promo, async (button) => {
      await button.click();
    });
    await page.goto('/');
  });

  test('check() twice leaves the task checked', async ({ page }) => {
    const checkbox = page.getByTestId('checkbox-task-1');
    await checkbox.check();
    await checkbox.check();          // already checked: does nothing
    await expect(checkbox).toBeChecked();
  });

  test('click() twice unchecks it', async ({ page }) => {
    const checkbox = page.getByTestId('checkbox-task-1');
    await checkbox.click();
    await checkbox.click();          // the second toggle
    await expect(checkbox).not.toBeChecked();
  });

  test('with click(): the state is inverted and the test fails', async ({ page }) => {
    test.fail();   // demonstration: expected behavior of the wrong test
    await page.locator('.task-title', { hasText: 'et porro tempora' }).click();   // Arrange
    await page.getByTestId('checkbox-task-4').click();
    await expect(page.getByTestId('checkbox-task-4')).toBeChecked();
  });

  test('with check(): the intent is respected', async ({ page }) => {
    await page.locator('.task-title', { hasText: 'et porro tempora' }).click();   // Arrange
    await page.getByTestId('checkbox-task-4').check();
    await expect(page.getByTestId('checkbox-task-4')).toBeChecked();
  });
});
