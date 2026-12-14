// TODO: replace placeholder experience entries with actual work history.

export interface ExperienceEntry {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
}

export const experience: ExperienceEntry[] = [
  // TODO: replace
  {
    role: "Full-Stack Developer & Technical Generalist",
    company: "Independent / Freelance Studio",
    period: "2024 — Present",
    location: "Remote",
    summary:
      "Partnering with founders and small product teams to ship fast marketing sites, web applications, and internal workflow automations.",
    highlights: [
      "Delivered static-first Next.js storefronts and portfolios scoring 95+ on mobile Lighthouse.",
      "Built custom API integrations and automated reporting scripts that saved teams hours weekly.",
    ],
  },
  {
    role: "Junior Frontend Developer",
    company: "Northstar Digital Lab",
    period: "2022 — 2024",
    location: "Colombo",
    summary:
      "Built responsive React and TypeScript interfaces, maintained shared component libraries, and collaborated closely with designers.",
    highlights: [
      "Standardized UI spacing, typography, and keyboard accessibility across client dashboards.",
      "Authored clear onboarding documentation and component usage guides for incoming engineers.",
    ],
  },
];
