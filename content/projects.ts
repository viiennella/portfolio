// TODO: replace placeholder projects with real case studies.

export type CoverTone = "cream" | "lavender" | "sky";

export interface ProjectCover {
  tone: CoverTone;
  alt: string;
  src?: string;
}

export interface ProjectSection {
  heading: string;
  paragraphs: string[];
  highlights?: string[];
}

export interface Project {
  slug: string;
  title: string;
  year: string;
  role: string;
  tagline: string;
  description: string;
  stack: string[];
  links: {
    live?: string;
    github?: string;
  };
  cover: ProjectCover;
  gallery?: ProjectCover[];
  featured: boolean;
  order: number;
  body?: ProjectSection[];
}

// TODO: replace all 8 placeholder projects
export const projects: Project[] = [
  {
    slug: "velour-editorial-commerce",
    title: "Velour Lookbook & Storefront",
    year: "2026",
    role: "Lead Frontend Engineer",
    tagline: "Sub-second static storefront with an editorial lookbook feel.",
    description:
      "Designed and engineered a high-speed fashion lookbook and product catalog built for instant page transitions, crisp typography, and zero layout shift.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "REST APIs"],
    links: {
      live: "https://example.com/velour",
      github: "https://github.com/tevinwindsor/velour-storefront",
    },
    cover: {
      tone: "cream",
      alt: "Velour Lookbook & Storefront editorial cover panel",
    },
    featured: true,
    order: 1,
    body: [
      {
        heading: "Context",
        paragraphs: [
          "The client wanted an online lookbook that felt like flipping through a print magazine without sacrificing checkout speed or mobile Lighthouse scores.",
        ],
      },
      {
        heading: "Approach",
        paragraphs: [
          "Built statically generated collection routes with careful image sizing, CSS-first reveal animations, and a lightweight client cart island.",
        ],
        highlights: [
          "99 Mobile Lighthouse Performance score",
          "Sub-1.2s Largest Contentful Paint on 4G",
          "Zero external UI or animation bloat",
        ],
      },
    ],
  },
  {
    slug: "dispatch-workflow-cli",
    title: "Dispatch Automation Engine",
    year: "2025",
    role: "Full-Stack Developer",
    tagline: "Automated release notes, triage, and status digests for small teams.",
    description:
      "A lightweight Node.js and TypeScript service that connects GitHub webhooks, Notion databases, and Slack digests to eliminate manual weekly reporting.",
    stack: ["TypeScript", "Node.js", "REST APIs", "Git/GitHub"],
    links: {
      github: "https://github.com/tevinwindsor/dispatch-engine",
    },
    cover: {
      tone: "lavender",
      alt: "Dispatch Automation Engine cover panel",
    },
    featured: true,
    order: 2,
    body: [
      {
        heading: "Problem",
        paragraphs: [
          "Engineering leads were spending three hours every Friday compiling merged PRs and deployment notes across multiple repositories.",
        ],
      },
      {
        heading: "Solution",
        paragraphs: [
          "Created a deterministic webhook pipeline that groups merged PRs by label, formats clean changelogs, and posts a single readable digest.",
        ],
      },
    ],
  },
  {
    slug: "atelier-design-tokens",
    title: "Atelier Token & Component Kit",
    year: "2025",
    role: "Design Systems Engineer",
    tagline: "Accessible UI primitives and Figma-to-CSS token pipeline.",
    description:
      "Unified three separate product interfaces under one accessible token system, syncing Figma variables directly to Tailwind CSS custom properties.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Figma"],
    links: {
      live: "https://example.com/atelier",
      github: "https://github.com/tevinwindsor/atelier-tokens",
    },
    cover: {
      tone: "sky",
      alt: "Atelier Token & Component Kit cover panel",
    },
    featured: true,
    order: 3,
    body: [
      {
        heading: "Overview",
        paragraphs: [
          "Replaced inconsistent one-off stylesheets with a documented, keyboard-navigable component library and automated contrast checks.",
        ],
      },
    ],
  },
  {
    slug: "folio-research-notebook",
    title: "Folio Research Notebook",
    year: "2025",
    role: "Product Engineer",
    tagline: "Fast keyboard-first workspace for organizing technical notes.",
    description:
      "A distraction-free web app for capturing reading notes, tagging citations, and exporting clean Markdown briefs.",
    stack: ["Next.js", "React", "TypeScript", "HTML/CSS"],
    links: {
      live: "https://example.com/folio",
      github: "https://github.com/tevinwindsor/folio-notebook",
    },
    cover: {
      tone: "cream",
      alt: "Folio Research Notebook cover panel",
    },
    featured: true,
    order: 4,
    body: [
      {
        heading: "Highlights",
        paragraphs: [
          "Implemented instant client-side tag filtering and clean print-ready export stylesheets for sharing research summaries.",
        ],
      },
    ],
  },
  {
    slug: "meridian-analytics-lite",
    title: "Meridian Privacy Analytics",
    year: "2024",
    role: "Backend & UI Developer",
    tagline: "Cookie-free traffic dashboard under 4KB of client JavaScript.",
    description:
      "Built a minimal, privacy-respecting analytics collector and clean dashboard focused on page speed, referrers, and conversion funnels.",
    stack: ["TypeScript", "Node.js", "Next.js", "REST APIs"],
    links: {
      github: "https://github.com/tevinwindsor/meridian-lite",
    },
    cover: {
      tone: "sky",
      alt: "Meridian Privacy Analytics cover panel",
    },
    featured: false,
    order: 5,
  },
  {
    slug: "kestrel-docs-portal",
    title: "Kestrel Developer Docs",
    year: "2024",
    role: "Documentation & Frontend",
    tagline: "Interactive API reference and onboarding guides for a SaaS SDK.",
    description:
      "Restructured fragmented developer docs into a searchable, statically generated portal with copyable request examples and clear error guides.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "HTML/CSS"],
    links: {
      live: "https://example.com/kestrel-docs",
    },
    cover: {
      tone: "lavender",
      alt: "Kestrel Developer Docs cover panel",
    },
    featured: false,
    order: 6,
  },
  {
    slug: "solstice-event-microsite",
    title: "Solstice Design Summit",
    year: "2024",
    role: "Creative Developer",
    tagline: "Editorial schedule and speaker index for an annual community meetup.",
    description:
      "Crafted a lightweight, mobile-first event site with instant schedule filtering, speaker bios, and accessible ticket registration.",
    stack: ["React", "JavaScript", "Tailwind CSS", "Figma"],
    links: {
      live: "https://example.com/solstice",
    },
    cover: {
      tone: "cream",
      alt: "Solstice Design Summit cover panel",
    },
    featured: false,
    order: 7,
  },
  {
    slug: "pocket-invoice-studio",
    title: "Pocket Invoice Studio",
    year: "2023",
    role: "Solo Maker",
    tagline: "Zero-signup PDF invoice generator for independent freelancers.",
    description:
      "A clean browser-based tool that saves client presets locally and outputs crisp, print-styled PDF invoices in seconds.",
    stack: ["React", "TypeScript", "HTML/CSS", "Git/GitHub"],
    links: {
      github: "https://github.com/tevinwindsor/pocket-invoice",
    },
    cover: {
      tone: "lavender",
      alt: "Pocket Invoice Studio cover panel",
    },
    featured: false,
    order: 8,
  },
];

export function getFeaturedProjects(): Project[] {
  return [...projects]
    .filter((p) => p.featured)
    .sort((a, b) => a.order - b.order)
    .slice(0, 4);
}

export function getAllProjects(): Project[] {
  return [...projects].sort((a, b) => a.order - b.order);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
