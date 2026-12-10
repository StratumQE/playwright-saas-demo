import type { Locator, Page } from '@playwright/test';

export class BasketPage {
  readonly heading: Locator;
  readonly total: Locator;
  readonly checkoutButton: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: /^Your Basket/ });
    this.total = page.getByText(/^Total Price:/);
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }

  async goto(): Promise<void> {
    await this.page.goto('/#/basket');
  }

  row(productName: string): Locator {
    return this.page.getByRole('row').filter({
      has: this.page.getByRole('cell', { name: productName, exact: true }),
    });
  }

  quantity(productName: string): Locator {
    return this.row(productName).getByRole('cell').nth(2);
  }

  // Juice Shop's basket icon buttons have no accessible name (an accessibility gap worth
  // reporting), so these target the icon inside the button. Kept here, out of the tests.
  async increase(productName: string): Promise<void> {
    await this.row(productName).locator('button:has([data-icon="plus-square"])').click();
  }

  async remove(productName: string): Promise<void> {
    await this.row(productName).locator('button:has([data-icon="trash-alt"])').click();
  }
}
