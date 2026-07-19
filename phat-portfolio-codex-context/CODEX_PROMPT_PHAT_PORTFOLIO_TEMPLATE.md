# CODEX MASTER PROMPT — PHATNT_PORTFOLIO

You are working inside the repository `PhatNT2k5/PhatNT_portfolio`.

Your task is to turn the existing local template in this repository into a complete, accurate, production-ready personal portfolio for **Nguyễn Thành Phát**.

## 1. Hard reset

Ignore every previous design concept discussed outside this repository.

Do not use:
- Anime.js website cloning;
- the Daoist / cultivation / tu tiên concept;
- matrix cores, Bagua, Golden Elixir, runes, scope models, or custom 3D hero ideas;
- the previous website-cloner template;
- any old palette, layout, section naming, or animation plan.

The **existing template in this repository is the only visual source of truth**.

Preserve its strongest layout, typography, spacing, cards, animations, interactions, and responsive behavior. Change the design only when needed for usability, accessibility, responsiveness, consistency, or performance.

This is primarily a content integration, portfolio architecture, polishing, and production-readiness task—not a redesign from scratch.

## 2. Audit before coding

Before editing:

1. Read `AGENTS.md`, `README.md`, `CLAUDE.md`, `GEMINI.md`, and any other instruction files.
2. Inspect `package.json`, source structure, routes, components, styles, animations, assets, and deployment configuration.
3. Run the project locally.
4. Identify placeholder content, fake projects, demo text, broken links, responsive issues, accessibility problems, and build errors.
5. Create `docs/IMPLEMENTATION_PLAN.md` with the current structure, content mapping, files to modify, phases, and verification checklist.
6. Reuse useful template components instead of deleting the template.

If the online GitHub repository appears empty but the local working directory contains the template, use the local working directory as the source of truth.

## 3. Public identity

Use:

```text
Full name: Nguyễn Thành Phát
English display name: Phat Nguyen
GitHub username: PhatNT2k5
Primary role: Applied AI Engineer
Supporting role: Artificial Intelligence Undergraduate
University: FPT University
Current GPA: 3.75 / 4.0
Location: Vietnam
Email: phatnt200605@gmail.com
GitHub: https://github.com/PhatNT2k5
LinkedIn: https://www.linkedin.com/in/ph%C3%A1t-nguy%E1%BB%85n-a2a3281ba/
```

Do not publish the student ID, Facebook, phone number by default, private addresses, private repository details, or unverified claims.

## 4. Positioning and copy

Primary title:

> Applied AI Engineer

Tagline:

> I turn AI models and workflows into practical products people can use.

Hero headline:

> Applied AI Engineer building practical computer vision and LLM-powered products.

Hero description:

> I am an Artificial Intelligence undergraduate at FPT University with hands-on experience in Computer Vision, OCR, AI automation, and full-stack prototyping. I build usable systems—from license plate recognition and AI-assisted learning tools to e-commerce automation workflows.

Short bio:

> Nguyễn Thành Phát is an Artificial Intelligence undergraduate at FPT University focused on building end-to-end applied AI systems. His work spans computer vision, OCR, LLM automation, AI-assisted education, MLOps, and full-stack product prototyping.

Long bio:

> I am an Artificial Intelligence undergraduate at FPT University with a current GPA of 3.75/4.0. My focus is applied AI: turning models, APIs, and automation workflows into products that solve real problems. I have built computer-vision systems for license plate recognition and face-based interaction, AI tools for learning and assessment, and LLM-powered automation pipelines for e-commerce content and market research.
>
> I enjoy working across the full product lifecycle—from problem framing and data/model experimentation to backend APIs, frontend experiences, evaluation, documentation, and demos. My goal is to grow into an AI engineer who can take an idea from proof of concept to a reliable, commercially useful product.

Use English as the primary portfolio language unless the template already has a complete language switcher.

## 5. Main CTAs

Hero CTAs:

1. `View selected work`
2. `Contact me`
3. `Download CV` only when a real CV file exists

Links:

```text
GitHub: https://github.com/PhatNT2k5
Email: mailto:phatnt200605@gmail.com
LinkedIn: https://www.linkedin.com/in/ph%C3%A1t-nguy%E1%BB%85n-a2a3281ba/
```

Never link to a missing CV or fake form endpoint.

## 6. Page structure

Adapt the template to:

1. Hero
2. Selected Projects
3. Experience
4. Research and Recognition
5. About
6. Technical Skills
7. Selected Credentials
8. Contact
9. Footer

Use clear navigation labels:

```text
Home
Projects
Experience
Research
About
Credentials
Contact
```

Do not replace clear labels with fantasy names.

