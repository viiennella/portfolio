import Image from "next/image";
import { Bow } from "@/components/decor/Bow";
import { Sparkle } from "@/components/decor/Sparkle";
import type { CoverTone, ProjectCover } from "@/content";

const toneSurface: Record<CoverTone, string> = {
  cream: "bg-cream",
  lavender: "bg-lavender",
  sky: "bg-sky",
};

export interface ProjectCoverArtworkProps {
  cover: ProjectCover;
  number: string;
  title: string;
  aspectClass?: string;
  priority?: boolean;
}

/**
 * Renders either a real next/image cover or an on-brand SVG placeholder panel
 * (cream / lavender / sky) with project number and a tiny bow.
 */
export function ProjectCoverArtwork({
  cover,
  number,
  title,
  aspectClass = "aspect-[16/10]",
  priority = false,
}: ProjectCoverArtworkProps) {
  if (cover.src) {
    return (
      <div
        className={`relative w-full overflow-hidden border border-hairline bg-cream ${aspectClass}`}
      >
        <Image
          src={cover.src}
          alt={cover.alt}
          width={1200}
          height={750}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 60vw, 800px"
          priority={priority}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden border border-hairline p-5 sm:p-6 ${toneSurface[cover.tone]} ${aspectClass}`}
      role="img"
      aria-label={cover.alt}
    >
      {/* Subtle architectural hairline inner frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 border border-ink/10"
      />

      {/* Top row: index number + tiny sparkle */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-ink/75">
          No. {number}
        </span>
        <Sparkle size={12} className="text-cherry/80" />
      </div>

      {/* Centerpiece: subtle serif monogram + tiny bow */}
      <div className="relative z-10 my-auto flex flex-col items-center justify-center gap-2 py-4">
        <Bow
          size={56}
          className="transition-transform duration-500 ease-out group-hover:-translate-y-0.5 group-hover:rotate-3"
        />
        <span className="max-w-[85%] truncate font-sans text-base font-medium text-ink/80 sm:text-lg">
          {title}
        </span>
      </div>

      {/* Bottom micro-label */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/70">
          Case Study
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/70">
          Archive
        </span>
      </div>
    </div>
  );
}
