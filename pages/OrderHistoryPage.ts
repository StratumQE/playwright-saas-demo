import type { Locator, Page } from '@playwright/test';

export class OrderHistoryPage {
  constructor(private readonly page: Page) {}

  async goto(): Promise<void> {
    await this.page.goto('/#/order-history');
  }

  order(orderId: string): Locator {
    return this.page.getByText(orderId);
  }
}
