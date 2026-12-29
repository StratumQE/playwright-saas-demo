import { test, expect } from '../../fixtures/test';
import { authHeaders } from '../../utils/api';
import { TEST_ADDRESS, TEST_CARD } from '../../utils/testData';

const APPLE = 'Apple Juice (1000ml)';
const ONE_DAY_DELIVERY = '1';

test('@smoke API basket returns the products and quantities added', async ({
  request,
  api,
  apiUser,
}) => {
  await api.addToBasket(apiUser, APPLE, 2);

  const res = await request.get(`/rest/basket/${apiUser.basketId}`, {
    headers: authHeaders(apiUser),
  });

  expect(res.status()).toBe(200);
  expect(await res.json()).toMatchObject({
    data: { Products: [{ name: APPLE, price: 1.99, BasketItem: { quantity: 2 } }] },
  });
});

test('@smoke API refuses more items than are in stock', async ({ request, api, apiUser }) => {
  const res = await request.post('/api/BasketItems', {
    headers: authHeaders(apiUser),
    data: {
      ProductId: await api.productId(APPLE),
      BasketId: apiUser.basketId,
      quantity: 100_000,
    },
  });

  expect(res.status()).toBe(400);
});

test('@smoke API order is charged correctly and empties the basket', async ({
  request,
  api,
  apiUser,
}) => {
  const headers = authHeaders(apiUser);
  await api.addToBasket(apiUser, APPLE, 2);
  const addressId = await api.addAddress(apiUser, TEST_ADDRESS);
  const paymentId = await api.addCard(apiUser, TEST_CARD);

  const checkout = await request.post(`/rest/basket/${apiUser.basketId}/checkout`, {
    headers,
    data: {
      couponData: '',
      orderDetails: {
        paymentId: String(paymentId),
        addressId: String(addressId),
        deliveryMethodId: ONE_DAY_DELIVERY,
      },
    },
  });

  expect(checkout.status()).toBe(200);
  const { orderConfirmation } = (await checkout.json()) as { orderConfirmation: string };

  const history = await request.get('/rest/order-history', { headers });
  const { data: orders } = (await history.json()) as { data: unknown[] };
  expect(orders).toHaveLength(1);
  expect(orders[0]).toMatchObject({
    orderId: orderConfirmation,
    totalPrice: 4.97,
    deliveryPrice: 0.99,
    products: [{ name: APPLE, quantity: 2, total: 3.98 }],
  });

  const basket = await request.get(`/rest/basket/${apiUser.basketId}`, { headers });
  expect(await basket.json()).toMatchObject({ data: { Products: [] } });
});
