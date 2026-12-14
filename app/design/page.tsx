import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Bow,
  LaceDivider,
  Pearl,
  PolaroidFrame,
  Sparkle,
} from "@/components/decor";
import {
  achievements,
  education,
  experience,
  getFeaturedProjects,
  projects,
  site,
  skillGroups,
  testimonials,
} from "@/content";

export const metadata: Metadata = {
  title: "Design System",
  description:
    "Internal preview of the palette, typography scale, paper grain, and decor components.",
  robots: { index: false, follow: false },
};

const paletteTokens = [
  {
    name: "paper",
    value: "#FAF7F2",
    usage: "Main canvas background",
    swatchClass: "bg-paper border border-hairline",
  },
  {
    name: "cream",
    value: "#F3ECE0",
    usage: "Secondary surfaces & photo mats",
    swatchClass: "bg-cream border border-hairline",
  },
  {
    name: "ink",
    value: "#0E0E10",
    usage: "Primary text & outlines",
    swatchClass: "bg-ink",
  },
  {
    name: "cherry",
    value: "#D1122F",
    usage: "Signature accent, bow & primary CTAs",
    swatchClass: "bg-cherry",
  },
  {
    name: "cherry-deep",
    value: "#A30D24",
    usage: "Hover / pressed CTA state",
    swatchClass: "bg-cherry-deep",
  },
  {
    name: "lavender",
    value: "#DCD3F2",
    usage: "Soft accent panels, tags & selection",
    swatchClass: "bg-lavender border border-hairline",
  },
  {
    name: "sky",
    value: "#CFE2F7",
    usage: "Soft accent panels & hover highlights",
    swatchClass: "bg-sky border border-hairline",
  },
  {
    name: "hairline",
    value: "rgba(14, 14, 16, 0.12)",
    usage: "1px editorial rules & card borders",
    swatchClass: "bg-hairline border border-hairline",
  },
] as const;