Hero metrics:

```text
3.75 / 4.0       Current GPA
1 Springer paper Research publication
4 n8n workflows  AI automation internship
6+ projects      Selected applied builds
```

## 7. Featured projects

### 1. CodeProve

```text
Category: AI Product / Full-stack
Status: MVP / academic development
Repository: https://github.com/PhatNT2k5/CodeProve_Full
Headline: Evaluating real problem-solving skills in an AI-assisted coding world.
```

Problem:

> Traditional coding assessments often judge only the final answer, even though candidates increasingly use AI tools during development.

Solution:

> A full-stack platform that captures the complete problem-solving process: understanding, hypothesis formation, AI prompting, verification, testing, debugging, explanation, and reflection.

Highlights:
- JWT authentication and protected user flows
- Exercise catalog and attempt workflow
- Code snapshots, test execution, and submission
- AI mentor and hypothesis-review endpoints
- Six-axis scoring model
- Progress dashboard
- Vietnamese/English product experience

Stack:

```text
Python, FastAPI, SQLAlchemy Async, Alembic, PostgreSQL,
OpenAI API, Next.js, React, TypeScript, Tailwind CSS,
Framer Motion, Three.js, Pytest, Docker
```

Do not describe it as a production platform. Label it as an evolving MVP.

### 2. License Plate Recognition System

```text
Category: Computer Vision / OCR
Status: Completed demo
Repository: https://github.com/PhatNT2k5/License-plate-detect-and-OCR
Headline: End-to-end Vietnamese license plate detection and character recognition.
```

Description:

> A two-stage computer-vision system with YOLO-based plate detection, character recognition, image preprocessing, and a Flask visualization interface.

Use exact metrics:

```text
Best plate detector mAP50:       99.49%
Best plate detector mAP50–95:    75.64%
Character recognizer mAP50:      91.5%
Character recognizer mAP50–95:   69.6%
Character classes:               36
Training images:                 2,506
Validation images:               682
```

Stack:

```text
Python, YOLOv8, YOLO11n, OpenCV, PyTorch, Flask, Tesseract OCR
```

Do not convert these into a generic “99% accuracy” claim.

### 3. Image to Quiz

```text
Category: AI-assisted Education
Status: Prototype
Repository: https://github.com/PhatNT2k5/Image_to_quiz
Headline: Turn question images into editable quizzes and print-ready PDFs.
```

Description:

> A web application that uploads images in batches, uses vision-capable models through OpenRouter to extract questions and answers, allows direct editing, and exports a PDF with an answer key.

Highlights:
- Batch image and folder upload
- AI extraction of questions, options, and answers
- Single-answer and multiple-answer support
- Editing before export
- API rate-limit retry handling
- PDF generation with answer key

Stack:

```text
React, TypeScript, Vite, Tailwind CSS, OpenRouter, html2pdf.js
```

### 4. Academic Advising System

```text
Category: Machine Learning / Education
Status: Academic project
Repository: https://github.com/PhatNT2k5/Academic-Advising-System
Headline: ML-assisted academic guidance for individual students and entire classes.
```

Description:

> A Flask application using XGBoost and scikit-learn models for individual predictions and batch Excel analysis, with JSON APIs and a browser-based interface.

Highlights:
- Individual student prediction endpoint
- Excel upload for class-level analysis
- Feature alignment and preprocessing
- Probability-based advice and recommendations

Stack:

```text
Python, Flask, XGBoost, Scikit-learn, Pandas, OpenPyXL, Tailwind CSS
```

## 8. Secondary projects

Place after the four featured projects:

### DCASE 2025 Anomalous Sound Detection Baseline

```text
Repository: https://github.com/PhatNT2k5/DAT301m-Midterm-ASD
Category: Audio ML / Research experiment
Status: Baseline experiment
```

Copy:

> A reproducible unsupervised audio anomaly-detection pipeline with log-Mel/MFCC features, convolutional autoencoders, latent-distance experiments, metrics, plots, saved predictions, generated reports, and slides.

Be honest that the baseline has limitations; do not market it as a high-performing system.

### Neon Tetris — Hand Control and AI Mode

```text
Repository: https://github.com/PhatNT2k5/TetrisAIgame
Category: Interactive Computer Vision
Status: Completed demo
```

### Flappy Wukong

```text
Repository: https://github.com/PhatNT2k5/FlappyWukong
Category: Computer Vision / Game
Status: Completed demo
```

Include Flux AI only when the repository contains current screenshots, verified project details, and a public/demo link. Otherwise omit it.

## 9. Project card rules

