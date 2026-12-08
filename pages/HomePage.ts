import type { Locator, Page } from '@playwright/test';

/** Product listing: the home page and search results share this view. */
export class HomePage {
  readonly productCards: Locator;
  readonly noResults: Locator;

  constructor(private readonly page: Page) {
    // Only real product tiles: the empty-state message is also a mat-card.
    this.productCards = page.locator('mat-card').filter({
      has: page.getByRole('button', { name: 'Click for more information about the product' }),
    });
    this.noResults = page.getByText('No results found');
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

  async addToBasket(name: string): Promise<void> {
    await this.productCard(name).getByRole('button', { name: 'Add to Basket' }).click();
  }

  async openProduct(name: string): Promise<void> {
    await this.productCard(name)
      .getByRole('button', { name: 'Click for more information about the product' })
      .click();
  }
}
