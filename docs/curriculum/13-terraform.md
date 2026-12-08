# Lesson 13: Terraform for the Cloudflare resources

**Layer:** Infrastructure as code · **Estimated time:** 5 hours · **Tag when done:** `lesson-13`

## Milestone
The resources around the Worker (D1, R2, DNS, the Access app and policy, the Turnstile widget) are declared in Terraform, and `terraform plan` shows no drift against the live account.

## Prerequisites
- Lessons 03, 04, 07 and 09
- Basic Terraform (`init` / `plan` / `apply`, providers, state)

## Concepts
| Concept | In one line |
|---|---|
| Cloudflare provider | The official Terraform provider. Resource names changed in major versions, so **use the docs for the version you install**. |
| Import | Bring existing resources under Terraform without recreating them (`import` blocks). |
| State | Terraform's record of what it manages. Keep it out of git, and use a remote backend (R2 works as an S3-compatible backend). |
| Wrangler vs Terraform | A common split: Wrangler owns the Worker code and its deploys; Terraform owns the account-level resources around it. Pick one owner for each resource. |
| Outputs to config | Terraform outputs the D1 ID and bucket name, which `wrangler.jsonc` refers to. |
| Least-privilege tokens | Terraform's API token is separate from CI's deploy token. |

## Steps
- [ ] Create `infra/` with `providers.tf`, `variables.tf`, `main.tf` and `outputs.tf`. Add `*.tfstate*`, `.terraform/` and `*.tfvars` to `.gitignore`.
- [ ] Make an API token for Terraform, scoped to just these resources.
- [ ] Declare the D1 database and R2 bucket, and **import** the existing ones.
- [ ] Declare the Turnstile widget and the Access application and policy, then import them.
- [ ] Decide who owns the Custom Domain/DNS record (Wrangler creates it today) and write down your choice.
- [ ] Run `terraform plan` until it shows **no changes**.
- [ ] Move state to a remote backend in a private R2 bucket.
- [ ] Optional: a CI job that runs `terraform plan` on pull requests touching `infra/`.

## Done when
- [ ] `terraform plan` reports no changes against the live account
- [ ] There's no state or tfvars file in git
- [ ] `docs/lessons/13-terraform.md` explains what Terraform owns vs what Wrangler owns

## Stretch
- Recreate a full `staging` copy of everything from Terraform with one variable change.

## Quiz topics
Import vs create · state handling · the Wrangler/Terraform split · drift

## Wrap up
Write your notes in `docs/lessons/13-terraform.md`, commit, then run `git tag lesson-13 && git push --tags`.
