---
name: aeo-geo-seo-steer-loop
description: >-
  Self-improvement loop for searchforaffordablehomes.com. Every section steers
  SEO, GEO, and AEO so the page supports the Affordable Homes Las Vegas Google
  Business Profile. After a pass verifies, git add, commit, and push to
  production main.
user-invocable: false
---

# SEO / GEO / AEO section steer loop

Portfolio source: user-store skill `aeo-bestpractices-improvement-loop`. This file is the site pass for searchforaffordablehomes.com.

## Done

A pass is done when every section you touched has SEO, GEO, and AEO signals, the verify commands pass, and that commit is on `main`.

## Each section

- **SEO** — H2 or H3 names the service and place, plus one internal link with local anchor text
- **GEO** — visible fact matches Affordable Homes Las Vegas: 8850 W. Sunset, Suite 200, Las Vegas, NV 89148; (702) 500-1942; open 8:00 AM–8:00 PM daily
- **AEO** — first paragraph under the heading is a 40–60 word direct answer

Phone on this site is (702) 500-1942. Do not invent ratings, prices, or review counts. Do not add fair-housing proxies. RealScout office listings stay the live listing photos.

## Each pass

1. Research current AEO/GEO guidance before editing
2. Edit one criterion
3. Verify with curl or grep. A failing check stops the pass
4. After verify passes, and only then: `git add`, `git commit`, `git push` to `main`

## Production git (appropriate times)

Push once per verified pass. Do not push a half-edited tree, a failing typecheck, secrets, or `.env`. Never force-push `main`. A feature branch may be pushed first; production is the fast-forward to `main`.

## Kickoff

```
/goal One section-steer fix on searchforaffordablehomes.com
Verify, then git add, git commit, and git push to production main.
/loop re-check GBP NAP, direct answers under H2s, and that main has the commit
```
