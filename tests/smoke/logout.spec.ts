import { test, expect } from '../../fixtures/test';

test('@smoke signed-in user can log out', async ({ homePage, navBar, signedInUser }) => {
  await homePage.goto();
  await navBar.openAccountMenu();
  await expect(navBar.profileItem()).toContainText(signedInUser.email);
  await navBar.accountMenu.press('Escape');

  await navBar.logout();

  await navBar.openAccountMenu();
  await expect(navBar.loginItem()).toBeVisible();
});
