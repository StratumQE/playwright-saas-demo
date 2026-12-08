import { test, expect } from '../../fixtures/test';

test('@smoke login page shows the login form', async ({ loginPage }) => {
  await loginPage.goto();

  await expect(loginPage.heading).toBeVisible();
  await expect(loginPage.emailInput).toBeVisible();
  await expect(loginPage.passwordInput).toBeVisible();
  await expect(loginPage.loginButton).toBeDisabled();
});
