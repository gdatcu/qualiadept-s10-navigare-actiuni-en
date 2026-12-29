import { test, expect } from '@playwright/test';

test.describe('Actionability on the Salvează button', () => {
  test.beforeEach(async ({ page }) => {
    const promo = page.getByTestId('close-promo-btn');
    await page.addLocatorHandler(promo, async (button) => {
      await button.click();
    });
    await page.goto('/');
  });

  test('the click on the disabled button waits and then times out', async ({ page }) => {
    const saveButton = page.getByTestId('submit-task-btn');
    await expect(saveButton).toBeDisabled();
    // Demonstration: short timeout only for this click
    await expect(saveButton.click({ timeout: 2_000 })).rejects.toThrow(/Timeout 2000ms exceeded/);
  });

  test('the same click succeeds as soon as the button becomes enabled', async ({ page }) => {
    await page.getByTestId('input-task-name').fill('The button became enabled');
    await page.getByTestId('submit-task-btn').click();
    await expect(page.getByTestId('task-list')).toContainText('The button became enabled');
  });

  test('the enabled button passes the checks without submitting the form', async ({ page }) => {
    const rows = page.getByTestId('task-list').locator('.task-item');
    await expect(rows).toHaveCount(5);

    await page.getByTestId('input-task-name').fill('Just checking');
    await page.getByTestId('submit-task-btn').click({ trial: true });

    await expect(rows).toHaveCount(5);
    await expect(page.getByTestId('input-task-name')).toHaveValue('Just checking');
  });
});
