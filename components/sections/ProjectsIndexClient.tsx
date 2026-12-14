"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ProjectCoverArtwork } from "@/components/ui/ProjectCoverArtwork";
import { Section } from "@/components/ui/Section";
import type { Project } from "@/content";

export interface ProjectsIndexClientProps {
  projects: Project[];
}

const panelTones = ["bg-lavender", "bg-sky", "bg-white"] as const;

/**
 * Cheap client-side tag filter + 2-column Collection grid for /projects.
 */
export function ProjectsIndexClient({ projects }: ProjectsIndexClientProps) {
  const [activeTag, setActiveTag] = useState<string>("All");
  const totalLooks = String(projects.length).padStart(2, "0");

  const tags = useMemo(() => {
    const set = new Set<string>();
    for (const p of projects) {
      for (const t of p.stack) {
        set.add(t);
      }
    }
    return ["All", ...Array.from(set)];
  }, [projects]);

  const filtered = useMemo(() => {
    if (activeTag === "All") return projects;
    return projects.filter((p) => p.stack.includes(activeTag));
  }, [activeTag, projects]);

  return (
    <>
      {/* Full-bleed Cherry Header + Tag Filter Pills */}
      <Section tone="cherry" className="py-14 sm:py-20 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-paper/25 pb-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper/85">
              (01) Archive
            </p>
            <h1 className="mt-2 font-serif text-[clamp(3.5rem,11vw,10rem)] leading-[0.9] tracking-[-0.03em] text-paper">
              The <span className="italic">Collection</span>
            </h1>
          </div>
          <span className="pb-1 font-mono text-xs uppercase tracking-[0.18em] text-paper">
            ({totalLooks} Looks)
          </span>
        </div>

        <div
          role="group"
          aria-label="Filter looks by technology"
          className="mt-8 flex flex-wrap items-center gap-2.5"
        >
          {tags.map((tag) => {
            const isActive = tag === activeTag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setActiveTag(tag)}
                aria-pressed={isActive}
                className={`border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                  isActive
                    ? "border-paper bg-paper text-ink"
                    : "border-paper/60 bg-transparent text-paper hover:border-paper"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </Section>

      {/* Paper Grid: 2 columns on desktop, even column offset down 48px */}
      <Section tone="paper">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/70">
          Showing {filtered.length} of {projects.length} looks
        </p>

        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-20 md:grid-cols-2 lg:gap-x-14 lg:gap-y-24">
          {filtered.map((project, index) => {
            const displayNumber = String(project.order).padStart(2, "0");
            const panelTone = panelTones[index % panelTones.length];
            const isRightColumn = index % 2 === 1;

            return (
              <article
                key={project.slug}
                className={`group flex flex-col ${
                  isRightColumn ? "md:mt-12" : ""
                }`}
              >
                <div className="relative">
                  {/* Giant Bodoni numeral overlapping panel top-left */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-7 -left-2 z-20 font-serif text-[clamp(3.25rem,6vw,5.5rem)] leading-none tracking-[-0.04em] text-ink sm:-top-9 sm:-left-4"
                  >
                    {displayNumber}
                  </span>

                  <Link
                    href={`/projects/${project.slug}`}
                    className={`block ${panelTone} border border-hairline p-3`}
                  >
                    <div className="border border-dashed border-ink/25 p-3 sm:p-4">
                      <div className="overflow-hidden rounded-[8px] border border-hairline bg-paper">
                        <div className="flex items-center gap-1.5 border-b border-hairline bg-white px-3 py-2">
                          <span className="h-2 w-2 rounded-full bg-ink/20" />
                          <span className="h-2 w-2 rounded-full bg-ink/20" />
                          <span className="h-2 w-2 rounded-full bg-ink/20" />
                        </div>
                        <div className="overflow-hidden">
                          <div className="transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                            <ProjectCoverArtwork
                              cover={project.cover}
                              number={displayNumber}
                              title={project.title}
                              aspectClass="aspect-[16/10]"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>

                <div className="mt-6 flex flex-1 flex-col justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/70">
                      <span className="text-cherry">Look {displayNumber}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.role}</span>
                    </div>

                    <h2 className="mt-2 font-sans text-2xl font-medium leading-snug tracking-[-0.02em] text-ink">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="transition-colors hover:text-cherry"
                      >
                        {project.title}
                      </Link>
                    </h2>

                    <p className="mt-2 text-base leading-relaxed text-ink/75">
                      {project.tagline}
                    </p>
                  </div>

                  <div className="space-y-4 pt-1">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-dashed border-ink/25 bg-white px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div>
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex flex-col font-mono text-xs uppercase tracking-[0.16em] text-ink"
                      >
                        <span className="flex items-center gap-2 transition-colors group-hover:text-cherry">
                          View case study
                          <span
                            aria-hidden="true"
                            className="transition-transform duration-300 group-hover:translate-x-1"
                          >
                            →
                          </span>
                        </span>
                        <span className="mt-1 block h-px w-full origin-left scale-x-0 bg-cherry transition-transform duration-300 group-hover:scale-x-100" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Section>
    </>
  );
}
