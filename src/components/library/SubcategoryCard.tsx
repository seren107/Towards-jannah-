import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { resolveLocalizedText } from '../../data/librarySchema';
import type { LibrarySubcategory } from '../../types/library';
import { ContentStatusLabel } from './ContentStatusLabel';

interface SubcategoryCardProps {
  subcategory: LibrarySubcategory;
  index: string;
  onSelect: (categorySlug: string, subcategorySlug: string) => void;
}

export function SubcategoryCard({ subcategory, index, onSelect }: SubcategoryCardProps) {
  const { locale, t } = useLanguage();
  const title = resolveLocalizedText(subcategory.title, locale);
  const desc = resolveLocalizedText(subcategory.description, locale);

  return (
    <a
      href={`#/library/${subcategory.categorySlug}/${subcategory.slug}`}
      onClick={(e) => {
        e.preventDefault();
        onSelect(subcategory.categorySlug, subcategory.slug);
      }}
      className="group flex h-full flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-colors hover:border-[#C6A45B]/80 dark:hover:border-[#C6A45B]/70"
    >
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
          <span className="tabular-nums font-medium">{index}</span>
          <ContentStatusLabel status={subcategory.status} />
        </div>
        <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)] group-hover:text-[#174B3B] dark:group-hover:text-[#C6A45B] transition-colors">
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

      <div className="mt-5 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs text-[var(--text-muted)]">
        <span>{t.libraryPage.openSubcategoryAction}</span>
        <ArrowUpRight
          className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[#174B3B] dark:group-hover:text-[#C6A45B] rtl:-scale-x-100 transition-colors"
          aria-hidden="true"
        />
      </div>
    </a>
  );
}
