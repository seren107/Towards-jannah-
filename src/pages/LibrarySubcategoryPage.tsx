import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Breadcrumb } from '../components/library/Breadcrumb';
import { ContentList } from '../components/library/ContentList';
import { ContentStatusLabel } from '../components/library/ContentStatusLabel';
import { EmptyState } from '../components/library/EmptyState';
import { useLanguage } from '../context/LanguageContext';
import {
  findSubcategoryBySlug,
  getPublishedContentFor,
  resolveLocalizedText,
} from '../data/librarySchema';

interface LibrarySubcategoryPageProps {
  categorySlug: string;
  subcategorySlug: string;
  onRecordView: (entry: {
    kind: 'subcategory';
    categorySlug: string;
    subcategorySlug: string;
  }) => void;
  onNavigateHome: () => void;
  onNavigateLibrary: () => void;
  onSelectCategory: (slug: string) => void;
}

export function LibrarySubcategoryPage({
  categorySlug,
  subcategorySlug,
  onRecordView,
  onNavigateHome,
  onNavigateLibrary,
  onSelectCategory,
}: LibrarySubcategoryPageProps) {
  const { locale, t } = useLanguage();
  const result = findSubcategoryBySlug(categorySlug, subcategorySlug);
  const resolvedCategorySlug = result?.category.slug;
  const resolvedSubcategorySlug = result?.subcategory.slug;

  useEffect(() => {
    if (resolvedCategorySlug && resolvedSubcategorySlug) {
      onRecordView({
        kind: 'subcategory',
        categorySlug: resolvedCategorySlug,
        subcategorySlug: resolvedSubcategorySlug,
      });
    }
  }, [resolvedCategorySlug, resolvedSubcategorySlug, onRecordView]);

  if (!result) {
    return (
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10 py-20">
        <EmptyState
          title={t.libraryPage.notFoundTitle}
          description={t.libraryPage.notFoundBody}
          action={
            <button
              type="button"
              onClick={onNavigateLibrary}
              className="rounded-md bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-medium text-[var(--accent-text)]"
            >
              {t.libraryPage.backToLibrary}
            </button>
          }
        />
      </div>
    );
  }

  const { category, subcategory } = result;
  const catTitle = resolveLocalizedText(category.title, locale);
  const subTitle = resolveLocalizedText(subcategory.title, locale);
  const subDesc = resolveLocalizedText(subcategory.description, locale);
  const items = getPublishedContentFor(category.slug, subcategory.slug);

  return (
    <div className="w-full">
      <section className="border-b border-[var(--border-subtle)] geometric-lattice-bg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-6">
          <Breadcrumb
            items={[
              { label: t.libraryPage.breadcrumbHome, onClick: onNavigateHome },
              { label: t.libraryPage.breadcrumbLibrary, onClick: onNavigateLibrary },
              { label: catTitle.value, onClick: () => onSelectCategory(category.slug) },
              { label: subTitle.value },
            ]}
          />

          <div className="max-w-3xl space-y-3 pt-1">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--text-muted)]">
              <span>{catTitle.value}</span>
              <span aria-hidden="true" className="text-[#C6A45B]">
                ·
              </span>
              <ContentStatusLabel status={subcategory.status} />
            </div>

            <h1 className="font-serif text-[clamp(2.1rem,4vw,3.3rem)] font-medium leading-[1.1] text-[var(--text-primary)]">
              {subTitle.value}
            </h1>

            {(subTitle.isFallback || subDesc.isFallback) && (
              <p className="text-xs text-[var(--accent-primary)]">
                {t.libraryPage.translationPendingNote}
              </p>
            )}

            <p className="text-base leading-relaxed text-[var(--text-secondary)]">
              {subDesc.value}
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-14 sm:py-16 space-y-10">
        <ContentList
          items={items}
          requiresArabic={subcategory.requiresArabic}
          requiresTransliteration={subcategory.requiresTransliteration}
        />

        <div className="border-t border-[var(--border-subtle)] pt-8 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onSelectCategory(category.slug)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-primary)] hover:underline"
          >
            <ArrowLeft className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
            <span>{catTitle.value}</span>
          </button>

          <button
            type="button"
            onClick={onNavigateLibrary}
            className="text-sm text-[var(--text-secondary)] hover:text-[#092D24] dark:hover:text-[#F5F0E5] transition-colors"
          >
            {t.libraryPage.backToLibrary}
          </button>
        </div>
      </div>
    </div>
  );
}
