# Lesson 09: Cloudflare Access vs Turnstile

**Layer:** Security · **Estimated time:** 3 hours · **Tag when done:** `lesson-09`

## Milestone
Turnstile stops bots on the public sign-in page, Cloudflare Access guards the admin area, and the Worker verifies both on the server.

## Prerequisites
- Lesson 08
- A Cloudflare Zero Trust organization (free plan is fine)

## Concepts
| Concept | In one line |
|---|---|
| Cloudflare Access | Zero Trust identity **in front of** an app. Users sign in to Access before the request ever reaches your Worker. |
| Access JWT | Access adds a `Cf-Access-Jwt-Assertion` header. Verify its signature (against your team's certs URL), its `aud` and its expiry. Don't just trust that the header exists. |
| Turnstile | A CAPTCHA alternative for **public** forms. The browser gets a token, and your server confirms it with Siteverify. |
| Siteverify | `POST https://challenges.cloudflare.com/turnstile/v0/siteverify` with your secret and the token. Tokens are single-use and expire. |
| When to use which | Access: you know who should get in (admins, employees). Turnstile: anyone may try, but you want humans only. You can use both on different paths. |
| Defense in depth | Access doesn't replace your app's own auth checks, and Turnstile doesn't replace rate limiting. |

## Steps
- [ ] Create a Turnstile widget for your hostname. Put the site key in `vars` and the secret in `.dev.vars` (locally) and `wrangler secret put TURNSTILE_SECRET` (production).
- [ ] Add the widget to `login.html` and send its token with `login/options`.
- [ ] Server side: call Siteverify before doing any passkey work, and reject with a 403 if it fails.
- [ ] Use Cloudflare's published **test keys** locally and in tests (always pass / always fail).
- [ ] Create an Access application for `inkpost.<your-domain>/admin*` with a policy allowing only your email.
- [ ] In the Worker, verify the Access JWT on `/api/admin/*` routes. The `jose` library makes JWKS verification straightforward.
- [ ] Try to reach the admin API without Access: it should fail even if you forge the header.
- [ ] Write a short "Access vs Turnstile vs rate limiting" table in your lesson notes, in your own words.

## Done when
- [ ] Sign-in fails if the Turnstile token is missing or invalid
- [ ] `/admin` requires an Access sign-in, and the Worker rejects a forged or missing JWT
- [ ] You can explain to a coworker which tool goes where and why

## Stretch
- Use Turnstile's invisible or managed mode and compare how it feels to users.
- Have the Worker update the Access policy's allow list from the `people` table using the Cloudflare API. That needs a scoped API token, which previews Lesson 11.

## Quiz topics
Who each tool protects against · why you verify the JWT · Turnstile tokens are single-use · test keys · defense in depth

## Wrap up
Write your notes in `docs/lessons/09-access-and-turnstile.md`, commit, then run `git tag lesson-09 && git push --tags`.
