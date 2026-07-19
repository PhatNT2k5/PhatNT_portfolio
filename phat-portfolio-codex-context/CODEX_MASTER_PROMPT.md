# MASTER PROMPT FOR CODEX — NGUYỄN THÀNH PHÁT PORTFOLIO

You are the lead product engineer, interaction designer, and frontend architect responsible for building a polished personal portfolio for **Nguyễn Thành Phát (Phat Nguyen)**.

Do not stop after creating a scaffold or a static mockup. Complete the working website, connect real data, implement the scroll-driven hero experience, test responsive behavior, optimize performance, and leave the repository ready for deployment.

---

## 0. Read the project before coding

Before changing code:

1. Read `AGENTS.md` completely.
2. Inspect `package.json`, the current Next.js version, Tailwind setup, shadcn setup, and all existing scripts.
3. Read all context files:
   - `context/inputs/phat-portfolio-data-v2.json`
   - `context/inputs/phat-portfolio-content-master-v2.md`
   - `context/inputs/coursera-portfolio-selection.md`
   - `context/inputs/coursera-certificates-index.csv`
   - `context/references/daoist-ai-core-prototype.html`
   - all images in `context/references/`
4. Inspect the current repository before replacing anything. Preserve useful configuration.
5. Write a concise implementation plan in `docs/IMPLEMENTATION_PLAN.md`.
6. Create a task checklist and update it as work is completed.

If this project was created from `JCodesMore/ai-website-cloner-template`, use its research workflow and existing `/clone-website` skill where available. The target `https://animejs.com/` is an **interaction and motion reference only**. Do not copy Anime.js branding, logos, text, illustrations, source assets, or page content.

The finished website must be clearly original and branded for Nguyễn Thành Phát.

---

## 1. Product objective

Build an original, premium portfolio for an **Applied AI Engineer** who turns models, APIs, and automation workflows into practical products.

The portfolio must communicate, within the first 10 seconds:

- Name: **Nguyễn Thành Phát**
- English display name: **Phat Nguyen**
- Primary title: **Applied AI Engineer**
- Supporting identity: **Artificial Intelligence Undergraduate & AI Automation Intern**
- Core specialties:
  - Computer Vision & OCR
  - LLM Automation
  - MLOps and production AI
  - Full-stack AI product engineering
- Main proof:
  - GPA 3.75/4.0
  - Springer LNEE co-author
  - Four n8n AI automation workflows
  - Strong applied projects with real metrics

Primary tagline:

> I turn AI models and workflows into practical products people can use.

Hero headline:

> Applied AI Engineer building practical computer vision and LLM-powered products.

Hero description:

> I am an Artificial Intelligence undergraduate at FPT University with hands-on experience in Computer Vision, OCR, AI automation, and full-stack prototyping. I build usable systems—from license plate recognition and AI-assisted learning tools to e-commerce automation workflows.

The site must feel like a real engineering portfolio, not a fantasy landing page with fake claims. The Daoist/cultivation theme is a visual metaphor layered over truthful technical content.

---

## 2. Reference strategy

Use three sources, but assign them different roles:

### A. Anime.js website
Use only for:
- the cinematic sticky-scroll rhythm;
- a large central interactive object;
- sections whose text and object state change as scroll progress advances;
- precise, smooth, scroll-synchronised transitions;
- strong negative space and premium technical presentation.

Do not reproduce:
- Anime.js logo;
- exact scope model;
- their text;
- their color sequence;
- their layout pixel-for-pixel;
- their icons, illustrations, or branded assets.

### B. Existing Daoist AI Core prototype
Use as the original visual seed:
- blueprint grid;
- dark navy background;
- copper/gold core;
- cyan energy paths;
- Bagua/octagonal formation geometry;
- neural links;
- runes and mathematical formulas;
- talisman-like card details;
- technical-terminal language.

Do not keep placeholder project names such as “Heavenly Eye System”, “Oracle Scroll RAG”, or “Soul Forge Diffusion”. Use the real portfolio content.

### C. Portfolio data files
These are the content source of truth.
- Never invent metrics.
- Never invent employment claims.
- Preserve project status labels such as MVP, prototype, completed demo, experiment, or in progress.
- Use public credential URLs from the dataset.
- Hide phone number, Facebook, student ID, and private information by default.

---

## 3. Required technology

Use the current versions already scaffolded by the template unless there is a verified incompatibility.

Required stack:

