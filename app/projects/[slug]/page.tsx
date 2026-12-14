import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LaceDivider } from "@/components/decor/LaceDivider";
import { Sparkle } from "@/components/decor/Sparkle";
import { Footer } from "@/components/sections/Footer";
import { TopBar } from "@/components/sections/TopBar";
import { ButtonLink } from "@/components/ui/Button";
import { ProjectCoverArtwork } from "@/components/ui/ProjectCoverArtwork";
import { Tag } from "@/components/ui/Tag";
import { getAllProjects, getProjectBySlug } from "@/content";

export function generateStaticParams() {
  return getAllProjects().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.tagline,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const all = getAllProjects();
  const currentIdx = all.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIdx > 0 ? all[currentIdx - 1] : null;
  const nextProject =
    currentIdx >= 0 && currentIdx < all.length - 1 ? all[currentIdx + 1] : null;

  const displayNumber = String(project.order).padStart(2, "0");

  return (
    <>
      <TopBar />
      <main className="flex-1">
        <article className="mx-auto w-full max-w-[1100px] px-5 pt-10 pb-20 sm:px-10 sm:pt-14 lg:px-14">
          {/* Back link */}
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/65 transition-colors hover:text-cherry"
          >
            <span aria-hidden="true">←</span>
            Back to all projects
          </Link>

          {/* Header */}
          <header className="mt-8 border-b border-hairline pb-8">
            <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/70">
              <span>({displayNumber})</span>
              <span>{project.year}</span>
              <Sparkle size={10} className="text-cherry" />
              <span>{project.role}</span>
            </div>

            <h1 className="mt-4 font-serif text-4xl leading-[0.95] tracking-[-0.025em] text-ink sm:text-6xl lg:text-7xl">
              {project.title}
            </h1>

            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink/80 sm:text-xl">
              {project.tagline}
            </p>

            {(project.links.live || project.links.github) && (
              <div className="mt-7 flex flex-wrap gap-3">
                {project.links.live && (
                  <ButtonLink
                    href={project.links.live}
                    external
                    variant="primary"
                    size="sm"
                  >
                    Live site ↗
                  </ButtonLink>
                )}
                {project.links.github && (
                  <ButtonLink
                    href={project.links.github}
                    external
                    variant="secondary"
                    size="sm"
                  >
                    Source on GitHub ↗
                  </ButtonLink>
                )}
              </div>
            )}
          </header>

          {/* Cover */}
          <div className="mt-10">
            <ProjectCoverArtwork
              cover={project.cover}
              number={displayNumber}
              title={project.title}
              aspectClass="aspect-[16/9]"
              priority
            />
          </div>

          {/* Overview + Stack */}
          <div className="mt-12 grid grid-cols-1 gap-10 border-b border-hairline pb-12 md:grid-cols-12">
            <div className="md:col-span-8">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/70">
                Overview
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink/85 sm:text-lg">
                {project.description}
              </p>
            </div>

            <div className="md:col-span-4">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/70">
                Stack
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <Tag key={tech} tone="cream">
                    {tech}
                  </Tag>
                ))}
              </div>
            </div>
          </div>

          {/* Optional Case Study Sections */}
          {project.body && project.body.length > 0 && (
            <div className="mt-12 space-y-10">
              {project.body.map((section) => (
                <section key={section.heading} className="max-w-3xl space-y-4">
                  <h2 className="font-sans text-2xl font-medium text-ink">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((paragraph, pIndex) => (
                    <p
                      key={pIndex}
                      className="text-base leading-relaxed text-ink/80"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {section.highlights && section.highlights.length > 0 && (
                    <ul className="mt-4 space-y-2 border-l-2 border-cherry pl-4">
                      {section.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="font-mono text-xs uppercase tracking-[0.12em] text-ink/80"
                        >
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          )}

          <LaceDivider variant="eyelet" className="my-14" />

          {/* Prev / Next Navigation */}
          <nav
            aria-label="Project navigation"
            className="grid grid-cols-1 gap-6 sm:grid-cols-2"
          >
            {prevProject ? (
              <Link
                href={`/projects/${prevProject.slug}`}
                className="group border border-hairline bg-paper p-5 transition-colors hover:border-ink"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/70">
                  ← Previous
                </span>
                <p className="mt-1 font-sans text-xl font-medium text-ink transition-colors group-hover:text-cherry">
                  {prevProject.title}
                </p>
              </Link>
            ) : (
              <div />
            )}

            {nextProject && (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group border border-hairline bg-paper p-5 text-right transition-colors hover:border-ink"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/70">
                  Next →
                </span>
                <p className="mt-1 font-sans text-xl font-medium text-ink transition-colors group-hover:text-cherry">
                  {nextProject.title}
                </p>
              </Link>
            )}
          </nav>
        </article>
      </main>
      <Footer />
    </>
  );
}