Each card should show:
- title;
- category;
- truthful status;
- concise problem/purpose;
- solution;
- role;
- strongest verified result;
- 5–7 technology tags;
- repository link;
- details/case-study CTA if supported by the template.

Use real screenshots from repositories or user-provided assets. Do not fabricate project interfaces.

If a screenshot is missing, use a restrained template-compatible placeholder and add it to `docs/CONTENT_VERIFICATION.md`.

## 10. Experience

```text
Role: AI Automation Intern / AI Engineer Intern
Period: January 2026 – April 2026
Company: EcomEasy — verify exact legal spelling before deployment
```

Summary:

> Built AI automation workflows for e-commerce content operations and market research while collaborating across AI, backend, frontend, UI/UX, and delivery functions.

Highlights:
- Developed four n8n automation pipelines for TikTok Shop, Shopee, Lazada, and market research.
- Integrated LLMs, SerpAPI, webhooks, APIs, and JavaScript nodes.
- Automated product copywriting, competitor research, trend analysis, and structured reports.
- Contributed to interface refinement and cross-functional delivery.

Do not expose confidential client data, internal workflow exports, credentials, or API keys.

Add this to `docs/CONTENT_VERIFICATION.md`:

```text
Confirm exact legal company spelling and official internship title.
```

## 11. Education

```text
Institution: FPT University
Program: Artificial Intelligence
Current GPA: 3.75 / 4.0
Location: Vietnam
```

Focus:
- Applied AI
- Computer Vision
- Machine Learning
- Natural Language Processing
- AI Product Engineering

Do not guess the study start year, expected graduation year, or campus. Add missing facts to the verification checklist.

## 12. Research and achievements

Research entry:

```text
Title:
Optimizing YOLOv11n for Real-Time Object Detection:
Leveraging Quantization and Model Optimization

Role: Co-author
Publisher: Springer Singapore
Series: Lecture Notes in Electrical Engineering, Volume 1531
Published: 1 May 2026
Pages: 159–170
DOI: https://doi.org/10.1007/978-981-95-6111-7_13
```

Summary:

> The work studies YOLOv11n optimization for CPU-constrained deployment using weight quantization while retaining sensitive activations in FP32 to reduce resource consumption without significantly degrading accuracy.

Achievements:
- Springer LNEE Co-author — 2026
- Top 100 Excellent Students — Fall 2025
- Honorable Student of Trimester — SU24–SU25

Do not fabricate award images or public proof. Add missing evidence to the verification checklist.

## 13. Skills

Group by capability. Do not use percentage bars.

### AI and Machine Learning
Python, PyTorch, TensorFlow, Scikit-learn, XGBoost, Pandas, NumPy

### Computer Vision and OCR
YOLOv8, YOLO11, OpenCV, MediaPipe, Tesseract OCR, image preprocessing, face recognition, anti-spoofing

### NLP, LLM, and Automation
Transformers, attention models, OpenAI API, OpenRouter, RAG, prompt workflows, n8n, SerpAPI, webhooks

### Backend and Data
FastAPI, Flask, SQLAlchemy, Alembic, PostgreSQL, MySQL, MongoDB, REST APIs, JWT, Docker

### Frontend and Product
Next.js, React, TypeScript, Vite, Tailwind CSS, Framer Motion, Three.js, UI/UX prototyping

### Audio and Research
Librosa, Log-Mel, MFCC, autoencoders, anomaly detection, experiment tracking, AUC, pAUC, WER, CER

### Collaboration
Business analysis, problem framing, system design, technical documentation, project planning, cross-functional collaboration

Only list technologies supported by the projects, experience, coursework, or credentials.

## 14. Selected credentials

Show six on the homepage:

1. Gradient to Production: MLOps & Model Serving Specialization — Coursera — July 2026
2. AI Engineer Professional Specialization — Packt — June 2026
3. Data Science Fundamentals with Python and SQL Specialization — IBM — March 2025
4. Software Development Lifecycle Specialization — University of Minnesota — May 2025
5. Natural Language Processing with Attention Models — DeepLearning.AI — March 2026
6. Introduction to Containers with Docker, Kubernetes and OpenShift — IBM — October 2025

If `coursera-certificates-index.csv` exists:
- build a full credentials page;
- show all 79 credentials;
- search by title/issuer;
- filter by category and type;
- sort by completion date;
- link every item to its public Coursera credential URL.

If the CSV is absent, build only the six selected cards and document the missing dataset.

Do not show all 79 credentials on the homepage.

## 15. Contact

Show only:
- email;
- GitHub;
- LinkedIn;
- Vietnam.

A mailto CTA is preferable to a fake form.

If implementing a form, use a real backend/server action with validation and actual success/error states.

