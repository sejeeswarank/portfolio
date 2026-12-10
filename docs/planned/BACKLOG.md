# Backlog

| ID | Title | Status | Notes |
|----|-------|--------|-------|
| TASK-001 | Add KCTracker Windows & Android download buttons | VERIFIED | Implemented in `app/data.ts`, `app/components/Icons.tsx`, `app/components/Projects.tsx`; `pnpm build` passed |
| TASK-002 | Configure ESLint (`eslint@8.57.0`, `eslint-config-next@14.2.0`), `.eslintrc.json`, non-interactive `pnpm lint`, and Phase 2 audit | VERIFIED | Completed 2026-12-10; `pnpm lint`, `tsc --noEmit`, `pnpm build`, Skills ARIA, Hero title alignment, and OG claims verified |
| TASK-003 | SEO Phase 1: Profile consistency, metadata, OG image, sitemap, robots, JSON-LD, Analytics | VERIFIED | Completed 2026-12-10; `tsc --noEmit`, `pnpm build`, and `.next/server/app` output verified |
| TASK-004 | SEO Phase 2: Full-DOM Skills, H1/H2/H3 upgrades, project taglines, alt text & verified copy | VERIFIED | Completed 2026-12-10; `tsc --noEmit`, `pnpm build`, and heading/DOM check passed (metrics deferred pending repo check) |
| TASK-005 | SEO Phase 3: Deep flagship `/projects/[slug]` pages (`kctracker`, `geofence-vision`, `chronocare-ai`, `agrichain`) & verified metrics | VERIFIED | Completed 2026-12-10; verified against repo source/test logs, `pnpm lint`, `tsc --noEmit`, `pnpm build`, and live browser QA |
| TASK-006 | SEO Phase 4: `/about` and `/resume` HTML pages, bidirectional internal links & GitHub/LinkedIn identity kit | VERIFIED | Completed 2026-12-10; `pnpm lint`, `tsc --noEmit`, `pnpm build` (12 routes), static HTML, and live browser QA passed |
| TASK-007 | SEO Phase 5: Google Search Console, Bing Webmaster Tools, CWV & analytics review | PROPOSED | Post-deploy verification |
| TASK-008 | Fix Bing Webmaster Tools title & meta description metadata across all routes | IMPLEMENTED | Local build and live production HTML verified (2026-12-10); Bing Webmaster Tools re-inspection pending in BWT (`TASK-007`) |
| TASK-009 | Fix homepage SEO snippet metadata (`152` chars), JSON-LD wording & verify live `fdd65eb` production deploy | VERIFIED | Deployed `fdd65eb` to `origin/main`; verified live HTTPS `200` HTML across all 7 routes on `https://sejeeswarank.me`; GSC re-crawl pending under `TASK-007` |
| TASK-010 | Audit and improve portfolio `Person` JSON-LD (`email`, `description`, Schema.org validation) | VERIFIED | Deployed `66fe258` to `origin/main`; validated live `https://sejeeswarank.me/` on `https://validator.schema.org/` (`1` `ProfilePage`/`Person`, `0` errors, `0` warnings) |
| TASK-011 | Standardize `AI & Software Development Engineer` title across data, metadata, JSON-LD & pages | VERIFIED | Deployed `3ae6696` to `origin/main`; `pnpm lint`, `tsc`, `pnpm build`, built HTML, and live `https://sejeeswarank.me` checks passed across all 7 routes |
| TASK-012 | Investigate Bing discoverability/crawl status; add `www`->apex `308` redirect, clean `robots.txt` & IndexNow (`HTTP 202`) | VERIFIED | Deployed `f52f697`; live `www` redirect, `robots.txt`, IndexNow key, and 6-URL IndexNow `202` verified; Bing index confirmation still pending under `TASK-007` |
| TASK-013 | Audit Googlebot & Brave Search crawlability across all 7 routes, redirects, SSR HTML, sitemap & links | VERIFIED | Completed 2026-12-10 (`audit_googlebot_brave.py`); zero technical crawlability defects found (no code changes needed); GSC dashboard pending user check under `TASK-007` |
