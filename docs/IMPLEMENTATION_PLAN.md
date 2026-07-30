# Portfolio Implementation Plan

## Preservation Contract

The CRT theme remains the original visual source of truth for its Share Tech Mono and VT323 typography, warm sepia palette, boot sequence, ticker, scanlines, cards, borders, and hover treatments. The other two themes intentionally use current platform language: Windows 11 Fluent/Mica with Segoe UI Variable, and modern macOS Liquid Glass with the system SF stack. All themes share the verified portfolio content and responsive section structure. Do not use the Daoist, Anime.js, matrix, 3D-core, or website-cloner references in the context pack.

## Current Structure

- `app/page.tsx` assembles the single-page portfolio and theme shell.
- `components/crt-*.tsx` contains the navigation, hero, skills, projects, about, contact, and footer sections.
- `components/theme-switcher.tsx` and `lib/theme-context.tsx` provide the three template themes.
- `app/globals.css` owns template tokens, effects, typography, and responsive utilities.
- Unrelated artwork formerly stored in `public/works/` was removed after confirming it had no runtime references.
- `phat-portfolio-codex-context/inputs/` contains the verified content and 79 Coursera credentials.

## Content Mapping

| Portfolio content | Target |
| --- | --- |
| Identity, positioning, metrics, social links | `data/portfolio.ts`, hero, navigation, footer |
| Four CV projects plus CodeProve and the DCASE baseline | `data/portfolio.ts`, project cards |
| Internship and education | Experience and about sections |
| Springer paper and achievements | Research and recognition section |
| Seven capability groups | Existing six-card skills grid plus collaboration summary |
| Six selected credentials | Homepage credential section |
| All 79 credentials | Filterable `/credentials` route, loaded from sanitized public fields |
| Unknown facts and missing assets | `docs/CONTENT_VERIFICATION.md` |

## Files to Modify or Add

- Update content-bearing `app` and `components/crt-*.tsx` files without replacing the template shell.
- Add strict portfolio interfaces and sanitized typed data under `types/` and `data/`.
- Add Experience, Research, and Credentials components using existing CRT card patterns.
- Add `/credentials`, metadata, robots, sitemap, and structured data.
- Add a root `README.md` and working engineering scripts/configuration.

## Implementation Phases

1. Replace identity, navigation, hero, project, skill, about, contact, and footer placeholders.
2. Add missing prompt sections using the existing visual language.
3. Build the credential archive with search, category/type filters, and date sorting.
4. Add truthful SEO and deployment documentation without inventing a canonical domain.
5. Fix baseline TypeScript, accessibility, responsive, and reduced-motion issues while preserving appearance.

## Verification Checklist

- [x] No Yadwinder, fake project, fake metric, fake form, or unrelated social link remains.
- [x] Private phone and student ID are never imported or rendered.
- [x] License Plate metrics and Springer DOI match the source data.
- [x] Six selected credentials appear on the homepage; all 79 appear in the archive.
- [x] Project images are real or clearly marked placeholders.
- [x] Desktop and mobile layouts have no horizontal overflow.
- [x] Keyboard navigation and focus states work; template motion is preserved without OS-level auto-skipping.
- [x] TypeScript, lint, and production build checks pass.
- [x] Browser console has no runtime or hydration errors.
