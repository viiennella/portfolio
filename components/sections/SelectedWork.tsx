import Link from "next/link";
import { ProjectCoverArtwork } from "@/components/ui/ProjectCoverArtwork";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getFeaturedProjects, projects } from "@/content";

/**
 * (01) The Collection — 4 featured Looks in an alternating editorial layout.
 */
export function SelectedWork() {
  const featured = getFeaturedProjects();
  const totalLooks = String(projects.length).padStart(2, "0");

  return (
    <Section id="work">
      <SectionHeading
        number="01"
        label="Featured"
        title="The"
        italicTitle="Collection"
        rightSlot={
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-ink/70">
            ({totalLooks} Looks)
          </span>
        }
      />

      <div className="mt-16 flex flex-col gap-y-28 lg:mt-20 lg:gap-y-32">
        {featured.map((project, index) => {
          const isEvenRow = index % 2 === 1;
          const displayNumber = String(index + 1).padStart(2, "0");
          const panelTone = index % 2 === 0 ? "bg-lavender" : "bg-sky";

          return (
            <article
              key={project.slug}
              data-reveal
              className={`group grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12 ${
                isEvenRow ? "lg:mt-12" : ""
              }`}
            >
              {/* Browser frame + lavender/sky stitched panel + giant Bodoni numeral */}
              <div
                className={`relative lg:col-span-7 ${
                  isEvenRow ? "lg:order-2 lg:col-start-6" : ""
                }`}
              >
                {/* Giant Bodoni numeral overlapping top-left corner */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-7 -left-2 z-20 font-serif text-[clamp(3.75rem,7vw,6.5rem)] leading-none tracking-[-0.04em] text-ink sm:-top-10 sm:-left-5"
                >
                  {displayNumber}
                </span>

                <Link
                  href={`/projects/${project.slug}`}
                  className={`block ${panelTone} p-3 transition-colors`}
                >
                  {/* 1px dashed stitch inset 12px */}
                  <div className="border border-dashed border-ink/25 p-3 sm:p-5">
                    {/* Minimal browser frame */}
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

              {/* Look details */}
              <div
                className={`lg:col-span-4 ${
                  isEvenRow ? "lg:order-1" : "lg:col-start-9"
                }`}
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/70">
                  <span className="text-cherry">Look {displayNumber}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.role}</span>
                </div>

                <h3 className="mt-3 font-sans text-2xl font-medium leading-snug tracking-[-0.02em] text-ink sm:text-3xl">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="transition-colors hover:text-cherry"
                  >
                    {project.title}
                  </Link>
                </h3>

                <p className="mt-3 text-base leading-relaxed text-ink/75">
                  {project.tagline}
                </p>

                {/* Care-label style Made with tags */}
                <div className="mt-5">
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/70">
                    Made with
                  </p>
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
                </div>

                <div className="mt-7">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group/link inline-flex flex-col font-mono text-xs uppercase tracking-[0.18em] text-ink"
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
            </article>
          );
        })}
      </div>

      <div className="mt-20 flex justify-end border-t border-hairline pt-8">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-ink transition-colors hover:text-cherry"
        >
          View all looks
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </Section>
  );
}
