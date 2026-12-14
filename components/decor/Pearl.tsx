import { useId } from "react";

export interface PearlProps {
  size?: number;
  className?: string;
}

/**
 * Delicate luminous pearl dot with subtle radial sheen and hairline rim.
 */
export function Pearl({ size = 10, className = "" }: PearlProps) {
  const uid = useId().replace(/:/g, "");

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`${uid}-pearl`} cx="35%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#FAF7F2" />
          <stop offset="100%" stopColor="#E4DDD0" />
        </radialGradient>
      </defs>
      <circle
        cx="8"
        cy="8"
        r="6.75"
        fill={`url(#${uid}-pearl)`}
        stroke="rgba(14, 14, 16, 0.16)"
        strokeWidth="0.75"
      />
      <circle cx="5.8" cy="5.5" r="1.4" fill="#FFFFFF" fillOpacity="0.85" />
    </svg>
  );
}
