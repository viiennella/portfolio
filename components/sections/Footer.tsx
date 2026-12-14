import { site } from "@/content";

/**
 * Slim single-row ink footer aligned to the section container.
 */
export function Footer() {
  return (
    <footer className="w-full border-t border-paper/15 bg-ink px-5 py-6 text-paper sm:px-10 lg:px-14">
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-4 font-mono text-[11px] uppercase tracking-[0.16em] sm:grid-cols-3">
        <p className="text-paper/80 sm:justify-self-start">
          © {site.year} {site.name}
        </p>

        <div className="flex flex-wrap items-center gap-6 sm:justify-self-center">
          {site.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-paper/80 transition-colors hover:text-paper"
            >
              {social.label}
            </a>
          ))}
        </div>

        <a
          href="#top"
          className="text-paper/80 transition-colors hover:text-paper sm:justify-self-end"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