export default function DesignPage() {
  const featured = getFeaturedProjects();

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-12 sm:px-10 sm:py-16">
      {/* Header */}
      <header className="flex flex-wrap items-end justify-between gap-6 border-b border-hairline pb-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink/70">
            (00) Foundation Preview
          </p>
          <h1 className="mt-2 font-serif text-5xl tracking-tight text-ink sm:text-6xl">
            Ferrari <span className="italic text-cherry">×</span> Coquette
          </h1>
          <p className="mt-3 max-w-xl text-base text-ink/75">
            Design tokens, three-font editorial scale, paper grain, and inline
            SVG ornaments for {site.name}.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-2 border border-hairline bg-cream px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink">
            <span className="h-2 w-2 rounded-full bg-cherry" />
            Phase 1 Ready
          </span>
          <Link
            href="/"
            className="border border-hairline px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink transition-colors hover:border-ink"
          >
            Back to /
          </Link>
        </div>
      </header>

      {/* 01 Palette */}
      <section className="mt-14">
        <div className="flex items-baseline justify-between border-b border-hairline pb-3">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-ink/70">
            (01) Colour Palette
          </h2>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/70">
            WCAG AA · No muddy browns
          </span>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {paletteTokens.map((token) => (
            <div
              key={token.name}
              className="border border-hairline bg-paper p-3"
            >
              <div className={`h-20 w-full ${token.swatchClass}`} />
              <div className="mt-3 flex items-baseline justify-between gap-2">
                <span className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-ink">
                  {token.name}
                </span>
                <span className="font-mono text-[11px] text-ink/70">
                  {token.value}
                </span>
              </div>
              <p className="mt-1 text-xs text-ink/70">{token.usage}</p>
            </div>
          ))}
        </div>

        {/* Small accent panel & gingham swatch */}
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="border border-hairline bg-lavender p-4 text-ink">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em]">
              Lavender Panel
            </p>
            <p className="mt-1 text-sm">
              Ink text on lavender maintains high contrast for tags and callouts.
            </p>
          </div>
          <div className="border border-hairline bg-sky p-4 text-ink">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em]">
              Sky Panel
            </p>
            <p className="mt-1 text-sm">
              Ink text on sky for secondary highlights and project cover cards.
            </p>
          </div>
          <div className="gingham-cherry border border-hairline p-4 text-ink">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em]">
              Gingham Swatch
            </p>
            <p className="mt-1 text-sm">
              Subtle cherry gingham texture reserved for small accent panels.
            </p>
          </div>
        </div>
      </section>

      <LaceDivider variant="scallop" className="my-14" />

      {/* 02 Typography */}
      <section>
        <div className="flex items-baseline justify-between border-b border-hairline pb-3">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-ink/70">
            (02) Typography Scale
          </h2>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/70">
            Bodoni Moda · Inter Tight · DM Mono
          </span>
        </div>

        <div className="mt-8 space-y-10">
          {/* Hero specimen */}
          <div className="border border-hairline bg-cream/40 p-6 sm:p-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/70">
              Display · Bodoni Moda (Roman + Italic, 36px+)
            </p>
            <p className="mt-4 font-serif text-[clamp(3.25rem,11vw,8.5rem)] leading-[0.85] tracking-[-0.04em] text-ink">
              Tevin <span className="italic text-cherry">Windsor</span>
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="space-y-4 border border-hairline p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/70">
                Editorial Headings · Bodoni Moda (≥ 36px)
              </p>
              <h3 className="font-serif text-4xl leading-tight text-ink">
                The <span className="italic">Collection</span>
              </h3>
              <h4 className="font-serif text-4xl leading-snug text-ink">
                Worth <span className="italic text-cherry">keeping</span>.
              </h4>
            </div>

            <div className="space-y-4 border border-hairline p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/70">
                Body &amp; UI · Inter Tight + DM Mono
              </p>
              <p className="text-lg leading-relaxed text-ink">
                {site.tagline}
              </p>
              <p className="text-sm leading-relaxed text-ink/75">{site.bio}</p>
              <div className="flex flex-wrap gap-2 pt-2">
                <span className="border border-hairline bg-cream px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-ink">
                  (01) Selected Work
                </span>
                <span className="border border-hairline bg-lavender px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-ink">
                  Portfolio (2026)
                </span>
                <span className="border border-hairline bg-sky px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-ink">
                  Next.js · TypeScript
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LaceDivider variant="eyelet" className="my-14" />

      {/* 03 Decor Components */}
      <section>
        <div className="flex items-baseline justify-between border-b border-hairline pb-3">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-ink/70">
            (03) Inline SVG Decor Components
          </h2>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/70">
            Zero external icon packs
          </span>
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-12">
          {/* Bow showcase */}
          <div className="flex flex-col justify-between border border-hairline bg-paper p-6 md:col-span-5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/70">
                Bow.tsx · Signature Motif
              </p>
              <p className="mt-1 text-sm text-ink/75">
                Cherry-red satin bow with SVG gradient sheen.
              </p>
            </div>
            <div className="my-8 flex items-center justify-center gap-8">
              <Bow size={180} decorative={false} />
              <Bow size={64} />
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink/70">
              Hero (180px) &amp; Footer / Accent (64px)
            </p>
          </div>

          {/* Sparkle & Pearl showcase */}
          <div className="flex flex-col justify-between border border-hairline bg-cream/50 p-6 md:col-span-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/70">
                Sparkle &amp; Pearl
              </p>
              <p className="mt-1 text-sm text-ink/75">
                Tiny editorial punctuation.
              </p>
            </div>

            <div className="my-8 space-y-6">
              <div className="flex items-center gap-4">
                <Sparkle size={12} className="text-cherry" />
                <Sparkle size={18} className="text-ink" />
                <Sparkle size={24} className="text-cherry" />
                <Sparkle size={14} className="text-ink/70" />
              </div>

              <div className="flex items-center gap-3">
                <Pearl size={8} />
                <Pearl size={10} />
                <Pearl size={14} />
                <Pearl size={10} />
                <Pearl size={8} />
              </div>
            </div>

            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink/70">
              Sparkle.tsx · Pearl.tsx
            </p>
          </div>

          {/* PolaroidFrame showcase */}
          <div className="flex flex-col items-center justify-center border border-hairline bg-cream/30 p-6 md:col-span-4">
            <PolaroidFrame
              caption="Tevin Windsor"
              meta={site.location}
              accent="bow"
              tilt="right"
              className="w-full max-w-[240px]"
            >
              <Image
                src={site.avatarUrl}
                alt={site.avatarAlt}
                width={480}
                height={540}
                className="aspect-[4/4.5] w-full object-cover"
              />
            </PolaroidFrame>
          </div>
        </div>
      </section>

      <LaceDivider variant="scallop" className="my-14" />

      {/* 04 Content Architecture Check */}
      <section>
        <div className="flex items-baseline justify-between border-b border-hairline pb-3">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-ink/70">
            (04) Typed Content Seed Check
          </h2>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/70">
            /content/*.ts
          </span>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { label: "Projects", count: projects.length },
            { label: "Featured", count: featured.length },
            { label: "Skill Groups", count: skillGroups.length },
            { label: "Experience", count: experience.length },
            { label: "Education", count: education.length },
            {
              label: "Quotes / Wins",
              count: `${testimonials.length} / ${achievements.length}`,
            },
          ].map((stat) => (
            <div key={stat.label} className="border border-hairline bg-paper p-4">
              <p className="font-serif text-3xl text-ink">{stat.count}</p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.15em] text-ink/70">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
