import { test, expect } from '../../fixtures/test';
import { TEST_ADDRESS, TEST_CARD } from '../../utils/testData';

const APPLE = 'Apple Juice (1000ml)';

test('@smoke customer can pay by card and sees the order in their history', async ({
  page,
  api,
  basketPage,
  checkoutPage,
  orderHistoryPage,
  signedInUser,
}) => {
  await api.addToBasket(signedInUser, APPLE, 2);
  await api.addAddress(signedInUser, TEST_ADDRESS);
  await api.addCard(signedInUser, TEST_CARD);
  await basketPage.goto();

  await basketPage.checkoutButton.click();
  await checkoutPage.chooseAddress(TEST_ADDRESS.fullName);
  await checkoutPage.chooseDelivery('One Day Delivery');
  await checkoutPage.chooseCard('1111');

  // 2 x 1.99 plus 0.99 delivery: the customer must be charged exactly this.
  await expect(checkoutPage.summaryLine('Items')).toContainText('3.98¤');
  await expect(checkoutPage.summaryLine('Delivery')).toContainText('0.99¤');
  await expect(checkoutPage.summaryLine('Total Price')).toContainText('4.97¤');

  await checkoutPage.placeOrder();

  await expect(checkoutPage.confirmation).toBeVisible();
  await expect(page).toHaveURL(/#\/order-completion\/[\w-]+$/);
  const orderId = page.url().split('/').pop()!;

  await orderHistoryPage.goto();
  await expect(orderHistoryPage.order(orderId)).toBeVisible();
});