## 16. Content architecture

Move content into typed data files instead of scattering strings across components.

Suggested structure:

```text
src/
  data/
    profile.ts
    projects.ts
    experience.ts
    research.ts
    credentials.ts
  types/
    portfolio.ts
```

Create strict TypeScript interfaces for profile, project, experience, research, achievement, credential, and social links.

## 17. Template preservation

Preserve where strong:
- layout;
- spacing;
- typography;
- cards;
- buttons;
- transitions;
- animations;
- navigation;
- responsive patterns;
- background treatment;
- component library.

Replace:
- template author identity;
- demo copy;
- placeholders;
- fake projects;
- fake testimonials;
- fake statistics;
- dummy contact details;
- irrelevant services;
- broken links.

Do not introduce an unrelated design system. Keep strong whitespace and hierarchy.

## 18. Assets

Search Nguyễn Thành Phát’s public repositories for README screenshots, demo images, diagrams, plots, and thumbnails.

Store locally:

```text
public/
  profile/
  projects/
    codeprove/
    license-plate-ocr/
    image-to-quiz/
    academic-advising/
  research/
  credentials/
```

Use only owned or clearly reusable assets. Optimize image sizes. Do not use unrelated stock AI images when real project evidence is available.

## 19. Responsive, accessibility, and performance

Test:

```text
1440×900
1280×800
1024×768
768×1024
430×932
390×844
360×800
```

Required:
- no horizontal overflow;
- readable typography;
- keyboard-accessible navigation;
- visible focus states;
- semantic headings;
- sufficient contrast;
- descriptive alt text;
- accessible mobile menu;
- `prefers-reduced-motion`;
- no content available only on hover;
- animations do not block reading.

Performance:
- server components where possible;
- client components only for real interaction;
- lazy-load noncritical media;
- optimize images;
- remove unused template dependencies only after verification;
- pause unnecessary offscreen animation;
- prevent layout shift;
- remove unused demo assets.

Targets:
- Performance 90+
- Accessibility 95+
- Best Practices 95+
- SEO 95+

## 20. SEO

```text
Title: Nguyễn Thành Phát | Applied AI Engineer

Description:
Portfolio of Nguyễn Thành Phát, an Applied AI Engineer focused on
computer vision, OCR, LLM automation, MLOps, and full-stack AI
product development.
```

Implement metadata, Open Graph, Twitter card, canonical URL, favicon, sitemap, robots, and Person structured data.

## 21. Verification document

Create `docs/CONTENT_VERIFICATION.md` for:
- EcomEasy vs EasyEcom;
- official internship title;
- study start year;
- expected graduation year;
- campus;
- award proof;
- exact team-project ownership;
- missing CV;
- missing screenshots/demo links.

Use safe wording without blocking implementation.

## 22. Engineering checks

Use the repository's actual package manager and scripts.

Run all available checks, such as:

```bash
npm install
npm run lint
npm run typecheck
npm run build
npm run check
```

Verify:
- no TypeScript errors;
- no lint/build errors;
- no console errors;
- no hydration errors;
- no broken key links;
- no placeholder content;
- no leaked secret;
- no missing image reference.

Fix errors rather than only reporting them.

## 23. README

Update `README.md` with:
- portfolio overview;
- owner;
- stack;
- setup;
- commands;
- folder structure;
- content editing;
- credential data;
- deployment;
- environment variables;
- known verification TODOs.

Remove obsolete template-demo instructions.

## 24. Definition of done

Complete only when:
- identity and contact links are correct;
- Applied AI Engineer is the primary positioning;
- private information is hidden;
- four featured projects use real information;
- License Plate metrics are exact;
- experience is honest;
- Springer DOI is correct;
- skills are grouped;
- six selected credentials appear;
- all 79 credentials appear when CSV exists;
- no fake testimonial, metric, employer, or project remains;
- the template’s strongest design qualities are preserved;
- mobile is polished;
- animations are smooth and purposeful;
- lint, typecheck, and production build pass;
- no console/hydration errors;
- ready for deployment.

## 25. Working behavior

- Do not stop after writing a plan.
- Implement the complete website.
- Make reasonable decisions from the repository and this specification.
- Ask only when missing information would create a false public claim.
- Do not reuse previous design ideas.
- Do not fabricate content or screenshots.
- Keep and complete a checklist.
- Do not push or open a PR unless explicitly asked.

At the end, report:
- what changed;
- which template components were preserved;
- which content was integrated;
- commands run;
- validation results;
- remaining factual or asset TODOs.

Begin by auditing the local repository and creating `docs/IMPLEMENTATION_PLAN.md`.
