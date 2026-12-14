import { Sparkle } from "@/components/decor/Sparkle";
import { marqueeSkills } from "@/content";

export interface MarqueeProps {
  items?: string[];
  label?: string;
}

/**
 * CSS-only marquee strip in cherry with paper-colored text and sparkle separators.
 * Pauses on hover/focus; respects prefers-reduced-motion.
 */
export function Marquee({
  items = marqueeSkills,
  label = "Core capabilities",
}: MarqueeProps) {
  return (
    <div
      aria-label={label}
      className="marquee-wrap w-full overflow-hidden border-y border-cherry-deep/20 bg-cherry py-3.5 text-paper"
    >
      <div className="marquee-track">
        {[0, 1].map((dupIndex) => (
          <ul
            key={dupIndex}
            aria-hidden={dupIndex === 1 ? true : undefined}
            className="flex shrink-0 items-center"
          >
            {items.map((skill) => (
              <li
                key={`${dupIndex}-${skill}`}
                className="flex items-center gap-6 px-3 font-mono text-xs uppercase tracking-[0.2em]"
              >
                <span className="whitespace-nowrap">{skill}</span>
                <Sparkle size={12} className="shrink-0 text-paper/85" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
