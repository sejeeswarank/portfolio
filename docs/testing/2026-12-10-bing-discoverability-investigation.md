# Bing Discoverability & Crawling Investigation (`https://sejeeswarank.me`)

- **Date**: 2026-12-10
- **Task**: `TASK-012`
- **Status**: Diagnosed; evidence-backed technical fixes implemented & verified live (`f52f697`); Bing Webmaster Tools indexing remains **pending / unconfirmed** until confirmed by Bing (`TASK-007`).

---

## 1. Executive Summary & Root Cause

**Why Bing reported `"Discovered but not crawled"` on 10 December 2026:**

1. **Primary Root Cause — Same-Day Initial Crawl Queue Scheduling Latency (Not a Block)**:
   - Live HTTP, DNS, `robots.txt`, `sitemap.xml`, and dual Bingbot User-Agent probes establish **no firewall, rate limit, WAF challenge, `noindex`, `X-Robots-Tag`, or `robots.txt` block** against Bingbot (`200 OK` byte-for-byte identical HTML across Chrome, Modern Bingbot, and Classic Bingbot on all `7` canonical URLs; consistent with Bing Live URL Testing passing).
   - Because `https://sejeeswarank.me` was only **first discovered on 10 December 2026** (the same day the expanded multi-route site and sitemap were deployed), `"Discovered but not crawled"` reflects **Bingbot's asynchronous crawl queue** awaiting scheduled fetch after discovery/Live URL Testing.

2. **Verified Contributing Technical Gaps**:
   - **Duplicate `www` host serving `200 OK`**: `https://www.sejeeswarank.me/` (and subpaths like `/about`) returned `200 OK` (`180,165` bytes identical to apex) while relying solely on `<link rel="canonical">`, and `http://www.sejeeswarank.me/` redirected to `https://www.sejeeswarank.me/` instead of apex `https://sejeeswarank.me/`. Per Bing Webmaster Guidelines #6 & #7, permanent redirects (`301`/`308`) should consolidate host variants directly.
   - **No IndexNow Configuration**: No IndexNow verification key file (`/<key>.txt`) or API push existed prior to this audit, leaving the `6` newly created routes (`/about`, `/resume`, and `4` `/projects/*` routes) absent from Bing's URL Submission list (`/` only) until passive `sitemap.xml` polling ran.
   - **Minor Root `/favicon.ico` `404` & `robots.txt` `Host:` Directive**: `/favicon.ico` returned `404` (`12,494` bytes HTML) despite `<link rel="icon" href="/logos/kctracker.png">` returning `200`, and `app/robots.ts` emitted non-standard `Host: https://sejeeswarank.me`.

3. **Verification Gaps Outside Environment Control**:
   - **Vercel Server Request Logs**: Unavailable locally (`vercel-plugin_vercel` MCP `invalid_grant`; `vercel logs` unauthenticated without interactive `vercel login`).
   - **Live Bingbot Request IP Verification**: Reverse+forward DNS methodology verified (`157.55.39.1` -> `msnbot-157-55-39-1.search.msn.com` -> `['157.55.39.1']`), but no live visitor Bingbot IPs could be extracted without Vercel logs.
   - **Bing Webmaster Tools Reports**: Authenticated BWT UI metrics could only be assessed from user-reported status (`site:` empty, discovered `10 Dec 2026`, Live URL Test passes, only `/` in URL Submission).

---

## 2. Confirmed Findings & Direct Evidence

| Area | Finding | Evidence |
| --- | --- | --- |
| **DNS & CDN Topology** | Direct Namecheap DNS (`dns1`/`dns2.registrar-servers.com`) -> Vercel Edge (`216.198.79.1` `A`, `01lb007acfaee45f.vercel-dns-017.com` `CNAME`); no Cloudflare/external WAF | `Resolve-DnsName` on `sejeeswarank.me` & `www.sejeeswarank.me` |
| **`robots.txt` (`Before Fix`)** | Allowed `/` for `*` and referenced sitemap, but emitted `Host: https://sejeeswarank.me` (`Host:` expects scheme-less domain in Yandex and is ignored by Bing) | Live `GET https://sejeeswarank.me/robots.txt` -> `200 OK` |
| **`sitemap.xml`** | Valid XML sitemap (`Content-Type: application/xml`), `200 OK`, lists all `7` canonical HTTPS URLs (`/`, `/about`, `/resume`, `/projects/agrichain`, `/projects/kctracker`, `/projects/chronocare-ai`, `/projects/geofence-vision`) with `lastmod` `2026-12-10` | Live `GET https://sejeeswarank.me/sitemap.xml` |
| **Bingbot vs Browser Parity** | Modern Bingbot (`Chrome/116 ... bingbot/2.0`), Classic Bingbot (`bingbot/2.0`), and Chrome received `200 OK` with **identical SHA-256 hashes** on all `7` pages (`180,165` B `/` `54330e931ece`; `51,677–56,965` B subpages) | `diagnose_bing.py` (Vercel PoP `bom1`) |
| **Response Headers & Firewall** | `Cache-Control: public, max-age=0, must-revalidate`, `Server: Vercel`, `Strict-Transport-Security: max-age=63072000`; zero `X-Robots-Tag`, `Retry-After`, `cf-mitigated`, `x-vercel-mitigated`, or challenge pages | `diagnose_bing.py` headers inspection |
| **`www` Duplicate Host (`Before Fix`)** | `https://www.sejeeswarank.me/` & `/about` returned `200 OK` serving identical HTML while canonicals pointed to apex `sejeeswarank.me` | `diagnose_bing_part2.py` (`200`, `180,165` B) |
| **SSR Content & Internal Links** | Substantial unique SSR content on all `7` routes (`547–783` visible words per page, `1` `H1`, `4–8` `H2`s), `11–16` clean `<a href>` internal links per page, `0` orphan pages, `0` `noindex`/`noarchive`/`nosnippet` tags | `diagnose_bing.py` HTML parser audit |
| **Below-the-Fold CSS Observation** | `21` of `25` `.fade-up` elements (`AnimatedSection.tsx`) and `1` `.stagger-children` start with `opacity: 0` in SSR CSS (`globals.css`) until client `IntersectionObserver` fires; DOM text/links remain crawlable (`prefers-reduced-motion` already forces `opacity: 1`) | `diagnose_bing_part2.py` (`_next/static/css/10853550aaf2580d.css`) |
| **Favicon `404`** | `https://sejeeswarank.me/favicon.ico` returns `404` (`12,494` B HTML); `<link rel="icon" href="/logos/kctracker.png">` and `/ksa.ico` return `200` | `diagnose_bing_part2.py` |
| **IndexNow (`Before Fix`)** | Not configured (`0` key `.txt` files in repo or live site), explaining why new subpages were absent from Bing URL Submission | `diagnose_bing_part2.py`, repo inspection |

