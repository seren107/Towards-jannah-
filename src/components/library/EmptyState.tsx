import type { ReactNode } from 'react';
import { GeometricMark } from '../ui/GeometricMark';

interface EmptyStateProps {
  title: string;
  description: string;
  note?: string;
  action?: ReactNode;
}

export function EmptyState({ title, description, note, action }: EmptyStateProps) {
  return (
    <div className="rounded-lg border border-dashed border-[var(--border-strong)] bg-[#FAF7F0]/70 dark:bg-[#0B2D24]/60 px-6 py-12 sm:py-14 text-center flex flex-col items-center gap-3">
      <GeometricMark className="w-6 h-6 text-[var(--accent-primary)] opacity-80" />
      <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
        {title}
      </h3>
      <p className="text-sm leading-relaxed text-[var(--text-secondary)] max-w-lg">
        {description}
      </p>
      {note && (
        <p className="text-xs text-[var(--text-muted)] max-w-md pt-1">{note}</p>
      )}
      {action && <div className="pt-3">{action}</div>}
    </div>
  );
}
