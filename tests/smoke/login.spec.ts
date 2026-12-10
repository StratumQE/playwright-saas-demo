import { test, expect } from '../../fixtures/test';

test('@smoke login page shows the login form', async ({ loginPage }) => {
  await loginPage.goto();

  await expect(loginPage.heading).toBeVisible();
  await expect(loginPage.emailInput).toBeVisible();
  await expect(loginPage.passwordInput).toBeVisible();
  await expect(loginPage.loginButton).toBeDisabled();
});

test('@smoke user can log in with valid credentials', async ({
  page,
  loginPage,
  navBar,
  registeredUser,
}) => {
  await loginPage.goto();
  await loginPage.login(registeredUser.email, registeredUser.password);

  await expect(page).toHaveURL(/#\/search/);
  await navBar.openAccountMenu();
  await expect(navBar.profileItem()).toContainText(registeredUser.email);
});

test('@smoke login with a wrong password is rejected', async ({
  page,
  loginPage,
  registeredUser,
}) => {
  await loginPage.goto();
  await loginPage.login(registeredUser.email, 'not-the-password');

  await expect(loginPage.error).toHaveText('Invalid email or password.');
  await expect(page).toHaveURL(/#\/login/);
});
