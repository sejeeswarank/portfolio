# 2026-12-10 — Professional Title Standardization (`AI & Software Development Engineer`, `TASK-011`)

## Overview

- **Task ID**: `TASK-011`
- **Commit**: `3ae6696` (deployed live to `https://sejeeswarank.me`)
- **Date**: 2026-12-10
- **Status**: `VERIFIED`

## Purpose & Scope

Standardized the exact approved professional title **`AI & Software Development Engineer`** across all remaining metadata, Open Graph/Twitter tags, shared `profileData`, and visible copy on `/`, `/about`, and `/resume`, while keeping academic qualification **`B.E. CSE (Blockchain Technology)`** and graduation year **2027** accurate and removing leftover `"AI Software Engineer"` / abbreviated `"Software Development Engineer"` title variants.

## Files Changed

- `app/data.ts`: Unified `profileData.roleLine` (`'AI & Software Development Engineer'`) with `profileData.seoJobTitle`, and updated `profileData.availability` to `'Final-year B.E. CSE (Blockchain Technology, Class of 2027) — open to internships and 2027 full-time AI & Software Development Engineer roles.'`.
- `app/components/Hero.tsx`: Imported `profileData` and replaced hardcoded `'AI Software Engineer · Software Development Engineer'` inside `<h1>` with `{profileData.seoJobTitle}`.
- `app/components/Contact.tsx`: Updated CTA copy to `'I'm a final-year B.E. CSE (Blockchain Technology, Class of 2027) student open to {profileData.seoJobTitle} internships and 2027 full-time roles.'`.
- `app/about/page.tsx`: Updated `aboutTitle` (`'About Sejeeswaran K | AI & Software Development Engineer'`, `56` chars), `aboutDescription` (`148` chars mentioning `B.E. CSE (Blockchain Technology, 2027)` and `AI & Software Development Engineer`), Open Graph / Twitter title & description, and visible header line (`{profileData.seoJobTitle} · Final-Year B.E. CSE (Blockchain Technology, 2027)`).
- `app/resume/page.tsx`: Updated `resumeTitle` (`'Sejeeswaran K Resume | AI & Software Development Engineer'`, `57` chars), `resumeDescription` (`145` chars mentioning `AI & Software Development Engineer` and `B.E. CSE (Blockchain Technology, 2027)`), Open Graph / Twitter tags, and visible header line (`{profileData.seoJobTitle}`).

## Verification Summary

- `pnpm lint`: Passed (exit code `0`, zero warnings/errors).
- `pnpm exec tsc --noEmit`: Passed (exit code `0`).
- `pnpm build`: Passed (exit code `0`, `12` static/SSG routes built).
- Built HTML audit (`.next/server/app/*.html`): `0` `"AI Software Engineer"` / `"Pre-Final"` / `"Blockchain Developer"` hits; `1` JSON-LD block per route; all `7` routes passed title (`34`–`57` chars), description (`138`–`152` chars), canonical, and OG/Twitter consistency checks.
- Live deployment check (`https://sejeeswarank.me`, commit `3ae6696`): Verified `HTTP 200` and exact rendered titles, descriptions, OG/Twitter tags, JSON-LD `jobTitle`, and visible header roles across `/`, `/about`, `/resume`, and `/projects/*`.
