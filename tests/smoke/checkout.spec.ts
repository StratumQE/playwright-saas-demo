import { test, expect } from '../../fixtures/test';

test('@smoke checkout starts at address selection', async ({
  page,
  api,
  basketPage,
  signedInUser,
}) => {
  await api.addToBasket(signedInUser, 'Apple Juice (1000ml)');
  await basketPage.goto();

  await basketPage.checkoutButton.click();

  await expect(page).toHaveURL(/#\/address\/select/);
  await expect(page.getByRole('heading', { name: 'Select an address' })).toBeVisible();
});