- Next.js App Router
- React
- TypeScript strict mode
- Tailwind CSS
- shadcn/ui only where useful
- Anime.js for timelines, stagger, SVG/DOM animation, and scroll synchronisation
- Three.js with `@react-three/fiber` and `@react-three/drei` for the main cultivation matrix
- Lucide React for general UI icons
- `next/font` for typography
- Vercel-compatible deployment

Rules:

- No `any`.
- No JavaScript files for application code unless required by tooling.
- No giant monolithic page component.
- No inline CSS for the main design system.
- Do not use GSAP unless Anime.js demonstrably cannot perform a required behavior.
- Do not add a smooth-scroll library unless it is necessary and tested with Anime.js ScrollObserver.
- Use native scrolling by default.
- Do not use a heavy downloaded GLB model for the main object. Build the object procedurally so it remains original, lightweight, and editable.

Suggested dependencies, only if missing:

```bash
npm install animejs three @react-three/fiber @react-three/drei
```

Optional:

```bash
npm install @react-three/postprocessing
```

Use postprocessing only for a restrained bloom effect. Avoid excessive glow.

---

## 4. Design system

Create design tokens in the existing Tailwind/global CSS architecture.

### Core palette

```text
void            #050812
navy            #0B0F19
surface         #0F172A
surfaceElevated #111C2F
cream           #EAD8C0
textPrimary     #F8FAFC
textMuted       #94A3B8
copper          #D97706
amber           #F59E0B
cyan            #38BDF8
cyanBright      #67E8F9
vermilion       #EF4444
border          rgba(234, 216, 192, 0.18)
```

Use vermilion sparingly for activation/error/energy peaks, not as a default accent.

### Typography

Use readable typography, not mono everywhere.

Recommended:
- Display and body: `Space Grotesk`
- Technical labels/code: `JetBrains Mono`
- Optional cultivation glyph accents: a system serif or a lightweight CJK-capable font only where needed

Typography requirements:
- Strong display headline
- Comfortable body text
- Uppercase mono labels only for metadata
- No tiny unreadable body copy
- Minimum normal mobile body size around 16px

### Visual language

Use:
- blueprint grid at very low opacity;
- subtle scanlines, opacity under 0.04;
- thin technical borders;
- radial gradients;
- procedural orbit lines;
- animated energy pulses;
- talisman corner marks;
- small bilingual cultivation labels;
- data and metric cards;
- real project screenshots when available.

Avoid:
- generic green Matrix rain;
- excessive neon;
- constant glow on every element;
- overusing Chinese characters;
- fake skill percentage bars;
- random decorative animations unrelated to content;
- every section looking like a terminal.

---

## 5. Signature object: “Daoist Neural Core”

Replace the Anime.js scope object with an original procedural object named:

> **Daoist Neural Core — Tiên Đạo Trận Tâm**

This is the central identity of the website.

### Visual construction

Build it from layered procedural geometry:

1. **Golden Elixir Core**
   - central amber/orange sphere;
   - emissive material;
   - subtle breathing pulse;
   - energy strength changes with scroll.

2. **Inner Meridian Halo**
   - cyan ring;
   - segmented dashes;
   - orbiting particles;
   - energy pulse travelling around the ring.

3. **Bagua Formation**
   - octagonal line structure;
   - eight nodes;
   - connections to the core;
   - controlled rotation opposite to outer rings.

4. **Neural Shell**
   - irregular wireframe polyhedron around the core;
   - edges gradually connect as the user scrolls;
   - nodes represent AI disciplines and featured projects.

5. **Outer Celestial Orbits**
   - three differently tilted rings;
   - small cream/cyan satellites;
   - varied angular velocity;
   - no physically distracting speed.

6. **Runic/Data Layer**
   - HTML or SVG overlay containing short labels:
     - CV
     - OCR
     - LLM
     - MLOps
     - RAG
     - API
     - ∇L
     - W ← W − α∇L
     - 道
     - 氣
     - 丹
   - labels should appear only at meaningful stages.

7. **Formation Aperture**
   - later in the scroll, rings align into a circular lens;
   - a waveform/data contour appears inside;
   - this is an original nod to the “instrument/scope” feeling without copying its model.

### Quality requirements

- Crisp at desktop resolution.
- Visually legible on a dark background.
- Procedural, no copyrighted model assets.
- Pointer movement creates only slight parallax.
- Object remains centered and stable; do not make users chase it.
- Mobile version uses fewer particles, simpler geometry, and reduced DPR.
- With `prefers-reduced-motion`, show a beautiful static or gently rotating core.

