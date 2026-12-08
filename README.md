# playwright-saas-demo

End-to-end test suite built with **Playwright + TypeScript**, gated in **GitHub Actions**, running against [OWASP Juice Shop](https://github.com/juice-shop/juice-shop) in Docker.

[![smoke](https://github.com/StratumQE/playwright-saas-demo/actions/workflows/smoke.yml/badge.svg)](https://github.com/StratumQE/playwright-saas-demo/actions/workflows/smoke.yml)

## Quickstart

Needs Node 22 and Docker.

```bash
npm ci
npx playwright install chromium
cp .env.example .env
npm run app:up        # starts Juice Shop on localhost:3000
npm run test:smoke
npm run report        # open the HTML report
```

## What it covers

15 `@smoke` tests on the critical journeys, run on every pull request:

| Area      | Tests                                                                                        |
| --------- | -------------------------------------------------------------------------------------------- |
| Catalogue | home page lists products, search finds a product, empty search state, product details dialog |
| Accounts  | register, log in, wrong password rejected, log out, login form                               |
| Basket    | add from catalogue, items and total, increase quantity, remove item                          |
| Checkout  | basket leads to address selection                                                            |
| Feedback  | submit feedback (solves the CAPTCHA)                                                         |

Stability: 150 of 150 passed with `--repeat-each=10` across 4 parallel workers. Each test creates its own user through the API, so tests never share state.

## How the framework works

- **API for setup, UI for what is under test.** `utils/api.ts` registers users, logs in and fills baskets over REST in milliseconds.
- **`signedInUser` fixture.** Logs in through the API and hands the session to the browser, so tests start signed in and never click through the login screen (only the login tests do).
- **Page objects** in `pages/` hold locators and user actions; tests hold the assertions.
- **No sleeps.** Waits are tied to real signals (a network response, an element's content).

## Layout

```
tests/smoke/       critical, fast checks tagged @smoke (run on every pull request)
tests/regression/  broader coverage tagged @regression
tests/api/         request-level tests
pages/             page objects
fixtures/          shared test setup (import test/expect from here)
scripts/           helper scripts (wait for the app to boot)
docs/              conventions and technical decisions
```

## Scripts

| Script                                        | What it does                                    |
| --------------------------------------------- | ----------------------------------------------- |
| `npm run app:up` / `app:down`                 | Start / stop Juice Shop                         |
| `npm test`                                    | All tests                                       |
| `npm run test:smoke`                          | Smoke tests only                                |
| `npm run test:ui`                             | Playwright UI mode                              |
| `npm run test:flaky-check`                    | Every smoke test 10 times, to catch flaky tests |
| `npm run lint` / `typecheck` / `format:check` | Static checks (also run in CI)                  |

See [docs/CONVENTIONS.md](docs/CONVENTIONS.md) and [docs/DECISIONS.md](docs/DECISIONS.md).

> Juice Shop is intentionally vulnerable. It runs on localhost only; never expose it publicly.
