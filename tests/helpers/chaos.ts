import type { Page } from '@playwright/test';

// The Chaos pop-up (S6) appears 2-6 seconds after loading and covers the page.
// The handler closes it automatically, whenever it appears, before any action or assertion.
export const closePromoAutomatically = async (page: Page): Promise<void> => {
  const promo = page.getByTestId('close-promo-btn');
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
};
