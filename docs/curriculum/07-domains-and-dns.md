# Lesson 07: Custom domains and DNS

**Layer:** Networking · **Estimated time:** 1 hour · **Tag when done:** `lesson-07`

## Milestone
The app runs on your own subdomain over HTTPS, and the `workers.dev` URL is turned off.

## Prerequisites
- A zone (domain) on your Cloudflare account

## Concepts
| Concept | In one line |
|---|---|
| Custom Domain | The Worker *is* the origin for a hostname. Cloudflare creates the DNS record and certificate for you. |
| Route | A pattern like `example.com/api/*` that runs the Worker in front of an **existing** origin. |
| Which to use | A Custom Domain when the Worker is the whole app; a route when it sits in front of another server. |
| `workers_dev: false` | Turns off the default public URL, so your Access and WAF rules can't be bypassed through it. |
| Proxied DNS | The orange cloud. Traffic goes through Cloudflare's edge, where your Worker and security features run. |
| Certificates | Issued automatically for Custom Domains. Know what Universal SSL covers (one subdomain level deep). |

## Steps
- [ ] Choose a hostname such as `inkpost.<your-domain>` and check that no DNS record already uses it.
- [ ] Add `"routes": [{ "pattern": "inkpost.<your-domain>", "custom_domain": true }]` and `"workers_dev": false` to the config.
- [ ] Deploy, then look in the dashboard at the DNS record Cloudflare created and the certificate it issued.
- [ ] Check with `dig`, `curl -I https://…`, and confirm the old workers.dev URL now fails.
- [ ] Add an `APP_ORIGIN` var. Passkeys (Lesson 08) are bound to this hostname.
- [ ] Compare the TLS certificate for the custom domain with the one workers.dev used.

## Done when
- [ ] The app works at the custom hostname
- [ ] workers.dev no longer serves the app
- [ ] You can explain the difference between a Custom Domain and a route

## Stretch
- Add a second Custom Domain for a `staging` environment (Wrangler `env.staging`) pointing at a separate D1 database and R2 bucket.

## Quiz topics
Custom Domain vs route · why turn off workers.dev · what "proxied" means · how certificates get issued

## Wrap up
Write your notes in `docs/lessons/07-domains-and-dns.md`, commit, then run `git tag lesson-07 && git push --tags`.