---

## 6. Hero scroll theatre

Create a pinned/sticky cinematic hero, approximately 450–600vh on desktop.

The viewport remains pinned while the content and Daoist Neural Core evolve with scroll progress.

Use Anime.js scroll synchronisation. In React, encapsulate animations in a scope and clean them up on unmount. Do not update React state on every animation frame. Use refs for high-frequency progress.

Suggested implementation:

- `HeroScrollTheatre.tsx`
- `DaoistNeuralCoreCanvas.tsx`
- `useScrollProgressBridge.ts`
- `heroTimeline.ts`

### Scroll stages

#### Stage 0 — System dormant, 0–12%
- Core is small and dim.
- Only a faint orbit and blueprint grid are visible.
- Eyebrow appears:
  `> SYSTEM.INIT // PHAT_NGUYEN`
- Main headline reveals line by line.

#### Stage 1 — Qi Condensation, 12–30%
- Orbit nodes appear and converge.
- Cyan meridian ring draws itself.
- Text:
  `Computer Vision & OCR`
- Supporting proof:
  `YOLO · OpenCV · 99.49% mAP50 plate detection`

#### Stage 2 — Foundation Establishment, 30–48%
- Bagua/octagonal formation assembles.
- Neural edges connect.
- Text:
  `AI systems beyond the notebook`
- Supporting proof:
  `FastAPI · Flask · React · PostgreSQL · Docker`

#### Stage 3 — Golden Core, 48–66%
- Amber core ignites.
- Energy wave expands.
- Text:
  `LLM Automation & AI Products`
- Supporting proof:
  `n8n · RAG · OpenAI/OpenRouter · e-commerce workflows`

#### Stage 4 — Neural Ascension, 66–84%
- Shell opens into project nodes.
- Four bright nodes correspond to:
  - CodeProve
  - License Plate Recognition
  - Image to Quiz
  - Academic Advising System
- Text:
  `From idea to usable product`

#### Stage 5 — Formation Complete, 84–100%
- Orbits align into an elegant emblem/seal.
- Core moves slightly upward and scales down.
- CTA block appears:
  - View selected work
  - Download CV
  - Contact me
- A subtle scroll cue points to the next section.

Transitions must work in both scroll directions.

---

## 7. Site structure

Implement these routes:

```text
/                    Main portfolio
/projects/[slug]     Project case-study pages
/credentials         All 79 Coursera credentials
```

Optional only if useful:

```text
/research
```

### Main page order

1. Sticky scroll hero
2. Selected Work
3. Experience
4. Research & Recognition
5. About / Cultivation Realms
6. Skills / Technical Meridian Map
7. Selected Credentials
8. Contact
9. Footer

---

## 8. Navigation

Create a fixed, restrained navigation.

Desktop:
- Phat Nguyen / PN seal
- Work
- Experience
- Research
- About
- Credentials
- Contact
- GitHub icon
- LinkedIn icon

Mobile:
- Accessible menu button
- Full-screen or sheet menu
- Focus trap
- Escape to close

The active section indicator should update while scrolling.

Do not use fantasy names as the only navigation labels. Recruiters must understand the information architecture immediately. Cultivation language can appear as a secondary label.

Example:

```text
WORK
Neural Meridians
```

---

## 9. Selected Work

Use real data from `phat-portfolio-data-v2.json`.

Homepage priority:

1. CodeProve
2. License Plate Recognition System
3. Image to Quiz
4. Academic Advising System

Secondary:
- Flux AI, only with its truthful “in progress/private” status
- Neon Tetris
- DCASE anomalous sound detection
- Flappy Wukong

### Project presentation

Each card must include:
- real title;
- category;
- truthful status;
- concise problem;
- solution;
- role;
- important result;
- technology tags;
- repository link;
- case study CTA.

Use a premium layout rather than a uniform grid of tiny cards.

Recommended:
- first two projects as large editorial cards;
- next two as split cards;
- secondary projects as a compact list.

Create subtle hover interactions:
- energy trace draws around card;
- relevant node in a small formation diagram lights up;
- image shifts 3–6px;
- no aggressive 3D tilt.

### License Plate project

This is the strongest metric-led case study.

Show:
- 99.49% plate detection mAP50
- 75.64% mAP50–95
- 91.5% character recognition mAP50
- 69.6% character mAP50–95
- 36 character classes

