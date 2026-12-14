import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/sections/Footer";
import { TopBar } from "@/components/sections/TopBar";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  achievements,
  education,
  experience,
  site,
  skillGroups,
} from "@/content";
import tevinPolaroid from "@/public/images/tevin-polaroid.avif";

export const metadata: Metadata = {
  title: "About",
  description: `Learn more about ${site.name} — background, experience, education, skills, and achievements.`,
};

export default function AboutPage() {
  const careRows = [
    { label: "Fits", value: site.careLabel.fits },
    { label: "Made with", value: site.careLabel.madeWith },
    { label: "Care", value: site.careLabel.care },
    { label: "Origin", value: site.careLabel.origin },
  ];

  return (
    <>
      <TopBar />
      <main className="flex-1">
        {/* 1. Intro / Bio: PAPER */}
        <Section tone="paper" className="pt-12 sm:pt-16 lg:pt-20">
          <SectionHeading
            number="01"
            label="Profile"
            title="The"
            italicTitle="Atelier"
          />

          <div className="mt-12 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-7 lg:col-span-7">
              <p className="font-serif text-4xl leading-[1.1] tracking-[-0.02em] text-ink sm:text-5xl">
                {site.tagline}
              </p>

              <div className="max-w-[54ch] space-y-4 text-lg leading-relaxed text-ink/80">
                {site.longBio.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* Care label panel */}
              <dl className="max-w-xl divide-y divide-dashed divide-ink/20 border border-dashed border-ink/25 bg-white px-5 py-2 font-mono text-xs uppercase tracking-[0.14em]">
                {careRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-wrap items-baseline justify-between gap-4 py-3"
                  >
                    <dt className="text-ink/70">{row.label}</dt>
                    <dd className="text-ink">{row.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <ButtonLink href={site.resumeUrl} external variant="secondary" size="md">
                  Download résumé
                </ButtonLink>
                <ButtonLink href="/contact" variant="primary" size="md">
                  Say hello
                </ButtonLink>
              </div>
            </div>

            {/* Small polaroid (-3deg) on a lavender panel */}
            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <div className="flex w-full max-w-[400px] items-center justify-center bg-lavender p-8 sm:p-12">
                <figure className="w-full max-w-[300px] -rotate-3 bg-white p-3 pb-4 shadow-[0_14px_34px_-16px_rgba(209,18,47,0.2)]">
                  <div className="border border-dashed border-ink/25 p-2">
                    <div className="overflow-hidden bg-lavender">
                      <Image
                        src={tevinPolaroid}
                        alt={site.avatarAlt}
                        placeholder="blur"
                        sizes="300px"
                        className="aspect-[4/4.6] w-full object-cover"
                      />
                    </div>
                  </div>
                  <figcaption className="mt-3 px-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink/75">
                    Fig. 02 — Tevin, 2026
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </Section>

        {/* 2. Skills: INK */}
        <Section tone="ink">
          <SectionHeading
            number="02"
            label="Capabilities"
            title="Skills &"
            italicTitle="Tooling"
          />

          <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:gap-12">
            {skillGroups.map((group, index) => (
              <div
                key={group.category}
                className="border-b border-paper/15 pb-8"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-2xl text-cherry">
                    ({String(index + 1).padStart(2, "0")})
                  </span>
                  <h3 className="font-serif text-4xl leading-tight text-paper">
                    {group.category}
                  </h3>
                </div>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="border border-paper/45 px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.14em] text-paper transition-colors duration-200 hover:border-cherry hover:bg-cherry hover:text-paper"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* 3. Experience: SKY */}
        <Section tone="sky">
          <SectionHeading
            number="03"
            label="History"
            title="Work"
            italicTitle="Experience"
          />

          <div className="mt-10 divide-y divide-ink/20">
            {experience.map((entry) => (
              <article
                key={`${entry.company}-${entry.period}`}
                className="grid grid-cols-1 gap-4 py-8 first:pt-2 last:pb-0 lg:grid-cols-12 lg:gap-10"
              >
                <div className="lg:col-span-3">
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink">
                    {entry.period}
                  </p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/75">
                    {entry.location}
                  </p>
                </div>

                <div className="lg:col-span-4">
                  <h3 className="text-xl font-medium leading-snug text-ink">
                    {entry.role}
                  </h3>
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-ink/75">
                    {entry.company}
                  </p>
                </div>

                <div className="space-y-2.5 lg:col-span-5">
                  <p className="text-base leading-relaxed text-ink/85">
                    {entry.summary}
                  </p>
                  <ul className="space-y-1 border-l border-ink/25 pl-4 text-sm text-ink/80">
                    {entry.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </Section>

        {/* 4. Education + Achievements: LAVENDER */}
        <Section tone="lavender">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <SectionHeading
                number="04"
                label="Background"
                title="Education"
              />
              <ul className="mt-8 divide-y divide-ink/20">
                {education.map((item) => (
                  <li key={item.degree} className="py-6 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-xl font-medium text-ink">
                        {item.degree}
                      </h3>
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/80">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.15em] text-ink/75">
                      {item.institution} · {item.location}
                    </p>
                    {item.details && (
                      <p className="mt-2.5 text-sm leading-relaxed text-ink/80">
                        {item.details}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <SectionHeading
                number="05"
                label="Recognition"
                title="Achievements"
              />
              <ul className="mt-8 divide-y divide-ink/20">
                {achievements.map((item) => (
                  <li key={item.title} className="py-6 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-xl font-medium text-ink">
                        {item.title}
                      </h3>
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/80">
                        {item.year}
                      </span>
                    </div>
                    {item.description && (
                      <p className="mt-2 text-sm leading-relaxed text-ink/80">
                        {item.description}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {/* 5. Closing CTA: CHERRY */}
        <Section tone="cherry" className="py-16 sm:py-24">
          <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
            <h2 className="font-serif text-[clamp(3rem,8vw,7rem)] leading-[0.9] tracking-[-0.03em] text-paper">
              Let’s <span className="italic">talk</span>
            </h2>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-paper px-7 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-ink transition-colors duration-200 hover:bg-ink hover:text-paper"
              >
                Say hello
              </Link>
              <a
                href={site.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center border border-paper px-7 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-paper transition-colors duration-200 hover:bg-paper hover:text-ink"
              >
                Download résumé
              </a>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
