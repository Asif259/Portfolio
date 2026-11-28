# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Hiring managers and engineering leads judging Asif for a role, and freelance clients (founders, small teams) deciding whether to hire him for projects. Both audiences weigh equally.

## Product Purpose
Personal developer portfolio of Moh. Asraful Hasan Asif (full-stack engineer). Shows profile, skills, education and experience, client testimonials and in-depth project case studies, and lets visitors get in touch. Success: a visitor trusts his engineering ability after a short visit.

## Positioning
Solo full-stack engineer who ships production systems end to end (Next.js, NestJS, PostgreSQL), with a flagship product (BariVara) and several client projects, each with a detailed case study.

## Operating Context
Next.js 14 App Router site on Vercel. Project content lives in Sanity (studio-portfolio); the featured project is chosen in Studio via `isFeatured`. Local data in `data/projects/*` is the fallback.

## Capabilities and Constraints
- Preserve: Sanity-driven project data and featured-project selection; the WebGL hero canvas and custom cursor.
- Sections today: Hero, About, Skills, Qualification, Portfolio (featured + selected work), Testimonials, Contact.
- Primary call to action: undecided (user has not chosen between contact, case studies, CV download).

## Evidence on Hand
Real project case studies in `data/projects/` and Sanity, CV at `public/my_cv.pdf`, testimonials in `components/Testimonials.tsx`. Do not invent clients, metrics or testimonials.

## Product Principles
- Projects are the proof; lead with real work.
- One site serves recruiters and clients without picking a side.
- Content stays editable from Sanity, never hard-coded to one project.

## Accessibility & Inclusion
Keep AA contrast and keyboard access; respect reduced motion (tilt and cursor already do).
