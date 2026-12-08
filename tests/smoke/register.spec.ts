import { test, expect } from '../../fixtures/test';
import { newCredentials } from '../../utils/testData';

test('@smoke new user can register', async ({ page, registerPage, loginPage }) => {
  const creds = newCredentials();

  await registerPage.goto();
  await registerPage.register(creds);

  await expect(
    page.getByText('Registration completed successfully. You can now log in.'),
  ).toBeVisible();
  await expect(loginPage.heading).toBeVisible();
});
