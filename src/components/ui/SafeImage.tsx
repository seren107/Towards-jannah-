import { useState } from 'react';
import { GeometricMark } from './GeometricMark';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackLabel?: string;
}

/**
 * Resilient image component enforcing Zero-Broken-Image Policy.
 * Displays a serene emerald-ivory geometric fallback if media fails to load.
 */
export function SafeImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackLabel,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-[#174B3B]/10 dark:bg-[#103A2F] text-[var(--text-muted)] p-6 text-center ${className}`}
      >
        <GeometricMark className="w-8 h-8 text-[var(--accent-gold)] opacity-80" />
        <span className="text-xs max-w-[26ch] leading-relaxed">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
