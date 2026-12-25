# Handoff notes between AI tools (website)

Every tool reads this before starting and adds an entry before stopping. Newest entry first,
short, plain English. Rules are in `AGENTS.md`. No passwords, keys or customer details here.

Template (copy to the top of "Entries"):

```
### YYYY-MM-DD · Tool name · branch `name` (PR #n)
- Did: what changed.
- State: pull request open / merged and live / unfinished (where it stopped).
- Tested: build, checks, pages looked at.
- Next: what the next tool or Khalil should do.
- Careful: claims to confirm, anything half-done.
```

## Confirmed facts (only these may be stated as fact on the site)

Add a fact only when Khalil confirms it, with the date.

| Fact | Confirmed |
|---|---|
| Address 276 Maitland Rd, Mayfield NSW 2304; phone (02) 4049 1735; text 0485 002 786 | yes (live listings) |
| Hours Mon–Fri 9–5, Sat 10–4, Sun 10–2 | yes (8 Dec 2026) |
| WhatsApp quotes on 0431 618 100 (send model + photo) | yes (8 Dec 2026) |
| After-hours repairs strictly by appointment, confirmed by callback | yes (8 Dec 2026) |
| 90-day warranty | already on the site; not yet confirmed in writing |

## Waiting for Khalil's answer (don't add or spread these until confirmed)

- Micro-soldering / board-level and console HDMI port repairs (now on many pages, and the
  12 Jan 2027 post `ps5-xbox-switch-hdmi-port-repair-newcastle`)
- "Hardware repairs do not erase your data" / "No Data, No Fee"
- "30-minute fixes", "most recommended in Newcastle", "99.8% success"
- Laptops, MacBook, Surface, smartwatches, foldables, cameras; Oppo, Motorola, Huawei, Nokia, Xiaomi
- Trade-ins: earlier notes say new, working phones only; PR #2 says "new and lightly used"
- Remaining typed "4.8 / 477 reviews" on suburb pages and blog posts (replace with live rating)

## Open branches and pull requests

| Branch | PR | Tool | What | State |
|---|---|---|---|---|
| `seo-fixes-content-prerender` | #1 | ? | Prerendering, meta fixes, service and suburb pages (28 Nov) | 13 commits behind main, likely replaced by later work: check before merging or close |
| `fix/blog-policy-claims` | #2 | ? | Blog claims on trade-ins, water damage, glass-only screens, warranty (25 Dec) | Open, not reviewed; trade-in wording needs Khalil |
| `feature/sell-your-phone-page` | #3 | ? | "Sell your phone" page with offer form (25 Dec) | Open, not reviewed |
| `claude/agent-rules` | – | Claude Code | These rules and this file | Being merged |

## Entries

### 2026-12-25 · Claude Code · branch `claude/agent-rules`
- Did: added AGENTS.md, GEMINI.md, CLAUDE.md and this file. Earlier today: merged
  `claude/seo-safe-fixes` (local H1 in prerender, WhatsApp button, live Google rating and real
  reviews from ChatBird replacing written testimonials).
- State: rules going to main at Khalil's request.
- Tested: docs only.
- Next: Khalil to answer the "Waiting" list; then fix micro-soldering / data wording before the
  12 Jan post publishes. Review PRs #1–#3.
- Careful: Antigravity's `e8d70ed` and `bed7288` went straight to main (before these rules); they
  add micro-soldering (44 mentions) and "data preserved" (16) wording, unconfirmed.

### 2026-12-25 · Antigravity · `main` (commits `e8d70ed`, `bed7288`)
- Did (from its report): upgraded 6 service pages; scheduled 3 Jan 2027 posts (5, 12, 19 Jan);
  expanded 37 thin blog posts; removed test post with a 301 to /blog.
- State: merged and live; deploy succeeded after one re-run (npm ENOTEMPTY on the server).
- Tested: production build, 590 pages, 0 SEO warnings.
