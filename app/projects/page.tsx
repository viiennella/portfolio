import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/sections/Footer";
import { ProjectsIndexClient } from "@/components/sections/ProjectsIndexClient";
import { TopBar } from "@/components/sections/TopBar";
import { Section } from "@/components/ui/Section";
import { getAllProjects } from "@/content";

export const metadata: Metadata = {
  title: "The Collection",
  description:
    "Selected software, web engineering, design systems, and automation case studies by Tevin Windsor.",
};

export default function ProjectsPage() {
  const allProjects = getAllProjects();

  return (
    <>
      <TopBar />
      <main className="flex-1">
        <ProjectsIndexClient projects={allProjects} />

        {/* Closing Lavender CTA band */}
        <Section tone="lavender" className="py-16 sm:py-24">
          <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
            <h2 className="font-serif text-[clamp(2.5rem,5.5vw,5rem)] leading-[0.95] tracking-[-0.025em] text-ink">
              Don’t see what you need?{" "}
              <span className="italic">Ask.</span>
            </h2>

            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center justify-center bg-ink px-7 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-paper transition-colors duration-200 hover:bg-cherry"
            >
              Say hello
            </Link>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
