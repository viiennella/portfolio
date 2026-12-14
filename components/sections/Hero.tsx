import { HeroPolaroid } from "@/components/decor/HeroPolaroid";
import { Pearl } from "@/components/decor/Pearl";
import { Sparkle } from "@/components/decor/Sparkle";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/content";

/**
 * Editorial above-the-fold hero ("Collection 2026").
 * Server-rendered with CSS-only headline reveal & polaroid entrance.
 */
export function Hero() {
  return (
    <section
      aria-label="Introduction"
      className="relative flex min-h-[calc(100svh-57px)] flex-col justify-between overflow-x-clip bg-paper px-5 pt-4 pb-5 sm:px-10 sm:pt-6 sm:pb-6 lg:px-14 lg:pt-6 lg:pb-7"
    >
      {/* Top corner micro-labels */}
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 border-b border-hairline pb-3">
        <div className="flex items-center gap-2.5">
          <Sparkle size={12} className="text-cherry" />
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/75">
            {site.collectionLabel}
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <Pearl size={8} className="hidden sm:block" />
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/75">
            Based in {site.location}
          </span>
        </div>
      </div>

      {/* Centerpiece: 12-col grid — Headline cols 1-9, Polaroid cols 9-12 */}
      <div className="relative mx-auto my-auto grid w-full max-w-[1440px] grid-cols-1 items-center py-4 sm:py-6 lg:grid-cols-12 lg:py-4">
        {/* Display headline (LCP element, never delayed) */}
        <div className="relative z-10 lg:col-start-1 lg:col-end-10 lg:row-start-1">
          <h1 className="font-serif text-[min(15vw,30svh)] leading-[0.85] tracking-[-0.04em] text-ink">
            <span className="block overflow-hidden pb-[0.04em]">
              <span className="hero-reveal-line">{site.firstName}</span>
            </span>
            <span className="block overflow-hidden pb-[0.06em] pl-[7vw] sm:pl-[8.5vw]">
              <span className="hero-reveal-line-delay italic text-cherry">
                {site.lastName}
              </span>
            </span>
          </h1>
        </div>

        {/* Polaroid still: cols 9-12 on desktop, overlaps end of Windsor by ~8% */}
        <div className="relative z-20 -mt-6 ml-auto w-[60vw] max-w-[260px] sm:max-w-[300px] lg:col-start-9 lg:col-end-13 lg:row-start-1 lg:mt-0 lg:w-[clamp(220px,24vw,340px)] lg:max-w-none lg:self-center lg:justify-self-end">
          <HeroPolaroid />
        </div>
      </div>

      {/* Bottom strip: one baseline — tagline left, Scroll center, CTAs right */}
      <div className="hero-fade-in mx-auto w-full max-w-[1440px] border-t border-hairline pt-4 sm:pt-5">
        <div className="grid grid-cols-1 items-baseline gap-5 lg:grid-cols-12 lg:gap-6">
          {/* Tagline (max 36ch) + concise sub */}
          <div className="lg:col-span-5">
            <p className="max-w-[36ch] text-base font-medium leading-snug text-ink sm:text-lg">
              {site.tagline}
            </p>
            <p className="mt-1 max-w-[46ch] text-sm leading-relaxed text-ink/75">
              {site.heroSub}
            </p>
          </div>

          {/* Centered tiny Scroll indicator */}
          <div className="hidden items-center justify-center gap-1.5 lg:col-span-2 lg:flex">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/70">
              Scroll
            </span>
            <span aria-hidden="true" className="font-mono text-xs text-cherry">
              ↓
            </span>
          </div>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-wrap items-center gap-3.5 lg:col-span-5 lg:justify-end">
            <ButtonLink
              href="/projects"
              variant="primary"
              size="md"
              data-magnetic
            >
              View the work
              <svg
                aria-hidden="true"
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  d="M3 8H13M13 8L8.5 3.5M13 8L8.5 12.5"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinecap="square"
                />
              </svg>
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary" size="md">
              Say hello
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
