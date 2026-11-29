interface OilBottleIconProps {
  className?: string;
}

/**
 * Clean engine oil bottle vector icon for Accessories sections & tabs.
 */
export function OilBottleIcon({ className = "w-5 h-5" }: OilBottleIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 3h4v2.5L17 9v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7l4-4V3z" />
      <path d="M9 3h4" />
      <path d="M13 5.5l4.5 2a1.5 1.5 0 0 1 .9 1.4v3.6a1.5 1.5 0 0 1-1.5 1.5H17" />
      <path d="M8.5 14.5c0-1.2 1.5-2.8 1.5-2.8s1.5 1.6 1.5 2.8a1.5 1.5 0 0 1-3 0z" />
    </svg>
  );
}
