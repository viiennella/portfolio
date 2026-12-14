"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Work", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export interface NavLinksProps {
  resumeUrl: string;
  variant?: "desktop" | "mobile";
}

/**
 * Client navigation links with active-route underline (2px cherry, scaleX 200ms).
 * Matches nested paths (e.g. /projects/[slug] highlights Work).
 */
export function NavLinks({ resumeUrl, variant = "desktop" }: NavLinksProps) {
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      {navItems.map((item) => {
        const active = isActive(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`group relative inline-flex flex-col py-1 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors duration-200 ${
              active ? "text-ink" : "text-ink/65 hover:text-ink"
            } ${variant === "mobile" ? "tracking-[0.16em]" : ""}`}
          >
            <span>{item.label}</span>
            <span
              aria-hidden="true"
              className={`mt-0.5 block h-[2px] w-full origin-left bg-cherry transition-transform duration-200 ${
                active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
              }`}
            />
          </Link>
        );
      })}

      {/* Résumé is a static file; never receives active state */}
      <a
        href={resumeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`group relative inline-flex flex-col py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/65 transition-colors duration-200 hover:text-ink ${
          variant === "mobile" ? "tracking-[0.16em]" : ""
        }`}
      >
        <span>Résumé</span>
        <span
          aria-hidden="true"
          className="mt-0.5 block h-[2px] w-full origin-left scale-x-0 bg-cherry transition-transform duration-200 group-hover:scale-x-100"
        />
      </a>
    </>
  );
}
