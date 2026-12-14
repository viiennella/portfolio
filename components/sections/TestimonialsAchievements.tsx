import { Section } from "@/components/ui/Section";
import { achievements, testimonials } from "@/content";

/**
 * (03) Kind Words — full-bleed ink section with featured Bodoni quote,
 * secondary quotes, and a borderless Milestones ledger.
 */
export function TestimonialsAchievements() {
  const [featuredQuote, ...otherQuotes] = testimonials;

  return (
    <Section id="recognition" tone="ink">
      {/* Heading */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-paper/15 pb-5">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper/70">
            (03) Recognition
          </p>
          <h2 className="mt-2 font-serif text-4xl leading-[0.95] tracking-[-0.02em] text-paper sm:text-5xl lg:text-6xl">
            Kind <span className="italic">Words</span>
          </h2>
        </div>
      </div>

      {/* Featured quote */}
      {featuredQuote && (
        <figure
          data-reveal
          className="relative mt-14 border-b border-paper/15 pb-16 sm:mt-16"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none block font-serif text-[clamp(5rem,12vw,10rem)] leading-[0.65] text-cherry"
          >
            &ldquo;
          </span>
          <blockquote className="mt-2 max-w-5xl font-serif italic text-[clamp(2rem,4.5vw,4.75rem)] leading-[1.05] tracking-[-0.02em] text-paper">
            {featuredQuote.quote}
          </blockquote>
          <figcaption className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.16em]">
            <span className="text-paper">{featuredQuote.name}</span>
            <span aria-hidden="true" className="text-paper/40">
              ·
            </span>
            <span className="text-paper/70">
              {featuredQuote.role}
              {featuredQuote.company ? `, ${featuredQuote.company}` : ""}
            </span>
          </figcaption>
        </figure>
      )}

      {/* Split grid: other quotes left (5 cols) | milestones ledger right (7 cols) */}
      <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
        {/* Stacked secondary quotes */}
        <div className="divide-y divide-paper/15 lg:col-span-5">
          {otherQuotes.map((item) => (
            <blockquote
              key={item.name}
              data-reveal
              className="py-8 first:pt-0 last:pb-0"
            >
              <p className="text-xl leading-relaxed text-paper/85">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="mt-4 font-mono text-[11px] uppercase tracking-[0.15em] text-paper/70">
                <span className="text-paper">{item.name}</span> · {item.role}
                {item.company ? `, ${item.company}` : ""}
              </footer>
            </blockquote>
          ))}
        </div>

        {/* Milestones ledger (no box or card) */}
        <div className="lg:col-span-7">
          <p className="border-b border-paper/15 pb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-paper/70">
            Milestones
          </p>
          <ul className="divide-y divide-paper/15">
            {achievements.map((item) => (
              <li
                key={item.title}
                data-reveal
                className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-4"
              >
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-paper sm:col-span-2">
                  {item.year}
                </span>
                <div className="sm:col-span-10">
                  <h3 className="text-xl font-medium leading-snug text-paper">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="mt-1.5 text-[15px] leading-relaxed text-paper/70">
                      {item.description}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
