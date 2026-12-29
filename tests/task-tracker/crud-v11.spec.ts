import { test, expect } from '@playwright/test';
import { closePromoAutomatically } from '../helpers/chaos';

test.describe('Task Tracker – CRUD v1.1', () => {
  test.beforeEach(async ({ page }) => {
    await closePromoAutomatically(page);
    await page.goto('/');
    await expect(page.getByTestId('task-list').locator('.task-item')).toHaveCount(5);
  });

  test('the new task sends the priority to the API', { tag: '@smoke' }, async ({ page }) => {
    const responsePromise = page.waitForResponse(
      (response) => response.url().includes('/todos') && response.request().method() === 'POST',
    );
    await page.getByTestId('input-task-name').fill('Task with priority');
    await page.getByTestId('select-task-priority').selectOption('high');
    await page.getByTestId('submit-task-btn').click();

    const response = await responsePromise;
    expect(response.status()).toBe(201);
    expect(response.request().postDataJSON()).toMatchObject({
      title: 'Task with priority',
      completed: false,
      priority: 'high',
    });
    const lastRow = page.getByTestId('task-list').locator('.task-item').last();
    await expect(lastRow).toHaveAttribute('data-priority', 'high');
  });

  test('the checkbox completes the task', async ({ page }) => {
    await page.getByTestId('checkbox-task-1').check();
    await expect(page.getByTestId('checkbox-task-1')).toBeChecked();
    await expect(page.locator('.task-title').first()).toHaveClass(/completed/);
  });

  test('deleting removes the row', async ({ page }) => {
    await page.getByTestId('delete-btn-3').click();
    await expect(page.getByTestId('delete-btn-3')).not.toBeAttached();
    await expect(page.getByTestId('task-list')).not.toContainText('fugiat veniam minus');
  });

  test('the full cycle: create, complete, delete', async ({ page }) => {
    const rows = page.getByTestId('task-list').locator('.task-item');
    await page.getByTestId('input-task-name').fill('Life cycle');
    await page.getByTestId('submit-task-btn').click();
    await expect(rows).toHaveCount(6);

    const newRow = rows.last();
    await newRow.locator('.task-check').check();
    await expect(newRow.locator('.task-title')).toHaveClass(/completed/);
    await newRow.getByRole('button', { name: 'Șterge' }).click();
    await expect(rows).toHaveCount(5);
  });

  test('a completed task can be deleted', async ({ page }) => {
    await page.getByTestId('checkbox-task-2').check();
    await expect(page.locator('.task-title').nth(1)).toHaveClass(/completed/);
    await page.getByTestId('delete-btn-2').click();
    await expect(page.getByTestId('delete-btn-2')).not.toBeAttached();
    await expect(page.getByTestId('task-list').locator('.task-item')).toHaveCount(4);
  });
});
