import { useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { Breadcrumb } from '../components/library/Breadcrumb';
import { EmptyState } from '../components/library/EmptyState';
import { QuranSubNav } from '../components/quran/QuranSubNav';
import { SurahCard } from '../components/quran/SurahCard';
import { useLanguage } from '../context/LanguageContext';
import {
  QURAN_SURAHS,
  TOTAL_SURAHS,
  TOTAL_VERSES_HAFS,
  getSurahByNumber,
  parseVerseReference,
} from '../data/quranSurahs';
import type { ReadingProgressState } from '../types/quran';

interface QuranHubPageProps {
  progress: ReadingProgressState;
  bookmarkCount: number;
  onNavigate: (path: string) => void;
  onOpenSurah: (surahNumber: number, verseNumber?: number) => void;
}

type RevFilter = 'all' | 'meccan' | 'medinan' | 'pending';
type SortOption = 'number' | 'name' | 'verses';

export function QuranHubPage({
  progress,
  bookmarkCount,
  onNavigate,
  onOpenSurah,
}: QuranHubPageProps) {
  const { t } = useLanguage();
  const [query, setQuery] = useState('');
  const [revFilter, setRevFilter] = useState<RevFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('number');

  const directVerseRef = useMemo(() => parseVerseReference(query), [query]);

  const lastReadSurah = progress.lastReadSurah
    ? getSurahByNumber(progress.lastReadSurah)
    : undefined;

  const filteredSurahs = useMemo(() => {
    const term = query.trim().toLowerCase();

    const list = QURAN_SURAHS.filter((surah) => {
      if (revFilter === 'meccan' && surah.revelationType !== 'meccan') return false;
      if (revFilter === 'medinan' && surah.revelationType !== 'medinan') return false;
      if (revFilter === 'pending' && surah.revelationType !== null) return false;

      if (!term) return true;
      if (directVerseRef) return surah.number === directVerseRef.surahNumber;
      return (
        String(surah.number) === term ||
        String(surah.number).includes(term) ||
        surah.englishName.toLowerCase().includes(term) ||
        surah.arabicName.includes(query.trim())
      );
    });

    const sorted = [...list];
    if (sortBy === 'name') {
      sorted.sort((a, b) => a.englishName.localeCompare(b.englishName));
    } else if (sortBy === 'verses') {
      sorted.sort((a, b) => b.verseCount - a.verseCount || a.number - b.number);
    } else {
      sorted.sort((a, b) => a.number - b.number);
    }
    return sorted;
  }, [query, revFilter, sortBy, directVerseRef]);

  const filterTabs: Array<{ id: RevFilter; label: string }> = [
    { id: 'all', label: t.quranSection.filterAll },
    { id: 'meccan', label: t.quranSection.filterMeccan },
    { id: 'medinan', label: t.quranSection.filterMedinan },
    { id: 'pending', label: t.quranSection.filterPending },
  ];

  return (
    <div className="w-full">
      {/* Header & Navigation */}
      <section className="border-b border-[var(--border-subtle)] geometric-lattice-bg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-7">
          <Breadcrumb
            items={[
              { label: t.libraryPage.breadcrumbHome, onClick: () => onNavigate('#/') },
              { label: t.quranSection.title },
            ]}
          />

          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-medium tracking-wide text-[var(--accent-primary)]">
              {t.quranSection.kicker}
            </p>
            <h1 className="font-serif text-[clamp(2.4rem,4.5vw,3.75rem)] font-medium leading-[1.08] text-[var(--text-primary)] text-balance">
              {t.quranSection.title}
            </h1>
            <p className="text-[15px] sm:text-base leading-relaxed text-[var(--text-secondary)]">
              {t.quranSection.intro}
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[var(--text-muted)] pt-1 tabular-nums">
              <span>
                {TOTAL_SURAHS} {t.quranSection.totalSurahsLabel}
              </span>
              <span aria-hidden="true" className="text-[#C6A45B]">
                ·
              </span>
              <span>
                {TOTAL_VERSES_HAFS.toLocaleString()} {t.quranSection.totalVersesLabel}
              </span>
              <span aria-hidden="true" className="text-[#C6A45B]">
                ·
              </span>
              <span>0 {t.quranSection.verifiedTextCountLabel}</span>
            </div>
          </div>

          <QuranSubNav
            active="surahs"
            bookmarkCount={bookmarkCount}
            onNavigate={onNavigate}
          />
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-10">
        {/* Continue reading card (when local progress exists) */}
        {lastReadSurah && progress.lastReadVerse && (
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-medium text-[var(--accent-primary)]">
                {t.quranSection.continueReadingTitle}
              </p>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
                  {lastReadSurah.number}. {lastReadSurah.englishName}
                </h2>
                <span
                  dir="rtl"
                  lang="ar"
                  className="arabic-text text-xl text-[var(--text-secondary)]"
                >
                  {lastReadSurah.arabicName}
                </span>
                <span className="text-xs text-[var(--text-muted)] tabular-nums">
                  {lastReadSurah.number}:{progress.lastReadVerse}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onOpenSurah(lastReadSurah.number, progress.lastReadVerse ?? 1)}
              className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-medium text-[var(--accent-text)] hover:bg-[#092D24] dark:hover:bg-[#d8ba78] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.quranSection.continueReadingAction}</span>
              <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Search + Filter + Sort Toolbar */}
        <div className="space-y-5">
          <div className="space-y-2">
            <label htmlFor="quran-surah-search" className="sr-only">
              {t.quranSection.searchPlaceholder}
            </label>
            <div className="flex items-center gap-3 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-3 focus-within:border-[#C6A45B]">
              <Search className="w-5 h-5 text-[var(--text-muted)] shrink-0" aria-hidden="true" />
              <input
                id="quran-surah-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.quranSection.searchPlaceholder}
                className="w-full bg-transparent text-sm sm:text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-secondary)] hover:text-[#092D24] dark:hover:text-[#F5F0E5] whitespace-nowrap shrink-0"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.quranSection.clearSearch}</span>
                </button>
              )}
            </div>
            <p className="text-xs text-[var(--text-muted)]">
              {t.quranSection.searchScopeNote}
            </p>
          </div>

          {directVerseRef && (
            <button
              type="button"
              onClick={() => onOpenSurah(directVerseRef.surahNumber, directVerseRef.verseNumber)}
              className="inline-flex items-center gap-2 rounded-md border border-[#C6A45B] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:bg-[#C6A45B]/10 transition-colors"
            >
              <span className="tabular-nums">
                {t.quranSection.jumpToVerseLabel}: {directVerseRef.surahNumber}:
                {directVerseRef.verseNumber}
              </span>
              <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
            </button>
          )}

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter Surahs by revelation classification"
              className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-[#EDE6D6]/80 dark:bg-[#0B2D24] p-1 border border-[var(--border-subtle)] self-start"
            >
              {filterTabs.map((tab) => {
                const active = revFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setRevFilter(tab.id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-[#FAF7F0] dark:bg-[#174B3B] text-[var(--text-primary)] shadow-sm'
                        : 'text-[var(--text-secondary)] hover:text-[#092D24] dark:hover:text-[#F5F0E5]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2.5 text-xs text-[var(--text-secondary)]">
              <label htmlFor="surah-sort" className="whitespace-nowrap">
                {t.quranSection.sortLabel}:
              </label>
              <select
                id="surah-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] focus:outline-none focus:border-[#C6A45B]"
              >
                <option value="number">{t.quranSection.sortByNumber}</option>
                <option value="name">{t.quranSection.sortByName}</option>
                <option value="verses">{t.quranSection.sortByVerses}</option>
              </select>
            </div>
          </div>

          <p className="text-xs text-[var(--text-muted)]">
            {t.quranSection.metadataReviewNote}
          </p>
        </div>

        {/* All 114 Surah grid */}
        {filteredSurahs.length === 0 ? (
          <EmptyState
            title={t.quranSection.noSurahResults}
            description={t.quranSection.searchScopeNote}
            action={
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setRevFilter('all');
                }}
                className="rounded-md border border-[var(--border-strong)] px-4 py-2 text-xs font-medium text-[var(--text-primary)]"
              >
                {t.quranSection.clearSearch}
              </button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {filteredSurahs.map((surah) => (
              <SurahCard
                key={surah.number}
                surah={surah}
                readUpTo={progress.surahProgress[surah.number]}
                onSelect={(num) => onOpenSurah(num)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
