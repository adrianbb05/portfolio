export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false">
      <path
        pathLength="1"
        d="M19 9c9 0 13 6 16 15l14 31M35 33 16 56m33-1h6"
        stroke="var(--brand-accent, #B6F36A)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
