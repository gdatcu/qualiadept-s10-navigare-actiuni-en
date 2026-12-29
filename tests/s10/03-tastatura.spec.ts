import { test, expect } from '@playwright/test';

test.describe('The keyboard in the form', () => {
  test.beforeEach(async ({ page }) => {
    const promo = page.getByTestId('close-promo-btn');
    await page.addLocatorHandler(promo, async (button) => {
      await button.click();
    });
    await page.goto('/');
  });

  test('Enter in the field saves the task', async ({ page }) => {
    const input = page.getByTestId('input-task-name');
    await input.fill('Saved with Enter');
    await input.press('Enter');
    await expect(page.getByTestId('task-list')).toContainText('Saved with Enter');
  });

  test('ControlOrMeta+A and Delete empty the field', async ({ page }) => {
    const input = page.getByTestId('input-task-name');
    await input.fill('Text to delete');
    await input.press('ControlOrMeta+a');
    await input.press('Delete');
    await expect(input).toBeEmpty();
    await expect(page.getByTestId('error-message')).toBeVisible();
  });

  test('Tab moves the focus from the field to the priority select', async ({ page, browserName }) => {
    test.skip(browserName === 'webkit', 'On WebKit, the Tab order for controls differs');
    await page.getByTestId('input-task-name').focus();
    await page.keyboard.press('Tab');
    await expect(page.getByTestId('select-task-priority')).toBeFocused();
  });

  test('a task can be saved from the keyboard only', async ({ page, browserName }) => {
    test.skip(browserName === 'webkit', 'On WebKit, the Tab order for controls differs');
    await page.getByTestId('input-task-name').focus();
    await page.keyboard.type('Keyboard only');
    await page.keyboard.press('Tab');                 // select-task-priority
    await page.keyboard.press('Tab');                 // submit-task-btn
    await expect(page.getByTestId('submit-task-btn')).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('task-list')).toContainText('Keyboard only');
  });
});
