# Roadmap

Each lesson follows the same loop: **learn the concept → write the minimal version → extend it myself → take a quiz → write notes → tag the commit.**

"Done when" is the checklist I have to meet before moving on.

The step-by-step plan for each lesson is in [`docs/curriculum/`](curriculum/). My own notes go in [`docs/lessons/`](lessons/).

---

## 01: Workers basics and Wrangler
- **Concepts:** isolates, the `fetch` handler, `Request`/`Response`, `env` bindings, `compatibility_date`, `vars` vs secrets, `wrangler dev` / `deploy` / `tail`
- **Build:** `GET /` and `GET /api/ping`, deployed to workers.dev
- **Done when:** it runs locally and deployed, logs show up in `wrangler tail`, and there's no `account_id` in the config

## 02: Routing, JSON APIs, validation, error handling
- **Concepts:** a small router, JSON helpers, HTTP status codes, an `HttpError` class, validating input at the boundary, a consistent error shape
- **Build:** a `src/` split into `index.ts`, `router.ts`, `util.ts`; a fake in-memory `POST /api/notes` that validates its body
- **Done when:** bad input gets a 400 with a clear message, unknown routes get a 404, and an exception thrown by mistake gets a 500 without leaking a stack trace

## 03: D1 database
- **Concepts:** D1 is SQLite at the edge; schema design; numbered migrations; `prepare().bind()` (never string-concatenated SQL); `first`/`all`/`run`/`batch`; local vs remote databases
- **Build:** `migrations/0001_init.sql` with `displays` and `notes`; real create/list endpoints
- **Done when:** the migrations run with `--local` and `--remote`, and the data survives a restart

## 04: R2 storage
- **Concepts:** buckets, keys, `put`/`get`/`head`/`delete`, content types, metadata, ETags and caching, size limits
- **Build:** note images stored at `notes/<id>.png`, plus a route that serves them with the right headers
- **Done when:** an uploaded image comes back byte-for-byte identical, and a repeat request with a matching ETag returns 304

## 05: Frontend
- **Concepts:** Workers static assets, `run_worker_first`, `<canvas>` drawing, `fetch` from the browser, `FormData`/`Blob`, a responsive layout, a PWA manifest
- **Build:** a send page with Draw, Type, and Photo tabs, plus a recent-notes list
- **Done when:** I can send a note from my phone and see it in the list

## 06: Testing
- **Concepts:** Vitest, `@cloudflare/vitest-pool-workers` (tests run inside the real runtime with real D1/R2 bindings), unit vs integration tests, fixtures
- **Build:** tests for validation, note creation, and image round-trips
- **Done when:** `npm test` passes and covers the happy path and at least three failure cases

## 07: Custom domains and DNS
- **Concepts:** Custom Domains vs routes, proxied records, certificates, turning off `workers_dev`
- **Build:** the app moves to a subdomain of mine
- **Done when:** it works on the custom domain and the workers.dev URL is gone

## 08: Auth
- **Concepts:** WebAuthn/passkeys (registration and authentication ceremonies, challenges, counters), session cookies, hashing tokens, an email allow list, invites, Rate Limiting bindings, preventing email enumeration, checking `Origin`
- **Build:** sign-in page, register page, session middleware, admin allow list
- **Done when:** only allowed emails can sign in, responses don't reveal which emails exist, and brute force gets rate limited

## 09: Cloudflare Access vs Turnstile
- **Concepts:** Access = Zero Trust identity in front of an app (validating the JWT in the Worker); Turnstile = bot check on public forms (siteverify on the server); when to use each, or both
- **Build:** Turnstile on sign-in; Access in front of `/admin`
- **Done when:** I can explain the tradeoff and both checks are enforced on the server

## 10: Device tokens
- **Concepts:** machine-to-machine auth, generating random tokens, storing only a hash, constant-time comparison, rotating and revoking tokens, `last_seen` tracking
- **Build:** `/api/device/*` routes; a Node script that pretends to be a display
- **Done when:** the simulator fetches notes, and a revoked token gets a 401

## 11: CI/CD
- **Concepts:** GitHub Actions, scoped Cloudflare API tokens, repo secrets vs environments, `npm ci`, typecheck → test → migrate → deploy, deploying only from `main`
- **Build:** `.github/workflows/deploy.yml`
- **Done when:** a push to `main` deploys, pull requests run the tests only, and no secrets appear in the logs

## 12: Observability and cron
- **Concepts:** Workers Logs, `wrangler tail`, structured logging, `scheduled()` handlers, cleanup jobs
- **Build:** a daily cron that prunes expired sessions and old check-ins
- **Done when:** the cron runs and its results show up in the logs

## 13: Terraform
- **Concepts:** the Cloudflare Terraform provider, state, importing existing resources, what belongs in Terraform and what belongs in Wrangler
- **Build:** `infra/` managing the DNS record, D1, R2, and the Access app
- **Done when:** `terraform plan` shows no changes against the live account

## 14: (Later) Firmware
- **Concepts:** a microcontroller HTTP client over LTE-M, TLS on small devices, polling intervals and battery life, OTA updates
- **Build:** firmware that runs the same flow as the simulator from lesson 10
- **Done when:** a real display shows a note sent from my phone
