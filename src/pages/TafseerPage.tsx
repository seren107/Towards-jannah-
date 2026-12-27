import { useState } from 'react';
import { Breadcrumb } from '../components/library/Breadcrumb';
import { EmptyState } from '../components/library/EmptyState';
import { QuranStatusLabel } from '../components/quran/QuranStatusLabel';
import { QuranSubNav } from '../components/quran/QuranSubNav';
import { useLanguage } from '../context/LanguageContext';
import { QURAN_REVIEW_WORKFLOW, TAFSEER_ENTRIES } from '../data/quranResources';

interface TafseerPageProps {
  bookmarkCount: number;
  onNavigate: (path: string) => void;
}

export function TafseerPage({ bookmarkCount, onNavigate }: TafseerPageProps) {
  const { locale, t } = useLanguage();
  const [level, setLevel] = useState<'beginner' | 'detailed'>('beginner');

  const points =
    level === 'beginner'
      ? t.quranSection.tafseerBeginnerPoints
      : t.quranSection.tafseerDetailedPoints;

  const matchingEntries = TAFSEER_ENTRIES.filter(
    (entry) => entry.level === level && entry.status === 'verified',
  );

  return (
    <div className="w-full">
      <section className="border-b border-[var(--border-subtle)] geometric-lattice-bg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-7">
          <Breadcrumb
            items={[
              { label: t.libraryPage.breadcrumbHome, onClick: () => onNavigate('#/') },
              { label: t.quranSection.title, onClick: () => onNavigate('#/quran') },
              { label: t.quranSection.subNav.tafseer },
            ]}
          />

          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-medium tracking-wide text-[var(--accent-primary)]">
              {t.quranSection.kicker}
            </p>
            <h1 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-medium leading-[1.1] text-[var(--text-primary)]">
              {t.quranSection.tafseerTitle}
            </h1>
            <p className="text-[15px] sm:text-base leading-relaxed text-[var(--text-secondary)]">
              {t.quranSection.tafseerIntro}
            </p>
          </div>

          <QuranSubNav
            active="tafseer"
            bookmarkCount={bookmarkCount}
            onNavigate={onNavigate}
          />
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-12">
        {/* Two Tafseer level selector */}
        <div
          role="tablist"
          aria-label="Tafseer study level"
          className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-[#EDE6D6]/80 dark:bg-[#0B2D24] p-1 border border-[var(--border-subtle)]"
        >
          <button
            role="tab"
            type="button"
            aria-selected={level === 'beginner'}
            onClick={() => setLevel('beginner')}
            className={`rounded-md px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
              level === 'beginner'
                ? 'bg-[#FAF7F0] dark:bg-[#174B3B] text-[var(--text-primary)] shadow-sm'
                : 'text-[var(--text-secondary)] hover:text-[#092D24] dark:hover:text-[#F5F0E5]'
            }`}
          >
            {t.quranSection.tafseerBeginnerTab}
          </button>
          <button
            role="tab"
            type="button"
            aria-selected={level === 'detailed'}
            onClick={() => setLevel('detailed')}
            className={`rounded-md px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
              level === 'detailed'
                ? 'bg-[#FAF7F0] dark:bg-[#174B3B] text-[var(--text-primary)] shadow-sm'
                : 'text-[var(--text-secondary)] hover:text-[#092D24] dark:hover:text-[#F5F0E5]'
            }`}
          >
            {t.quranSection.tafseerDetailedTab}
          </button>
        </div>

        {/* Scope overview */}
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[var(--text-primary)]">
              {level === 'beginner'
                ? t.quranSection.tafseerBeginnerTab
                : t.quranSection.tafseerDetailedTab}
            </h2>
            <QuranStatusLabel status="not_yet_added" />
          </div>

          <ul className="space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)] list-disc ps-5">
            {points.map((point, idx) => (
              <li key={idx}>{point}</li>
            ))}
          </ul>

          <p className="text-xs text-[var(--text-muted)] pt-2 border-t border-[var(--border-subtle)]">
            {t.quranSection.methodologyNotice}
          </p>
        </div>

        {matchingEntries.length === 0 && (
          <EmptyState
            title={t.quranSection.tafseerEmptyTitle}
            description={t.quranSection.tafseerEmptyBody}
            note={t.quranSection.methodologyNotice}
          />
        )}

        {/* 6-step scholarly review workflow */}
        <section className="space-y-5 pt-2">
          <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
            {t.quranSection.workflowHeading}
          </h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {QURAN_REVIEW_WORKFLOW.map((item) => (
              <li
                key={item.step}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-2"
              >
                <span className="text-xs font-medium tabular-nums text-[var(--accent-primary)]">
                  {item.step}
                </span>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.label[locale] || item.label.en}
                </p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