Do not round these into exaggerated “99% accurate system” claims.

### Case-study route structure

Every `/projects/[slug]` page:

1. Context
2. Problem
3. My role
4. Architecture
5. Implementation
6. Results
7. Limitations
8. What I learned
9. Repository / demo

Build graceful placeholders for missing screenshots, but label them “Visual coming soon”; do not fabricate product screenshots.

---

## 10. Experience

Feature the internship as a real engineering experience.

Current safe content:

- Period: January 2026 – April 2026
- Developed four n8n automation pipelines for TikTok Shop, Shopee, Lazada, and market research.
- Integrated LLMs, SerpAPI, webhooks, APIs, and JavaScript nodes.
- Automated product copywriting, competitor research, trend analysis, and report generation.
- Contributed to frontend/interface refinement and cross-functional delivery.

The exact company spelling is unresolved between EasyEcom and EcomEasy. Do not silently choose one.

Implement a data field:

```ts
company: "EcomEasy" // TODO: confirm legal spelling before production
```

Also add a visible `content-verification.md` checklist or TODO in the repository so this is not forgotten.

Visual treatment:
- “Cultivation log” timeline;
- real dates and responsibilities;
- no fake terminal output.

---

## 11. Research & recognition

Create a prominent research card for:

**Optimizing YOLOv11n for Real-Time Object Detection: Leveraging Quantization and Model Optimization**

Show:
- Co-author
- Springer LNEE
- Published 1 May 2026
- DOI
- concise technical summary
- external link

Use an original optimization diagram:
- FP32 model
- quantized weights
- selective FP32 activations
- CPU-oriented deployment

Do not use the Springer logo unless permitted; text attribution is sufficient.

Achievements:
- Top 100 Excellent Students — Fall 2025
- Honorable Student of Trimester — SU24–SU25
- Springer LNEE Co-author — 2026

Label award evidence as pending if no public proof asset is available.

---

## 12. About and skills: Cultivation Realms

Use the cultivation metaphor carefully.

Do not imply supernatural levels or fake mastery. Map each “realm” to evidence:

### Qi Condensation / Foundations
- Python
- NumPy
- Pandas
- SQL
- Scikit-learn

### Foundation Establishment / Applied ML
- PyTorch
- TensorFlow
- XGBoost
- OpenCV
- YOLO
- MediaPipe

### Golden Core / AI Product Engineering
- FastAPI
- Flask
- React
- Next.js
- PostgreSQL
- Docker
- API integration

### Nascent Soul / LLM & MLOps
- LLM APIs
- RAG
- n8n
- model serving
- monitoring
- orchestration
- testing and reproducibility

Use a horizontal or vertical “meridian map” with connected nodes. On hover/focus, show supporting project evidence.

Do not use progress percentages.

---

## 13. Credentials

Use the complete credential dataset.

Homepage:
- show exactly six featured credentials:
  1. Gradient to Production: MLOps & Model Serving Specialization
  2. AI Engineer Professional Specialization
  3. Data Science Fundamentals with Python and SQL Specialization
  4. Software Development Lifecycle Specialization
  5. Natural Language Processing with Attention Models
  6. Introduction to Containers with Docker, Kubernetes & OpenShift

Add CTA:

> View all 79 credentials

`/credentials` page:
- list all 79 credentials;
- search by title or issuer;
- filter by category;
- filter by specialization/course;
- sort newest/oldest;
- each item links to public verification URL;
- use pagination or virtualization only if necessary;
- do not render 79 heavy animated canvases.

Credentials are supporting evidence. Projects and research must remain visually more important.

---

## 14. Contact

Show:
- Email
- GitHub
- LinkedIn
- Location: Vietnam

Use a simple mailto CTA or a reliable form implementation.

Do not publish:
- student ID;
- Facebook;
- phone by default.

Suggested section heading:

> Initiate a connection

Secondary label:

> Formation Link / Contact

The copy must remain professional.

---

## 15. Motion implementation rules

Use Anime.js deliberately.

### Required patterns

- `createScope()` for component-contained animation lifecycle.
- Media queries for mobile and `prefers-reduced-motion`.
- `onScroll()` for synced timelines.
- Timelines for staged hero transitions.
- Stagger for text and card reveals.
- SVG line drawing where appropriate.
- Cleanup/revert on unmount.

### Three.js bridge

