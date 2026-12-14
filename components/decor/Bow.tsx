import { useId } from "react";

export interface BowProps {
  className?: string;
  size?: number;
  decorative?: boolean;
  label?: string;
}

/**
 * Hand-feeling cherry-red satin bow with subtle SVG gradient sheen.
 * Uses unique gradient IDs per instance so multiple bows can coexist safely.
 */
export function Bow({
  className = "",
  size = 160,
  decorative = true,
  label = "Cherry satin bow",
}: BowProps) {
  const uid = useId().replace(/:/g, "");
  const height = Math.round(size * 0.72);

  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 220 158"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : label}
    >
      <defs>
        <linearGradient
          id={`${uid}-satin-left`}
          x1="22"
          y1="18"
          x2="108"
          y2="78"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#E62945" />
          <stop offset="38%" stopColor="#D1122F" />
          <stop offset="68%" stopColor="#F06A7E" />
          <stop offset="100%" stopColor="#9C0B21" />
        </linearGradient>

        <linearGradient
          id={`${uid}-satin-right`}
          x1="198"
          y1="20"
          x2="112"
          y2="78"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#D1122F" />
          <stop offset="42%" stopColor="#EE586F" />
          <stop offset="72%" stopColor="#D1122F" />
          <stop offset="100%" stopColor="#940A1E" />
        </linearGradient>

        <linearGradient
          id={`${uid}-tail`}
          x1="110"
          y1="72"
          x2="110"
          y2="152"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#9C0B21" />
          <stop offset="35%" stopColor="#D1122F" />
          <stop offset="75%" stopColor="#E32B47" />
          <stop offset="100%" stopColor="#A30D24" />
        </linearGradient>

        <radialGradient
          id={`${uid}-knot`}
          cx="42%"
          cy="32%"
          r="65%"
        >
          <stop offset="0%" stopColor="#F47A8C" />
          <stop offset="45%" stopColor="#D1122F" />
          <stop offset="100%" stopColor="#8E091C" />
        </radialGradient>
      </defs>

      {/* Left trailing ribbon */}
      <path
        d="M104 72C94 94 75 124 44 148L59 138L66 151C86 128 100 101 109 77Z"
        fill={`url(#${uid}-tail)`}
      />
      {/* Subtle inner fold on left tail */}
      <path
        d="M102 76C94 96 79 122 57 141"
        stroke="#7D0718"
        strokeOpacity="0.35"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Right trailing ribbon */}
      <path
        d="M116 72C127 95 147 125 178 147L162 137L155 151C135 128 121 101 111 77Z"
        fill={`url(#${uid}-tail)`}
      />
      {/* Subtle inner fold on right tail */}
      <path
        d="M118 76C127 96 143 122 165 140"
        stroke="#7D0718"
        strokeOpacity="0.35"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Left loop back shadow */}
      <path
        d="M106 60C82 42 46 25 26 39C14 48 16 74 36 82C58 90 88 78 106 66Z"
        fill="#8E091C"
      />
      {/* Left loop main satin body */}
      <path
        d="M106 58C84 35 44 12 22 28C8 39 10 69 32 79C55 89 86 76 106 64Z"
        fill={`url(#${uid}-satin-left)`}
      />
      {/* Left loop satin highlight */}
      <path
        d="M34 34C50 28 74 38 96 54"
        stroke="#FFD4DC"
        strokeOpacity="0.45"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Right loop back shadow */}
      <path
        d="M114 60C138 42 174 26 194 40C206 49 204 75 184 82C162 90 132 78 114 66Z"
        fill="#8E091C"
      />
      {/* Right loop main satin body */}
      <path
        d="M114 58C136 35 176 13 198 29C212 40 210 70 188 79C165 88 134 76 114 64Z"
        fill={`url(#${uid}-satin-right)`}
      />
      {/* Right loop satin highlight */}
      <path
        d="M186 35C170 29 146 39 124 54"
        stroke="#FFD4DC"
        strokeOpacity="0.45"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Central pinched knot */}
      <path
        d="M99 52C104 47 116 47 121 52C124 56 124 67 120 72C115 76 105 76 100 72C96 67 96 56 99 52Z"
        fill={`url(#${uid}-knot)`}
      />
      {/* Knot crease lines */}
      <path
        d="M102 56C106 58 114 58 118 56M102 67C107 65 113 65 118 67"
        stroke="#7A0617"
        strokeOpacity="0.4"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}
