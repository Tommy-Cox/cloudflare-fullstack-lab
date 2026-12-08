# Lesson 06: Testing with Vitest

**Layer:** Quality · **Estimated time:** 4 hours · **Tag when done:** `lesson-06`

## Milestone
`npm test` runs your API inside the real Workers runtime, against real (local) D1 and R2, and covers both the happy paths and the failure cases.

## Prerequisites
- Lessons 02–04 (there needs to be something to test)

## Concepts
| Concept | In one line |
|---|---|
| Vitest | A fast test runner with a Jest-style API (`describe`, `it`, `expect`). |
| `@cloudflare/vitest-pool-workers` | Runs tests inside `workerd` with your bindings, so D1 and R2 behave the way they do in production. |
| Unit vs integration tests | Unit tests check pure functions (validators, helpers). Integration tests send a `Request` to the Worker and check the `Response`. |
| Isolated storage | Each test starts with clean D1 and R2 state, so tests can't affect each other. |
| Applying migrations in tests | Run your real migrations before the tests, so the tests use the real schema. |
| What to test | Behavior, not implementation. Every bug you fix gets a test. |

## Steps
- [ ] Install `vitest` and `@cloudflare/vitest-pool-workers`, and set up the config as the **current** Cloudflare docs describe. This setup changes between versions, so check the docs instead of trusting an old blog post.
- [ ] Add the `"test": "vitest"` script.
- [ ] Unit tests: your validator functions (good input and every rejection).
- [ ] Integration tests: `POST /api/notes` (201), bad JSON (400), oversized file (413), unknown route (404), wrong method (405).
- [ ] An R2 round-trip test: upload, fetch, and compare the bytes; then a repeat with `If-None-Match` → 304.
- [ ] A D1 test: create a display, create notes, and check the list comes back newest first with the right limit.
- [ ] Deliberately break a validator and watch the tests fail, then fix it.

## Done when
- [ ] `npm test` passes from a fresh clone (after `npm ci`)
- [ ] At least 3 failure cases tested for each write endpoint
- [ ] The tests don't depend on running in a particular order

## Stretch
- A coverage report with `vitest --coverage`.
- A test for the error handler that confirms a 500 never leaks a stack trace.

## Quiz topics
Unit vs integration · why test in `workerd` · storage isolation · what makes a test brittle

## Wrap up
Write your notes in `docs/lessons/06-testing.md`, commit, then run `git tag lesson-06 && git push --tags`.
