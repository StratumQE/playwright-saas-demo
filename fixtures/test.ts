import { test as base, expect } from '@playwright/test';
import { BasketPage } from '../pages/BasketPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { ContactPage } from '../pages/ContactPage';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { NavBar } from '../pages/NavBar';
import { OrderHistoryPage } from '../pages/OrderHistoryPage';
import { ProductDialog } from '../pages/ProductDialog';
import { RegisterPage } from '../pages/RegisterPage';
import { JuiceShopApi, type SignedInUser } from '../utils/api';
import { newCredentials, type Credentials } from '../utils/testData';

type Fixtures = {
  api: JuiceShopApi;
  /** A fresh user that exists in the app but is not logged in. */
  registeredUser: Credentials;
  /** A fresh user with an API token. No browser: use it for API tests. */
  apiUser: SignedInUser;
  /** A second, unrelated user, for checking that one user cannot reach another's data. */
  otherUser: SignedInUser;
  /** A fresh user, logged in through the API; the browser starts already signed in. */
  signedInUser: SignedInUser;
  homePage: HomePage;
  loginPage: LoginPage;
  registerPage: RegisterPage;
  navBar: NavBar;
  productDialog: ProductDialog;
  basketPage: BasketPage;
  checkoutPage: CheckoutPage;
  orderHistoryPage: OrderHistoryPage;
  contactPage: ContactPage;
};

/**
 * Project-wide test object. Import `test` and `expect` from here, not from @playwright/test.
 */
export const test = base.extend<Fixtures>({
  // Pre-dismiss the welcome dialog and cookie banner so no test has to click them away.
  context: async ({ context, baseURL }, use) => {
    if (!baseURL) throw new Error('baseURL is not set; check BASE_URL in .env');
    await context.addCookies([
      { name: 'welcomebanner_status', value: 'dismiss', url: baseURL },
      { name: 'cookieconsent_status', value: 'dismiss', url: baseURL },
    ]);
    await use(context);
  },

  api: async ({ request }, use) => {
    await use(new JuiceShopApi(request));
  },

  registeredUser: async ({ api }, use) => {
    const creds = newCredentials();
    await api.registerUser(creds);
    await use(creds);
  },

  apiUser: async ({ api, registeredUser }, use) => {
    await use(await api.login(registeredUser));
  },

  otherUser: async ({ api }, use) => {
    const creds = newCredentials();
    await api.registerUser(creds);
    await use(await api.login(creds));
  },

  // Takes a user logged in through the API, then hands the session to the browser the same way the app does
  // (token cookie + localStorage, basket id in sessionStorage). Skips the login screen entirely.
  signedInUser: async ({ apiUser: user, context, baseURL }, use) => {
    await context.addCookies([{ name: 'token', value: user.token, url: baseURL! }]);
    await context.addInitScript(
      ([token, basketId]) => {
        window.localStorage.setItem('token', token);
        window.sessionStorage.setItem('bid', basketId);
      },
      [user.token, user.basketId] as const,
    );
    await use(user);
  },

  homePage: async ({ page }, use) => use(new HomePage(page)),
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  registerPage: async ({ page }, use) => use(new RegisterPage(page)),
  navBar: async ({ page }, use) => use(new NavBar(page)),
  productDialog: async ({ page }, use) => use(new ProductDialog(page)),
  basketPage: async ({ page }, use) => use(new BasketPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
  orderHistoryPage: async ({ page }, use) => use(new OrderHistoryPage(page)),
  contactPage: async ({ page }, use) => use(new ContactPage(page)),
});

export { expect };
