import Link from "next/link";
import { site } from "@/content";
import { NavLinks } from "./NavLinks";

/**
 * Editorial top navigation bar (Server Component; delegates active link state to NavLinks).
 */
export function TopBar() {
  return (
    <header className="w-full border-b border-hairline bg-paper/95">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3.5 sm:px-10 lg:px-14">
        {/* Wordmark */}
        <Link
          href="/"
          className="font-sans text-base font-medium tracking-[-0.02em] text-ink transition-colors hover:text-cherry sm:text-lg"
        >
          {site.firstName}{" "}
          <span className="italic">{site.lastName}</span>
        </Link>

        {/* Right group: Nav + Availability pill */}
        <div className="flex items-center gap-5 sm:gap-7">
          <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
            <NavLinks resumeUrl={site.resumeUrl} variant="desktop" />
          </nav>

          {/* Availability pill */}
          {site.availability.available && (
            <div className="inline-flex items-center gap-2 border border-hairline bg-cream/70 px-3 py-1.5">
              <span
                aria-hidden="true"
                className="cherry-dot-pulse h-1.5 w-1.5 rounded-full bg-cherry"
              />
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink sm:text-[11px]">
                <span className="sm:hidden">Available</span>
                <span className="hidden sm:inline">{site.availability.label}</span>
              </span>
            </div>
          )}
        </div>

        {/* Mobile compact nav row (below 768px) */}
        <nav
          aria-label="Mobile primary"
          className="flex w-full items-center justify-between border-t border-hairline pt-2.5 md:hidden"
        >
          <NavLinks resumeUrl={site.resumeUrl} variant="mobile" />
        </nav>
      </div>
    </header>
  );
}
