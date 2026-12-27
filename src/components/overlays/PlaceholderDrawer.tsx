import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import type { PlaceholderDetailPayload } from '../../data/libraryCatalog';
import { GeometricDivider } from '../ui/GeometricMark';

interface PlaceholderDrawerProps {
  payload: PlaceholderDetailPayload | null;
  onClose: () => void;
}

export function PlaceholderDrawer({ payload, onClose }: PlaceholderDrawerProps) {
  const { t, dir } = useLanguage();
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!payload) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKey);
    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 30);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKey);
    };
  }, [payload, onClose]);

  if (!payload) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#061F19]/65 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        dir={dir}
        className="w-full max-w-xl rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-2xl overflow-hidden max-h-[85vh] flex flex-col"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] px-6 py-5">
          <div className="space-y-1">
            <p className="text-xs font-medium text-[var(--accent-gold)]">
              {payload.kicker || t.drawer.phaseLabel}
              {payload.plannedPhase ? ` · ${payload.plannedPhase}` : ''}
            </p>
            <h2
              id="detail-drawer-title"
              className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)] leading-tight"
            >
              {payload.title}
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={t.drawer.close}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[var(--text-muted)] hover:text-[#092D24] dark:hover:text-[#F5F0E5] hover:bg-[#092D24]/5 dark:hover:bg-[#F5F0E5]/8 transition-colors shrink-0"
          >
            <X className="w-5 h-5" strokeWidth={1.6} />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-6 space-y-6 text-sm leading-relaxed text-[var(--text-secondary)]">
          {payload.kind === 'privacy' && (
            <div className="space-y-4">
              {t.drawer.privacyBody.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          )}

          {payload.kind === 'standards' && (
            <div className="space-y-4">
              {t.drawer.standardsBody.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          )}

          {payload.kind === 'module' && (
            <>
              <div className="space-y-2">
                <h3 className="text-xs font-semibold text-[var(--text-primary)]">
                  {t.drawer.plannedScopeLabel}
                </h3>
                <p>{payload.description}</p>
              </div>

              <GeometricDivider />

              <div className="space-y-4">
                <div className="space-y-1">
                  <h3 className="font-serif text-lg font-semibold text-[var(--text-primary)]">
                    {t.drawer.placeholderHeading}
                  </h3>
                  <p className="text-[var(--text-muted)]">{t.reminders.reviewNote}</p>
                </div>

                <div className="space-y-3 pt-1">
                  <div className="border-t border-[var(--border-subtle)] pt-3">
                    <h4 className="text-xs font-semibold text-[var(--text-primary)]">
                      {t.drawer.scholarlyRequirementTitle}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {t.drawer.scholarlyRequirementBody}
                    </p>
                  </div>

                  {payload.requiresArabicReview && (
                    <div className="border-t border-[var(--border-subtle)] pt-3">
                      <h4 className="text-xs font-semibold text-[var(--text-primary)]">
                        {t.drawer.arabicRequirementTitle}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {t.drawer.arabicRequirementBody}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        <div className="border-t border-[var(--border-subtle)] px-6 py-4 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-medium text-[var(--accent-text)] hover:bg-[#092D24] dark:hover:bg-[#d8ba78] transition-colors whitespace-nowrap"
          >
            {t.drawer.close}
          </button>
        </div>
      </div>
    </div>
  );
}
