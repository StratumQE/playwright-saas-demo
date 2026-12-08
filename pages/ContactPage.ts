import type { Locator, Page } from '@playwright/test';
import { solveCaptcha } from '../utils/captcha';

/** Customer Feedback form. */
export class ContactPage {
  readonly heading: Locator;
  readonly commentInput: Locator;
  readonly rating: Locator;
  readonly captcha: Locator;
  readonly captchaInput: Locator;
  readonly submitButton: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Customer Feedback' });
    this.commentInput = page.getByRole('textbox', {
      name: 'Field for entering the comment or the feedback',
    });
    this.rating = page.getByRole('slider');
    this.captcha = page.locator('code#captcha');
    this.captchaInput = page.getByRole('textbox', {
      name: 'Field for the result of the CAPTCHA code',
    });
    this.submitButton = page.getByRole('button', { name: 'Button to send the review' });
  }

  async goto(): Promise<void> {
    await this.page.goto('/#/contact');
  }

  async submitFeedback(comment: string, stars: number): Promise<void> {
    await this.commentInput.fill(comment);
    await this.rating.focus();
    await this.page.keyboard.press('Home');
    for (let i = 1; i < stars; i++) await this.page.keyboard.press('ArrowRight');
    // The CAPTCHA is fetched after the form renders; wait until it holds an expression.
    await this.captcha.filter({ hasText: /\d/ }).waitFor();
    const expression = (await this.captcha.textContent())?.trim() ?? '';
    await this.captchaInput.fill(String(solveCaptcha(expression)));
    await this.submitButton.click();
  }
}
