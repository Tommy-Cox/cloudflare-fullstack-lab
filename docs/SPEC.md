# Inkpost: what the finished app does

This is the target. Each lesson builds toward it, and the details are allowed to change as I learn.

## Users and roles

- **Sender**: a person on the allow list who has signed in with a passkey. They can send notes to the displays they're connected to.
- **Admin**: a sender who can also manage the allow list and the displays.
- **Display**: an e-ink frame. It isn't a person, so it authenticates with its own token.

## Core flows

1. **Sign in**: enter an email on the allow list → sign in with a passkey (or register one with an invite).
2. **Send a note**: draw on a canvas, type text, or upload a photo → the browser turns it into a display-sized image → `POST` to the API → the image goes to R2 and a row to D1.
3. **Display check-in**: the display calls `GET /api/device/check` with its token → gets back the newest note ID (if there is one) → downloads the image → shows it.
4. **Admin**: add or remove allowed emails, register a display and get its token, revoke a token.

## Data model (first draft)

| Table | Key columns |
|---|---|
| `people` | `email` (PK), `name`, `is_admin`, `created_at` |
| `passkeys` | `id` (PK), `email` (FK), `public_key`, `counter`, `created_at` |
| `sessions` | `id_hash` (PK), `email` (FK), `expires_at` |
| `displays` | `id` (PK), `name`, `token_hash`, `last_seen_at` |
| `notes` | `id` (PK), `display_id` (FK), `sender_email` (FK), `kind` (draw/text/photo), `r2_key`, `created_at` |
| `checkins` | `display_id`, `at`, `note_id` |

Tokens and session IDs are stored **hashed**, never in plain text.

## API (first draft)

| Method | Path | Who | Purpose |
|---|---|---|---|
| GET | `/api/ping` | anyone | health check |
| POST | `/api/auth/check` | anyone (rate limited) | is this email allowed? |
| POST | `/api/auth/login/options`, `/verify` | anyone (rate limited) | passkey sign-in |
| POST | `/api/auth/logout` | sender | end the session |
| GET | `/api/displays` | sender | displays I can send to |
| POST | `/api/notes` | sender | send a note (image upload) |
| GET | `/api/notes?display=` | sender | recent notes |
| GET | `/api/device/check` | display | newest note ID |
| GET | `/api/device/note/:id` | display | the note image |
| POST/DELETE | `/api/admin/...` | admin | manage people and displays |

## Non-goals (for now)

- Push notifications. Displays poll.
- Multi-tenant SaaS. This is one household-sized deployment.
- A frontend framework. Vanilla JS keeps the focus on the platform.

## Security rules I'm holding myself to

- No secrets in git, ever. Use `.dev.vars` locally and Wrangler or GitHub secrets for everything else.
- All input is validated at the API boundary.
- The sign-in endpoints don't reveal whether an email exists (same response, same timing, rate limited).
- Cookies are `HttpOnly; Secure; SameSite=Lax`.
- State-changing requests check the `Origin` header.
