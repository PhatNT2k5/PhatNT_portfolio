# Nguyễn Thành Phát — Portfolio

Personal portfolio for **Nguyễn Thành Phát (Phat Nguyen)**, an Applied AI Engineer and Artificial Intelligence undergraduate at FPT University. The site presents selected applied AI projects, experience, research, technical capabilities, credentials, and verified contact links while preserving the repository's existing visual template.

## Stack

- Next.js 16 App Router, React 19, and strict TypeScript
- Tailwind CSS 4 with CRT, Windows 11 Fluent/Mica, and modern macOS Liquid Glass themes
- Radix UI primitives and Lucide icons
- Static, typed portfolio content and Coursera credential data
- Interactive handwritten-digit demo using a 28×28 CNN exported to ONNX and executed locally with WebAssembly

## Local Setup

Requirements: Node.js 20+ and pnpm.

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). The main commands are:

```bash
pnpm dev      # Start the development server
pnpm lint     # Run ESLint across the repository
pnpm typecheck # Run strict TypeScript checks
pnpm build    # Create and validate a production build
pnpm start    # Serve the completed production build
pnpm check    # Run lint, typecheck, and build
```

Run `pnpm check` before submitting changes.

## Repository Structure

```text
app/                              Routes, layout, metadata, and global styles
components/                       Portfolio sections and reusable UI
components/ui/                    Shared Radix/shadcn-style primitives
data/                             Typed public portfolio content
types/                            Portfolio data contracts
public/                           Local images and downloadable public assets
public/models/                    Versioned ONNX model and evaluation metadata
public/ort/                       Self-hosted ONNX Runtime WebAssembly binary
scripts/                          Reproducible model training and export utilities
docs/                             Implementation and verification checklists
phat-portfolio-codex-context/     Source material; not runtime application assets
```

## Editing Content

Update public facts in the typed files under `data/` and keep their interfaces aligned with `types/`. Do not scatter profile, project, or credential copy through presentation components. Treat the context-pack inputs and latest approved CV as content sources; explicit owner-approved additions such as CodeProve and the DCASE baseline take precedence over either archived list.

The full credential archive originates from `phat-portfolio-codex-context/inputs/coursera-certificates-index.csv`. Only public fields—title, issuer, completion date, type, and credential URL—should reach the application. Never publish private identifiers or credentials.

> **Public-repository warning:** the tracked context JSON contains private phone and student ID values even though their publish flags are disabled. The application never imports those fields, but Git still exposes tracked source data. Keep the repository private, or sanitize the file and clean its Git history before making the repository public.

## Environment Variables

Create `.env.local` for local overrides:

```dotenv
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

`NEXT_PUBLIC_SITE_URL` must be the deployed origin, for example `https://portfolio.example.com`, with no path. SEO routes fall back to `http://localhost:3000` during local development. Do not store secrets in `NEXT_PUBLIC_*` variables.

## Deployment

Deploy to Vercel or another Next.js-compatible host, set `NEXT_PUBLIC_SITE_URL` for the production environment, then rebuild. Before publishing, complete [Content Verification](docs/CONTENT_VERIFICATION.md) and review the [Implementation Plan](docs/IMPLEMENTATION_PLAN.md). Confirm the final domain, employer/title wording, education dates, award evidence, CV availability, project ownership, screenshots, and demo links.

After deployment, verify `/robots.txt`, `/sitemap.xml`, `/opengraph-image`, `/twitter-image`, canonical metadata, social previews, responsive layouts, and all external links against the production URL.
