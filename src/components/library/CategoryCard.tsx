import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { resolveLocalizedText } from '../../data/librarySchema';
import type { LibraryCategory } from '../../types/library';
import { ContentStatusLabel } from './ContentStatusLabel';
import { LibraryIcon } from './LibraryIcon';

interface CategoryCardProps {
  category: LibraryCategory;
  onSelect: (slug: string) => void;
}

export function CategoryCard({ category, onSelect }: CategoryCardProps) {
  const { locale, t } = useLanguage();
  const title = resolveLocalizedText(category.title, locale);
  const desc = resolveLocalizedText(category.description, locale);
  const subCount = category.subcategories.length;

  const subLabel =
    subCount === 0
      ? t.libraryPage.overviewOnlyLabel
      : subCount === 1
        ? `1 ${t.libraryPage.singleSubcategorySuffix}`
        : `${subCount} ${t.libraryPage.subcategoriesCountSuffix}`;

  return (
    <a
      href={`#/library/${category.slug}`}
      onClick={(e) => {
        e.preventDefault();
        onSelect(category.slug);
      }}
      className="group flex h-full flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-colors hover:border-[#C6A45B]/80 dark:hover:border-[#C6A45B]/70 focus-visible:outline-2"
    >
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#174B3B]/8 dark:bg-[#C6A45B]/12 text-[var(--accent-primary)] shrink-0">
            <LibraryIcon icon={category.icon} className="w-5 h-5" />
          </div>
          <span className="text-xs font-medium tabular-nums text-[var(--text-muted)]">
            {category.index}
          </span>
        </div>

        <div className="space-y-2">
          <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)] group-hover:text-[#174B3B] dark:group-hover:text-[#C6A45B] transition-colors leading-snug">
            {title.value}
          </h3>
          {(title.isFallback || desc.isFallback) && (
            <p className="text-xs text-[var(--accent-primary)]">
              {t.libraryPage.translationPendingNote}
            </p>
          )}
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {desc.value}
          </p>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[var(--text-muted)]">
          <span className="tabular-nums">{subLabel}</span>
          <span aria-hidden="true" className="text-[#C6A45B]">
            ·
          </span>
          <ContentStatusLabel status={category.status} />
        </div>
        <ArrowUpRight
          className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[#174B3B] dark:group-hover:text-[#C6A45B] shrink-0 rtl:-scale-x-100 transition-colors"
          aria-hidden="true"
        />
      </div>
    </a>
  );
}
