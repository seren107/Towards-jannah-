import { ArrowUpRight, Trash2 } from 'lucide-react';
import { Breadcrumb } from '../components/library/Breadcrumb';
import { EmptyState } from '../components/library/EmptyState';
import { QuranSubNav } from '../components/quran/QuranSubNav';
import { useLanguage } from '../context/LanguageContext';
import { getSurahByNumber } from '../data/quranSurahs';
import type { ReadingProgressState, VerseBookmark } from '../types/quran';

interface QuranBookmarksPageProps {
  bookmarks: VerseBookmark[];
  progress: ReadingProgressState;
  onNavigate: (path: string) => void;
  onOpenSurah: (surahNumber: number, verseNumber?: number) => void;
  onRemoveBookmark: (surahNumber: number, verseNumber: number) => void;
  onClearAll: () => void;
}

export function QuranBookmarksPage({
  bookmarks,
  progress,
  onNavigate,
  onOpenSurah,
  onRemoveBookmark,
  onClearAll,
}: QuranBookmarksPageProps) {
  const { t } = useLanguage();

  const progressEntries = Object.entries(progress.surahProgress)
    .map(([num, verse]) => ({
      surah: getSurahByNumber(Number(num)),
      readUpTo: verse,
    }))
    .filter((entry): entry is { surah: NonNullable<typeof entry.surah>; readUpTo: number } =>
      Boolean(entry.surah && entry.readUpTo > 0),
    )
    .sort((a, b) => a.surah.number - b.surah.number);

  const hasLocalData = bookmarks.length > 0 || progressEntries.length > 0;

  return (
    <div className="w-full">
      <section className="border-b border-[var(--border-subtle)] geometric-lattice-bg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-7">
          <Breadcrumb
            items={[
              { label: t.libraryPage.breadcrumbHome, onClick: () => onNavigate('#/') },
              { label: t.quranSection.title, onClick: () => onNavigate('#/quran') },
              { label: t.quranSection.subNav.bookmarks },
            ]}
          />

          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-medium tracking-wide text-[var(--accent-primary)]">
              {t.quranSection.kicker}
            </p>
            <h1 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-medium leading-[1.1] text-[var(--text-primary)]">
              {t.quranSection.bookmarksTitle}
            </h1>
            <p className="text-[15px] sm:text-base leading-relaxed text-[var(--text-secondary)]">
              {t.quranSection.bookmarksIntro}
            </p>
            <p className="text-xs text-[var(--text-muted)]">
              {t.quranSection.localStorageNotice}
            </p>
          </div>

          <QuranSubNav
            active="bookmarks"
            bookmarkCount={bookmarks.length}
            onNavigate={onNavigate}
          />
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-12">
        {/* Bookmarked verses */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[var(--text-primary)]">
              {t.quranSection.savedBookmarksHeading}
            </h2>
            {hasLocalData && (
              <button
                type="button"
                onClick={onClearAll}
                className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)] hover:text-[#8A2E2E] dark:hover:text-[#E59898] transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.quranSection.clearAllLocal}</span>
              </button>
            )}
          </div>

          {bookmarks.length === 0 ? (
            <EmptyState
              title={t.quranSection.noBookmarksTitle}
              description={t.quranSection.noBookmarksBody}
              action={
                <button
                  type="button"
                  onClick={() => onNavigate('#/quran')}
                  className="rounded-md bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-medium text-[var(--accent-text)]"
                >
                  {t.quranSection.openQuranHub}
                </button>
              }
            />
          ) : (
            <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
              {bookmarks.map((bm) => {
                const surah = getSurahByNumber(bm.surahNumber);
                if (!surah) return null;
                return (
                  <div
                    key={`${bm.surahNumber}:${bm.verseNumber}`}
                    className="py-4 flex flex-wrap items-center justify-between gap-4"
                  >
                    <button
                      type="button"
                      onClick={() => onOpenSurah(bm.surahNumber, bm.verseNumber)}
                      className="group flex items-baseline gap-3 text-start"
                    >
                      <span className="font-semibold tabular-nums text-[var(--accent-primary)]">
                        {bm.surahNumber}:{bm.verseNumber}
                      </span>
                      <span className="font-serif text-xl font-medium text-[var(--text-primary)] group-hover:text-[#174B3B] dark:group-hover:text-[#C6A45B]">
                        {surah.englishName}
                      </span>
                      <span
                        dir="rtl"
                        lang="ar"
                        className="arabic-text text-lg text-[var(--text-secondary)]"
                      >
                        {surah.arabicName}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] rtl:-scale-x-100" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onRemoveBookmark(bm.surahNumber, bm.verseNumber)}
                      className="text-xs text-[var(--text-muted)] hover:text-[#8A2E2E] dark:hover:text-[#E59898] transition-colors"
                    >
                      {t.quranSection.removeBookmark}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Per-Surah local reading progress */}
        <section className="space-y-5">
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[var(--text-primary)]">
            {t.quranSection.progressHeading}
          </h2>

          {progressEntries.length === 0 ? (
            <p className="text-sm text-[var(--text-muted)]">
              {t.quranSection.noProgressBody}
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {progressEntries.map(({ surah, readUpTo }) => {
                const percent = Math.min(100, Math.round((readUpTo / surah.verseCount) * 100));
                return (
                  <button
                    key={surah.number}
                    type="button"
                    onClick={() => onOpenSurah(surah.number, readUpTo)}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 text-start space-y-3 hover:border-[#C6A45B]/80 transition-colors"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-serif text-xl font-medium text-[var(--text-primary)]">
                        {surah.number}. {surah.englishName}
                      </span>
                      <span className="text-xs tabular-nums text-[var(--text-muted)]">
                        {readUpTo} / {surah.verseCount} ({percent}%)
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#092D24]/10 dark:bg-[#F5F0E5]/10 overflow-hidden">
                      <div
                        className="h-full bg-[#174B3B] dark:bg-[#C6A45B]"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
