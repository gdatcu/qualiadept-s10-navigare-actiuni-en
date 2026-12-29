import { test, expect } from '@playwright/test';

const testCases = [
  { value: '', enabled: false },
  { value: ' ', enabled: false },
  { value: 'a', enabled: true },
  { value: '  a  ', enabled: true },
];

test.describe('Boundary validation of the name', () => {
  test.beforeEach(async ({ page }) => {
    const promo = page.getByTestId('close-promo-btn');
    await page.addLocatorHandler(promo, async (button) => {
      await button.click();
    });
    await page.goto('/');
  });

  for (const { value, enabled } of testCases) {
    test(`the value "${value}" makes the button ${enabled ? 'enabled' : 'disabled'}`, async ({ page }) => {
      await page.getByTestId('input-task-name').fill('x');      // we start from a state with text
      await page.getByTestId('input-task-name').fill(value);
      const saveButton = page.getByTestId('submit-task-btn');
      if (enabled) {
        await expect(saveButton).toBeEnabled();
      } else {
        await expect(saveButton).toBeDisabled();
      }
    });
  }
});
