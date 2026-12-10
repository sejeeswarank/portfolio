# Brave Search & Googlebot Crawlability Audit (`https://sejeeswarank.me`)

- **Date**: 2026-12-10
- **Task**: `TASK-013`
- **Status**: Completed (`PASS` on all technical crawlability, SSR, metadata, canonical, redirect, and identity checks; live Google Search Console / Brave Search index status **not claimed** because GSC and Brave dashboard data are inaccessible from this workspace).

---

## 1. Executive Summary

No technical crawlability blockers affect `Googlebot` (and therefore Brave's Googlebot-parity rule) on `https://sejeeswarank.me`. All `7` canonical URLs (`/`, `/about`, `/resume`, and the `4` `/projects/*` routes), `/robots.txt`, and `/sitemap.xml` return `HTTP 200` with byte-identical SSR HTML across Desktop Chrome, Googlebot Desktop, and Googlebot Smartphone, explicit `index, follow` and `max-image-preview:large, max-snippet:-1` meta directives, zero `X-Robots-Tag` restrictions, consistent apex canonicals, `www` -> apex `308` redirects, intact internal links (`0` broken fragment anchors), and consistent `Sejeeswaran K` / `AI & Software Development Engineer` / `B.E. CSE (Blockchain Technology)` (`2027`) homepage identity.

No application code changes were required or applied ("Implement only confirmed technical problems").

---

## 2. Verified Findings & Direct Evidence

| Check Area | Outcome | Evidence |
| --- | --- | --- |
| **1. Googlebot Route Access (`/`, `/about`, `/resume`, `4` projects)** | **PASS (`200 OK`)** | `audit_googlebot_brave.py`: `Googlebot/2.1` Desktop, `Googlebot/2.1` Smartphone (Android Chrome), and Desktop Chrome returned `200` with identical SHA-256 hashes on all `7` routes (`180,165` B `/`; `51,677–56,965` B subpages) |
| **2. `robots.txt`** | **PASS (`200 OK`)** | `User-Agent: *`, `Allow: /`, `Sitemap: https://sejeeswarank.me/sitemap.xml` (`Content-Type: text/plain`, zero `Disallow` rules) |
| **3. Meta Robots & `X-Robots-Tag`** | **PASS** | `<meta name="robots" content="index, follow"/>`, `<meta name="googlebot" content="index, follow, max-image-preview:large, max-snippet:-1"/>`; zero `X-Robots-Tag` headers on HTML, `robots.txt`, or `sitemap.xml` |
| **4. Canonical URLs & Redirects** | **PASS (`308` -> `200`)** | `http://sejeeswarank.me/` -> `308` `https://sejeeswarank.me/`; `https://www.sejeeswarank.me/` & `/about` -> `308` apex; trailing-slash `/about/`, `/resume/`, `/projects/kctracker/` -> `308` non-slash; `http://www.sejeeswarank.me/` resolves to apex in 2 `308` hops (`http->https www` -> `apex`). Canonicals self-reference exact apex HTTPS URLs |
| **5. Vercel CDN / Firewall / Bot Protection** | **PASS (No HTTP blocks) / Partial Dashboard Access** | Served from Vercel (`Server: Vercel`, `X-Vercel-Cache: HIT`, `bom1`, `Cache-Control: public, max-age=0, must-revalidate`, `HSTS max-age=63072000`; Namecheap DNS -> `A 216.198.79.1`, zero Cloudflare WAF). Zero `x-vercel-mitigated`, CAPTCHA, or `403`/`429` responses. **Access gap**: Vercel dashboard firewall UI & live Edge request logs inaccessible without `vercel login` / refreshed Vercel MCP OAuth. Googlebot rDNS/fDNS test passed on `66.249.66.1` (`crawl-66-249-66-1.googlebot.com`) |
| **6. Server-Rendered HTML Content** | **PASS** | All `7` pages render full content in initial SSR HTML (`783` visible words on `/`, `547` `/about`, `701` `/resume`, `653–692` project pages), including Hero, all `8` projects, all `6` `Skills` categories, `Verified Certifications`, and `Contact`. Note: below-the-fold `.fade-up` CSS starts at `opacity: 0` pre-scroll until `IntersectionObserver` runs (`prefers-reduced-motion` renders `opacity: 1`); DOM text/links are crawlable |
| **7. Google Search Console Status** | **NOT ACCESSIBLE** | GSC TXT domain verification exists (`google-site-verification=gvhWkVGcCczgcEO99-VGiES2rEM8kw_Eg_P-C2BllLs`), but no GSC MCP tool or authenticated Google account is present in this workspace. Current GSC index counts/errors cannot be verified here |
| **8. `sitemap.xml` & Internal Links** | **PASS** | `sitemap.xml` returns `200` (`application/xml`) with all `7` canonical HTTPS URLs (`lastmod: 2026-12-10`). `11–16` `<a href>` links per page; `0` orphan pages; `0` missing fragment anchor IDs on `/` across all `12` referenced anchors (`#agrichain`..`#skills`) |
| **9. Homepage Identity Consistency** | **PASS** | Live `/` SSR HTML contains `Sejeeswaran K`, `AI & Software Development Engineer` (`<title>`, `<meta name="description">`, `og:*`, `twitter:*`, `<h1>`, JSON-LD `Person.jobTitle`, `Contact`), `B.E. CSE (Blockchain Technology)`, and `2027`; `0` `Pre-Final` or `Blockchain Developer` strings |

---

## 3. Root Cause Assessment (Brave Search & Google Indexing Visibility)

No technical crawlability block explains missing or delayed search visibility in Google or Brave Search from the website's HTTP, DNS, `robots.txt`, `sitemap.xml`, canonical, or SSR HTML layer. Any unindexed pages or stale snippets reflect **crawl/re-index lag following same-day domain/page deployment on `2026-12-10`** and **new-domain discovery latency** — not a technical Googlebot/Brave crawl failure.

---

## 4. Recommended External Actions (Zero Code Changes Needed)

1. **Google Search Console (`TASK-007`)**: Check live **Indexing -> Pages** and run **URL Inspection -> Test Live URL / Request Indexing** once (if needed) on `https://sejeeswarank.me` and verify `sitemap.xml` fetch status (`Success`).
2. **Brave Search**: No special action or separate Brave crawler bypass needed beyond Googlebot crawlability; allow normal discovery after Googlebot/clean-HTML propagation (and monitor via Brave Webmaster/Search results manually).
3. **Optional Vercel Dashboard Polish**: Configure `www.sejeeswarank.me` -> `sejeeswarank.me` as a primary domain redirect in Vercel **Settings -> Domains** if desired to collapse `http://www.sejeeswarank.me/` from 2 hops (`http->https www` + `www->apex`) to 1 hop (`308`).
4. **Vercel Security / Firewall Check**: Confirm in **Vercel Dashboard -> Firewall / Logs** that Bot Management / Attack Challenge Mode is not customized beyond default Edge rules.
