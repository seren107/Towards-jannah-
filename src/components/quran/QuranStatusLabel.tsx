import { CheckCircle2, Clock, MinusCircle, XCircle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import type { QuranVerificationStatus } from '../../types/quran';

interface QuranStatusLabelProps {
  status: QuranVerificationStatus;
  className?: string;
}

export function QuranStatusLabel({ status, className = '' }: QuranStatusLabelProps) {
  const { t } = useLanguage();
  const label = t.quranSection.statusLabels[status];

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

  if (status === 'rejected') {
    return (
      <span
        className={`inline-flex items-center gap-1.5 text-xs font-medium text-[#8A2E2E] dark:text-[#E59898] whitespace-nowrap shrink-0 ${className}`}
      >
        <XCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.7} aria-hidden="true" />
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
