import { test, expect } from '@playwright/test';

test('a non-existent page returns an error status', async ({ page }) => {
  const response = await page.goto('/pagina-care-nu-exista.html');
  expect(response?.status()).toBeGreaterThanOrEqual(400);
});
