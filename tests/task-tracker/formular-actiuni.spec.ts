import { test, expect } from '@playwright/test';
import { closePromoAutomatically } from '../helpers/chaos';

test.describe('Task Tracker – form actions', () => {
  test.beforeEach(async ({ page }) => {
    await closePromoAutomatically(page);
    await page.goto('/');
    await expect(page.getByTestId('task-list').locator('.task-item')).toHaveCount(5);
  });

  test('fill enables the button, clear disables it again', async ({ page }) => {
    const input = page.getByTestId('input-task-name');
    const saveButton = page.getByTestId('submit-task-btn');
    await expect(saveButton).toBeDisabled();
    await input.fill('Text');
    await expect(saveButton).toBeEnabled();
    await input.clear();
    await expect(saveButton).toBeDisabled();
    await expect(page.getByTestId('error-message')).toHaveText('Numele task-ului nu poate fi gol!');
  });

  test('pressSequentially produces the same result as a human typing', async ({ page }) => {
    const input = page.getByTestId('input-task-name');
    await input.pressSequentially('Typed', { delay: 50 });
    await expect(input).toHaveValue('Typed');
    await expect(page.getByTestId('submit-task-btn')).toBeEnabled();
  });

  test('Enter saves, and the field is cleared', async ({ page }) => {
    const input = page.getByTestId('input-task-name');
    await input.fill('Saved from the keyboard');
    await input.press('Enter');
    await expect(page.getByTestId('task-list')).toContainText('Saved from the keyboard');
    await expect(input).toHaveValue('');
  });

  test('selecting all the text and Delete empty the field', async ({ page }) => {
    const input = page.getByTestId('input-task-name');
    await input.fill('To delete');
    await input.press('ControlOrMeta+a');
    await input.press('Delete');
    await expect(input).toBeEmpty();
    await expect(page.getByTestId('error-message')).toBeVisible();
  });

  test('click with trial checks the button without submitting the form', async ({ page }) => {
    await page.getByTestId('input-task-name').fill('Just checking');
    await page.getByTestId('submit-task-btn').click({ trial: true });
    await expect(page.getByTestId('task-list').locator('.task-item')).toHaveCount(5);
  });
});
