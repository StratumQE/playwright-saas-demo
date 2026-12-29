import { test, expect } from '../../fixtures/test';
import { authHeaders } from '../../utils/api';
import { TEST_ADDRESS, TEST_CARD } from '../../utils/testData';

test('@smoke API basket needs a login', async ({ request, apiUser }) => {
  const res = await request.get(`/rest/basket/${apiUser.basketId}`);

  expect(res.status()).toBe(401);
});

test('@smoke API checkout needs a login', async ({ request, apiUser }) => {
  const res = await request.post(`/rest/basket/${apiUser.basketId}/checkout`, { data: {} });

  expect(res.status()).toBe(401);
});

test("@smoke API hides one user's address from another", async ({
  request,
  api,
  apiUser,
  otherUser,
}) => {
  const id = await api.addAddress(apiUser, TEST_ADDRESS);

  const owner = await request.get(`/api/Addresss/${id}`, { headers: authHeaders(apiUser) });
  const stranger = await request.get(`/api/Addresss/${id}`, { headers: authHeaders(otherUser) });

  expect(owner.status()).toBe(200);
  expect(stranger.status()).toBe(400);
  expect(await stranger.text()).not.toContain(TEST_ADDRESS.streetAddress);
});

test("@smoke API hides one user's card from another", async ({
  request,
  api,
  apiUser,
  otherUser,
}) => {
  const id = await api.addCard(apiUser, TEST_CARD);

  const stranger = await request.get(`/api/Cards/${id}`, { headers: authHeaders(otherUser) });

  expect(stranger.status()).toBe(400);
  expect(await stranger.text()).not.toContain('1111');
});

test('@smoke API never returns a full card number when listing cards', async ({
  request,
  api,
  apiUser,
}) => {
  await api.addCard(apiUser, TEST_CARD);

  const res = await request.get('/api/Cards', { headers: authHeaders(apiUser) });

  expect(res.status()).toBe(200);
  expect(await res.json()).toMatchObject({ data: [{ cardNum: '************1111' }] });
});

// Known defect, see docs/KNOWN_DEFECTS.md. test.fail() expects this check to fail: the day the
// app is fixed, the run goes red as a reminder to remove the marker.
test("@smoke API hides one user's basket from another", async ({ request, apiUser, otherUser }) => {
  test.fail(true, 'Juice Shop lets any signed-in user read any basket');

  const res = await request.get(`/rest/basket/${apiUser.basketId}`, {
    headers: authHeaders(otherUser),
  });

  expect(res.ok()).toBe(false);
});
