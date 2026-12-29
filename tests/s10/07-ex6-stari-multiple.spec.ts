import { test, expect } from '@playwright/test';

test('the state of each task follows the data set', async ({ page }) => {
  const promo = page.getByTestId('close-promo-btn');
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
  await page.goto('/');
  await expect(page.getByTestId('task-list').locator('.task-item')).toHaveCount(5);

  const states = [true, false, true, false, true];
  for (const [i, completed] of states.entries()) {
    await page.getByTestId(`checkbox-task-${i + 1}`).setChecked(completed);
  }

  await expect(page.locator('.task-title')).toHaveClass(
    states.map((completed) => (completed ? /completed/ : /^task-title$/)),
  );
  await expect(page.locator('.task-title.completed')).toHaveCount(3);
});
