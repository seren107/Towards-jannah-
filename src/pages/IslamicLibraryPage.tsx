import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Breadcrumb } from '../components/library/Breadcrumb';
import { CategoryCard } from '../components/library/CategoryCard';
import { LibrarySearchBar } from '../components/library/LibrarySearchBar';
import { LibrarySearchResults } from '../components/library/LibrarySearchResults';
import { useLanguage } from '../context/LanguageContext';
import {
  FEATURED_COLLECTION_LINKS,
  LIBRARY_CONTENT_ITEMS,
  PHASE2_LIBRARY_CATEGORIES,
  findCategoryBySlug,
  findSubcategoryBySlug,
  resolveLocalizedText,
} from '../data/librarySchema';
import type { LibraryDomainGroup, RecentlyViewedItem } from '../types/library';
import { GeometricDivider } from '../components/ui/GeometricMark';

interface IslamicLibraryPageProps {
  recentItems: RecentlyViewedItem[];
  onClearRecent: () => void;
  onNavigateHome: () => void;
  onSelectCategory: (slug: string) => void;
  onSelectSubcategory: (categorySlug: string, subcategorySlug: string) => void;
}

type FilterOption = 'all' | LibraryDomainGroup;

export function IslamicLibraryPage({
  recentItems,
  onClearRecent,
  onNavigateHome,
  onSelectCategory,
  onSelectSubcategory,
}: IslamicLibraryPageProps) {
  const { locale, t } = useLanguage();
  const [query, setQuery] = useState('');
  const [activeGroup, setActiveGroup] = useState<FilterOption>('all');

  const suggestions = useMemo(() => {
    const targets = ['quran', 'tafseer', 'hadith', 'sunnah', 'duas-adhkar'];
    return targets
      .map((slug) => findCategoryBySlug(slug))
      .filter((cat): cat is NonNullable<typeof cat> => Boolean(cat))
      .map((cat) => resolveLocalizedText(cat.title, locale).value);
  }, [locale]);

  const searchResults = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return null;

    const matchedCategories = PHASE2_LIBRARY_CATEGORIES.filter((cat) => {
      const localTitle = resolveLocalizedText(cat.title, locale).value.toLowerCase();
      const localDesc = resolveLocalizedText(cat.description, locale).value.toLowerCase();
      const enTitle = cat.title.en.toLowerCase();
      const enDesc = cat.description.en.toLowerCase();
      return (
        localTitle.includes(term) ||
        localDesc.includes(term) ||
        enTitle.includes(term) ||
        enDesc.includes(term)
      );
    });

    const matchedSubcategories: Array<{
      category: (typeof PHASE2_LIBRARY_CATEGORIES)[number];
      subcategory: (typeof PHASE2_LIBRARY_CATEGORIES)[number]['subcategories'][number];
    }> = [];

    for (const cat of PHASE2_LIBRARY_CATEGORIES) {
      for (const sub of cat.subcategories) {
        const localTitle = resolveLocalizedText(sub.title, locale).value.toLowerCase();
        const localDesc = resolveLocalizedText(sub.description, locale).value.toLowerCase();
        const enTitle = sub.title.en.toLowerCase();
        const enDesc = sub.description.en.toLowerCase();
        if (
          localTitle.includes(term) ||
          localDesc.includes(term) ||
          enTitle.includes(term) ||
          enDesc.includes(term)
        ) {
          matchedSubcategories.push({ category: cat, subcategory: sub });
        }
      }
    }

    const matchedContent = LIBRARY_CONTENT_ITEMS.filter((item) => {
      const localTitle = resolveLocalizedText(item.title, locale).value.toLowerCase();
      const enTitle = item.title.en.toLowerCase();
      return localTitle.includes(term) || enTitle.includes(term);
    });

    return {
      categories: matchedCategories,
      subcategories: matchedSubcategories,
      contentItems: matchedContent,
    };
  }, [query, locale]);

  const filteredCategories = useMemo(() => {
    if (activeGroup === 'all') return PHASE2_LIBRARY_CATEGORIES;
    return PHASE2_LIBRARY_CATEGORIES.filter((cat) => cat.group === activeGroup);
  }, [activeGroup]);

  const resolvedRecent = useMemo(() => {
    return recentItems
      .map((entry) => {
        if (entry.kind === 'subcategory' && entry.subcategorySlug) {
          const found = findSubcategoryBySlug(entry.categorySlug, entry.subcategorySlug);
          if (!found) return null;
          return {
            key: `sub-${entry.categorySlug}-${entry.subcategorySlug}`,
            title: resolveLocalizedText(found.subcategory.title, locale).value,
            parentTitle: resolveLocalizedText(found.category.title, locale).value,
            onClick: () => onSelectSubcategory(entry.categorySlug, entry.subcategorySlug!),
          };
        }
        const cat = findCategoryBySlug(entry.categorySlug);
        if (!cat) return null;
        return {
          key: `cat-${entry.categorySlug}`,
          title: resolveLocalizedText(cat.title, locale).value,
          parentTitle: t.libraryPage.categoryGroupLabel,
          onClick: () => onSelectCategory(entry.categorySlug),
        };
      })
      .filter((item): item is NonNullable<typeof item> => Boolean(item));
  }, [recentItems, locale, t, onSelectCategory, onSelectSubcategory]);

  const filterTabs: Array<{ id: FilterOption; label: string }> = [
    { id: 'all', label: t.libraryPage.filterTabs.all },
    { id: 'scripture', label: t.libraryPage.filterTabs.scripture },
    { id: 'practice', label: t.libraryPage.filterTabs.practice },
    { id: 'history', label: t.libraryPage.filterTabs.history },
    { id: 'collections_study', label: t.libraryPage.filterTabs.collectionsStudy },
  ];

  return (
    <div className="w-full">
      {/* Library introduction & prominent search */}
      <section className="border-b border-[var(--border-subtle)] geometric-lattice-bg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-8">
          <Breadcrumb
            items={[
              { label: t.libraryPage.breadcrumbHome, onClick: onNavigateHome },
              { label: t.libraryPage.breadcrumbLibrary },
            ]}
          />

          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-medium tracking-wide text-[var(--accent-primary)]">
              {t.libraryPage.kicker}
            </p>
            <h1 className="font-serif text-[clamp(2.35rem,4.5vw,3.6rem)] font-medium leading-[1.1] text-[var(--text-primary)] text-balance">
              {t.libraryPage.title}
            </h1>
            <p className="text-[15px] sm:text-base leading-relaxed text-[var(--text-secondary)]">
              {t.libraryPage.intro}
            </p>
            <p className="text-xs text-[var(--text-muted)]">
              {t.libraryPage.publishedBadgeNote}
              <span aria-hidden="true" className="mx-2 text-[#C6A45B]">
                ·
              </span>
              {t.libraryPage.methodologyNotice}
            </p>
          </div>

          <div className="max-w-3xl pt-1">
            <LibrarySearchBar
              query={query}
              onChange={setQuery}
              onClear={() => setQuery('')}
              suggestions={suggestions}
              onSelectSuggestion={(term) => setQuery(term)}
            />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-14 sm:py-20 space-y-16">
        {searchResults ? (
          <LibrarySearchResults
            query={query.trim()}
            categories={searchResults.categories}
            subcategories={searchResults.subcategories}
            contentItems={searchResults.contentItems}
            onClear={() => setQuery('')}
            onSelectCategory={onSelectCategory}
            onSelectSubcategory={onSelectSubcategory}
          />
        ) : (
          <>
            {/* Recently viewed (local only, shown only when user has visited items) */}
            {resolvedRecent.length > 0 && (
              <section aria-labelledby="recent-heading" className="space-y-4">
                <div className="flex items-baseline justify-between gap-4">
                  <h2
                    id="recent-heading"
                    className="font-serif text-2xl font-medium text-[var(--text-primary)]"
                  >
                    {t.libraryPage.recentHeading}
                  </h2>
                  <button
                    type="button"
                    onClick={onClearRecent}
                    className="text-xs text-[var(--text-muted)] hover:text-[#092D24] dark:hover:text-[#F5F0E5] transition-colors"
                  >
                    {t.libraryPage.recentClear}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {resolvedRecent.map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      onClick={item.onClick}
                      className="group flex items-start justify-between gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 text-start hover:border-[#C6A45B]/70 transition-colors"
                    >
                      <div className="min-w-0 space-y-0.5">
                        <p className="text-xs text-[var(--text-muted)] truncate">
                          {item.parentTitle}
                        </p>
                        <p className="font-serif text-lg font-medium text-[var(--text-primary)] group-hover:text-[#174B3B] dark:group-hover:text-[#C6A45B] truncate">
                          {item.title}
                        </p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] shrink-0 mt-1 rtl:-scale-x-100" />
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Category filter tabs + 12 main category grid */}
            <section aria-labelledby="categories-grid-heading" className="space-y-8">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
                <h2
                  id="categories-grid-heading"
                  className="font-serif text-3xl font-medium text-[var(--text-primary)]"
                >
                  {t.libraryPage.categoryGroupLabel}
                </h2>

                <div
                  role="tablist"
                  aria-label="Filter library category groups"
                  className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-[#EDE6D6]/80 dark:bg-[#0B2D24] p-1 border border-[var(--border-subtle)] self-start lg:self-end"
                >
                  {filterTabs.map((tab) => {
                    const active = activeGroup === tab.id;
                    return (
                      <button
                        key={tab.id}
                        role="tab"
                        type="button"
                        aria-selected={active}
                        onClick={() => setActiveGroup(tab.id)}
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
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredCategories.map((category) => (
                  <CategoryCard
                    key={category.slug}
                    category={category}
                    onSelect={onSelectCategory}
                  />
                ))}
              </div>
            </section>

            <GeometricDivider />

            {/* Featured Collections shelf */}
            <section aria-labelledby="featured-library-heading" className="space-y-6">
              <div className="max-w-2xl space-y-2">
                <h2
                  id="featured-library-heading"
                  className="font-serif text-3xl font-medium text-[var(--text-primary)]"
                >
                  {t.libraryPage.featuredHeading}
                </h2>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {t.libraryPage.featuredIntro}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {FEATURED_COLLECTION_LINKS.map((link) => {
                  const resolved = link.subcategorySlug
                    ? findSubcategoryBySlug(link.categorySlug, link.subcategorySlug)
                    : null;
                  const cat = findCategoryBySlug(link.categorySlug);
                  if (!cat) return null;

                  const title = resolved
                    ? resolveLocalizedText(resolved.subcategory.title, locale).value
                    : resolveLocalizedText(cat.title, locale).value;
                  const desc = resolved
                    ? resolveLocalizedText(resolved.subcategory.description, locale).value
                    : resolveLocalizedText(cat.description, locale).value;

                  return (
                    <button
                      key={`${link.categorySlug}-${link.subcategorySlug ?? 'root'}`}
                      type="button"
                      onClick={() =>
                        link.subcategorySlug
                          ? onSelectSubcategory(link.categorySlug, link.subcategorySlug)
                          : onSelectCategory(link.categorySlug)
                      }
                      className="group flex flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 text-start hover:border-[#C6A45B]/80 transition-colors"
                    >
                      <div className="space-y-2">
                        <span className="text-xs font-medium tabular-nums text-[var(--accent-primary)]">
                          {link.index}
                        </span>
                        <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)] group-hover:text-[#174B3B] dark:group-hover:text-[#C6A45B] transition-colors">
                          {title}
                        </h3>
                        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                          {desc}
                        </p>
                      </div>
                      <div className="mt-5 flex justify-end">
                        <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[#174B3B] dark:group-hover:text-[#C6A45B] rtl:-scale-x-100" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
