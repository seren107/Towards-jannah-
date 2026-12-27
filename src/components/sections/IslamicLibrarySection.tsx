import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import {
  LIBRARY_CATEGORIES,
  type LibraryFilterGroup,
  type PlaceholderDetailPayload,
} from '../../data/libraryCatalog';

interface IslamicLibrarySectionProps {
  onOpenDetail: (payload: PlaceholderDetailPayload) => void;
  onOpenFullLibrary: () => void;
  onSelectCategory: (slug: string) => void;
  onSelectSubcategory: (categorySlug: string, subcategorySlug: string) => void;
}

const PHASE1_TO_PHASE2_ROUTE: Record<
  string,
  { categorySlug: string; subcategorySlug?: string }
> = {
  quran: { categorySlug: 'quran' },
  hadith: { categorySlug: 'hadith' },
  sunnah: { categorySlug: 'sunnah' },
  duasAdhkar: { categorySlug: 'duas-adhkar' },
  salahWorship: { categorySlug: 'salah-worship' },
  seerah: { categorySlug: 'seerah' },
  islamicHistory: { categorySlug: 'islamic-history' },
  storiesProphets: { categorySlug: 'stories-prophets' },
  storiesSahaba: { categorySlug: 'sahaba-personalities' },
  ramadan: { categorySlug: 'special-collections', subcategorySlug: 'ramadan' },
  jummah: { categorySlug: 'special-collections', subcategorySlug: 'jummah' },
  akhirah: { categorySlug: 'special-collections', subcategorySlug: 'akhirah' },
  learningCentre: { categorySlug: 'learning-centre' },
};

export function IslamicLibrarySection({
  onOpenDetail,
  onOpenFullLibrary,
  onSelectCategory,
  onSelectSubcategory,
}: IslamicLibrarySectionProps) {
  const { t, uiT, learningDir, learningMeta } = useLanguage();
  const [filter, setFilter] = useState<LibraryFilterGroup>('all');

  const tabs: Array<{ id: LibraryFilterGroup; label: string }> = [
    { id: 'all', label: uiT.library.filters.all },
    { id: 'scriptureWorship', label: uiT.library.filters.scriptureWorship },
    { id: 'historyStories', label: uiT.library.filters.historyStories },
    { id: 'guidanceStudy', label: uiT.library.filters.guidanceStudy },
  ];

  const visibleCategories = useMemo(() => {
    if (filter === 'all') return LIBRARY_CATEGORIES;
    return LIBRARY_CATEGORIES.filter((cat) => cat.group === filter);
  }, [filter]);

  return (
    <section
      id="library"
      aria-labelledby="library-heading"
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-16 sm:py-24"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
        <div dir={learningDir} lang={learningMeta.htmlLang} className="max-w-2xl space-y-3">
          <p className="text-xs font-medium tracking-wide text-[var(--accent-primary)]">
            {t.library.sectionLabel}
          </p>
          <h2
            id="library-heading"
            className="font-serif text-3xl sm:text-4xl font-medium text-[var(--text-primary)] text-balance"
          >
            {t.library.sectionTitle}
          </h2>
          <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
            {t.library.intro}
          </p>
          <div className="pt-1">
            <a
              href="#/library"
              onClick={(e) => {
                e.preventDefault();
                onOpenFullLibrary();
              }}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-primary)] hover:underline"
            >
              <span>{t.libraryPage.openFullLibrary}</span>
              <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Interactive segmented filter control */}
        <div
          role="tablist"
          aria-label="Filter library categories"
          className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-[#EDE6D6]/80 dark:bg-[#0B2D24] p-1 border border-[var(--border-subtle)] self-start lg:self-end"
        >
          {tabs.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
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
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleCategories.map((cat) => {
          const copy = t.library.categories[cat.id];
          const routeTarget = PHASE1_TO_PHASE2_ROUTE[cat.id];
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                if (routeTarget?.subcategorySlug) {
                  onSelectSubcategory(routeTarget.categorySlug, routeTarget.subcategorySlug);
                } else if (routeTarget) {
                  onSelectCategory(routeTarget.categorySlug);
                } else {
                  onOpenDetail({
                    kind: 'module',
                    kicker: t.library.sectionLabel,
                    title: copy.title,
                    description: copy.description,
                    plannedPhase: cat.plannedPhase,
                    requiresArabicReview: cat.requiresArabicReview,
                  });
                }
              }}
              className="group flex h-full flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 text-start transition-colors hover:border-[#C6A45B]/70 dark:hover:border-[#C6A45B]/60"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                  <span className="tabular-nums font-medium">{cat.index}</span>
                  <span>
                    {t.library.plannedLabel} · {cat.plannedPhase}
                  </span>
                </div>
                <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)] group-hover:text-[#174B3B] dark:group-hover:text-[#C6A45B] transition-colors">
                  {copy.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {copy.description}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-end">
                <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[#174B3B] dark:group-hover:text-[#C6A45B] transition-colors rtl:-scale-x-100" />
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
