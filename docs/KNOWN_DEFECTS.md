# Known defects in the app under test

Bugs the suite has found that are not fixed. Each has a check marked `test.fail()`: it documents the correct behaviour, does not block unrelated merges, and turns the run red once the app is fixed, as a reminder to remove the marker.

| Found      | Severity | Defect                                                                                                                 | Check                                                             |
| ---------- | -------- | ---------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| 2026-12-29 | High     | Any signed-in user can read any other user's basket: `GET /rest/basket/{id}` checks for a login but not for the owner. | `tests/api/access.spec.ts` "hides one user's basket from another" |

Juice Shop contains this bug on purpose, for training. In a client's product it would be reported the same day and would block the release.
