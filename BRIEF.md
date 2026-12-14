# PROJECT BRIEF: Tevin Windsor, Portfolio

## Goal
Build an award-calibre (Awwwards-level) personal portfolio for Tevin Windsor, a
developer and general problem-solver. Audience: recruiters and friends/community.
Primary CTA: "View my work". Secondary: "Say hello" (contact). Résumé download is
always reachable from the nav.
The landing page must create a "wow" in the first 3 seconds and still load near-instantly.
Fast and snappy beats flashy, always.

## Tech stack (strict)
- Next.js (latest, App Router), TypeScript, Tailwind CSS
- Server Components by default; "use client" only for interactive islands
- Fully static (SSG) pages. generateStaticParams for project pages.
- next/font: max 3 self-hosted families, latin subset, display: swap
- next/image for every image (AVIF/WebP, explicit width/height, priority ONLY on LCP image)
- Animation: GSAP (core + ScrollTrigger only, no other plugins). See "Motion rules".
- Optional: Lenis smooth scroll ONLY if it does not hurt responsiveness; disabled on touch
  devices and under prefers-reduced-motion. If in doubt, leave it out.
- No three.js, no jQuery, no large icon packs, no UI kits. Icons and decorations are inline SVG.

## Performance budget (non-negotiable)
- Lighthouse mobile: 95+ Performance, 100 Accessibility / Best Practices / SEO
- LCP < 1.5s, CLS < 0.05, INP < 200ms
- Landing page JS < 150KB gzipped total
- No preloader/loading screen. Headline text is visible on first paint.
- Hero intro animation is CSS-only (keyframes). GSAP is dynamically imported after
  first paint and only drives scroll-based and hover effects.
- No layout shift from fonts/images.

## Art direction: "Ferrari x Coquette", luxury editorial
Mood: elegant, editorial, whimsical storybook touches, soft and dreamy but sharp and
expensive-looking. Think a fashion-house lookbook crossed with a vintage love letter:
huge confident typography, hairline rules, a single red satin bow, tiny details.
Minimal and artistic, never cluttered. ~75% negative space, ~25% ornament.

Palette (Tailwind theme tokens / CSS variables):
- paper (main background): #FAF7F2
- cream (secondary surfaces): #F3ECE0   (keep it light and creamy, never tan or beige)
- ink (text, primary dark): #0E0E10     (near-black, NOT brown)
- cherry (signature accent, CTAs): #D1122F
- cherry-deep (hover/pressed): #A30D24
- lavender (soft accent): #DCD3F2
- sky (soft accent): #CFE2F7
- hairline: ink at 12% opacity for 1px rules
Rules: NO brown, tan, mustard or muddy colours anywhere. Cherry red is used sparingly
for maximum impact (one hero element, CTAs, links, the ribbon). Lavender and sky appear as
small panels, tags, hover states and highlights, not as large backgrounds. Maintain
WCAG AA contrast; pastel text on pastel backgrounds is forbidden.

Typography (max 3 families):
- Display: Instrument Serif (use regular AND italic; italic is for emphasis words)
- Body/UI: Inter Tight (or Geist)
- Labels/meta: DM Mono, small, uppercase, wide letter-spacing, used for numbering like
  "(01)", years, tags, and captions
- Hero headline is enormous (clamp-based fluid size, ~12-18vw on desktop), tightly
  tracked. Mixing roman and italic within one headline is the signature type move.

Signature motif: ONE hand-feeling cherry-red satin bow (inline SVG, with a subtle sheen
via SVG gradient). Secondary motifs, used very sparingly: small pearl dots, tiny
sparkles/stars, scalloped or lace-trim dividers, a gingham swatch inside one or two small
panels, a polaroid-style frame for the profile photo.

Layout principles:
- Asymmetric editorial grid, oversized type, deliberate overlaps and cropped elements
- Hairline rules and section numbering "(01) Selected Work"
- Generous whitespace; fine-grained details (tiny captions, tiny stars) as texture
- Subtle paper grain overlay (tiny inline SVG feTurbulence or small tiled PNG, low opacity,
  pointer-events none, not animated)

NEVER do any of the following (this is the "generic AI website" list):
- No purple-to-blue gradients, no floating gradient blobs, no glassmorphism/frosted cards
- No emoji as icons, no "Hi, I'm Tevin 👋", no "Welcome to my portfolio"
- No identical three-column card grids with matching shadows, no centered-everything layouts
- No stock-looking abstract backgrounds, no generic particle effects
- No harsh black drop shadows; use hairlines or very soft cherry-tinted shadows
- No lorem ipsum: placeholder copy must be realistic and marked // TODO

## Landing page spec (the most important part)
Above the fold (paper background, hairline grid feel):
- Top bar: wordmark "Tevin Windsor" (small, left), nav (Work, About, Contact, Résumé)
  right, and a small "Available for work" pill with a tiny pulsing cherry dot.
- Giant headline "Tevin Windsor" with "Windsor" in italic (cherry red or ink; test both).
  Visible instantly; intro is a CSS-only masked slide-up reveal of ~600ms with
  a fallback that shows the text if CSS animation is unsupported.
- A one-line tagline in Inter Tight beneath/beside it: [TAGLINE]
- The cherry satin bow as the hero's focal ornament, partially overlapping the headline.
  On desktop it responds gently to mouse movement (tiny parallax, max ~12px, rAF-throttled).
