import type { Locator, Page } from '@playwright/test';

/** The checkout steps after the basket: address, delivery, payment, review, confirmation. */
export class CheckoutPage {
  readonly confirmation: Locator;

  constructor(private readonly page: Page) {
    this.confirmation = page.getByRole('heading', { name: 'Thank you for your purchase!' });
  }

  async chooseAddress(fullName: string): Promise<void> {
    await this.selectRow(fullName);
    await this.page.getByRole('button', { name: 'Continue' }).click();
  }

  async chooseDelivery(method: string): Promise<void> {
    await this.selectRow(method);
    await this.page.getByRole('button', { name: 'Proceed to delivery method selection' }).click();
  }

  async chooseCard(lastFourDigits: string): Promise<void> {
    await this.selectRow(lastFourDigits);
    await this.page.getByRole('button', { name: 'Proceed to review' }).click();
  }

  /** A line of the order summary, for example "Items", "Delivery" or "Total Price". */
  summaryLine(label: string): Locator {
    return this.page.getByRole('row').filter({
      has: this.page.getByRole('cell', { name: label, exact: true }),
    });
  }

  async placeOrder(): Promise<void> {
    await this.page.getByRole('button', { name: 'Complete your purchase' }).click();
  }

  private async selectRow(text: string): Promise<void> {
    await this.page.getByRole('row').filter({ hasText: text }).getByRole('radio').click();
  }
}
