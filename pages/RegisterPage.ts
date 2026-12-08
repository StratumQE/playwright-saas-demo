import type { Locator, Page } from '@playwright/test';
import type { Credentials } from '../utils/testData';

export class RegisterPage {
  readonly heading: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly repeatPasswordInput: Locator;
  readonly securityQuestion: Locator;
  readonly securityAnswerInput: Locator;
  readonly registerButton: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'User Registration' });
    this.emailInput = page.getByRole('textbox', { name: 'Email address field' });
    this.passwordInput = page.getByRole('textbox', { name: 'Field for the password' });
    this.repeatPasswordInput = page.getByRole('textbox', { name: 'Field to confirm the password' });
    this.securityQuestion = page.getByRole('combobox', {
      name: 'Selection list for the security question',
    });
    this.securityAnswerInput = page.getByRole('textbox', {
      name: 'Field for the answer to the security question',
    });
    this.registerButton = page.getByRole('button', { name: 'Button to complete the registration' });
  }

  async goto(): Promise<void> {
    // The security-question dropdown is empty until this request returns; wait for it so the
    // first click on the dropdown always opens a populated list.
    const questionsLoaded = this.page.waitForResponse(
      (res) => res.url().includes('/api/SecurityQuestions') && res.ok(),
    );
    await this.page.goto('/#/register');
    await questionsLoaded;
  }

  async register(creds: Credentials): Promise<void> {
    await this.emailInput.fill(creds.email);
    await this.passwordInput.fill(creds.password);
    await this.repeatPasswordInput.fill(creds.password);
    await this.securityQuestion.click();
    await this.page.getByRole('option').first().click();
    await this.securityAnswerInput.fill(creds.securityAnswer);
    await this.registerButton.click();
  }
}
