import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Bookmark,
  BookmarkCheck,
  Check,
  Copy,
  Search,
  Share2,
  Volume2,
  X,
} from 'lucide-react';
import { Breadcrumb } from '../components/library/Breadcrumb';
import { EmptyState } from '../components/library/EmptyState';
import { QuranStatusLabel } from '../components/quran/QuranStatusLabel';
import { useLanguage } from '../context/LanguageContext';
import { DUA_CATEGORIES, VERIFIED_DUA_ENTRIES, findDuaCategory } from '../data/duasCatalog';
import { resolveLocalizedText } from '../data/librarySchema';

interface DuasPageProps {
  selectedCategorySlug?: string;
  bookmarks: string[];
  recentSlugs: string[];
  onToggleBookmark: (slug: string) => void;
  onRecordView: (slug: string) => void;
  onNavigate: (path: string) => void;
}

export function DuasPage({
  selectedCategorySlug,
  bookmarks,
  recentSlugs,
  onToggleBookmark,
  onRecordView,
  onNavigate,
}: DuasPageProps) {
  const { locale, t } = useLanguage();
  const [query, setQuery] = useState('');
  const [copiedKey, setCopiedKey] = useState<'arabic' | 'translit' | 'share' | null>(null);

  const selectedCategory = selectedCategorySlug
    ? findDuaCategory(selectedCategorySlug)
    : undefined;
  const resolvedDuaSlug = selectedCategory?.slug;

  useEffect(() => {
    if (resolvedDuaSlug) {
      onRecordView(resolvedDuaSlug);
    }
  }, [resolvedDuaSlug, onRecordView]);

  const filteredCategories = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return DUA_CATEGORIES;
    return DUA_CATEGORIES.filter((cat) => {
      const localTitle = resolveLocalizedText(cat.title, locale).value.toLowerCase();
      const localDesc = resolveLocalizedText(cat.description, locale).value.toLowerCase();
      return (
        localTitle.includes(term) ||
        localDesc.includes(term) ||
        cat.title.en.toLowerCase().includes(term)
      );
    });
  }, [query, locale]);

  const copyNotice = async (text: string, key: 'arabic' | 'translit' | 'share') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setCopiedKey(null);
    }
  };

  if (selectedCategorySlug && !selectedCategory) {
    return (
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10 py-20">
        <EmptyState
          title="Dua category not found"
          description="The requested category does not match the Duas and Adhkar directory."
          action={
            <button
              type="button"
              onClick={() => onNavigate('#/duas')}
              className="rounded-md bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-medium text-[var(--accent-text)]"
            >
              Back to Duas & Adhkar
            </button>
          }
        />
      </div>
    );
  }

  // Reusable Dua detail view template for a selected category
  if (selectedCategory) {
    const catTitle = resolveLocalizedText(selectedCategory.title, locale).value;
    const catDesc = resolveLocalizedText(selectedCategory.description, locale).value;
    const isSaved = bookmarks.includes(selectedCategory.slug);
    const verifiedEntries = VERIFIED_DUA_ENTRIES.filter(
      (e) => e.categorySlug === selectedCategory.slug && e.status === 'verified',
    );
    const shareUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}${window.location.pathname}#/duas/${selectedCategory.slug}`
        : `#/duas/${selectedCategory.slug}`;

    return (
      <div className="w-full">
        <section className="border-b border-[var(--border-subtle)] geometric-lattice-bg">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-6">
            <Breadcrumb
              items={[
                { label: t.libraryPage.breadcrumbHome, onClick: () => onNavigate('#/') },
                { label: 'Duas & Adhkar', onClick: () => onNavigate('#/duas') },
                { label: catTitle },
              ]}
            />

            <div className="space-y-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--text-muted)]">
                <span className="tabular-nums font-medium">{selectedCategory.index}</span>
                <span aria-hidden="true" className="text-[#C6A45B]">·</span>
                <QuranStatusLabel status={selectedCategory.status} />
              </div>
              <h1 className="font-serif text-[clamp(2.2rem,4vw,3.3rem)] font-medium text-[var(--text-primary)]">
                {catTitle}
              </h1>
              <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                {catDesc}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onToggleBookmark(selectedCategory.slug)}
                aria-pressed={isSaved}
                className={`inline-flex items-center gap-1.5 rounded-md border px-3.5 py-2 text-xs font-medium transition-colors ${
                  isSaved
                    ? 'border-[#C6A45B] bg-[#C6A45B]/15 text-[var(--accent-primary)]'
                    : 'border-[var(--border-strong)] text-[var(--text-primary)]'
                }`}
              >
                {isSaved ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                <span>{isSaved ? 'Bookmarked' : 'Bookmark category'}</span>
              </button>

              <button
                type="button"
                onClick={() => copyNotice(`${catTitle} — ${shareUrl}`, 'share')}
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)]"
              >
                {copiedKey === 'share' ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
                <span>{copiedKey === 'share' ? 'Link copied' : 'Share'}</span>
              </button>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-8">
          {verifiedEntries.length === 0 ? (
            <article className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
                <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
                  Dua Reading Structure (Placeholder)
                </h2>
                <QuranStatusLabel status="not_yet_added" />
              </div>

              {/* Visually distinct Arabic slot */}
              <div
                dir="rtl"
                lang="ar"
                className="rounded-md border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface-muted)]/70 p-5 space-y-2"
              >
                <div className="flex items-center justify-between gap-3" dir="ltr">
                  <span className="text-xs font-medium text-[var(--text-muted)]">
                    Arabic Text (full harakat · RTL)
                  </span>
                  <button
                    type="button"
                    disabled
                    title="Available once verified Arabic text is added"
                    className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)] opacity-50 cursor-not-allowed"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Arabic</span>
                  </button>
                </div>
                <p className="text-xs text-[var(--text-secondary)] text-start" dir="auto">
                  No fabricated Arabic supplication is displayed. Verified Arabic text with harakat will appear here after review.
                </p>
              </div>

              {/* Visually distinct Transliteration & Pronunciation slot */}
              <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]/40 p-5 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-medium text-[var(--accent-primary)]">
                    Easy Roman Transliteration & Detailed Pronunciation
                  </span>
                  <button
                    type="button"
                    disabled
                    title="Available once teacher-verified transliteration is added"
                    className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)] opacity-50 cursor-not-allowed"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy transliteration</span>
                  </button>
                </div>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  Transliterations are never generated automatically. Both easy reading and detailed pronunciation require review by a qualified Arabic teacher against the original Arabic.
                </p>
              </div>

              {/* Distinct meanings table for all 4 languages */}
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 text-sm">
                {[
                  { label: 'English meaning', dir: 'ltr' as const },
                  { label: 'Roman Urdu meaning', dir: 'ltr' as const },
                  { label: 'Urdu meaning (RTL)', dir: 'rtl' as const },
                  { label: 'Hindi meaning', dir: 'ltr' as const },
                ].map((slot) => (
                  <div
                    key={slot.label}
                    dir={slot.dir}
                    className="rounded-md border border-[var(--border-subtle)] p-4 space-y-1"
                  >
                    <dt className="text-xs font-medium text-[var(--text-primary)]" dir="ltr">
                      {slot.label}
                    </dt>
                    <dd className="text-xs text-[var(--text-muted)]" dir="ltr">
                      Not yet added — awaiting verified translation and attribution.
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Context, Source, and Audio */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-[var(--border-subtle)] pt-5 text-xs text-[var(--text-secondary)]">
                <div className="space-y-1">
                  <h3 className="font-semibold text-[var(--text-primary)]">
                    Context, Explanation & Source Reference
                  </h3>
                  <p>
                    No invented occasions, reward claims, or guaranteed-acceptance statements are permitted. Traceable references will accompany every approved record.
                  </p>
                </div>
                <div className="space-y-1 flex items-start gap-2.5">
                  <Volume2 className="w-4 h-4 text-[var(--text-muted)] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-semibold text-[var(--text-primary)]">
                      Audio Recitation — Not Yet Connected
                    </h3>
                    <p>
                      No imitation audio is included. Play/pause controls activate once verified recordings with source attribution are connected.
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ) : null}

          <button
            type="button"
            onClick={() => onNavigate('#/duas')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-primary)] hover:underline"
          >
            <ArrowLeft className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
            <span>All 15 Dua categories</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <section className="border-b border-[var(--border-subtle)] geometric-lattice-bg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-6">
          <Breadcrumb
            items={[
              { label: t.libraryPage.breadcrumbHome, onClick: () => onNavigate('#/') },
              { label: t.libraryPage.breadcrumbLibrary, onClick: () => onNavigate('#/library') },
              { label: 'Duas & Adhkar' },
            ]}
          />

          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-medium tracking-wide text-[var(--accent-primary)]">
              Phase 4 · Duas & Adhkar
            </p>
            <h1 className="font-serif text-[clamp(2.3rem,4.2vw,3.5rem)] font-medium text-[var(--text-primary)]">
              Duas & Adhkar Library
            </h1>
            <p className="text-[15px] sm:text-base leading-relaxed text-[var(--text-secondary)]">
              Fifteen structured categories prepared for authenticated supplications and remembrances. No Arabic duas, transliterations, virtues, or source references are invented prior to review.
            </p>
          </div>

          <div className="max-w-2xl">
            <div className="flex items-center gap-3 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-3">
              <Search className="w-5 h-5 text-[var(--text-muted)] shrink-0" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Dua & Adhkar categories…"
                aria-label="Search Dua and Adhkar categories"
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="text-xs text-[var(--text-muted)] hover:text-[#092D24] dark:hover:text-[#F5F0E5]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <p className="mt-2 text-xs text-[var(--text-muted)]">
              Search covers the 15 category titles and descriptions. Verified supplication entries have not yet been added.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-12">
        {recentSlugs.length > 0 && !query && (
          <section className="space-y-3">
            <h2 className="font-serif text-xl font-medium text-[var(--text-primary)]">
              Recently viewed Dua sections
            </h2>
            <div className="flex flex-wrap gap-3">
              {recentSlugs.map((slug) => {
                const cat = findDuaCategory(slug);
                if (!cat) return null;
                return (
                  <button
                    key={slug}
                    type="button"
                    onClick={() => onNavigate(`#/duas/${slug}`)}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[#C6A45B]"
                  >
                    {resolveLocalizedText(cat.title, locale).value}
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {filteredCategories.length === 0 ? (
          <EmptyState
            title="No matching Dua categories"
            description="No category matched your search query. Verified supplications are awaiting review."
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredCategories.map((cat) => {
              const title = resolveLocalizedText(cat.title, locale).value;
              const desc = resolveLocalizedText(cat.description, locale).value;
              const saved = bookmarks.includes(cat.slug);
              return (
                <a
                  key={cat.slug}
                  href={`#/duas/${cat.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`#/duas/${cat.slug}`);
                  }}
                  className="group flex h-full flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-colors hover:border-[#C6A45B]/80"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                      <span className="tabular-nums font-medium">{cat.index}</span>
                      <QuranStatusLabel status={cat.status} />
                    </div>
                    <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)] group-hover:text-[#174B3B] dark:group-hover:text-[#C6A45B]">
                      {title}
                    </h2>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {desc}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs text-[var(--text-muted)]">
                    <span>{saved ? 'Bookmarked' : 'Open section'}</span>
                    <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
                  </div>
                </a>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
