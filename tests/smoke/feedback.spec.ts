import { test, expect } from '../../fixtures/test';

test('@smoke customer can send feedback', async ({ page, contactPage }) => {
  await contactPage.goto();
  await expect(contactPage.heading).toBeVisible();

  await contactPage.submitFeedback('Great juice, fast delivery.', 5);

  await expect(page.getByText('Thank you so much for your amazing 5-star feedback!')).toBeVisible();
});