---

## 3. Prioritized Fixes (Implemented & Recommended)

| Priority | Action | Status | Reference |
| --- | --- | --- | --- |
| **P1** | Add permanent `308` redirect in `next.config.js` from `www.sejeeswarank.me/:path*` to `https://sejeeswarank.me/:path*` | **IMPLEMENTED & VERIFIED LIVE** (`f52f697`) | [next.config.js](../../next.config.js) |
| **P1** | Add static IndexNow key verification file (`/26599e9e3c2a4d1a843a031ae51a0cb6.txt`) and submit the `6` unsubmitted subpage URLs once (excluding `/`) via `api.indexnow.org` | **IMPLEMENTED & ACCEPTED (`HTTP 202`)** | [26599e9e3c2a4d1a843a031ae51a0cb6.txt](../../public/26599e9e3c2a4d1a843a031ae51a0cb6.txt) |
| **P2** | Clean `app/robots.ts` by removing non-standard `host: 'https://sejeeswarank.me'` directive | **IMPLEMENTED & VERIFIED LIVE** (`f52f697`) | [robots.ts](../../app/robots.ts) |
| **P2** | Monitor Bing Webmaster Tools Crawl Stats, Index Coverage, and Vercel Dashboard Runtime Logs for verified `msnbot` (`*.search.msn.com`) requests; allow normal crawl-queue propagation without repeatedly re-submitting `/` | **PENDING EXTERNAL CONFIRMATION** (`TASK-007`) | Bing Webmaster Tools / Vercel Logs |
| **P3** | Optionally add `/favicon.ico` asset/redirect (using desired KC icon) to eliminate root `/favicon.ico` `404` noise in crawler logs | **DEFERRED** (does not block indexing) | `app/layout.tsx`, `public/` |

---

## 4. Verification Steps & Results

1. **Build & Type Checks (`after edits`)**:
   - `pnpm lint`: **PASSED** (exit code `0`, `✔ No ESLint warnings or errors`).
   - `pnpm exec tsc --noEmit`: **PASSED** (exit code `0`).
   - `pnpm build`: **PASSED** (exit code `0`, `12` static/SSG routes built; `.next/routes-manifest.json` includes `www.sejeeswarank.me` `statusCode: 308` redirect; `.next/server/app/robots.txt.body` omits `Host:`).
   - `verify_html_seo.py`: **PASSED** across all `7` routes.
2. **Post-Deploy Live Probes (Commit `f52f697`, `verify_live_bing_fixes.py`)**:
   - `GET https://www.sejeeswarank.me/` -> **`308`** `Location: https://sejeeswarank.me/`.
   - `GET https://www.sejeeswarank.me/about` -> **`308`** `Location: https://sejeeswarank.me/about`.
   - `GET https://sejeeswarank.me/robots.txt` -> **`200`** clean `User-Agent: * / Allow: / / Sitemap: https://sejeeswarank.me/sitemap.xml`.
   - `GET https://sejeeswarank.me/26599e9e3c2a4d1a843a031ae51a0cb6.txt` -> **`200`** (`text/plain`, body matches key).
   - `POST https://api.indexnow.org/indexnow` (single call with the `6` unsubmitted subpages only; `/` omitted) -> **`HTTP 202`** Accepted.
3. **Ongoing BWT Verification (User Action)**:
   - Check Bing Webmaster Tools -> **IndexNow** and **URL Inspection** after crawl processing (`TASK-007`). Do **not** repeatedly re-submit `/`.
