# 2026-12-10 — Portfolio `Person` JSON-LD Audit & Schema.org Validation (`TASK-010`)

## Overview

- **Task ID**: `TASK-010`
- **Commit**: `66fe258` (deployed to `https://sejeeswarank.me`)
- **Date**: 2026-12-10
- **Status**: `VERIFIED` (`pnpm lint`, `tsc --noEmit`, `pnpm build`, built HTML JSON-LD assertions, live production fetch, and live `https://validator.schema.org/` validation with `0` errors and `0` warnings)

## Audit Findings & Changes Applied

Reviewed `ProfilePage` / nested `Person` JSON-LD (`app/page.tsx`), `app/data.ts`, `app/about/page.tsx`, `app/resume/page.tsx`, homepage metadata (`app/layout.tsx`), and Hero copy (`app/components/Hero.tsx`):

1. **`profileData.summary` (`app/data.ts`)**: Updated to explicitly reflect final-year B.E. Computer Science and Engineering (Blockchain Technology) student status at Sathyabama Institute of Science and Technology, graduating in 2027, replacing `"undergraduate"` with `"student at Sathyabama Institute of Science and Technology, graduating in 2027"`.
2. **Plain Email in `Person` JSON-LD (`app/page.tsx`, `app/about/page.tsx`, `app/resume/page.tsx`)**: Replaced `email: \`mailto:${profileData.email}\`` with `email: profileData.email` (`"sejeeswaran@gmail.com"`) across all `Person` structured data blocks without altering `mailto:` UI links.
3. **Verified Preserved Fields (`app/page.tsx`)**:
   - Single `ProfilePage` (`@type: 'ProfilePage'`) with nested `mainEntity` (`@type: 'Person'`) and `alumniOf` (`@type: 'CollegeOrUniversity'`); zero duplicate `Person` or `ProfilePage` blocks.
   - `name: "Sejeeswaran K"`, `jobTitle: "AI & Software Development Engineer"` (no `"Blockchain Developer"`).
   - `sameAs: ["https://github.com/sejeeswarank", "https://www.linkedin.com/in/sejeeswarank"]`.
   - `knowsAbout`: `Artificial Intelligence`, `Machine Learning`, `Software Engineering`, `Blockchain Technology`, `Cloud Security`, `Python`, `TypeScript`, `Solidity`, `Next.js`, `React`, `Flask`, `FastAPI`, `PyTorch`, `AWS` — each verified in `app/data.ts`.
   - Visual design, layout, CSS, and Hero text left completely unchanged.

## Verification

1. `pnpm lint`: Exit code `0` (`✔ No ESLint warnings or errors`).
2. `pnpm exec tsc --noEmit`: Exit code `0`.
3. `pnpm build`: Exit code `0` (`12` static/SSG routes built).
4. Static HTML JSON-LD Check (`verify_jsonld.py` & `verify_html_seo.py`): Verified single `ProfilePage`/`Person` block on `/`, plain `email`, exact `sameAs`, updated `description`, zero `mailto:`, zero `pre-final`, zero `blockchain developer`.
5. Live Production Verification (`https://sejeeswarank.me`, commit `66fe258`): Confirmed `HTTP 200` and exact live JSON-LD output across `/`, `/about`, `/resume`, and `/projects/*`.
6. Schema.org Validator (`https://validator.schema.org/` on live `https://sejeeswarank.me/` via browser subagent): Verified `All (1)` -> `ProfilePage` with nested `Person` and `CollegeOrUniversity`, **`0 ERRORS`**, **`0 WARNINGS`**, and all parsed properties matching exact live values.
