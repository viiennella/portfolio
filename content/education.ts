// TODO: replace placeholder education entries with actual degrees/certifications.

export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
  location: string;
  details?: string;
}

export const education: EducationEntry[] = [
  // TODO: replace
  {
    degree: "B.Sc. (Hons) in Software Engineering",
    institution: "University of Colombo School of Computing",
    period: "2020 — 2024",
    location: "Colombo, LK",
    details:
      "Focused on web architecture, human-computer interaction, and distributed systems.",
  },
  {
    degree: "Web Performance & Accessibility Specialization",
    institution: "Independent Coursework & Certifications",
    period: "2023",
    location: "Online",
    details:
      "Deep dive into Core Web Vitals, semantic HTML, ARIA patterns, and modern CSS.",
  },
];
