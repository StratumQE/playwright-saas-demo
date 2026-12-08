# Conventions

## Tests

- Import `test` and `expect` from `fixtures/test`, never directly from `@playwright/test`.
- Titles start with a tag: `@smoke` (critical, fast, stable) or `@regression` (broader coverage).
- One user journey per file. Tests are independent and can run in any order or in parallel.
- No fixed sleeps (`waitForTimeout`). Use web-first assertions (`await expect(locator)...`).
- Set up state through the API or cookies, not by clicking through the UI, unless the UI is what is under test.

## Locators, in this order

1. `getByRole` (with an accessible name)
2. `getByLabel` / `getByPlaceholder` / `getByText`
3. `getByTestId`
4. CSS, last resort, kept inside a page object. Never XPath.

## Page objects

- One class per page or component in `pages/`. Expose locators and user-level actions, not assertions.
- Keep them small; add methods only when a test needs them.

## Flaky tests

- A flaky test gets the `@quarantine` tag and an entry in `docs/FLAKY.md` (date, symptom, suspected cause).
- Quarantined tests are fixed or deleted within a week. The target is "flake-managed", not "zero flake".

## Secrets and data

- No credentials, tokens or `.env` files in git. Locally use `.env`; in CI use GitHub secrets.
- No employer or client code, names or data anywhere in this repo.
