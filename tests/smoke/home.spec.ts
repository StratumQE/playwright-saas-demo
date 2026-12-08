import { test, expect } from '../../fixtures/test';

test('@smoke home page lists products', async ({ page, homePage }) => {
  await homePage.goto();

  await expect(page).toHaveTitle(/OWASP Juice Shop/);
  await expect(homePage.productCards.first()).toBeVisible();
});
