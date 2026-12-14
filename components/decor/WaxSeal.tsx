import { useId } from "react";

export interface WaxSealProps {
  size?: number;
  className?: string;
}

/**
 * Static cherry-deep wax seal SVG with radial highlight and embossed "TW" monogram.
 */
export function WaxSeal({ size = 140, className = "" }: WaxSealProps) {
  const uid = useId().replace(/:/g, "");

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`${uid}-wax`} cx="36%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#D1122F" />
          <stop offset="55%" stopColor="#A30D24" />
          <stop offset="100%" stopColor="#720617" />
        </radialGradient>
        <radialGradient id={`${uid}-inner`} cx="58%" cy="62%" r="65%">
          <stop offset="0%" stopColor="#B80F29" />
          <stop offset="100%" stopColor="#7D0719" />
        </radialGradient>
      </defs>

      {/* Organic scalloped wax perimeter */}
      <path
        d="M80 8C93 8 104 14 114 14C125 14 134 23 139 33C144 43 152 52 150 64C148 75 154 87 148 99C143 110 144 123 134 131C124 139 116 148 103 147C91 146 82 153 70 150C58 147 46 147 36 138C26 129 17 123 15 110C13 98 7 87 11 74C15 62 11 49 18 39C25 29 33 18 45 16C57 14 67 8 80 8Z"
        fill={`url(#${uid}-wax)`}
      />

      {/* Embossed inner ring */}
      <circle
        cx="80"
        cy="80"
        r="50"
        fill={`url(#${uid}-inner)`}
        stroke="#F05D74"
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />
      <circle
        cx="80"
        cy="80"
        r="44"
        stroke="#5E0412"
        strokeOpacity="0.45"
        strokeWidth="1"
      />

      {/* Embossed "TW" in Bodoni */}
      <text
        x="80"
        y="93"
        textAnchor="middle"
        fill="#FAF7F2"
        fillOpacity="0.92"
        fontSize="40"
        fontStyle="italic"
        fontFamily="var(--font-bodoni-moda), Georgia, serif"
        letterSpacing="-1.5"
      >
        TW
      </text>
    </svg>
  );
}
