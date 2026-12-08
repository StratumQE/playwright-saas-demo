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

| Script                                        | What it does                   |
| --------------------------------------------- | ------------------------------ |
| `npm run app:up` / `app:down`                 | Start / stop Juice Shop        |
| `npm test`                                    | All tests                      |
| `npm run test:smoke`                          | Smoke tests only               |
| `npm run test:ui`                             | Playwright UI mode             |
| `npm run lint` / `typecheck` / `format:check` | Static checks (also run in CI) |

See [docs/CONVENTIONS.md](docs/CONVENTIONS.md) and [docs/DECISIONS.md](docs/DECISIONS.md).

> Juice Shop is intentionally vulnerable. It runs on localhost only; never expose it publicly.
