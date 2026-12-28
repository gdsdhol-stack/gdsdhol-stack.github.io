# Gagandeep Singh, Ph.D. — Academic Portfolio

Academic research portfolio built with [Astro](https://astro.build/) and deployed automatically to GitHub Pages (`https://gdsdhol-stack.github.io/`).

## Structure

- `src/pages/index.astro` — Homepage (hero with portrait, metrics, research vision highlights, selected publications, software, and contact)
- `src/pages/research.astro` — Broad research vision themes, published contributions to science, containment capabilities, and open-science depositions
- `src/pages/publications.astro` — Searchable and filterable list of all 42 peer-reviewed articles, 3 bioRxiv preprints, 1 patent application, talks, and theses
- `src/pages/software.astro` — Open-source computational immunology packages (`phylodeconv` v0.9.0 and `ImmunoChronos` v1.4.8 / `ic-audit` v1.4.7)
- `src/pages/teaching.astro` — Teaching philosophy, classroom experience, trainee mentorship outcomes, and course readiness
- `src/pages/cv.astro` — Printable structured CV, appointments, grants, honors, service, and collaborations
- `src/pages/about.astro` — Compatibility redirect to `/cv/` so existing `/about/` links never break
- `src/data/` — Structured TypeScript data (`site.ts`, `publications.ts`, `content.ts`)
- `public/images/me.jpg` & `public/images/me.webp` — Cropped, exposure-balanced academic portrait

## Local preview

```bash
npm install
npm run dev
```

## Build & typecheck

```bash
npm run check
npm run build
```

## Optional downloadable CV PDF

Place a public web CV PDF at `public/cv/Gagandeep_Singh_CV.pdf` (without private phone number or date of birth) to enable a **Download CV (PDF)** button automatically on `/cv/`. A print-formatted **Print / Save as PDF** button works out of the box without an external file.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml` and publishes `dist/` directly to `https://gdsdhol-stack.github.io/`.
