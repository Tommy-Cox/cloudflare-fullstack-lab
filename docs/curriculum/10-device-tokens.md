# Lesson 10: Device tokens for displays

**Layer:** API auth · **Estimated time:** 3 hours · **Tag when done:** `lesson-10`

## Milestone
Each display has its own revocable token. A Node script acting as a display checks in, downloads its newest note, and only downloads again when something has changed.

## Prerequisites
- Lessons 03, 04 and 08

## Concepts
| Concept | In one line |
|---|---|
| Machine credentials | Devices can't use passkeys, so give each one a long random bearer token. |
| Token generation | `crypto.getRandomValues` with 32 bytes, base64url-encoded, shown **once** when it's created. |
| Store only a hash | Keep a SHA-256 of the token in `displays.token_hash`. A database leak then doesn't leak working tokens. |
| Lookup | Hash the incoming token and look up the hash. That avoids timing-sensitive string comparisons. |
| Rotation and revocation | Issuing a new token replaces the hash, and revoking clears it. Both take effect immediately. |
| Check-in protocol | `GET /api/device/check` → `{ noteId, etag }` or `204`; then `GET /api/device/note/:id` only if it's new. |
| Low-bandwidth design | Small JSON, ETags, `304`s, and a payload sized for the display, because LTE-M is slow and every byte costs battery. |
| `last_seen_at` | Recorded on each check-in, so the UI can show "Kitchen frame: online 3 min ago". |

## Steps
- [ ] Migration: `displays.token_hash`, `displays.last_seen_at`, plus the `checkins` table.
- [ ] Admin endpoint `POST /api/admin/displays/:id/token` that returns a plaintext token once and stores its hash.
- [ ] `requireDevice(req, env)`: parse `Authorization: Bearer …` → hash it → look up the display → 401 if nothing matches.
- [ ] `GET /api/device/check`: update `last_seen_at`, log a check-in, and return the newest note for this display.
- [ ] `GET /api/device/note/:id`: only notes belonging to *this* display (otherwise 404, not 403, so the endpoint doesn't confirm other notes exist).
- [ ] `tools/display-sim.mjs`: a Node script that loops check → download → save to a file, with the token from an env var.
- [ ] Show "last seen" in the frontend.
- [ ] Tests: no token → 401; revoked token → 401; another display's note → 404; nothing new → 204.

## Done when
- [ ] The simulator picks up a note within one poll after you send it from your phone
- [ ] Revoking a token cuts the simulator off immediately
- [ ] No plaintext tokens anywhere in D1

## Stretch
- Let the display report its battery level and signal strength in the check-in, and graph them later.
- Add a `next_check_seconds` field so the server can tell displays to poll less often at night.

## Quiz topics
Why tokens are hashed · bearer token risks · 404 vs 403 for other displays' notes · bandwidth-aware API design

## Wrap up
Write your notes in `docs/lessons/10-device-tokens.md`, commit, then run `git tag lesson-10 && git push --tags`.
