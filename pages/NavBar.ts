import type { Locator, Page } from '@playwright/test';

/** Top toolbar, present on every page. */
export class NavBar {
  readonly accountButton: Locator;
  readonly basketButton: Locator;
  readonly accountMenu: Locator;

  constructor(private readonly page: Page) {
    this.accountButton = page.getByRole('button', { name: 'Show/hide account menu' });
    this.basketButton = page.getByRole('button', { name: 'Show the shopping cart' });
    this.accountMenu = page.getByRole('menu');
  }

  async openAccountMenu(): Promise<void> {
    await this.accountButton.click();
  }

  /** The profile entry shows the signed-in user's email. */
  profileItem(): Locator {
    return this.accountMenu.getByRole('menuitem', { name: 'Go to user profile' });
  }

  loginItem(): Locator {
    return this.accountMenu.getByRole('menuitem', { name: 'Go to login page' });
  }

  async logout(): Promise<void> {
    await this.openAccountMenu();
    await this.accountMenu.getByRole('menuitem', { name: 'Logout' }).click();
  }
}
