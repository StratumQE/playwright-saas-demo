# Technical decisions

| Decision       | Choice                                                          | Reason                                                                                 |
| -------------- | --------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Runtime        | Node 22 LTS (`.nvmrc`)                                          | Current LTS, native `fetch`                                                            |
| Language       | TypeScript, strict                                              | Catches mistakes before a test runs                                                    |
| Test runner    | Playwright Test                                                 | Auto-waiting, traces, parallelism, API testing in one tool                             |
| Browsers       | Chromium first                                                  | Fast CI; add Firefox/WebKit when a client needs it                                     |
| App under test | OWASP Juice Shop `v20.5.0` in Docker                            | Free, realistic, runs identically locally and in CI; pinned so upgrades are deliberate |
| Lint / format  | ESLint (typescript-eslint, eslint-plugin-playwright) + Prettier | Enforces conventions automatically                                                     |
| CI             | GitHub Actions                                                  | Where the target clients already are                                                   |
| Branching      | `main` protected, work through pull requests                    | The smoke check gates every merge                                                      |
| Dependencies   | Exact versions (`--save-exact`)                                 | Reproducible installs                                                                  |
