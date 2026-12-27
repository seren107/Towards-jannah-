import { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Breadcrumb } from '../components/library/Breadcrumb';
import { ContentList } from '../components/library/ContentList';
import { ContentStatusLabel } from '../components/library/ContentStatusLabel';
import { EmptyState } from '../components/library/EmptyState';
import { LibraryIcon } from '../components/library/LibraryIcon';
import { SubcategoryCard } from '../components/library/SubcategoryCard';
import { useLanguage } from '../context/LanguageContext';
import {
  PHASE2_LIBRARY_CATEGORIES,
  findCategoryBySlug,
  getPublishedContentFor,
  resolveLocalizedText,
} from '../data/librarySchema';

interface LibraryCategoryPageProps {
  categorySlug: string;
  onRecordView: (entry: { kind: 'category'; categorySlug: string }) => void;
  onNavigateHome: () => void;
  onNavigateLibrary: () => void;
  onSelectCategory: (slug: string) => void;
  onSelectSubcategory: (categorySlug: string, subcategorySlug: string) => void;
  onNavigate: (path: string) => void;
}

export function LibraryCategoryPage({
  categorySlug,
  onRecordView,
  onNavigateHome,
  onNavigateLibrary,
  onSelectCategory,
  onSelectSubcategory,
  onNavigate,
}: LibraryCategoryPageProps) {
  const { locale, t } = useLanguage();
  const category = findCategoryBySlug(categorySlug);
  const resolvedCategorySlug = category?.slug;

  useEffect(() => {
    if (resolvedCategorySlug) {
      onRecordView({ kind: 'category', categorySlug: resolvedCategorySlug });
    }
  }, [resolvedCategorySlug, onRecordView]);

  if (!category) {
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

  const title = resolveLocalizedText(category.title, locale);
  const desc = resolveLocalizedText(category.description, locale);
  const overview = resolveLocalizedText(category.overview, locale);
  const items = getPublishedContentFor(category.slug);
  const otherCategories = PHASE2_LIBRARY_CATEGORIES.filter((c) => c.slug !== category.slug).slice(
    0,
    4,
  );

  return (
    <div className="w-full">
      <section className="border-b border-[var(--border-subtle)] geometric-lattice-bg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-6">
          <Breadcrumb
            items={[
              { label: t.libraryPage.breadcrumbHome, onClick: onNavigateHome },
              { label: t.libraryPage.breadcrumbLibrary, onClick: onNavigateLibrary },
              { label: title.value },
            ]}
          />

          <div className="flex flex-col sm:flex-row sm:items-start gap-5 pt-1">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-[#174B3B]/10 dark:bg-[#C6A45B]/15 text-[var(--accent-primary)] shrink-0">
              <LibraryIcon icon={category.icon} className="w-6 h-6" />
            </div>

            <div className="space-y-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--text-muted)]">
                <span className="tabular-nums font-medium">{category.index}</span>
                <span aria-hidden="true" className="text-[#C6A45B]">
                  ·
                </span>
                <ContentStatusLabel status={category.status} />
              </div>

              <h1 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-medium leading-[1.1] text-[var(--text-primary)]">
                {title.value}
              </h1>

              {(title.isFallback || desc.isFallback || overview.isFallback) && (
                <p className="text-xs text-[var(--accent-primary)]">
                  {t.libraryPage.translationPendingNote}
                </p>
              )}

              <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                {desc.value}
              </p>
              <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                {overview.value}
              </p>

              {(category.slug === 'quran' ||
                category.slug === 'tafseer' ||
                category.slug === 'duas-adhkar' ||
                category.slug === 'hadith' ||
                category.slug === 'sunnah' ||
                category.slug === 'salah-worship' ||
                category.slug === 'learning-centre') && (
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  {category.slug === 'quran' && (
                    <>
                      <button
                        type="button"
                        onClick={() => onNavigate('#/quran')}
                        className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-xs sm:text-sm font-medium text-[var(--accent-text)] hover:bg-[#092D24] dark:hover:bg-[#d8ba78] transition-colors"
                      >
                        <span>{t.quranSection.openQuranHub}</span>
                        <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('#/quran/learn')}
                        className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] px-4 py-2 text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:bg-[#092D24]/5 dark:hover:bg-[#F5F0E5]/8 transition-colors"
                      >
                        <span>{t.quranSection.openLearningHub}</span>
                      </button>
                    </>
                  )}
                  {category.slug === 'tafseer' && (
                    <button
                      type="button"
                      onClick={() => onNavigate('#/quran/tafseer')}
                      className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-xs sm:text-sm font-medium text-[var(--accent-text)] hover:bg-[#092D24] dark:hover:bg-[#d8ba78] transition-colors"
                    >
                      <span>{t.quranSection.openTafseerHub}</span>
                      <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
                    </button>
                  )}
                  {category.slug === 'duas-adhkar' && (
                    <button
                      type="button"
                      onClick={() => onNavigate('#/duas')}
                      className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-xs sm:text-sm font-medium text-[var(--accent-text)] hover:bg-[#092D24] dark:hover:bg-[#d8ba78] transition-colors"
                    >
                      <span>Open Duas & Adhkar Library</span>
                      <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
                    </button>
                  )}
                  {category.slug === 'hadith' && (
                    <button
                      type="button"
                      onClick={() => onNavigate('#/hadith')}
                      className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-xs sm:text-sm font-medium text-[var(--accent-text)] hover:bg-[#092D24] dark:hover:bg-[#d8ba78] transition-colors"
                    >
                      <span>Open Hadith Archive</span>
                      <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
                    </button>
                  )}
                  {category.slug === 'sunnah' && (
                    <button
                      type="button"
                      onClick={() => onNavigate('#/sunnah')}
                      className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-xs sm:text-sm font-medium text-[var(--accent-text)] hover:bg-[#092D24] dark:hover:bg-[#d8ba78] transition-colors"
                    >
                      <span>Open Sunnah Guide</span>
                      <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
                    </button>
                  )}
                  {category.slug === 'salah-worship' && (
                    <button
                      type="button"
                      onClick={() => onNavigate('#/worship')}
                      className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-xs sm:text-sm font-medium text-[var(--accent-text)] hover:bg-[#092D24] dark:hover:bg-[#d8ba78] transition-colors"
                    >
                      <span>Open Salah, Wudu & Ghusl Hub</span>
                      <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
                    </button>
                  )}
                  {category.slug === 'learning-centre' && (
                    <button
                      type="button"
                      onClick={() => onNavigate('#/learning')}
                      className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-xs sm:text-sm font-medium text-[var(--accent-text)] hover:bg-[#092D24] dark:hover:bg-[#d8ba78] transition-colors"
                    >
                      <span>Open Islamic Learning Centre</span>
                      <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-14 sm:py-16 space-y-14">
        {category.subcategories.length > 0 && (
          <section aria-labelledby="subcategories-heading" className="space-y-6">
            <h2
              id="subcategories-heading"
              className="font-serif text-3xl font-medium text-[var(--text-primary)]"
            >
              {t.libraryPage.subcategoriesHeading}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {category.subcategories.map((sub, idx) => (
                <SubcategoryCard
                  key={sub.slug}
                  subcategory={sub}
                  index={String(idx + 1).padStart(2, '0')}
                  onSelect={onSelectSubcategory}
                />
              ))}
            </div>
          </section>
        )}

        <section aria-labelledby="category-content-heading" className="space-y-6">
          <h2
            id="category-content-heading"
            className="font-serif text-3xl font-medium text-[var(--text-primary)]"
          >
            {t.libraryPage.contentListHeading}
          </h2>
          <ContentList
            items={items}
            requiresArabic={category.requiresArabic}
            requiresTransliteration={category.requiresTransliteration}
          />
        </section>

        <section
          aria-labelledby="other-categories-heading"
          className="border-t border-[var(--border-subtle)] pt-12 space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2
              id="other-categories-heading"
              className="font-serif text-2xl font-medium text-[var(--text-primary)]"
            >
              {t.libraryPage.otherCategoriesHeading}
            </h2>
            <button
              type="button"
              onClick={onNavigateLibrary}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-primary)] hover:underline"
            >
              <ArrowLeft className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
              <span>{t.libraryPage.backToLibrary}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {otherCategories.map((other) => (
              <button
                key={other.slug}
                type="button"
                onClick={() => onSelectCategory(other.slug)}
                className="group flex items-center justify-between gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-4 text-start hover:border-[#C6A45B]/70 transition-colors"
              >
                <span className="font-serif text-lg font-medium text-[var(--text-primary)] group-hover:text-[#174B3B] dark:group-hover:text-[#C6A45B] truncate">
                  {resolveLocalizedText(other.title, locale).value}
                </span>
                <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] shrink-0 rtl:-scale-x-100" />
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
