# Lesson 08: Auth with passkeys, sessions, an allow list, and rate limiting

**Layer:** Security · **Estimated time:** 8–10 hours (split it over several sessions) · **Tag when done:** `lesson-08`

## Milestone
Only people on the allow list can sign in, with a passkey and no passwords. Sessions are secure cookies, and the sign-in endpoints don't reveal who's on the list and can't be brute-forced.

## Prerequisites
- Lesson 07 (passkeys need a stable hostname; `localhost` works for local dev)

## Concepts
| Concept | In one line |
|---|---|
| WebAuthn / passkeys | Public-key sign-in. The device keeps the private key; the server stores only the public key. Each passkey is tied to one hostname (the RP ID), which is why phishing sites can't use it. |
| Registration ceremony | Server sends options + challenge → browser `navigator.credentials.create()` → server verifies → store the credential ID, public key and counter. |
| Authentication ceremony | Server sends a challenge → browser `navigator.credentials.get()` → server verifies the signature and counter. |
| Challenges | Random, single-use, short-lived, and stored server-side in D1 with an expiry. |
| Library | `@simplewebauthn/server` and `@simplewebauthn/browser`. Don't write the crypto yourself. |
| Sessions | A random ID in a `HttpOnly; Secure; SameSite=Lax` cookie. Store only **its hash** in D1, with an expiry. |
| Allow list | The `people` table. Signing in requires an email that's on it, and registering requires an invite. |
| Email enumeration | Telling an attacker "no such user" helps them. Give the same response, with similar timing, whether or not the email exists. |
| Rate Limiting binding | `ratelimits` in the config → `env.AUTH_LIMIT.limit({ key })`. Limit by IP **and** by email. |
| Origin checks | State-changing requests must come from `APP_ORIGIN`. This is your CSRF defense alongside `SameSite`. |

## Steps
- [ ] Migration: the `people`, `passkeys`, `sessions`, `challenges` and `invites` tables (see `docs/SPEC.md`).
- [ ] Seed yourself as an admin with a local SQL command, using a placeholder email in committed files.
- [ ] `src/auth/session.ts`: create a session (random ID → hash → store → set the cookie), read it, delete it.
- [ ] `requireUser(req, env)` middleware that throws a 401 when there's no valid session. Apply it to all the `/api/notes` and `/api/displays` routes.
- [ ] Invites: an admin creates a single-use, expiring invite link → the invitee registers a passkey.
- [ ] Sign-in: `POST /api/auth/login/options` → browser → `POST /api/auth/login/verify` → session cookie.
- [ ] Use discoverable credentials (a "Sign in with passkey" button with no email field) or the email-first flow, and write down which you chose and why.
- [ ] Enumeration defense: unknown emails get the same response shape and status as known ones.
- [ ] Add the `ratelimits` binding. Return 429 when a sign-in endpoint is over the limit, keyed on `CF-Connecting-IP` and on the email.
- [ ] Check `Origin` on every non-GET `/api/*` request.
- [ ] `public/login.html` and `auth.js`, plus `POST /api/auth/logout`.
- [ ] Tests: no cookie → 401; expired session → 401; bad origin → 403; over the rate limit → 429; unknown vs known email gives identical responses.

## Done when
- [ ] You can sign in from your phone with a passkey
- [ ] An email that isn't on the list can't tell whether it's on the list
- [ ] The 11th sign-in attempt within a minute gets a 429
- [ ] The DB holds only session **hashes** and public keys

## Stretch
- A "My passkeys" page to list and remove your registered devices.
- Read up on attestation vs no attestation, and write down why you'd use "none" here.

## Quiz topics
Why passkeys resist phishing · what the server stores · single-use challenges · why sessions are hashed · enumeration and rate limits · cookie flags · origin checks

## Wrap up
Write your notes in `docs/lessons/08-auth-passkeys.md` (this one will be long), commit, then run `git tag lesson-08 && git push --tags`.
