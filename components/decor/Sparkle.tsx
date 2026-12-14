export interface SparkleProps {
  size?: number;
  className?: string;
}

/**
 * Editorial 4-point star sparkle. Inherits color from parent text class.
 */
export function Sparkle({ size = 16, className = "" }: SparkleProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 1.5C12.7 8.1 15.9 11.3 22.5 12C15.9 12.7 12.7 15.9 12 22.5C11.3 15.9 8.1 12.7 1.5 12C8.1 11.3 11.3 8.1 12 1.5Z"
        fill="currentColor"
      />
    </svg>
  );
}
