/**
 * Restrained eight-point geometric star mark (Rub el Hizb inspired geometry)
 * drawn strictly as crisp minimal stroke work — no excessive ornament.
 */
export function GeometricMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="7"
        y="7"
        width="18"
        height="18"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <rect
        x="7"
        y="7"
        width="18"
        height="18"
        transform="rotate(45 16 16)"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <circle cx="16" cy="16" r="2.2" fill="currentColor" />
    </svg>
  );
}

export function GeometricDivider({ className = '' }: { className?: string }) {
  return (
    <div
      className={`flex items-center gap-4 text-[var(--accent-gold)] ${className}`}
      aria-hidden="true"
    >
      <span className="h-px flex-1 bg-[var(--gold-hairline)]" />
      <GeometricMark className="w-3.5 h-3.5 opacity-80 shrink-0" />
      <span className="h-px flex-1 bg-[var(--gold-hairline)]" />
    </div>
  );
}