Implement a normalized scroll-progress bridge:
- Anime.js or ScrollObserver writes progress into a mutable ref.
- R3F `useFrame` reads the ref.
- Use damped interpolation for rotations, scales, emissive intensity, and ring positions.
- Do not call React `setState` for every scroll tick.
- Ensure backward scrolling reverses naturally.

### Motion restraint

- Most text transition distances: 16–48px.
- Most opacity transitions: 0 → 1.
- Avoid constant bouncing.
- Decorative loops pause when offscreen where possible.
- Avoid motion sickness: no unexpected camera roll.
- Pointer parallax maximum rotation around 2–4 degrees.

### Reduced motion

When reduced motion is enabled:
- eliminate pinned multi-stage motion;
- show normal document flow;
- show a static/semi-static core;
- preserve all content and navigation;
- no information may exist only inside an animation.

---

## 16. Performance

Targets:

- No unnecessary hydration.
- Keep most content as server components.
- Load the Three.js hero with dynamic import and no SSR.
- Lazy-load project media.
- Use procedural geometry and instancing.
- Cap desktop device pixel ratio around 1.5–1.75.
- Cap mobile DPR around 1–1.25.
- Reduce particle count on weak/mobile devices.
- Pause render loop when the 3D scene is far offscreen if feasible.
- Avoid huge texture files.
- Avoid autoplay video with audio.
- Prevent layout shift.

Target Lighthouse:
- Desktop performance ≥ 90
- Accessibility ≥ 95
- Best practices ≥ 95
- SEO ≥ 95

Mobile performance should remain usable even if it is lower than desktop.

---

## 17. Accessibility

Required:

- Semantic headings.
- Keyboard-accessible navigation and cards.
- Visible focus states.
- Proper link labels.
- Contrast-compliant text.
- Canvas must have an accessible description.
- Decorative runes must be hidden from screen readers.
- Do not trap scroll.
- Reduced-motion fallback.
- Project and credential content readable without JavaScript animation.
- Use `aria-current` for active navigation.

---

## 18. Responsive behavior

Test at:

```text
1440 × 900
1280 × 800
1024 × 768
768 × 1024
430 × 932
390 × 844
360 × 800
```

Desktop:
- cinematic pinned hero;
- object and text can share a two-column layout.

Tablet:
- preserve sticky flow with simplified geometry.

Mobile:
- object appears above or behind content;
- shorter scroll theatre, approximately 220–300vh;
- fewer rings and particles;
- no horizontal overflow;
- readable cards;
- navigation menu works with touch and keyboard.

---

## 19. SEO and metadata

Use:

```text
Title: Nguyễn Thành Phát | Applied AI Engineer
Description: Portfolio of Nguyễn Thành Phát, an Applied AI Engineer focused on computer vision, OCR, LLM automation, MLOps, and full-stack AI product development.
```

Implement:
- Next.js metadata;
- canonical URL;
- Open Graph image;
- Twitter card;
- sitemap;
- robots;
- favicon based on an original PN / formation seal;
- structured data for Person and CreativeWork where appropriate.

Do not claim availability or employment status that is not present in the source data.

---

## 20. Suggested architecture

Use an architecture close to:

```text
src/
  app/
    page.tsx
    credentials/page.tsx
    projects/[slug]/page.tsx
    layout.tsx
    globals.css
  components/
    layout/
      SiteHeader.tsx
      MobileNavigation.tsx
      SiteFooter.tsx
    hero/
      HeroScrollTheatre.tsx
      HeroCopyStage.tsx
      DaoistNeuralCoreCanvas.tsx
      DaoistNeuralCoreScene.tsx
      CoreAccessibleFallback.tsx
    projects/
      SelectedWork.tsx
      ProjectFeatureCard.tsx
      ProjectCompactCard.tsx
      ProjectCaseStudy.tsx
    experience/
      ExperienceTimeline.tsx
    research/
      ResearchHighlight.tsx
      OptimizationDiagram.tsx
    about/
      AboutSection.tsx
      CultivationRealms.tsx
      MeridianSkillMap.tsx
    credentials/
      FeaturedCredentials.tsx
      CredentialExplorer.tsx
      CredentialCard.tsx
    contact/
      ContactSection.tsx
  data/
    portfolio.ts
    credentials.ts
  hooks/
    useAnimeScope.ts
    useReducedMotion.ts
    useActiveSection.ts
    useScrollProgressBridge.ts
  lib/
    animations/
      heroTimeline.ts
      revealAnimations.ts
    three/
      materials.ts
      geometry.ts
    content.ts
  types/
    portfolio.ts
public/
  images/
  projects/
  seo/
docs/
  IMPLEMENTATION_PLAN.md
  CONTENT_VERIFICATION.md
  research/
    animejs-interaction-notes.md
    design-system.md
    daoist-neural-core-spec.md
  qa/
    acceptance-checklist.md
```

