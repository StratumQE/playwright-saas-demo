# Flaky test log

Every flaky test gets an entry here and the `@quarantine` tag until it is fixed or deleted (within a week).

Check for flakes with `npm run test:flaky-check` (every smoke test 10 times).

| Date       | Test                                          | Symptom                                          | Root cause                                                                        | Fix                                                | Status             |
| ---------- | --------------------------------------------- | ------------------------------------------------ | --------------------------------------------------------------------------------- | -------------------------------------------------- | ------------------ |
| 2026-12-08 | `register.spec.ts` new user can register      | Timed out waiting for a security-question option | Dropdown was clicked before `/api/SecurityQuestions` returned, so it opened empty | `RegisterPage.goto()` waits for that response      | Fixed before merge |
| 2026-12-08 | `feedback.spec.ts` customer can send feedback | "Unexpected CAPTCHA" with an empty string        | CAPTCHA is fetched after the form renders; it was read too early                  | `ContactPage` waits until the CAPTCHA holds digits | Fixed before merge |

Baseline 2026-12-08: 150 / 150 passed (`--repeat-each=10`, 4 workers, local).

Baseline 2026-12-29, with payment and API tests: 280 / 280 as expected, 0 flaky (same settings).
