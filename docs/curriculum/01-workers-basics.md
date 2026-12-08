# Lesson 01: Workers basics and Wrangler

**Layer:** Runtime · **Estimated time:** 2 hours · **Tag when done:** `lesson-01`

## Milestone
A TypeScript Worker runs locally and on `*.workers.dev`, and its logs show up live in `wrangler tail`.

## Prerequisites
- Node.js LTS and npm
- A Cloudflare account (free plan is fine)

## Concepts
| Concept | In one line |
|---|---|
| Worker | A module that exports handlers (`fetch`, `scheduled`, …). Cloudflare runs it at every edge location. |
| Isolate | The lightweight V8 sandbox each Worker runs in. It starts in milliseconds and can be evicted at any time, so global variables aren't durable state. |
| `fetch(req, env, ctx)` | Takes a `Request` and returns a `Response`. That's the whole HTTP contract. |
| `env` | Holds every binding: vars, secrets, D1, R2 and so on. Code never holds credentials. |
| `compatibility_date` | Pins the runtime's behavior to a date. |
| `vars` vs secrets | `vars` are plain text kept in the config. Secrets are encrypted (`wrangler secret put`) and come from `.dev.vars` locally. |
| Wrangler | The CLI: `dev`, `deploy`, `tail`, `secret`, `d1`, `r2`, `types`. |

## Steps
- [ ] Create `package.json` with `"type": "module"` and the scripts `"dev": "wrangler dev"` and `"deploy": "wrangler deploy"`.
- [ ] Install the tools: `npm install -D wrangler typescript @cloudflare/workers-types`.
- [ ] Create `tsconfig.json` (target `ES2022`, module `ES2022`, moduleResolution `Bundler`, `"strict": true`, `"types": ["@cloudflare/workers-types"]`).
- [ ] Create `wrangler.jsonc` with `name`, `main: "src/index.ts"`, `compatibility_date`, and a `GREETING` var. **Leave out `account_id`.**
- [ ] Create `src/index.ts` with a `fetch` handler serving `GET /` and `GET /api/ping`, plus a 404 for anything else.
- [ ] Run `npm run dev`, open `localhost:8787` and `/api/ping`, and edit `GREETING` to watch it hot-reload.
- [ ] Run `npx wrangler login`, then `npm run deploy`.
- [ ] Add `console.log(url.pathname)`, redeploy, and watch requests come in with `npx wrangler tail`.
- [ ] Try `npx wrangler types` and compare its output with your hand-written `Env` interface.

### Starter code
```ts
interface Env { GREETING: string }

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    if (url.pathname === "/") return new Response(`${env.GREETING} 💌`);
    if (url.pathname === "/api/ping" && req.method === "GET") {
      return Response.json({ ok: true, colo: req.cf?.colo, at: Date.now() });
    }
    return new Response("not found", { status: 404 });
  },
} satisfies ExportedHandler<Env>;
```

## Done when
- [ ] `/api/ping` returns JSON both locally and on workers.dev
- [ ] `wrangler tail` shows a log line for each request
- [ ] There's no `account_id` and no secret in any committed file

## Stretch
- `GET /api/time` returns the current time in `America/Los_Angeles` (use `Intl.DateTimeFormat` with the `timeZone` option).
- Return a different message depending on `req.cf?.country`.

## Quiz topics
Isolates and global state · where secrets live · `compatibility_date` · `workers_dev` · `wrangler tail`

## Wrap up
Copy `docs/lessons/_TEMPLATE.md` to `docs/lessons/01-workers-basics.md`, fill it in, commit, then run `git tag lesson-01 && git push --tags`.
