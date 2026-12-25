# Rules for every AI coding tool working on the Mayfield Phone Repair website

These apply to Antigravity, Claude Code and any other assistant. Khalil runs the shop; this site is
what customers see.

## Pushing to `main` puts it live

- `.github/workflows/deploy-vps.yml` deploys every push to `main` to the live site automatically.
- So never push to or merge into `main` yourself. Work on your own branch named after your tool
  and task (e.g. `antigravity/jan-blog-posts`, `claude/seo-fixes`), push it, and open a pull
  request. Khalil merges when he says "merge" (or asks you to merge it).
- Exception: the "Scheduled Blog Auto-Publisher" workflow commits due posts to `main` by itself.
  Schedule posts on a branch like anything else; they go live on their date once merged.
- Never edit files on the server (`/var/www/mayfieldphonerepair.com.au`) or restart it.

## Hand over to the next tool (docs/HANDOFF.md)

Khalil switches between tools depending on credit and ease of use.

- **Before starting:** `git fetch`, then read `docs/HANDOFF.md` (latest entries, open branches and
  pull requests). Continue open work instead of starting over.
- **Honour earlier work:** don't redo, undo or rewrite another tool's changes unless Khalil asks.
  If something looks wrong, tell Khalil and write it in the handoff entry.
- **Save often:** small commits, pushed regularly.
- **Before stopping (even mid-task):** add an entry to `docs/HANDOFF.md`, update its open branches
  table, commit and push.

## What the site may say

Only claims Khalil has confirmed (list in `docs/HANDOFF.md` under "Confirmed facts"). Until a claim
is confirmed, don't add it or spread it to more pages:

- no fixed prices or price ranges unless Khalil gives them
- no typed Google rating or review count: use the live rating from ChatBird
  (`src/lib/googleRating.ts`) and the real reviews widget (`src/components/ChatBirdReviews.tsx`)
- no written testimonials presented as reviews
- no "30-minute", "most recommended", success-rate or guarantee claims, and no services or brands
  he hasn't confirmed (e.g. micro-soldering, laptops)

Australian Consumer Law treats untrue claims as misleading, so when unsure, ask Khalil.

## Before you push

- `npm run build` passes (it runs the prerender and `verify-build` SEO checks).
- No secrets in commits (`.env*`, API keys, tokens). No customer details anywhere.
