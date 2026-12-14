# Tevin Windsor — Portfolio

Personal portfolio built with Next.js (App Router), TypeScript, Tailwind CSS v4, and deferred GSAP (`ScrollTrigger` only).

## Tech Stack

- **Framework**: Next.js 16 (App Router, static SSG)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 (`@theme inline` design tokens in `app/globals.css`)
- **Typography**: `Instrument Serif`, `Inter Tight`, `DM Mono` via `next/font/google`
- **Motion**: CSS-only hero reveal + dynamically imported GSAP (`ScrollTrigger` + `@gsap/react`)

## Getting Started

1. Install dependencies:
   ```bash
   pnpm install
   ```
2. Create `.env.local` (optional for local dev; required for the contact form and canonical URLs):
   ```bash
   NEXT_PUBLIC_SITE_URL=https://tevinwindsor.dev
   NEXT_PUBLIC_WEB3FORMS_KEY=your_web3forms_access_key
   ```
3. Run the development server:
   ```bash
   pnpm dev
   ```
   Open [http://localhost:3000](http://localhost:3000) (or `/design` for the internal design-system preview).

## Build & Lint

```bash
pnpm lint
pnpm build
pnpm start
```

## Deploy

Deploy directly to Vercel (zero-config Next.js) or any Node hosting provider:
1. Push the repository to GitHub.
2. Import the project in Vercel.
3. Add `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_WEB3FORMS_KEY` in **Project Settings → Environment Variables**.
4. Deploy. All routes (`/`, `/projects`, `/projects/[slug]`, `/about`, `/contact`) are statically generated at build time.

## Editing Content & Adding Projects

All portfolio copy and data live in `/content` as typed TypeScript modules:

- **`content/site.ts`**: Name, role, tagline, bio, location, email, social links, availability badge, portrait path (`avatarUrl`), and résumé path (`resumeUrl`).
- **`content/projects.ts`**: Project array (`Project[]`).
  - To **add a project**, append a new object to `projects` with a unique `slug` and `order`. The `/projects` index, `/projects/[slug]` case study page, and `sitemap.xml` update automatically.
  - Set `featured: true` and `order` (`1`–`4`) to control which four projects appear in `(01) Selected Work` on the landing page.
  - Provide `cover.src` (e.g. `"/images/my-project.webp"`) to display a screenshot, or omit `src` to render the on-brand SVG cover panel (`tone: "cream" | "lavender" | "sky"`).
- **`content/skills.ts`**: Grouped skills (`Frontend`, `Backend`, `Tools`, `Also helps with`) and `marqueeSkills`.
- **`content/experience.ts`** & **`content/education.ts`**: Work history and education entries.
- **`content/testimonials.ts`** & **`content/achievements.ts`**: Quotes and milestones.

## Assets

- Portrait photo: `public/PFP.jpg` (referenced in `content/site.ts` as `avatarUrl`)
- Résumé PDF: `public/TevinWijeratne_CV-1.pdf` (referenced in `content/site.ts` as `resumeUrl`)
# portfolio
