# Architecture

## Directory Structure

- `app/layout.tsx` — Root layout, Google Fonts (`DM_Sans`, `DM_Serif_Display`), metadata, and favicon.
- `app/page.tsx` — Main page assembling section components and footer.
- `app/data.ts` — Strongly typed data arrays (`projects`, `skillCategories`, `certifications`).
- `app/components/` — UI components:
  - `Navbar.tsx`
  - `Hero.tsx`
  - `Projects.tsx`
  - `Skills.tsx`
  - `Certifications.tsx`
  - `Contact.tsx`
  - `Icons.tsx`
  - `AnimatedSection.tsx`
- `public/` — Static assets including `/logos/*` project logos.

## Data Flow

`app/data.ts` exports static typed collections consumed directly by server/client section components. `Projects.tsx` splits `projects` into the `featured` item (`AgriChain`) and remaining grid cards (`KCTracker`, `BlockLens`, `BlockSafeguard`, `ChronoCare AI`, `SIST Event Calendar`, `CATalyst`, `GeoFence Vision`), rendering action buttons (`liveUrl`, `downloads[]`, `githubUrl`) in the card header.
