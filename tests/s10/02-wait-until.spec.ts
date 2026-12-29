import { test, expect } from '@playwright/test';

test.describe('The options of goto()', () => {
  test.beforeEach(async ({ page }) => {
    const promo = page.getByTestId('close-promo-btn');
    await page.addLocatorHandler(promo, async (button) => {
      await button.click();
    });
  });

  test('the server responds with 200 and sends an HTML document', async ({ page }) => {
    const response = await page.goto('/');
    expect(response?.status()).toBe(200);
    expect(response?.headers()['content-type']).toContain('text/html');
  });

  test('navigation at domcontentloaded, followed by a web-first assertion', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    // We don't wait for a "quiet network": we wait for exactly the state we need
    await expect(page.getByTestId('task-list').locator('.task-item')).toHaveCount(5);
  });
});
