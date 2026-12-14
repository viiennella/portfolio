import type { ReactNode } from "react";

export interface SectionHeadingProps {
  number: string;
  label: string;
  title: string;
  italicTitle?: string;
  rightSlot?: ReactNode;
  className?: string;
}

/**
 * Editorial section header inheriting Section tone CSS variables.
 */
export function SectionHeading({
  number,
  label,
  title,
  italicTitle,
  rightSlot,
  className = "",
}: SectionHeadingProps) {
  return (
    <div
      style={{ borderColor: "var(--section-hairline, var(--hairline))" }}
      className={`flex flex-wrap items-end justify-between gap-4 border-b pb-5 ${className}`}
    >
      <div>
        <p
          style={{ color: "var(--section-muted, rgba(14,14,16,0.7))" }}
          className="font-mono text-[11px] uppercase tracking-[0.2em]"
        >
          ({number}) {label}
        </p>
        <h2 className="mt-2 font-serif text-4xl leading-[0.95] tracking-[-0.02em] sm:text-5xl lg:text-6xl">
          {title}
          {italicTitle ? (
            <>
              {" "}
              <span className="italic">{italicTitle}</span>
            </>
          ) : null}
        </h2>
      </div>
      {rightSlot && <div className="pb-1">{rightSlot}</div>}
    </div>
  );
}