- Corner micro-labels in DM Mono: "Portfolio (2026)", "Based in [LOCATION]", "Scroll".
- Two CTAs: primary "View my work" (cherry, magnetic hover on desktop), secondary
  "Say hello" (ink outline).
Below the fold:
1. Marquee strip in cherry with paper-coloured text listing skills/roles, separated by tiny
   stars (CSS-only animation, pauses on hover).
2. (01) Selected Work: featured projects (first 4 by `featured: true`) in an asymmetric
   editorial layout, each with number, title, year, tags, and a hover state that lifts the
   card and reveals a "View case study" arrow.
3. (02) About teaser: short bio, profile photo in a polaroid/scalloped frame, résumé button.
4. (03) Testimonials and achievements: restrained, typographic, one quote at a time or a
   small stacked layout.
5. (04) Contact teaser and footer: big "Let's work together" in serif with a link to
   /contact, social links, and the end of the ribbon (see Motion rules).

## Motion rules (GSAP)
Goal: subtle to moderate, high-polish, very cheap.
- Register ONLY ScrollTrigger. Dynamically import GSAP in a client component after
  first paint. Use the @gsap/react `useGSAP` hook for automatic cleanup.
- Animate ONLY transform and opacity. Never animate width/height/top/left/box-shadow.
- Use gsap.matchMedia() to (a) disable heavy effects on mobile and (b) respect
  prefers-reduced-motion (reduced = no motion, everything just visible).
- Section reveals: ScrollTrigger.batch with small y-offset and fade (once only).
- ONE signature scrubbed animation: a thin cherry-red ribbon/thread (SVG path,
  stroke-dashoffset) that draws itself down the side of the page as the user scrolls and
  ties into the small bow in the footer. This is the single "showstopper"; do not add
  more scrub animations.
- Magnetic hover on the primary CTA (desktop only) using gsap.quickTo.
- Optional custom cursor (small cherry dot that grows over links; sparkle on click),
  desktop pointer only, disabled on touch/reduced-motion, implemented with quickTo.
- Page transitions: none or a very light opacity fade. No blocking transitions.
- No animation may delay content visibility or block interaction.

## Site structure
/                landing
/projects        full project index (list/grid with simple tag filter; filter must be cheap)
/projects/[slug] case study pages generated from content data
/about           longer bio, experience, education, skills, achievements
/contact         contact form + links
/not-found       themed 404
Plus: sitemap.ts, robots.ts, favicon (the bow), Open Graph image, JSON-LD Person schema.
Do NOT build a blog now. Keep routing and data layout easy to extend with a /notes
section later (I plan to pull from Notion).

## Content architecture (very important)
Nothing is hardcoded in components. All content lives in /content as typed TypeScript:
- site.ts: name, role, tagline, bio, location, email, socials[], resumeUrl, availability
- projects.ts: Project[] where Project = { slug, title, year, role, tagline, description,
  stack: string[], links: { live?, github? }, cover, gallery?, featured: boolean,
  order: number, body?: sections for the case study }
- skills.ts: grouped arrays, e.g. Frontend, Backend, Tools, "Also helps with"
- experience.ts and education.ts: arrays of entries
- testimonials.ts: { quote, name, role, company? }[]
- achievements.ts: { title, year, description? }[]
All lists are rendered with .map(). Adding a project means adding ONE object to the array
and the page, card and case study appear automatically. Use `featured` and `order` to
control what shows on the landing page.
Seed with 8 realistic placeholder projects, 3 testimonials, 4 achievements, 2 experience
entries, 2 education entries and skill groups, all marked // TODO: replace.
Suggested skills to seed: Next.js, React, TypeScript, JavaScript, Node.js, Tailwind CSS,
HTML/CSS, Git/GitHub, REST APIs, Figma; plus "Also helps with": research, documentation,
automation, project support.

## Assets
- /public/resume.pdf (placeholder until replaced)
- /public/images/tevin.jpg (profile photo; resize to max 1200px, optimise)
- Project covers: use simple on-brand placeholder SVGs (cream/lavender/sky panels with
  the project number and a tiny bow); no stock photos.

## Contact
- Minimal form: name, email, message. Honeypot field for spam. Uses Web3Forms (free,
  no backend, client-side POST; key via NEXT_PUBLIC_WEB3FORMS_KEY env var).
  Inline success/error states with proper aria-live. Keep the page statically generated.
- Beside it: email, GitHub, LinkedIn, Instagram as simple text links.
  [EMAIL], [GITHUB], [LINKEDIN], [INSTAGRAM]

## Code quality
- Structure: /app, /components/{ui,sections,decor,motion}, /content, /lib, /public
- Reusable: Button, Section, SectionHeading, Tag, ProjectCard, Bow, Sparkle, Pearl,
  LaceDivider, PolaroidFrame, Marquee, Ribbon
- Mobile-first, tested at 360 / 768 / 1280 / 1920px
- Semantic HTML, alt text, skip link, keyboard navigation, visible cherry focus ring
- Metadata API for titles/descriptions/OG per page
- README: how to run, build, deploy, and how to add a project / edit content

## Working rules
- Do not ask clarifying questions. Make a sensible decision and list assumptions in a
  short summary at the end.
- Work one phase at a time and stop after each one with a short summary of what changed.
- Prefer deleting complexity to adding it. If an effect hurts performance, use a cheaper
  alternative.