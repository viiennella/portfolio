// TODO: replace placeholder copy, links, and metadata with final details.

export interface SocialLink {
  label: "GitHub" | "LinkedIn" | "Instagram" | "X" | string;
  handle: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  firstName: string;
  lastName: string;
  role: string;
  collectionLabel: string;
  tagline: string;
  heroSub: string;
  bio: string;
  longBio: string[];
  location: string;
  email: string;
  availability: {
    available: boolean;
    label: string;
  };
  careLabel: {
    fits: string;
    madeWith: string;
    care: string;
    origin: string;
  };
  resumeUrl: string;
  avatarUrl: string;
  avatarAlt: string;
  year: string;
  socials: SocialLink[];
}

export const site: SiteConfig = {
  // TODO: replace with final personal details
  name: "Tevin Windsor",
  firstName: "Tevin",
  lastName: "Windsor",
  role: "Developer & Problem-Solver",
  collectionLabel: "Portfolio — Collection 2026",
  tagline: "Software, tailored to fit.",
  heroSub:
    "Developer and problem-solver. I build fast, considered websites and the small things that keep projects moving.",
  bio: "Developer and problem-solver. I design and engineer fast, considered websites, developer tools, and the small automations that keep projects moving.",
  longBio: [
    "I’m Tevin Windsor, a full-stack developer and generalist who enjoys turning ambiguous problems into fast, reliable software. Whether I’m architecting a Next.js interface, wiring up APIs, or automating a team’s repetitive workflows, I care deeply about clarity and speed.",
    "Outside of shipping code, I spend time researching new tools, writing clear documentation, and helping small teams untangle technical bottlenecks from zero to launch.",
  ],
  location: "Colombo, LK", // TODO: replace [LOCATION]
  email: "hello@tevinwindsor.dev", // TODO: replace [EMAIL]
  availability: {
    available: true,
    label: "Available for work",
  },
  careLabel: {
    fits: "Web · Automation · Docs",
    madeWith: "Next.js · TypeScript · GSAP",
    care: "Replies within 48h",
    origin: "Colombo, LK",
  },
  resumeUrl: "/TevinWijeratne_CV-1.pdf", // TODO: verify or replace with /resume.pdf
  avatarUrl: "/PFP.jpg", // TODO: verify or replace with /images/tevin.jpg
  avatarAlt: "Portrait of Tevin Windsor",
  year: "2026",
  socials: [
    // TODO: replace with actual profile URLs
    {
      label: "GitHub",
      handle: "@tevinwindsor",
      href: "https://github.com/tevinwindsor",
    },
    {
      label: "LinkedIn",
      handle: "in/tevinwindsor",
      href: "https://linkedin.com/in/tevinwindsor",
    },
    {
      label: "Instagram",
      handle: "@tevinwindsor",
      href: "https://instagram.com/tevinwindsor",
    },
  ],
};
