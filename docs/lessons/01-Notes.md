# Lesson 01: Workers Basics

**Date:** 12-07-2026 

**Tag:** `lesson-01`

## What I built
A TypeScript Cloudflare Worker deployed to workers.dev with three routes:
- `GET /` (a greeting from a `vars` binding)
- `GET /api/ping` (returns which Cloudflare data center handled the request)
- `GET /api/time` (the current time in the users's own time zone). 
- Everything else returns a 404.

## Key concepts (in my own words)
- wrangler dev runs the same runtime on my Mac at localhost:8787; wrangler deploy puts it on Cloudflare and is public.
- wrangler tail shows the actual errors when the page throws a 1101 error
- env holds bindings so that secrets and credentials are not in plaintext in code and is included in .gitignore to avoid publishing to the repo

## What broke and how I fixed it
local wrangler dev vs actually deployed (localhost vs workers.dev)
Intl…resolvedOptions().timeZone is always UTC in Workers
the stray ; after the if made the block run for every path
"req.cf?.timezone" in quotes is text, not code → Error 1101
timeStyle mixed with timeZoneName → Error 1101

## Quiz score
-  / 5. What I missed and why:

## Questions I still have
-

## How this maps to real-world IT work
<!-- e.g. "Bindings are like service accounts scoped to one app." -->
