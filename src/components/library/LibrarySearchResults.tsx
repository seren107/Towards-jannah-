import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { resolveLocalizedText } from '../../data/librarySchema';
import type {
  LibraryCategory,
  LibraryContentItem,
  LibrarySubcategory,
} from '../../types/library';
import { ContentStatusLabel } from './ContentStatusLabel';
import { EmptyState } from './EmptyState';
import { LibraryIcon } from './LibraryIcon';

interface LibrarySearchResultsProps {
  query: string;
  categories: LibraryCategory[];
  subcategories: Array<{ category: LibraryCategory; subcategory: LibrarySubcategory }>;
  contentItems: LibraryContentItem[];
  onClear: () => void;
  onSelectCategory: (slug: string) => void;
  onSelectSubcategory: (categorySlug: string, subcategorySlug: string) => void;
}

export function LibrarySearchResults({
  query,
  categories,
  subcategories,
  contentItems,
  onClear,
  onSelectCategory,
  onSelectSubcategory,
}: LibrarySearchResultsProps) {
  const { locale, t } = useLanguage();
  const totalCount = categories.length + subcategories.length + contentItems.length;

  if (totalCount === 0) {
    return (
      <EmptyState
        title={t.libraryPage.noResultsTitle}
        description={t.libraryPage.noResultsBody}
        action={
          <button
            type="button"
            onClick={onClear}
            className="rounded-md border border-[var(--border-strong)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] hover:bg-[#092D24]/5 dark:hover:bg-[#F5F0E5]/8 transition-colors"
          >
            {t.libraryPage.clearSearch}
          </button>
        }
      />
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
          {t.libraryPage.resultsHeading}
        </h2>
        <p className="text-xs text-[var(--text-muted)] tabular-nums">
          {totalCount} {t.libraryPage.resultsCountLabel} · “{query}”
        </p>
      </div>

      {categories.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-xs font-semibold tracking-wide text-[var(--accent-primary)]">
            {t.libraryPage.categoryGroupLabel}
          </h3>
          <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {categories.map((cat) => {
              const title = resolveLocalizedText(cat.title, locale);
              const desc = resolveLocalizedText(cat.description, locale);
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => onSelectCategory(cat.slug)}
                  className="group flex w-full items-start justify-between gap-4 py-4 px-2 -mx-2 rounded-md text-start hover:bg-[#174B3B]/[0.03] dark:hover:bg-[#F5F0E5]/[0.03] transition-colors"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className="mt-0.5 text-[var(--accent-primary)] shrink-0">
                      <LibraryIcon icon={cat.icon} className="w-5 h-5" />
                    </div>
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="font-serif text-xl font-medium text-[var(--text-primary)] group-hover:text-[#174B3B] dark:group-hover:text-[#C6A45B]">
                          {title.value}
                        </span>
                        <ContentStatusLabel status={cat.status} />
                      </div>
                      <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                        {desc.value}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] shrink-0 mt-1 rtl:-scale-x-100" />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {subcategories.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-xs font-semibold tracking-wide text-[var(--accent-primary)]">
            {t.libraryPage.subcategoryGroupLabel}
          </h3>
          <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {subcategories.map(({ category, subcategory }) => {
              const catTitle = resolveLocalizedText(category.title, locale);
              const subTitle = resolveLocalizedText(subcategory.title, locale);
              const subDesc = resolveLocalizedText(subcategory.description, locale);
              return (
                <button
                  key={`${category.slug}-${subcategory.slug}`}
                  type="button"
                  onClick={() => onSelectSubcategory(category.slug, subcategory.slug)}
                  className="group flex w-full items-start justify-between gap-4 py-4 px-2 -mx-2 rounded-md text-start hover:bg-[#174B3B]/[0.03] dark:hover:bg-[#F5F0E5]/[0.03] transition-colors"
                >
                  <div className="space-y-1 min-w-0">
                    <p className="text-xs text-[var(--text-muted)]">{catTitle.value}</p>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="font-serif text-xl font-medium text-[var(--text-primary)] group-hover:text-[#174B3B] dark:group-hover:text-[#C6A45B]">
                        {subTitle.value}
                      </span>
                      <ContentStatusLabel status={subcategory.status} />
                    </div>
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                      {subDesc.value}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] shrink-0 mt-1 rtl:-scale-x-100" />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {contentItems.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-xs font-semibold tracking-wide text-[var(--accent-primary)]">
            {t.libraryPage.contentGroupLabel}
          </h3>
          <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {contentItems.map((item) => {
              const title = resolveLocalizedText(item.title, locale);
              return (
                <div key={item.id} className="py-4 flex items-center justify-between gap-3">
                  <span className="font-serif text-xl text-[var(--text-primary)]">
                    {title.value}
                  </span>
                  <ContentStatusLabel status={item.status} />
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
