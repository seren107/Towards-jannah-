import { CheckCircle2, Clock, MinusCircle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import type { ContentStatus } from '../../types/library';

interface ContentStatusLabelProps {
  status: ContentStatus;
  className?: string;
}

/**
 * Clean unboxed typographic status indicator (no static pill capsules).
 * Pairs subtle semantic color with an explicit icon and localized text label
 * for color-blind accessibility.
 */
export function ContentStatusLabel({ status, className = '' }: ContentStatusLabelProps) {
  const { t } = useLanguage();
  const label = t.libraryPage.statusLabels[status];

  if (status === 'verified') {
    return (
      <span
        className={`inline-flex items-center gap-1.5 text-xs font-medium text-[#174B3B] dark:text-[#9FD8BE] whitespace-nowrap shrink-0 ${className}`}
      >
        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" strokeWidth={1.7} aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }

  if (status === 'under_review') {
    return (
      <span
        className={`inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-primary)] whitespace-nowrap shrink-0 ${className}`}
      >
        <Clock className="w-3.5 h-3.5 shrink-0" strokeWidth={1.7} aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)] whitespace-nowrap shrink-0 ${className}`}
    >
      <MinusCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
