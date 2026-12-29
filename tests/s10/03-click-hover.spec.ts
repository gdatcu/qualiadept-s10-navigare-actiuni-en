import { test, expect } from '@playwright/test';

test.describe('click, dblclick and hover', () => {
  test.beforeEach(async ({ page }) => {
    await page.clock.install();             // the page time is controlled by the test
    const promo = page.getByTestId('close-promo-btn');
    await page.addLocatorHandler(promo, async (button) => {
      await button.click();
    });
    await page.goto('/');
    await expect(page.getByTestId('task-list').locator('.task-item')).toHaveCount(5);
    await page.clock.fastForward(6_000);    // the Chaos pop-up appears now, not in the middle of the test
    await expect(page.getByTestId('promo-overlay')).toHaveCount(0);   // the handler closed it
  });

  test('click on the title marks the task as completed', async ({ page }) => {
    const title = page.locator('.task-title').first();
    await title.click();
    await expect(title).toHaveClass(/completed/);
    await expect(title).toHaveCSS('text-decoration-line', 'line-through');
  });

  test('double-click on the title toggles the state twice', async ({ page }) => {
    const title = page.locator('.task-title').first();
    await title.dblclick();                 // click + click = completed, then not completed
    await expect(title).not.toHaveClass(/completed/);
  });

  test('hover on the enabled Salvează button changes the colour', async ({ page }) => {
    const saveButton = page.getByTestId('submit-task-btn');
    await page.getByTestId('input-task-name').fill('Hover');
    await expect(saveButton).toHaveCSS('background-color', 'rgb(52, 152, 219)');   // #3498db
    await saveButton.hover();
    await expect(saveButton).toHaveCSS('background-color', 'rgb(41, 128, 185)');   // #2980b9
  });

  test('hover on Șterge shows dark red', async ({ page }) => {
    test.fail();   // Bug TT-58: on hover, the Șterge button turns blue
    const deleteButton = page.getByTestId('delete-btn-1');
    await expect(deleteButton).toHaveCSS('background-color', 'rgb(231, 76, 60)');      // #e74c3c
    await deleteButton.hover();
    await expect(deleteButton).toHaveCSS('background-color', 'rgb(192, 57, 43)');      // #c0392b
  });
});
