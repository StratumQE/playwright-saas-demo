import { test, expect } from '../../fixtures/test';

test('@smoke search returns the matching product', async ({ homePage }) => {
  await homePage.search('apple');

  await expect(homePage.productCard('Apple Juice (1000ml)')).toBeVisible();
  await expect(homePage.productCard('Banana Juice (1000ml)')).toHaveCount(0);
});
