import type { Locator, Page } from '@playwright/test';

export class ProductDialog {
  readonly dialog: Locator;
  readonly closeButton: Locator;

  constructor(page: Page) {
    this.dialog = page.getByRole('dialog');
    this.closeButton = this.dialog.getByRole('button', { name: 'Close Dialog' });
  }

  heading(name: string): Locator {
    return this.dialog.getByRole('heading', { name, level: 1 });
  }
}
