import { useMemo, useState } from 'react';
import { BookOpen, Info, Search, X } from 'lucide-react';
import { Breadcrumb } from '../components/library/Breadcrumb';
import { EmptyState } from '../components/library/EmptyState';
import { QuranStatusLabel } from '../components/quran/QuranStatusLabel';
import { useLanguage } from '../context/LanguageContext';
import {
  DAILY_HADITH_APPROVED,
  HADITH_COLLECTION_SLOTS,
  HADITH_ENTRIES,
  HADITH_LEARNING_MODULES,
  HADITH_TOPIC_SLOTS,
} from '../data/hadithSunnahCatalog';
import { resolveLocalizedText } from '../data/librarySchema';

interface HadithPageProps {
  onNavigate: (path: string) => void;
}

export function HadithPage({ onNavigate }: HadithPageProps) {
  const { locale, t } = useLanguage();
  const [query, setQuery] = useState('');
  const [collectionFilter, setCollectionFilter] = useState('all');
  const [topicFilter, setTopicFilter] = useState('all');
  const [numberFilter, setNumberFilter] = useState('');
  const [gradingFilter, setGradingFilter] = useState('all');

  const publishedEntries = useMemo(
    () => HADITH_ENTRIES.filter((item) => item.status === 'verified'),
    [],
  );

  const filteredTopics = useMemo(() => {
    const term = query.trim().toLowerCase();
    return HADITH_TOPIC_SLOTS.filter((topic) => {
      if (topicFilter !== 'all' && topic.slug !== topicFilter) return false;
      if (!term) return true;
      const localTitle = resolveLocalizedText(topic.title, locale).value.toLowerCase();
      const localDesc = resolveLocalizedText(topic.description, locale).value.toLowerCase();
      return (
        localTitle.includes(term) ||
        localDesc.includes(term) ||
        topic.title.en.toLowerCase().includes(term)
      );
    });
  }, [query, topicFilter, locale]);

  const filteredCollections = useMemo(() => {
    const term = query.trim().toLowerCase();
    return HADITH_COLLECTION_SLOTS.filter((col) => {
      if (collectionFilter !== 'all' && col.slug !== collectionFilter) return false;
      if (!term) return true;
      const localTitle = resolveLocalizedText(col.title, locale).value.toLowerCase();
      const localDesc = resolveLocalizedText(col.description, locale).value.toLowerCase();
      return (
        localTitle.includes(term) ||
        localDesc.includes(term) ||
        col.title.en.toLowerCase().includes(term)
      );
    });
  }, [query, collectionFilter, locale]);

  const hasActiveFilters =
    Boolean(query.trim()) ||
    collectionFilter !== 'all' ||
    topicFilter !== 'all' ||
    Boolean(numberFilter.trim()) ||
    gradingFilter !== 'all';

  const clearFilters = () => {
    setQuery('');
    setCollectionFilter('all');
    setTopicFilter('all');
    setNumberFilter('');
    setGradingFilter('all');
  };

  return (
    <div className="w-full">
      <section className="border-b border-[var(--border-subtle)] geometric-lattice-bg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-6">
          <Breadcrumb
            items={[
              { label: t.libraryPage.breadcrumbHome, onClick: () => onNavigate('#/') },
              { label: t.libraryPage.breadcrumbLibrary, onClick: () => onNavigate('#/library') },
              { label: 'Hadith' },
            ]}
          />

          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold tracking-wide text-[#243B52] dark:text-[#9FC0DF]">
              Phase 5 · Hadith Library
            </p>
            <h1 className="font-serif text-[clamp(2.3rem,4.2vw,3.5rem)] font-medium text-[var(--text-primary)]">
              Hadith Archive & Study Framework
            </h1>
            <p className="text-[15px] sm:text-base leading-relaxed text-[var(--text-secondary)]">
              Structured collections, topical index, Daily Hadith placeholder, and verification templates. No Hadith text, numbering, authenticity grading, or scholar attribution is published without review.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-16">
        {/* Daily Hadith placeholder */}
        <section
          aria-labelledby="daily-hadith-heading"
          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2
              id="daily-hadith-heading"
              className="font-serif text-2xl font-medium text-[var(--text-primary)]"
            >
              Daily Hadith
            </h2>
            <QuranStatusLabel status={DAILY_HADITH_APPROVED ? 'verified' : 'not_yet_added'} />
          </div>
          {!DAILY_HADITH_APPROVED ? (
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] max-w-3xl">
              No Daily Hadith is currently displayed. This space is reserved exclusively for a scholar-reviewed narration accompanied by its exact collection, edition numbering, grading source, and verified translation.
            </p>
          ) : null}
        </section>

        {/* Search and multi-filter bar */}
        <section aria-labelledby="hadith-search-heading" className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2
              id="hadith-search-heading"
              className="font-serif text-3xl font-medium text-[var(--text-primary)]"
            >
              Search & Filter Hadith
            </h2>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-xs font-medium text-[var(--accent-primary)] hover:underline"
              >
                Reset filters
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
            <div className="lg:col-span-2 flex items-center gap-2.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2.5">
              <Search className="w-4 h-4 text-[var(--text-muted)] shrink-0" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search keyword, topic, or collection…"
                aria-label="Search Hadith catalog"
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="text-[var(--text-muted)] hover:text-[#092D24] dark:hover:text-[#F5F0E5]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <select
              value={collectionFilter}
              onChange={(e) => setCollectionFilter(e.target.value)}
              aria-label="Filter by collection"
              className="rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2.5 text-sm text-[var(--text-primary)]"
            >
              <option value="all">All collections</option>
              {HADITH_COLLECTION_SLOTS.map((col) => (
                <option key={col.slug} value={col.slug}>
                  {resolveLocalizedText(col.title, locale).value}
                </option>
              ))}
            </select>

            <select
              value={topicFilter}
              onChange={(e) => setTopicFilter(e.target.value)}
              aria-label="Filter by topic"
              className="rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2.5 text-sm text-[var(--text-primary)]"
            >
              <option value="all">All topics</option>
              {HADITH_TOPIC_SLOTS.map((topic) => (
                <option key={topic.slug} value={topic.slug}>
                  {resolveLocalizedText(topic.title, locale).value}
                </option>
              ))}
            </select>

            <div className="flex gap-2">
              <input
                type="text"
                inputMode="numeric"
                value={numberFilter}
                onChange={(e) => setNumberFilter(e.target.value)}
                placeholder="No."
                aria-label="Filter by Hadith number"
                className="w-20 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
              />
              <select
                value={gradingFilter}
                onChange={(e) => setGradingFilter(e.target.value)}
                aria-label="Filter by grading attribution"
                className="flex-1 min-w-0 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2.5 text-sm text-[var(--text-primary)]"
              >
                <option value="all">Grading: Pending</option>
                <option value="attributed">Attributed only</option>
              </select>
            </div>
          </div>

          <p className="flex items-start gap-2 text-xs text-[var(--text-muted)]">
            <Info className="w-3.5 h-3.5 mt-0.5 shrink-0" aria-hidden="true" />
            <span>
              Filters currently apply to the structural collection and topic directories ({publishedEntries.length} verified Hadith entries published). Number and grading filters activate automatically when reviewed narrations are loaded.
            </span>
          </p>
        </section>

        {/* Collections */}
        <section aria-labelledby="hadith-collections-heading" className="space-y-6">
          <h2
            id="hadith-collections-heading"
            className="font-serif text-3xl font-medium text-[var(--text-primary)]"
          >
            Hadith Collections
          </h2>
          {filteredCollections.length === 0 ? (
            <EmptyState
              title="No matching collections"
              description="Try clearing your collection filter or keyword search."
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredCollections.map((col) => (
                <article
                  key={col.id}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                    <span className="tabular-nums font-medium">{col.index}</span>
                    <QuranStatusLabel status={col.status} />
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
                    {resolveLocalizedText(col.title, locale).value}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {resolveLocalizedText(col.description, locale).value}
                  </p>
                  <p className="pt-2 border-t border-[var(--border-subtle)] text-xs text-[var(--text-muted)]">
                    Grading authority attribution: {col.gradingAuthoritySlot ?? 'Pending confirmation'}
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Topics */}
        <section aria-labelledby="hadith-topics-heading" className="space-y-6">
          <h2
            id="hadith-topics-heading"
            className="font-serif text-3xl font-medium text-[var(--text-primary)]"
          >
            Topic-Wise Hadith Directory
          </h2>
          {filteredTopics.length === 0 ? (
            <EmptyState
              title="No matching topics"
              description="Try adjusting your search or resetting filters."
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredTopics.map((topic) => (
                <div
                  key={topic.id}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-2.5"
                >
                  <div className="flex justify-end">
                    <QuranStatusLabel status={topic.status} />
                  </div>
                  <h3 className="font-serif text-xl font-medium text-[var(--text-primary)]">
                    {resolveLocalizedText(topic.title, locale).value}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {resolveLocalizedText(topic.description, locale).value}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Reusable Hadith Detail Template */}
        <section
          aria-labelledby="hadith-template-heading"
          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
            <h2
              id="hadith-template-heading"
              className="font-serif text-2xl font-medium text-[var(--text-primary)]"
            >
              Hadith Detail View Structure (Template)
            </h2>
            <QuranStatusLabel status="not_yet_added" />
          </div>

          <div
            dir="rtl"
            lang="ar"
            className="rounded-md border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface-muted)]/70 p-5"
          >
            <p className="text-xs text-[var(--text-secondary)] text-start" dir="ltr">
              Arabic narration text (RTL) — awaiting verified source manuscript and proofreading.
            </p>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
            {[
              { label: 'Collection & Edition', value: 'Pending confirmation' },
              { label: 'Book / Chapter', value: 'Not yet added' },
              { label: 'Hadith Number (with edition)', value: 'Not yet added' },
              { label: 'Narrator Chain Summary', value: 'Not yet added' },
              { label: 'Grading & Scholar Attribution', value: 'Never displayed unattributed' },
              { label: 'Multilingual Meanings (EN / UR / Roman UR / HI)', value: 'Awaiting verified translation' },
            ].map((field) => (
              <div
                key={field.label}
                className="rounded-md border border-[var(--border-subtle)] p-4 space-y-1"
              >
                <dt className="font-semibold text-[var(--text-primary)]">{field.label}</dt>
                <dd className="text-[var(--text-muted)]">{field.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Hadith Learning */}
        <section aria-labelledby="hadith-learning-heading" className="space-y-6">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-[var(--accent-primary)]" aria-hidden="true" />
            <h2
              id="hadith-learning-heading"
              className="font-serif text-3xl font-medium text-[var(--text-primary)]"
            >
              Hadith Learning Foundations
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {HADITH_LEARNING_MODULES.map((mod) => (
              <article
                key={mod.id}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-2.5"
              >
                <h3 className="font-serif text-xl font-medium text-[var(--text-primary)]">
                  {mod.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {mod.summary}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
