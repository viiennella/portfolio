import type { ReactNode } from "react";

export type TagTone = "paper" | "cream" | "lavender" | "sky";

const toneClasses: Record<TagTone, string> = {
  paper: "bg-paper border-hairline text-ink/80",
  cream: "bg-cream border-hairline text-ink",
  lavender: "bg-lavender border-hairline text-ink",
  sky: "bg-sky border-hairline text-ink",
};

export interface TagProps {
  children: ReactNode;
  tone?: TagTone;
  className?: string;
}

/**
 * Compact DM Mono editorial tag/chip.
 */
export function Tag({ children, tone = "paper", className = "" }: TagProps) {
  return (
    <span
      className={`inline-block border px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] ${toneClasses[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
