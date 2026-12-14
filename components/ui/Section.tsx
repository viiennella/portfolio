import type { ReactNode } from "react";

export type SectionTone = "paper" | "lavender" | "sky" | "cherry" | "ink";

const toneClasses: Record<SectionTone, string> = {
  paper: "tone-paper",
  lavender: "tone-lavender",
  sky: "tone-sky",
  cherry: "tone-cherry",
  ink: "tone-ink",
};

export interface SectionProps {
  id?: string;
  tone?: SectionTone;
  children: ReactNode;
  className?: string;
  borderedTop?: boolean;
  borderedBottom?: boolean;
}

/**
 * Consistent editorial section wrapper with tone-driven CSS variables and max-width container.
 */
export function Section({
  id,
  tone = "paper",
  children,
  className = "",
  borderedTop = false,
  borderedBottom = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`section-toned ${toneClasses[tone]} w-full px-5 py-[clamp(96px,14vw,200px)] sm:px-10 lg:px-14 ${
        borderedTop ? "border-t" : ""
      } ${borderedBottom ? "border-b" : ""} ${className}`}
    >
      <div className="mx-auto w-full max-w-[1440px]">{children}</div>
    </section>
  );
}
