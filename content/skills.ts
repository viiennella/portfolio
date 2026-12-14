// TODO: replace placeholder skill groups with final skills.

export interface SkillGroup {
  category: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  // TODO: replace
  {
    category: "Frontend",
    items: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "HTML/CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "REST APIs"],
  },
  {
    category: "Tools",
    items: ["Git/GitHub", "Figma"],
  },
  {
    category: "Also helps with",
    items: ["Research", "Documentation", "Automation", "Project support"],
  },
];

export const marqueeSkills: string[] = [
  "Developer",
  "Problem-solver",
  "Front-end",
  "Automation",
  "Documentation",
  "Collaborator",
];
