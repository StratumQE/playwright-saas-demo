import type { Locator, Page } from '@playwright/test';

export class HomePage {
  readonly productCards: Locator;

  constructor(private readonly page: Page) {
    this.productCards = page.locator('mat-card');
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  async search(term: string): Promise<void> {
    await this.page.goto(`/#/search?q=${encodeURIComponent(term)}`);
  }

  productCard(name: string): Locator {
    // Exact match: a plain hasText filter would let "Apple Juice" also match "Pineapple Juice".
    return this.productCards.filter({ has: this.page.getByText(name, { exact: true }) });
  }
}
