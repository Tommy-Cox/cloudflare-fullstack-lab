# Lesson 02: Routing, JSON APIs, validation, and error handling

**Layer:** Backend · **Estimated time:** 3 hours · **Tag when done:** `lesson-02`

## Milestone
A small, organized API that validates its input and fails the same predictable way every time, still using in-memory data.

## Prerequisites
- Lesson 01

## Concepts
| Concept | In one line |
|---|---|
| Router | Matches method + path (a string or regex with capture groups) to a handler function. |
| HTTP status codes | 200/201 OK, 204 no content, 400 bad input, 401 not signed in, 403 not allowed, 404 not found, 405 wrong method, 413 too large, 429 slow down, 500 our fault. |
| `HttpError` | A custom error class that carries a status code, thrown from anywhere and caught in one place. |
| Validate at the boundary | Never trust `req.json()`. Check types, lengths and allowed values before using anything. |
| Consistent error shape | Every error is `{ "error": "message" }` with the right status code. |
| Don't leak internals | Log a 500's details with `console.error`, but return only "internal error" to the caller. |

## Steps
- [ ] Split the code: `src/index.ts` (entry point and try/catch), `src/router.ts`, `src/util.ts` (`json()` and `HttpError`).
- [ ] Write the router. Start with a chain of `if`s, then refactor to a small table: `[method, regex, handler][]`.
- [ ] In `fetch`, wrap the routing in `try/catch`: an `HttpError` becomes `json({ error }, status)`, and anything else gets logged and becomes a 500.
- [ ] Add `POST /api/notes` that accepts `{ display: string, kind: "text", text: string }`.
- [ ] Validate it: the body must be JSON (otherwise 400); `kind` must be allowed; `text` must be 1–280 characters after trimming; `display` must match `^[a-z0-9-]{1,32}$`.
- [ ] Store notes in an in-memory array for now (you already know from Lesson 01 why that isn't durable).
- [ ] Add `GET /api/notes?display=…` to list them, newest first.
- [ ] Test every case with `curl -i`: good input, bad JSON, a wrong field type, text that's too long, a wrong method, and an unknown path.

## Done when
- [ ] Bad input → 400 with a clear message
- [ ] Unknown path → 404; wrong method → 405
- [ ] A deliberate `throw new Error("boom")` → 500 `{ "error": "internal error" }`, with the details only in `wrangler tail`
- [ ] Successful creates return `201` and the new note's ID (`crypto.randomUUID()`)

## Stretch
- Try [Hono](https://hono.dev) on a branch and compare it with your hand-written router. Then decide which one you'll keep, and write down why.
- Add a `Content-Length` check that rejects request bodies over 16 KB with a 413.

## Quiz topics
Status code choices · where validation belongs · why 500s hide details · regex routes and capture groups

## Wrap up
Write your notes in `docs/lessons/02-routing-and-apis.md`, commit, then run `git tag lesson-02 && git push --tags`.
