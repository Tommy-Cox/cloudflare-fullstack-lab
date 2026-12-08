# Lesson 12: Observability and cron jobs

**Layer:** Ops · **Estimated time:** 2 hours · **Tag when done:** `lesson-12`

## Milestone
The app explains itself when something goes wrong, and it cleans up after itself every night.

## Prerequisites
- Lessons 08 and 10 (sessions and check-ins to clean up)

## Concepts
| Concept | In one line |
|---|---|
| Workers Logs | Turn on `"observability": { "enabled": true }` to keep logs you can search in the dashboard. |
| `wrangler tail` | Live streaming, for debugging right now. |
| Structured logging | `console.log(JSON.stringify({ event: "note.created", display, bytes }))` makes logs searchable and filterable. |
| What not to log | Tokens, session IDs, passkey data, or full email addresses. |
| `scheduled()` handler | Runs on cron triggers (`"triggers": { "crons": ["…"] }`). Cron schedules are in **UTC**. |
| `ctx.waitUntil` | Lets work like logging or cleanup finish after the response has been sent. |
| Retention jobs | Delete expired sessions, challenges, old check-ins, and R2 objects with no D1 row. |

## Steps
- [ ] Turn on observability and redeploy.
- [ ] Add a tiny `log(event, fields)` helper and use it in note creation, sign-in success/failure, and device check-ins.
- [ ] Look over every log line for secrets or personal data, and redact them.
- [ ] Add a `scheduled()` handler and a daily cron (pick an odd minute, not `0 0`).
- [ ] Cleanup: expired sessions and challenges, check-ins older than 14 days, used or expired invites, and orphaned R2 objects.
- [ ] Test it locally (`wrangler dev --test-scheduled`, then hit `/__scheduled`).
- [ ] Find the cron run in the dashboard logs after it fires.
- [ ] Add a "stale display" check: log a warning if a display hasn't checked in for 24 hours.

## Done when
- [ ] Logs are structured and contain no secrets
- [ ] The cron runs daily and its results show up in the logs
- [ ] You can find a specific failed sign-in in the dashboard within a minute

## Stretch
- Send yourself an alert (email via Cloudflare Email Routing, or a webhook) when a display goes stale.
- Try Workers Analytics Engine to count notes sent per day.

## Quiz topics
Cron in UTC · what never to log · `tail` vs Workers Logs · `waitUntil`

## Wrap up
Write your notes in `docs/lessons/12-observability-and-cron.md`, commit, then run `git tag lesson-12 && git push --tags`.
