import { useLanguage } from '../../context/LanguageContext';
import { resolveLocalizedText } from '../../data/librarySchema';
import type { LibraryContentItem } from '../../types/library';
import { ContentStatusLabel } from './ContentStatusLabel';
import { EmptyState } from './EmptyState';

interface ContentListProps {
  items: LibraryContentItem[];
  requiresArabic: boolean;
  requiresTransliteration: boolean;
}

/**
 * Reusable content listing built for Phase 3+ verified entries.
 * Displays only items matching status === 'verified' as published guidance,
 * and shows an honest EmptyState + verification schema checklist when none exist.
 */
export function ContentList({
  items,
  requiresArabic,
  requiresTransliteration,
}: ContentListProps) {
  const { locale, t } = useLanguage();

  if (items.length > 0) {
    return (
      <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
        {items.map((item) => {
          const title = resolveLocalizedText(item.title, locale);
          const summary = resolveLocalizedText(item.summary, locale);
          return (
            <article key={item.id} className="py-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
                  {title.value}
                </h3>
                <ContentStatusLabel status={item.status} />
              </div>

              {item.status === 'verified' && item.arabicText && (
                <div
                  dir="rtl"
                  lang="ar"
                  className="rounded-md bg-[var(--bg-canvas)] px-5 py-4 arabic-text text-xl text-[var(--text-primary)]"
                >
                  {item.arabicText}
                </div>
              )}

              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {summary.value}
              </p>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 pt-2 text-xs text-[var(--text-muted)]">
                <div>
                  <dt className="font-medium text-[var(--text-primary)] inline">
                    {t.libraryPage.schemaFields.source}:{' '}
                  </dt>
                  <dd className="inline">
                    {item.sourceReference || t.libraryPage.schemaValues.awaitingCitation}
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-[var(--text-primary)] inline">
                    {t.libraryPage.schemaFields.translation}:{' '}
                  </dt>
                  <dd className="inline">
                    {item.translationAttribution || t.libraryPage.schemaValues.awaitingAttribution}
                  </dd>
                </div>
              </dl>
            </article>
          );
        })}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <EmptyState
        title={t.libraryPage.contentEmptyTitle}
        description={t.libraryPage.contentEmptyBody}
        note={t.libraryPage.contentEmptyNote}
      />

      <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-serif text-xl sm:text-2xl font-medium text-[var(--text-primary)]">
            {t.libraryPage.schemaHeading}
          </h3>
          <ContentStatusLabel status="not_yet_added" />
        </div>

        <dl className="divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)] text-sm">
          <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
            <dt className="sm:col-span-5 font-medium text-[var(--text-primary)]">
              {t.libraryPage.schemaFields.arabic}
            </dt>
            <dd className="sm:col-span-7 text-[var(--text-secondary)]">
              {requiresArabic
                ? t.libraryPage.schemaValues.reservedRtl
                : t.libraryPage.schemaValues.notApplicable}
            </dd>
          </div>
          <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
            <dt className="sm:col-span-5 font-medium text-[var(--text-primary)]">
              {t.libraryPage.schemaFields.source}
            </dt>
            <dd className="sm:col-span-7 text-[var(--text-secondary)]">
              {t.libraryPage.schemaValues.awaitingCitation}
            </dd>
          </div>
          <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
            <dt className="sm:col-span-5 font-medium text-[var(--text-primary)]">
              {t.libraryPage.schemaFields.translation}
            </dt>
            <dd className="sm:col-span-7 text-[var(--text-secondary)]">
              {t.libraryPage.schemaValues.awaitingAttribution}
            </dd>
          </div>
          <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
            <dt className="sm:col-span-5 font-medium text-[var(--text-primary)]">
              {t.libraryPage.schemaFields.transliteration}
            </dt>
            <dd className="sm:col-span-7 text-[var(--text-secondary)]">
              {requiresTransliteration
                ? t.libraryPage.schemaValues.pendingTeacher
                : t.libraryPage.schemaValues.notApplicable}
            </dd>
          </div>
          <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
            <dt className="sm:col-span-5 font-medium text-[var(--text-primary)]">
              {t.libraryPage.schemaFields.scholarly}
            </dt>
            <dd className="sm:col-span-7 text-[var(--text-secondary)]">
              {t.libraryPage.schemaValues.pendingScholar}
            </dd>
          </div>
        </dl>

        <p className="text-xs leading-relaxed text-[var(--text-muted)] pt-1">
          {t.libraryPage.methodologyNotice}
        </p>
      </div>
    </div>
  );
}
