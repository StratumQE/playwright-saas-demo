# Runbook: the CI gate is red

The `smoke tests` check blocks merging into `main`. When it is red, work through this in order.

## 1. Read the summary (1 minute)

Open the failed run in the **Actions** tab. The **merge report** job's summary lists every failed and flaky test with its file and line.

- **Every test failed** → the app or environment is down, not the code. Go to step 4.
- **One or a few failed** → go to step 2.
- **`lint and typecheck` failed** → run `npm run lint`, `npm run typecheck`, `npm run format:check` locally and fix.

## 2. Open the trace (5 minutes)

1. Download the `playwright-report` artifact from the run and unzip it.
2. Run `npx playwright show-report <unzipped folder>` and open the failed test.
3. Open the **trace**: step through actions, DOM snapshots, network calls and console errors at the moment of failure.

Decide which it is:

| What you see                                         | Cause                | Action                                                                   |
| ---------------------------------------------------- | -------------------- | ------------------------------------------------------------------------ |
| The app shows an error, wrong data, or a broken flow | **Real bug**         | Good: the gate did its job. Fix the app (or report it) and do not merge. |
| The UI changed on purpose (new label, moved button)  | **Test out of date** | Update the page object, not the test.                                    |
| An element appeared late, a request had not finished | **Timing / flaky**   | Go to step 3.                                                            |

## 3. Flaky test

1. Reproduce: `npm run test:flaky-check`, or in GitHub **Actions → ci → Run workflow** with `repeat` = 10.
2. Find what the test should wait for (a response, an element's content) and wait for that. Never add a sleep.
3. Cannot fix it today? Add `@quarantine` to its title, log it in `docs/FLAKY.md`, and fix or delete it within a week.
4. A test that only passed on retry shows as **Flaky** in the summary. It still passes the gate, but log it.

## 4. Environment problem

- `Initialize containers` failed with "Docker pull failed" → the image registry could not be reached, and no test ran. Use **Re-run failed jobs** once. If it fails again, check the registry's status page. Add a line to the log below.
- `Wait for Juice Shop` step timed out → the app container did not start. Re-run the job; if it persists, check the image tag in `ci.yml`.
- `Check container matches @playwright/test` failed → `@playwright/test` was upgraded without the CI image. Set `PLAYWRIGHT_VERSION` and the `container.image` tag in `ci.yml` to the same version.
- GitHub itself is having trouble → check githubstatus.com, then re-run.

## 5. Re-run rules

- Re-run once for an obvious infrastructure blip. Never re-run until green to get past a real failure.
- If a re-run passes, the test is flaky: log it (step 3).

## Notifications

- Pull requests: the author sees the red check.
- `main` and the nightly run: GitHub emails whoever triggered the run, and a Slack message is posted if the `SLACK_WEBHOOK_URL` repository secret is set.

## Red run log

Every red run on `main` or the nightly schedule gets a line here, whatever the cause.

| Run                                                                                      | Cause                                                | Tests at fault | Action                                         | Triaged    |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------------- | -------------- | ---------------------------------------------- | ---------- |
| [2026-12-24](https://github.com/StratumQE/playwright-saas-demo/actions/runs/51503479701) | Docker image pull failed on shard 1 after 3 attempts | None           | Next nightly run passed; added step 4 guidance | 2026-12-29 |
