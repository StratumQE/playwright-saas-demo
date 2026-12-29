# Conventions

## Tests

- Import `test` and `expect` from `fixtures/test`, never directly from `@playwright/test`.
- Titles start with a tag: `@smoke` (critical, fast, stable) or `@regression` (broader coverage).
- One user journey per file. Tests are independent and can run in any order or in parallel.
- No fixed sleeps (`waitForTimeout`). Use web-first assertions (`await expect(locator)...`).
- Set up state through the API or cookies, not by clicking through the UI, unless the UI is what is under test.

## API tests

- They live in `tests/api/` and use `apiUser`, which has a token but opens no browser.
- Check the status code and the fields that matter to a customer (price, quantity, owner), not the whole body.
- Every endpoint that returns personal data gets an access check with `otherUser`.
- A real bug the app will not fix yet is marked `test.fail()` and listed in `docs/KNOWN_DEFECTS.md`. Never delete or weaken the check.

## Locators, in this order

1. `getByRole` (with an accessible name)
2. `getByLabel` / `getByPlaceholder` / `getByText`
3. `getByTestId`
4. CSS, last resort, kept inside a page object. Never XPath.

## Fixtures and data

- Need a user? Ask for `registeredUser` (exists, logged out) or `signedInUser` (browser already logged in).
- Set up preconditions with the `api` fixture (for example `api.addToBasket(...)`), then test the UI.
- Fixtures used only for their side effect are named with a leading underscore: `signedInUser: _user`.
- Every test creates its own data. Never depend on data another test created.

## Waiting

- Wait for a real signal: a web-first assertion, a network response (`waitForResponse`), or a locator's content (`locator.filter({ hasText }).waitFor()`).

## Page objects

- One class per page or component in `pages/`. Expose locators and user-level actions, not assertions.
- Keep them small; add methods only when a test needs them.

## Flaky tests

- A flaky test gets the `@quarantine` tag and an entry in `docs/FLAKY.md` (date, symptom, suspected cause).
- Quarantined tests are fixed or deleted within a week. The target is "flake-managed", not "zero flake".

## Secrets and data

- No credentials, tokens or `.env` files in git. Locally use `.env`; in CI use GitHub secrets.
- No employer or client code, names or data anywhere in this repo.
