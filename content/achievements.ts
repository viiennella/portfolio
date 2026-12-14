// TODO: replace placeholder achievements with real milestones/awards.

export interface Achievement {
  title: string;
  year: string;
  description?: string;
}

export const achievements: Achievement[] = [
  // TODO: replace
  {
    title: "Best Technical Execution — Regional Web Hackathon",
    year: "2025",
    description:
      "Awarded for building an accessible offline-first community resource directory in 36 hours.",
  },
  {
    title: "Open Source Contributor — Developer Tooling",
    year: "2024",
    description:
      "Contributed documentation improvements and TypeScript fixes to community-maintained CLI tools.",
  },
  {
    title: "Dean’s List for Academic Excellence",
    year: "2023",
    description:
      "Recognized for top-decile performance in software engineering and UI design modules.",
  },
  {
    title: "Speaker — Local Frontend Craft Meetup",
    year: "2023",
    description:
      "Gave a lightning talk on achieving 95+ Lighthouse scores with modern CSS and minimal JS.",
  },
];