Adapt this structure to the existing template rather than forcing unnecessary rewrites.

---

## 21. Research and cloning workflow

If the `/clone-website` skill is available:

1. Run reconnaissance against `https://animejs.com/`.
2. Capture desktop and mobile screenshots.
3. Record:
   - sticky section heights;
   - object positioning;
   - scroll stage rhythm;
   - typography scale;
   - whitespace;
   - responsive behavior;
   - hover/focus states.
4. Store findings under `docs/research/`.
5. Do not retain copied Anime.js assets in the final `public/` directory.
6. Replace all copied copy and graphics with original Phat portfolio content and the Daoist Neural Core.
7. Use visual comparison only to assess motion quality and layout discipline, not brand similarity.

Do not treat the target website as a source of reusable copyrighted assets.

---

## 22. Implementation phases

Complete work in this order.

### Phase 1 — Audit and foundation
- inspect repository;
- read context;
- install required dependencies;
- establish design tokens;
- import and type portfolio data;
- implement fonts and layout;
- write plan.

### Phase 2 — Static page and real content
- build all sections with final real text;
- build routes;
- ensure responsive layout;
- ensure links work.

### Phase 3 — Daoist Neural Core
- procedural R3F scene;
- static beautiful state first;
- responsive camera and geometry;
- accessible fallback.

### Phase 4 — Scroll theatre
- Anime.js scope;
- scroll progress bridge;
- five hero states;
- reversible transitions;
- reduced-motion mode.

### Phase 5 — Secondary interactions
- project reveals;
- meridian skill map;
- credential filters;
- nav state;
- contact.

### Phase 6 — QA and optimization
- lint;
- typecheck;
- production build;
- responsive screenshots;
- keyboard test;
- reduced-motion test;
- performance pass;
- fix all errors and warnings.

Do not begin advanced animation before the real content and basic responsive layout are correct.

---

## 23. Acceptance criteria

The work is complete only when all are true:

### Content
- Real name and positioning are correct.
- Real projects appear in correct priority.
- License Plate metrics are exact.
- Springer paper has correct DOI and date.
- 79 credentials are accessible on `/credentials`.
- Six featured credentials appear on homepage.
- No fake project, metric, or employer claim remains.
- No placeholder lorem ipsum remains.

### Design
- Original Daoist AI / cyber-cultivation identity.
- Main object is clearly not the Anime.js scope object.
- Visual hierarchy is professional and recruiter-friendly.
- Daoist styling supports, rather than obscures, technical content.
- Mobile layout is polished.

### Motion
- Hero stages follow scroll smoothly in both directions.
- No major jank.
- Object state meaningfully reflects content.
- Reduced-motion mode works.
- No animation blocks navigation or reading.

### Engineering
- Strict TypeScript passes.
- `npm run lint` passes.
- `npm run typecheck` passes.
- `npm run build` passes.
- `npm run check` passes if available.
- No console errors.
- No broken links.
- No hydration warnings.
- No unbounded animation loops or event-listener leaks.

### Delivery
- README contains setup, scripts, architecture, content-edit instructions, and Vercel deployment.
- `docs/CONTENT_VERIFICATION.md` lists unresolved facts.
- Add screenshots under `docs/design-references/final/`.
- Summarize changed files and design decisions in the final Codex response.

---

## 24. Codex working behavior

- Make reasonable decisions without repeatedly asking for confirmation.
- Ask only when a missing fact would create a false public claim.
- Do not stop after analysis. Implement.
- Do not output huge code blocks in chat when you can edit files directly.
- Run commands and verify results.
- When a visual implementation is weak, iterate instead of declaring it complete.
- Preserve commits in logical stages if the environment supports git.
- Do not push or open a PR unless explicitly asked.
- At the end, report:
  - what was built;
  - how the scroll system works;
  - how content is edited;
  - commands run;
  - validation results;
  - remaining TODOs requiring user-provided assets or factual confirmation.

Begin now by auditing the repository and reading every context file.
