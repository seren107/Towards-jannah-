import { useMemo, useState } from 'react';
import { ArrowLeft, Search, X } from 'lucide-react';
import { Breadcrumb } from '../components/library/Breadcrumb';
import { EmptyState } from '../components/library/EmptyState';
import { QuranStatusLabel } from '../components/quran/QuranStatusLabel';
import { useLanguage } from '../context/LanguageContext';
import {
  SUNNAH_CATEGORIES,
  SUNNAH_DISTINCTION_META,
  SUNNAH_ENTRIES,
  findSunnahCategory,
} from '../data/hadithSunnahCatalog';
import { resolveLocalizedText } from '../data/librarySchema';
import type { SunnahDistinctionType } from '../types/hadithSunnah';

interface SunnahPageProps {
  onNavigate: (path: string) => void;
}

const DISTINCTION_ORDER: SunnahDistinctionType[] = [
  'established_sunnah',
  'cultural_custom',
  'scholarly_recommendation',
  'disputed_matter',
];

export function SunnahPage({ onNavigate }: SunnahPageProps) {
  const { locale, t } = useLanguage();
  const [query, setQuery] = useState('');
  const [activeCategorySlug, setActiveCategorySlug] = useState<string | null>(null);

  const activeCategory = activeCategorySlug ? findSunnahCategory(activeCategorySlug) : undefined;

  const filteredCategories = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return SUNNAH_CATEGORIES;
    return SUNNAH_CATEGORIES.filter((cat) => {
      const localTitle = resolveLocalizedText(cat.title, locale).value.toLowerCase();
      const localDesc = resolveLocalizedText(cat.description, locale).value.toLowerCase();
      return (
        localTitle.includes(term) ||
        localDesc.includes(term) ||
        cat.title.en.toLowerCase().includes(term)
      );
    });
  }, [query, locale]);

  const verifiedCategoryEntries = useMemo(() => {
    if (!activeCategory) return [];
    return SUNNAH_ENTRIES.filter(
      (item) => item.categorySlug === activeCategory.slug && item.status === 'verified',
    );
  }, [activeCategory]);

  return (
    <div className="w-full">
      <section className="border-b border-[var(--border-subtle)] geometric-lattice-bg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-6">
          <Breadcrumb
            items={[
              { label: t.libraryPage.breadcrumbHome, onClick: () => onNavigate('#/') },
              { label: t.libraryPage.breadcrumbLibrary, onClick: () => onNavigate('#/library') },
              { label: 'Sunnah' },
            ]}
          />

          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold tracking-wide text-[#654B3C] dark:text-[#D9B9A6]">
              Phase 5 · Sunnah Guide
            </p>
            <h1 className="font-serif text-[clamp(2.3rem,4.2vw,3.5rem)] font-medium text-[var(--text-primary)]">
              Sunnah Categories & Verification Standard
            </h1>
            <p className="text-[15px] sm:text-base leading-relaxed text-[var(--text-secondary)]">
              Nine structured categories prepared to present prophetic practice clearly and responsibly — distinguishing established Sunnah from cultural customs, scholarly recommendations, and matters of scholarly difference.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-14">
        {/* Four-way distinction standard */}
        <section aria-labelledby="sunnah-distinctions-heading" className="space-y-5">
          <h2
            id="sunnah-distinctions-heading"
            className="font-serif text-3xl font-medium text-[var(--text-primary)]"
          >
            How Practices Are Categorised
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DISTINCTION_ORDER.map((key) => {
              const meta = SUNNAH_DISTINCTION_META[key];
              return (
                <div
                  key={key}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-2"
                >
                  <p className="text-xs font-semibold text-[#654B3C] dark:text-[#D9B9A6]">
                    {meta.label}
                  </p>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {meta.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Category detail view or 9-category grid */}
        {activeCategory ? (
          <section className="space-y-6">
            <button
              type="button"
              onClick={() => setActiveCategorySlug(null)}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-primary)] hover:underline"
            >
              <ArrowLeft className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
              <span>All 9 Sunnah categories</span>
            </button>

            <article className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
                <div className="space-y-1">
                  <p className="text-xs tabular-nums text-[var(--text-muted)]">
                    Category {activeCategory.index}
                  </p>
                  <h2 className="font-serif text-3xl font-medium text-[var(--text-primary)]">
                    {resolveLocalizedText(activeCategory.title, locale).value}
                  </h2>
                </div>
                <QuranStatusLabel status={activeCategory.status} />
              </div>

              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {resolveLocalizedText(activeCategory.description, locale).value}
              </p>

              {verifiedCategoryEntries.length === 0 ? (
                <div className="rounded-md border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface-muted)]/60 p-6 space-y-4">
                  <h3 className="font-serif text-xl font-medium text-[var(--text-primary)]">
                    Sunnah Entry Detail Template (Placeholder)
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    No unverified rulings or cultural assumptions are published here. When reviewed entries are added, each card will display its explicit distinction label, traceable source reference, optional Arabic text (RTL), and scholarly difference note where applicable.
                  </p>
                  <div className="flex flex-wrap gap-3 text-xs text-[var(--text-muted)]">
                    <span>Distinction field: Required</span>
                    <span aria-hidden="true">·</span>
                    <span>Primary source reference: Required</span>
                    <span aria-hidden="true">·</span>
                    <span>Review status: Required</span>
                  </div>
                </div>
              ) : null}
            </article>
          </section>
        ) : (
          <section aria-labelledby="sunnah-categories-heading" className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <h2
                id="sunnah-categories-heading"
                className="font-serif text-3xl font-medium text-[var(--text-primary)]"
              >
                All 9 Sunnah Categories
              </h2>
              <div className="flex items-center gap-2.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 w-full sm:w-80">
                <Search className="w-4 h-4 text-[var(--text-muted)] shrink-0" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Sunnah categories…"
                  aria-label="Search Sunnah categories"
                  className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="text-[var(--text-muted)]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {filteredCategories.length === 0 ? (
              <EmptyState
                title="No matching Sunnah categories"
                description="No category matched your search query."
              />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredCategories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategorySlug(cat.slug)}
                    className="group flex h-full flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 text-start transition-colors hover:border-[#C6A45B]/80"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                        <span className="tabular-nums font-medium">{cat.index}</span>
                        <QuranStatusLabel status={cat.status} />
                      </div>
                      <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)] group-hover:text-[#174B3B] dark:group-hover:text-[#C6A45B]">
                        {resolveLocalizedText(cat.title, locale).value}
                      </h3>
                      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                        {resolveLocalizedText(cat.description, locale).value}
                      </p>
                    </div>
                    <p className="mt-5 pt-3 border-t border-[var(--border-subtle)] text-xs text-[var(--accent-primary)] font-medium">
                      Open category template
                    </p>
                  </button>
                ))}
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
