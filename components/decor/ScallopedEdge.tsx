/**
 * Single scalloped top edge transition into the cherry contact section.
 */
export function ScallopedEdge({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden bg-ink leading-none ${className}`}
    >
      <svg
        width="100%"
        height="24"
        viewBox="0 0 1200 24"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block h-5 w-full sm:h-6"
      >
        <defs>
          <pattern
            id="cherry-scallop"
            width="48"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 24C0 10.745 10.745 0 24 0C37.255 0 48 10.745 48 24H0Z"
              fill="#D1122F"
            />
          </pattern>
        </defs>
        <rect width="1200" height="24" fill="url(#cherry-scallop)" />
      </svg>
    </div>
  );
}
