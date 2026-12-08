# Lesson 11: CI/CD with GitHub Actions

**Layer:** CI/CD · **Estimated time:** 3 hours · **Tag when done:** `lesson-11`

## Milestone
Pull requests are typechecked and tested automatically, and merging to `main` migrates the database and deploys. No human runs `wrangler deploy` anymore.

## Prerequisites
- Lesson 06 (tests that pass)

## Concepts
| Concept | In one line |
|---|---|
| GitHub Actions | YAML workflows triggered by events such as `pull_request` and `push`. |
| Scoped API token | A Cloudflare token with only what deploying needs (Workers Scripts Edit, D1 Edit, and so on), limited to one account. Never a Global API Key. |
| Repo secrets vs environments | Secrets are encrypted values. Environments add protection rules, such as "only `main` can deploy to production". |
| `CLOUDFLARE_API_TOKEN` / `CLOUDFLARE_ACCOUNT_ID` | The env vars Wrangler reads in CI. This is why `account_id` isn't in your config. |
| Pipeline order | `npm ci` → typecheck → test → apply remote migrations → deploy. Stop at the first failure. |
| Worker secrets from CI | `wrangler secret put` (or `secret bulk`) fed from GitHub secrets, so secret values never sit in the repo. |
| Least privilege | Pull-request workflows shouldn't have deploy secrets at all. |

## Steps
- [ ] Create a Cloudflare API token with the minimum permissions, and write down each permission and why it's needed.
- [ ] Add `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` as secrets of a GitHub **environment** named `production`, restricted to `main`.
- [ ] `.github/workflows/ci.yml`: on `pull_request`, run `npm ci`, `tsc --noEmit` and `npm test`.
- [ ] `.github/workflows/deploy.yml`: on `push` to `main`, run the same checks, then `wrangler d1 migrations apply --remote`, then `wrangler deploy`.
- [ ] Use `cloudflare/wrangler-action` or plain `npx wrangler`, and write down which you chose.
- [ ] Add `concurrency:` so two deploys can never run at the same time.
- [ ] Open a pull request with a failing test, watch it go red, fix it, merge, and watch the deploy.
- [ ] Check the Actions logs to confirm no secret values were printed.
- [ ] Add a status badge to the README.

## Done when
- [ ] Pull requests run the checks without any deploy credentials
- [ ] Merging to `main` deploys automatically
- [ ] The API token's permissions are documented in `docs/lessons/11-ci-cd.md`

## Stretch
- Deploy pull requests as Worker preview versions or to a `staging` environment.
- Pin third-party actions to commit SHAs, and write down why that matters for supply-chain security.

## Quiz topics
Least privilege tokens · environments vs repo secrets · why PRs don't get secrets · migrate-then-deploy order · `concurrency`

## Wrap up
Write your notes in `docs/lessons/11-ci-cd.md`, commit, then run `git tag lesson-11 && git push --tags`.
