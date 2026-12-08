import { test, expect } from '../../fixtures/test';

test('@smoke product details open in a dialog', async ({ homePage, productDialog }) => {
  await homePage.search('Apple Juice');

  await homePage.openProduct('Apple Juice (1000ml)');

  await expect(productDialog.heading('Apple Juice (1000ml)')).toBeVisible();
  await expect(productDialog.dialog).toContainText('1.99¤');
  await productDialog.closeButton.click();
  await expect(productDialog.dialog).toBeHidden();
});
