import { test, expect } from '@playwright/test';

test.use({ baseURL: 'https://www.saucedemo.com', testIdAttribute: 'data-test' });

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('username').fill('standard_user');
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();
  await expect(page).toHaveURL(/inventory\.html/);
});

test('sorting by price ascending puts the cheapest product first', async ({ page }) => {
  const sortSelect = page.getByTestId('product-sort-container');
  await sortSelect.selectOption('lohi');
  await expect(sortSelect).toHaveValue('lohi');
  await expect(page.getByTestId('inventory-item-price').first()).toHaveText('$7.99');
});

test('sorting by name Z–A, chosen by label', async ({ page }) => {
  await page.getByTestId('product-sort-container').selectOption({ label: 'Name (Z to A)' });
  await expect(page.getByTestId('inventory-item-name').first())
    .toHaveText('Test.allTheThings() T-Shirt (Red)');
});

test('sorting by price descending puts the most expensive product first', async ({ page }) => {
  const sortSelect = page.getByTestId('product-sort-container');
  await sortSelect.selectOption({ label: 'Price (high to low)' });
  await expect(sortSelect).toHaveValue('hilo');
  await expect(page.getByTestId('inventory-item-price').first()).toHaveText('$49.99');
});
