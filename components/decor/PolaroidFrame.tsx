import type { ReactNode } from "react";
import { Bow } from "./Bow";
import { Pearl } from "./Pearl";

export interface PolaroidFrameProps {
  children: ReactNode;
  caption?: string;
  meta?: string;
  accent?: "bow" | "pearl" | "none";
  tilt?: "left" | "right" | "none";
  className?: string;
}

const tiltClasses = {
  left: "-rotate-1",
  right: "rotate-1",
  none: "",
} as const;

/**
 * Editorial polaroid-style frame for portraits and featured stills.
 */
export function PolaroidFrame({
  children,
  caption,
  meta,
  accent = "bow",
  tilt = "none",
  className = "",
}: PolaroidFrameProps) {
  return (
    <figure
      className={`relative bg-paper border border-hairline p-3 pb-5 shadow-[0_10px_30px_-18px_rgba(209,18,47,0.18)] ${tiltClasses[tilt]} ${className}`}
    >
      {/* Subtle corner SVG frame marks */}
      <svg
        aria-hidden="true"
        width="14"
        height="14"
        viewBox="0 0 14 14"
        className="pointer-events-none absolute top-1.5 left-1.5 text-ink/25"
      >
        <path d="M1 10V1H10" stroke="currentColor" strokeWidth="1" fill="none" />
      </svg>
      <svg
        aria-hidden="true"
        width="14"
        height="14"
        viewBox="0 0 14 14"
        className="pointer-events-none absolute top-1.5 right-1.5 text-ink/25"
      >
        <path d="M4 1H13V10" stroke="currentColor" strokeWidth="1" fill="none" />
      </svg>

      {/* Optional coquette accent */}
      {accent === "bow" && (
        <div className="pointer-events-none absolute -top-4 -right-4 z-10 rotate-12">
          <Bow size={54} />
        </div>
      )}
      {accent === "pearl" && (
        <div className="pointer-events-none absolute -top-1.5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5">
          <Pearl size={8} />
          <Pearl size={10} />
          <Pearl size={8} />
        </div>
      )}

      <div className="relative overflow-hidden bg-cream border border-hairline">
        {children}
      </div>

      {(caption || meta) && (
        <figcaption className="mt-3.5 flex items-baseline justify-between gap-3 px-0.5">
          {caption ? (
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] leading-none text-ink/80">
              {caption}
            </span>
          ) : (
            <span />
          )}
          {meta && (
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink/70">
              {meta}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}
