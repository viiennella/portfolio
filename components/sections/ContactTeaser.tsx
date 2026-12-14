import Link from "next/link";
import { ScallopedEdge } from "@/components/decor/ScallopedEdge";
import { WaxSeal } from "@/components/decor/WaxSeal";
import { site } from "@/content";

/**
 * (04) Full-bleed cherry contact teaser with scalloped top edge and in-flow wax seal.
 */
export function ContactTeaser() {
  return (
    <section
      aria-label="Contact teaser"
      className="relative w-full bg-cherry text-paper"
    >
      {/* Single scalloped edge on the site */}
      <ScallopedEdge />

      <div className="mx-auto w-full max-w-[1440px] px-5 pt-[clamp(72px,10vw,140px)] pb-[clamp(96px,13vw,180px)] sm:px-10 lg:px-14">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper/85">
          (04) Contact
        </p>

        {/* Grid: Headline left, in-flow wax seal right (above on mobile) */}
        <div className="mt-4 grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Mobile wax seal above headline, right-aligned; Desktop in-flow beside italic line */}
          <div className="flex justify-end lg:order-2 lg:col-span-3 lg:pb-3">
            <WaxSeal
              size={150}
              className="h-24 w-24 -rotate-8 lg:h-[150px] lg:w-[150px]"
            />
          </div>

          <h2 className="font-serif text-[clamp(3rem,9.5vw,10.5rem)] leading-[0.9] tracking-[-0.03em] text-paper lg:order-1 lg:col-span-9">
            Let’s make something{" "}
            <span className="italic">worth keeping.</span>
          </h2>
        </div>

        {/* One-baseline CTA + Email */}
        <div className="mt-12 flex flex-wrap items-baseline gap-x-8 gap-y-5 border-t border-paper/25 pt-8">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-paper px-7 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-ink transition-colors duration-200 hover:bg-ink hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
          >
            Say hello
          </Link>

          <a
            href={`mailto:${site.email}`}
            className="group inline-flex flex-col text-xl font-medium text-paper sm:text-2xl"
          >
            <span>{site.email}</span>
            <span className="mt-0.5 block h-px w-full origin-left scale-x-0 bg-paper transition-transform duration-300 group-hover:scale-x-100" />
          </a>
        </div>
      </div>
    </section>
  );
}
