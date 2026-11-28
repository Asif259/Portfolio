# CLAUDE.md

Personal developer portfolio (Moh. Asraful Hasan Asif). npm-workspaces monorepo:
`Portfolio/` (Next.js 14 App Router site, pkg `portfolio-web`) and
`studio-portfolio/` (Sanity Studio v6, pkg `portfolio-studio`).

## Commands (run from repo root)
- `npm run dev` / `dev:web` — Next dev server. `npm run dev:studio` — Sanity Studio.
- `npm run build` / `build:web` / `build:studio` — production builds.
- `npm run migrate` / `migrate:dry-run` — push `Portfolio/data/projects/*` into Sanity
  (`Portfolio/scripts/migrate.ts`, needs `SANITY_API_WRITE_TOKEN`).
- Lint: `npm run lint --workspace=portfolio-web`. No test suite exists.
- Env: copy `Portfolio/.env.example` to `Portfolio/.env.local`. Needs
  `NEXT_PUBLIC_SANITY_PROJECT_ID`, `_DATASET`, `_API_VERSION`. Never commit `.env*`.

## Structure (`Portfolio/`)
- `app/` — `layout.tsx`, `page.tsx` (single-page home composing sections),
  `projects/[id]/` (detail route + `ProjectDetailClientView.tsx`),
  `studio/[[...tool]]/` (embedded Sanity Studio). Both pages use `revalidate = 60`.
- `components/` — one file per section (Hero, About, Skills, Qualification, Portfolio,
  Testimonials, Contact, Navbar, Footer) plus CustomCursor, HeroWebGLCanvas,
  FadeIn.
- `services/projectService.ts` — Sanity fetch with 60s revalidate; falls back to local
  `data/projects/project1..8.ts` when Sanity is unreachable
  (`DISABLE_SANITY_FALLBACK=true` turns the fallback off).
- `sanity/` — `env.ts` (project id, dataset, API version), `lib/` (client, image, GROQ
  queries), `schemaTypes/`. `sanity.config.ts` is the embedded-studio config.
- `data/` — local project content + `FeatureItem`/`FeatureSection`/`Challenge` types.
- `public/` — fonts, `hero.webp`, `img/`, `my_cv.pdf`.
- `studio-portfolio/schemaTypes/` duplicates `Portfolio/sanity/schemaTypes/`.
  Change both together.

## Conventions
- TypeScript strict; import via `@/` alias (maps to `Portfolio/`).
- Styling: Tailwind 3 utilities; design tokens in `DESIGN.md` (black canvas, `#FF630F`
  accent, Mona/Inter/JetBrains Mono). Do not restyle without checking it.
- Animation: framer-motion + `react-intersection-observer`; carousel: Swiper;
  icons: `react-icons` (`Fa*`, `Hi*`).
- Mark interactive components `"use client"`; keep pages server components that fetch data.
- Images: `next/image`; remote host allowed is only `cdn.sanity.io`; build URLs with
  `sanity/lib/image.ts`.
- Performance and a11y are actively tuned (Lighthouse: LCP, unused JS, colour contrast,
  label-content-name). Lazy-load heavy client code (WebGL, cursor); keep contrast AA.
- Commits: conventional style (`feat:`, `fix(a11y):`, `perf:`, `refactor:`, `chore:`).

## More docs
`Portfolio/PROJECT_WORKFLOW.md` (architecture), `Portfolio/SANITY_SETUP.md`,
`SANITY_PROJECT_CONTENT_PROMPT.md`.
