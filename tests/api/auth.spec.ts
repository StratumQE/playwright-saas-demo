import { test, expect } from '../../fixtures/test';
import { newCredentials } from '../../utils/testData';

test('@smoke API login returns a token and a basket', async ({ request, registeredUser }) => {
  const res = await request.post('/rest/user/login', {
    data: { email: registeredUser.email, password: registeredUser.password },
  });

  expect(res.status()).toBe(200);
  expect(await res.json()).toMatchObject({
    authentication: {
      token: expect.stringMatching(/^[\w-]+\.[\w-]+\.[\w-]+$/),
      bid: expect.any(Number),
      umail: registeredUser.email,
    },
  });
});

test('@smoke API login with a wrong password returns 401', async ({ request, registeredUser }) => {
  const res = await request.post('/rest/user/login', {
    data: { email: registeredUser.email, password: 'not-the-password' },
  });

  expect(res.status()).toBe(401);
  expect(await res.text()).toBe('Invalid email or password.');
});

test('@smoke API rejects a second account with the same email', async ({
  request,
  registeredUser,
}) => {
  const { password, securityAnswer } = newCredentials();

  const res = await request.post('/api/Users', {
    data: {
      email: registeredUser.email,
      password,
      passwordRepeat: password,
      securityQuestion: { id: 1 },
      securityAnswer,
    },
  });

  expect(res.status()).toBe(400);
  expect(await res.json()).toMatchObject({
    errors: [{ field: 'email', message: 'email must be unique' }],
  });
});
