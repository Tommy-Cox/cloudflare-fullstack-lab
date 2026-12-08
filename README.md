# cloudflare-fullstack-lab

I'm learning full-stack development on Cloudflare in public by building one small app, **Inkpost**, piece by piece.

**Inkpost** lets signed-in people send a short note (drawn, typed, or a photo) to an e-ink display. The display checks in now and then, downloads its newest note, and shows it.

Everything runs on Cloudflare's developer platform: there are no servers to manage.

## Architecture

```mermaid
flowchart LR
    B[Browser<br/>draw / type / upload UI] -->|HTTPS + session cookie| W[Worker<br/>TypeScript API]
    D[E-ink display<br/>device token] -->|HTTPS polling| W
    W --> DB[(D1<br/>SQLite)]
    W --> R2[(R2<br/>images)]
    GH[GitHub Actions] -->|wrangler deploy| W
```

| Layer | Tech |
|---|---|
| Frontend | HTML, CSS, vanilla JS, served as Worker static assets |
| Backend | Cloudflare Workers (TypeScript) |
| Database | D1 (SQLite) with SQL migrations |
| Storage | R2 (S3-compatible object storage) |
| Auth | Passkeys (WebAuthn), sessions, an email allow list, rate limiting, Turnstile / Access |
| Device auth | Per-display bearer tokens |
| Testing | Vitest + `@cloudflare/vitest-pool-workers` |
| CI/CD | GitHub Actions + Wrangler |
| Infrastructure | Terraform (Cloudflare provider) |

## Progress

Each lesson ends with a git tag (`lesson-01`, `lesson-02`, …), so you can browse the code as it stood at any step. My notes for each lesson, mistakes included, are in [`docs/lessons/`](docs/lessons/).

- [X] [01: Workers basics and Wrangler](docs/curriculum/01-workers-basics.md)
- [ ] [02: Routing, JSON APIs, validation, error handling](docs/curriculum/02-routing-and-apis.md)
- [ ] [03: D1: schema, migrations, queries](docs/curriculum/03-d1-database.md)
- [ ] [04: R2: image upload and serving](docs/curriculum/04-r2-storage.md)
- [ ] [05: Frontend: static assets and the send UI](docs/curriculum/05-frontend.md)
- [ ] [06: Testing with Vitest](docs/curriculum/06-testing.md)
- [ ] [07: Custom domains and DNS](docs/curriculum/07-domains-and-dns.md)
- [ ] [08: Auth: passkeys, sessions, allow list, rate limiting](docs/curriculum/08-auth-passkeys.md)
- [ ] [09: Cloudflare Access vs Turnstile](docs/curriculum/09-access-and-turnstile.md)
- [ ] [10: Device tokens for displays](docs/curriculum/10-device-tokens.md)
- [ ] [11: CI/CD with GitHub Actions](docs/curriculum/11-ci-cd.md)
- [ ] [12: Observability and cron jobs](docs/curriculum/12-observability-and-cron.md)
- [ ] [13: Terraform for the Cloudflare resources](docs/curriculum/13-terraform.md)
- [ ] [14: (Later) Microcontroller firmware pulling notes over LTE-M](docs/curriculum/14-firmware.md)

Each lesson links to a detailed plan in [`docs/curriculum/`](docs/curriculum/) with steps, milestones and a "done when" checklist. See [`docs/ROADMAP.md`](docs/ROADMAP.md) for the overview and [`docs/SPEC.md`](docs/SPEC.md) for what the finished app does.

## Run it locally

> Filled in as the project grows.

```bash
npm install
cp .dev.vars.example .dev.vars   # local-only settings, never committed
npm run dev                      # http://localhost:8787
```

## License

MIT
