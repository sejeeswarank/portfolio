# 2026-12-10 — Bing Discoverability Fixes (`www` Redirect, Clean `robots.txt`, IndexNow Key, `TASK-012`)

## Overview

- **Task ID**: `TASK-012`
- **Commit**: `f52f697` (deployed live to `https://sejeeswarank.me`)
- **Date**: 2026-12-10
- **Status**: `VERIFIED` (code, build, live `308` redirect, live `robots.txt`, live IndexNow key file `200`, and single `api.indexnow.org` `HTTP 202` submission verified; live Bing index inclusion remains pending BWT confirmation under `TASK-007`)

## Changes Implemented

- `next.config.js`: Added permanent `redirects()` rule matching `host: 'www.sejeeswarank.me'` -> `https://sejeeswarank.me/:path*` (`308`), eliminating duplicate `200 OK` responses on `www.sejeeswarank.me`.
- `app/robots.ts`: Removed non-standard `host: 'https://sejeeswarank.me'` directive so `/robots.txt` strictly emits RFC 9309 `User-Agent: *`, `Allow: /`, and `Sitemap: https://sejeeswarank.me/sitemap.xml`.
- `public/26599e9e3c2a4d1a843a031ae51a0cb6.txt`: Added public IndexNow domain verification key file matching `https://sejeeswarank.me/26599e9e3c2a4d1a843a031ae51a0cb6.txt`, then submitted the `6` previously unsubmitted subpages once (`HTTP 202` from `https://api.indexnow.org/indexnow`) without re-submitting `/`.

## Related Investigation Report

- [Bing Discoverability & Crawling Investigation](../testing/2026-12-10-bing-discoverability-investigation.md)
