import { test, expect } from '../../fixtures/test';

const APPLE = 'Apple Juice (1000ml)';

test('@smoke signed-in user can add a product to the basket', async ({
  page,
  homePage,
  navBar,
  signedInUser: _user,
}) => {
  await homePage.search('Apple Juice');

  await homePage.addToBasket(APPLE);

  await expect(page.getByText(`Placed ${APPLE} into basket.`)).toBeVisible();
  await expect(navBar.basketButton).toContainText('1');
});

test('@smoke basket lists its items and the total', async ({ api, basketPage, signedInUser }) => {
  await api.addToBasket(signedInUser, APPLE);

  await basketPage.goto();

  await expect(basketPage.heading).toContainText(signedInUser.email);
  await expect(basketPage.row(APPLE)).toBeVisible();
  await expect(basketPage.total).toHaveText('Total Price: 1.99¤');
});

test('@smoke basket quantity can be increased', async ({ api, basketPage, signedInUser }) => {
  await api.addToBasket(signedInUser, APPLE);
  await basketPage.goto();

  await basketPage.increase(APPLE);

  await expect(basketPage.quantity(APPLE)).toHaveText('2');
  await expect(basketPage.total).toHaveText('Total Price: 3.98¤');
});

test('@smoke item can be removed from the basket', async ({ api, basketPage, signedInUser }) => {
  await api.addToBasket(signedInUser, APPLE);
  await basketPage.goto();

  await basketPage.remove(APPLE);

  await expect(basketPage.row(APPLE)).toHaveCount(0);
  await expect(basketPage.total).toHaveText('Total Price: 0¤');
});
