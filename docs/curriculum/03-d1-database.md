# Lesson 03: D1 database

**Layer:** Database · **Estimated time:** 3 hours · **Tag when done:** `lesson-03`

## Milestone
Notes and displays live in D1, the schema is version-controlled as migrations, and the data survives restarts and deploys.

## Prerequisites
- Lesson 02 (the validated `/api/notes` routes)

## Concepts
| Concept | In one line |
|---|---|
| D1 | Cloudflare's serverless SQLite, reached from the Worker through a binding (`env.DB`). |
| Migrations | Numbered SQL files (`0001_init.sql`, `0002_…`) applied in order exactly once. D1 records which ones have run. |
| Local vs remote | `--local` is a SQLite file under `.wrangler/`; `--remote` is the real database. They're separate. |
| Prepared statements | `env.DB.prepare("… WHERE id = ?").bind(id)`. **Never** build SQL by joining strings, because that's how SQL injection happens. |
| Query methods | `.first()` returns one row or null · `.all()` returns `{ results }` · `.run()` is for writes · `env.DB.batch([...])` runs several statements as one transaction. |
| Indexes | Make the queries you actually run fast, such as `notes(display_id, created_at)`. |
| Timestamps | Store Unix seconds as an `INTEGER`. They're simple and easy to sort. |

## Steps
- [ ] `npx wrangler d1 create inkpost`, then add the `d1_databases` binding (`binding: "DB"`, `migrations_dir: "migrations"`) to `wrangler.jsonc`.
- [ ] `npx wrangler d1 migrations create inkpost init`, then write the `displays` and `notes` tables from `docs/SPEC.md`, with foreign keys and an index.
- [ ] `npx wrangler d1 migrations apply inkpost --local`, then check it with `npx wrangler d1 execute inkpost --local --command "SELECT name FROM sqlite_master"`.
- [ ] Add `DB: D1Database` to `Env`.
- [ ] Replace the in-memory array: `POST /api/notes` does an `INSERT`, and `GET /api/notes` does a `SELECT … ORDER BY created_at DESC LIMIT 50`.
- [ ] Add `POST /api/displays` and `GET /api/displays` (admin protection comes later).
- [ ] Return 404 when a note points at a display that doesn't exist. Use the foreign key or check first, and decide which approach you prefer.
- [ ] Write a second migration (for example, add `displays.timezone`) to practice changing the schema.
- [ ] Update `package.json`: `dev` runs the local migrations first, and `deploy` runs the remote migrations first.
- [ ] Apply the migrations `--remote` and deploy.

## Done when
- [ ] Two migrations, applied both locally and remotely
- [ ] Data survives a `wrangler dev` restart and a redeploy
- [ ] No query anywhere is built by joining strings

## Stretch
- Use `env.DB.batch()` to insert a note and update `displays.last_note_id` together.
- Browse the remote data in the Cloudflare dashboard's D1 console.

## Quiz topics
Prepared statements and injection · local vs remote · migrations as append-only history · `first`/`all`/`run`/`batch` · when to add an index

## Wrap up
Write your notes in `docs/lessons/03-d1-database.md`, commit, then run `git tag lesson-03 && git push --tags`.
