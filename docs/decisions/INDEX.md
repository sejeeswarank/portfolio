# Architecture Decision Records Index

- **ADR-001 (2026-12-03)**: Use a typed `downloads` array on `Project` in `app/data.ts` paired with compact platform-labeled buttons (`[Windows icon] Win`, `[Android icon] APK`) in `app/components/Projects.tsx` instead of generic download icons, so visitors can distinguish Windows and Android builds at a glance without cluttering the card header.
