import Link from "next/link";
import type { Project } from "@/content";
import { ProjectCoverArtwork } from "./ProjectCoverArtwork";
import { Tag } from "./Tag";

export interface ProjectCardProps {
  project: Project;
  index: number;
  className?: string;
}

/**
 * Editorial project card with subtle lift and "View case study" arrow on hover.
 */
export function ProjectCard({
  project,
  index,
  className = "",
}: ProjectCardProps) {
  const displayNumber = String(index + 1).padStart(2, "0");

  return (
    <article
      data-reveal
      className={`group flex flex-col border border-hairline bg-paper p-4 transition-transform duration-300 ease-out hover:-translate-y-1 hover:border-ink/35 sm:p-5 ${className}`}
    >
      <Link
        href={`/projects/${project.slug}`}
        className="flex flex-1 flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cherry"
      >
        <ProjectCoverArtwork
          cover={project.cover}
          number={displayNumber}
          title={project.title}
        />

        <div className="mt-5 flex flex-1 flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/70">
              <span>({displayNumber})</span>
              <span>{project.year}</span>
            </div>

            <h3 className="mt-2 font-sans text-2xl font-medium leading-tight tracking-[-0.02em] text-ink transition-colors group-hover:text-cherry sm:text-[26px]">
              {project.title}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-ink/75">
              {project.tagline}
            </p>
          </div>

          <div className="space-y-4 pt-2">
            <div className="flex flex-wrap gap-1.5">
              {project.stack.slice(0, 4).map((tech) => (
                <Tag key={tech} tone="paper">
                  {tech}
                </Tag>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-hairline pt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/70 transition-colors group-hover:text-cherry">
              <span>View case study</span>
              <svg
                aria-hidden="true"
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="none"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                <path
                  d="M3 8H13M13 8L8.5 3.5M13 8L8.5 12.5"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinecap="square"
                />
              </svg>
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}
