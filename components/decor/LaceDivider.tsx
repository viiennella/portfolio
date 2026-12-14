import { useId } from "react";

export interface LaceDividerProps {
  variant?: "scallop" | "eyelet";
  className?: string;
}

/**
 * Scalloped / lace-trim hairline divider in inline SVG.
 */
export function LaceDivider({
  variant = "scallop",
  className = "",
}: LaceDividerProps) {
  const uid = useId().replace(/:/g, "");

  return (
    <div className={`w-full overflow-hidden ${className}`} aria-hidden="true">
      <svg
        width="100%"
        height="16"
        viewBox="0 0 600 16"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block w-full h-4"
      >
        <defs>
          {variant === "scallop" ? (
            <pattern
              id={`${uid}-lace`}
              width="24"
              height="16"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M0 4C4 4 6 12 12 12C18 12 20 4 24 4"
                stroke="rgba(14, 14, 16, 0.16)"
                strokeWidth="1"
                fill="none"
              />
              <circle
                cx="12"
                cy="6.5"
                r="1"
                fill="rgba(14, 14, 16, 0.16)"
              />
            </pattern>
          ) : (
            <pattern
              id={`${uid}-lace`}
              width="20"
              height="16"
              patternUnits="userSpaceOnUse"
            >
              <line
                x1="0"
                y1="4"
                x2="20"
                y2="4"
                stroke="rgba(14, 14, 16, 0.12)"
                strokeWidth="1"
              />
              <path
                d="M0 4Q10 15 20 4"
                stroke="rgba(14, 14, 16, 0.16)"
                strokeWidth="1"
                fill="none"
              />
              <circle
                cx="10"
                cy="9"
                r="1.1"
                stroke="rgba(14, 14, 16, 0.2)"
                strokeWidth="0.75"
                fill="none"
              />
            </pattern>
          )}
        </defs>
        <rect width="600" height="16" fill={`url(#${uid}-lace)`} />
      </svg>
    </div>
  );
}
