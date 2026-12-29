# playwright-saas-demo

End-to-end test suite built with **Playwright + TypeScript**, gated in **GitHub Actions**, running against [OWASP Juice Shop](https://github.com/juice-shop/juice-shop) in Docker.

[![ci](https://github.com/StratumQE/playwright-saas-demo/actions/workflows/ci.yml/badge.svg)](https://github.com/StratumQE/playwright-saas-demo/actions/workflows/ci.yml)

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

28 `@smoke` tests on the critical journeys, 16 through the browser and 12 directly against the API, run on every pull request:

| Area              | Tests                                                                                                               |
| ----------------- | ------------------------------------------------------------------------------------------------------------------- |
| Catalogue         | home page lists products, search finds a product, empty search state, product details dialog                        |
| Accounts          | register, log in, wrong password rejected, log out, login form                                                      |
| Basket            | add from catalogue, items and total, increase quantity, remove item                                                 |
| Checkout          | basket leads to address selection                                                                                   |
| Payment           | pay by card from basket to confirmation, exact total charged, order appears in the history                          |
| Feedback          | submit feedback (solves the CAPTCHA)                                                                                |
| API: accounts     | login, wrong password, duplicate email                                                                              |
| API: orders       | basket contents, stock limit, order total and emptied basket                                                        |
| API: access rules | login required for basket and checkout; users cannot read each other's address, card or basket; card numbers masked |

**It catches a real access bug** that Juice Shop contains on purpose: any signed-in user can read another user's basket. The check stays in the suite, marked as a known defect: see [docs/KNOWN_DEFECTS.md](docs/KNOWN_DEFECTS.md).

Not covered yet: performance, accessibility, and browsers other than Chromium.

Stability: 280 of 280 runs gave the expected result with `--repeat-each=10` across 4 parallel workers (2026-12-29, local), including 10 runs of the known-defect check. Each test creates its own user through the API, so tests never share state.

## How the framework works

- **API for setup, UI for what is under test.** `utils/api.ts` registers users, logs in and fills baskets over REST in milliseconds.
- **`signedInUser` fixture.** Logs in through the API and hands the session to the browser, so tests start signed in and never click through the login screen (only the login tests do).
- **Page objects** in `pages/` hold locators and user actions; tests hold the assertions.
- **No sleeps.** Waits are tied to real signals (a network response, an element's content).

## CI pipeline

[`.github/workflows/ci.yml`](.github/workflows/ci.yml) runs on every pull request, on `main`, nightly, and on demand.

```
lint and typecheck ─────────────────────────────────────────┐
e2e shard 1/2 ─┬─> smoke tests (required check, blocks merge) ├─> notify on failure (main, nightly)
e2e shard 2/2 ─┴─> merge report (HTML + run summary) ──> publish report (GitHub Pages, opt-in)
```

- **Sharded** across parallel jobs; one fixed `smoke tests` check gates merging however many shards there are.
- **No browser install step:** tests run in the official Playwright container image.
- **One merged report** with traces for every failure, plus a pass/fail/flaky summary on the run page.
- **Nightly** run of the full suite; **manual** runs can repeat every test N times to hunt flaky tests.
- **Red build?** Follow [docs/RUNBOOK.md](docs/RUNBOOK.md).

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
