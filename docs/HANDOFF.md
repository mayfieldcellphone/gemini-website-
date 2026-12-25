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
| Micro-soldering / board-level repairs, including console HDMI ports | yes (25 Dec 2026) |
| Hardware repairs keep the customer's data ("data preserved") | yes (25 Dec 2026) |
| "No Data, No Fee" (no charge if the data can't be saved) | yes (25 Dec 2026) |
| "30-minute fixes", "most recommended in Newcastle", "99.8% success" | Khalil confirmed they stay (25 Dec 2026) |
| Repairs laptops, MacBook, Surface, smartwatches, foldables, cameras; Oppo, Motorola, Huawei, Nokia, Xiaomi | yes, all (25 Dec 2026) |
| Buying / trade-ins: **new or working phones, newer models only** (not very old, not broken or cracked). Customers send details through the "Sell your phone" form and Khalil replies with an offer | yes (25 Dec 2026) |

## Waiting for Khalil's answer (don't add or spread these until confirmed)

- Remaining typed "4.8 / 477 reviews" on suburb pages and blog posts: replace with the live rating
  (not a question, just not done yet).
- Live `/trade-in` page still says "We Buy Broken Devices" until PR #3 is merged (it replaces the
  page with "Sell your phone" and redirects /trade-in there).

## Open branches and pull requests

| Branch | PR | Tool | What | State |
|---|---|---|---|---|
| `seo-fixes-content-prerender` | #1 | ? | Prerendering, meta fixes, service and suburb pages (28 Nov) | 13 commits behind main, likely replaced by later work: check before merging or close |
| `fix/blog-policy-claims` | #2 | ? | Blog claims on trade-ins, water damage, glass-only screens, warranty (25 Dec) | Claude merged main in (kept both sides) and fixed trade-in wording; build passes; ready to merge |
| `feature/sell-your-phone-page` | #3 | Claude ("Claude duet") | "Sell your phone" page with offer form; replaces /trade-in (25 Dec) | Claude merged main in and changed "lightly used" to "new or working"; build passes; ready to merge. Offers go to the site's booking database + notification |
| `claude/confirmed-facts` | #4 | Claude Code | Khalil's answers recorded as confirmed facts | Open, build passes |
| `claude/brand-device-blogs` | #5 | Claude Code | 7 scheduled posts: Surface, smartwatch, Xiaomi, Oppo, Motorola, Huawei, Nokia (26 Jan – 9 Mar) | Open, build passes |

## Entries

### 2026-12-25 · Claude Code · PRs #2 and #3
- Did: Khalil confirmed buying new or working phones, newer models only, with offers via the form.
  PR #3 already matched (except "lightly used"); PR #2's blog line said "lightly used". Merged main
  into both (PR #2 had 3 conflicts in blogs.ts: kept its corrected opening lines plus Antigravity's
  new sections, and changed one new "old or cracked handset" trade-in line), fixed the wording.
- State: both ready to merge; merge #3 to replace the live "We Buy Broken Devices" page.
- Tested: full build on each branch (590 pages, 0 SEO warnings).

### 2026-12-25 · Claude Code · branch `claude/brand-device-blogs` (PR #5)
- Did: 7 scheduled posts for the confirmed devices/brands that had pages but no blog post:
  Surface (26 Jan), Galaxy Watch/smartwatch (2 Feb), Xiaomi (9 Feb), Oppo (16 Feb), Motorola
  (23 Feb), Huawei (2 Mar), Nokia (9 Mar). Laptops, MacBook, Apple Watch, foldables and cameras
  already had pages and posts, so none were added for those.
- State: PR open; publishes on the dates above once merged.
- Tested: full build (590 pages, 0 SEO warnings), JSON-LD valid, publisher dry run.
- Careful: older scheduled post `mobile-phone-repair-vs-repair-shop-newcastle` mentions "$89"
  about other shops' ads (not our price), fine as is.

### 2026-12-25 · Claude Code · branch `claude/confirmed-facts`
- Did: Khalil confirmed micro-soldering (incl. console HDMI ports) and that repairs keep the
  customer's data. Moved both to "Confirmed facts"; Antigravity's wording on those is fine and the
  12 Jan console post can publish as is.
- State: pull request open for Khalil to merge.
- Next: Khalil answered the rest the same day (all in Confirmed facts). Trade-in wording on the
  live /trade-in page, PR #2 and PR #3 contradicts "only new, working": fix before merging.

### 2026-12-25 · Claude Code · branch `claude/agent-rules`
- Did: added AGENTS.md, GEMINI.md, CLAUDE.md and this file. Earlier today: merged
  `claude/seo-safe-fixes` (local H1 in prerender, WhatsApp button, live Google rating and real
  reviews from ChatBird replacing written testimonials).
- State: rules going to main at Khalil's request.
- Tested: docs only.
- Next: Khalil to answer the "Waiting" list. Review PRs #1–#3.
- Careful: Antigravity's `e8d70ed` and `bed7288` went straight to main (before these rules); they
  add micro-soldering (44 mentions) and "data preserved" (16) wording, unconfirmed.

### 2026-12-25 · Antigravity · `main` (commits `e8d70ed`, `bed7288`)
- Did (from its report): upgraded 6 service pages; scheduled 3 Jan 2027 posts (5, 12, 19 Jan);
  expanded 37 thin blog posts; removed test post with a 301 to /blog.
- State: merged and live; deploy succeeded after one re-run (npm ENOTEMPTY on the server).
- Tested: production build, 590 pages, 0 SEO warnings.
