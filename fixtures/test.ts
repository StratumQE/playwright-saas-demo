import { test as base, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';

type Pages = {
  homePage: HomePage;
  loginPage: LoginPage;
};

/**
 * Project-wide test object. Import `test` and `expect` from here, not from @playwright/test.
 * - Pre-dismisses Juice Shop's welcome dialog and cookie banner so no test has to click them away.
 * - Exposes page objects as fixtures.
 */
export const test = base.extend<Pages>({
  context: async ({ context, baseURL }, use) => {
    if (!baseURL) throw new Error('baseURL is not set; check BASE_URL in .env');
    await context.addCookies([
      { name: 'welcomebanner_status', value: 'dismiss', url: baseURL },
      { name: 'cookieconsent_status', value: 'dismiss', url: baseURL },
    ]);
    await use(context);
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
});

export { expect };
