import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/content";
import tevinPolaroid from "@/public/images/tevin-polaroid.avif";

/**
 * (02) The Atelier — bio, care-label spec panel, and small polaroid on lavender.
 */
export function AboutTeaser() {
  const careRows = [
    { label: "Fits", value: site.careLabel.fits },
    { label: "Made with", value: site.careLabel.madeWith },
    { label: "Care", value: site.careLabel.care },
    { label: "Origin", value: site.careLabel.origin },
  ];

  return (
    <Section id="about" tone="sky">
      <SectionHeading
        number="02"
        label="Studio"
        title="The"
        italicTitle="Atelier"
      />

      <div className="mt-14 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: Bio + Care label + Résumé */}
        <div data-reveal className="space-y-8 lg:col-span-7">
          <p className="max-w-[52ch] text-xl leading-[1.45] text-ink sm:text-2xl">
            {site.bio}
          </p>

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
            <ButtonLink href="/about" variant="ghost" size="md">
              More about me
            </ButtonLink>
          </div>
        </div>

        {/* Right: Small polaroid (-3deg) on a lavender panel */}
        <div data-reveal className="flex justify-center lg:col-span-5 lg:justify-end">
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
  );
}
