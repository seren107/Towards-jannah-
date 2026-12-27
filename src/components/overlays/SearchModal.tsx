import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { DUA_CATEGORIES } from '../../data/duasCatalog';
import { SUNNAH_CATEGORIES } from '../../data/hadithSunnahCatalog';
import {
  LIBRARY_CONTENT_ITEMS,
  PHASE2_LIBRARY_CATEGORIES,
  resolveLocalizedText,
} from '../../data/librarySchema';
import { PROPHET_STORIES } from '../../data/prophetStories';
import {
  QURAN_SURAHS,
  getSurahByNumber,
  parseVerseReference,
} from '../../data/quranSurahs';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectCategory: (slug: string) => void;
  onSelectSubcategory: (categorySlug: string, subcategorySlug: string) => void;
  onOpenFullLibrary: () => void;
  onOpenSurah: (surahNumber: number, verseNumber?: number) => void;
  onOpenQuranHub: () => void;
  onNavigate: (path: string) => void;
}

interface SearchEntry {
  id: string;
  group: string;
  title: string;
  description: string;
  searchText: string;
  onSelect: () => void;
}

export function SearchModal({
  isOpen,
  onClose,
  onSelectCategory,
  onSelectSubcategory,
  onOpenFullLibrary,
  onOpenSurah,
  onOpenQuranHub,
  onNavigate,
}: SearchModalProps) {
  const { locale, uiT, t, dir } = useLanguage();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseRef.current();
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKey);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKey);
    };
  }, [isOpen]);

  const entries = useMemo<SearchEntry[]>(() => {
    const items: SearchEntry[] = [];

    for (const cat of PHASE2_LIBRARY_CATEGORIES) {
      const catTitle = resolveLocalizedText(cat.title, locale).value;
      const catDesc = resolveLocalizedText(cat.description, locale).value;
      items.push({
        id: `cat-${cat.slug}`,
        group: t.libraryPage.categoryGroupLabel,
        title: catTitle,
        description: catDesc,
        searchText: `${catTitle} ${catDesc} ${cat.title.en} ${cat.description.en}`.toLowerCase(),
        onSelect: () => onSelectCategory(cat.slug),
      });

      for (const sub of cat.subcategories) {
        const subTitle = resolveLocalizedText(sub.title, locale).value;
        const subDesc = resolveLocalizedText(sub.description, locale).value;
        items.push({
          id: `sub-${cat.slug}-${sub.slug}`,
          group: `${catTitle} · ${t.libraryPage.subcategoryGroupLabel}`,
          title: subTitle,
          description: subDesc,
          searchText: `${subTitle} ${subDesc} ${catTitle} ${sub.title.en} ${cat.title.en}`.toLowerCase(),
          onSelect: () => onSelectSubcategory(cat.slug, sub.slug),
        });
      }
    }

    for (const surah of QURAN_SURAHS) {
      items.push({
        id: `surah-${surah.number}`,
        group: t.quranSection.title,
        title: `${surah.number}. ${surah.englishName} (${surah.arabicName})`,
        description: `${surah.verseCount} ${t.quranSection.versesLabel}`,
        searchText: `${surah.number} ${surah.englishName} ${surah.arabicName}`.toLowerCase(),
        onSelect: () => onOpenSurah(surah.number),
      });
    }

    for (const content of LIBRARY_CONTENT_ITEMS) {
      const title = resolveLocalizedText(content.title, locale).value;
      const summary = resolveLocalizedText(content.summary, locale).value;
      items.push({
        id: `content-${content.id}`,
        group: t.libraryPage.contentGroupLabel,
        title,
        description: summary,
        searchText: `${title} ${summary} ${content.title.en}`.toLowerCase(),
        onSelect: () =>
          content.subcategorySlug
            ? onSelectSubcategory(content.categorySlug, content.subcategorySlug)
            : onSelectCategory(content.categorySlug),
      });
    }

    for (const dua of DUA_CATEGORIES) {
      const title = resolveLocalizedText(dua.title, locale).value;
      const desc = resolveLocalizedText(dua.description, locale).value;
      items.push({
        id: `dua-${dua.slug}`,
        group: 'Duas & Adhkar',
        title,
        description: desc,
        searchText: `${title} ${desc} ${dua.title.en} dua adhkar`.toLowerCase(),
        onSelect: () => onNavigate(`#/duas/${dua.slug}`),
      });
    }

    for (const sunnah of SUNNAH_CATEGORIES) {
      const title = resolveLocalizedText(sunnah.title, locale).value;
      const desc = resolveLocalizedText(sunnah.description, locale).value;
      items.push({
        id: `sunnah-${sunnah.slug}`,
        group: 'Sunnah Guide',
        title,
        description: desc,
        searchText: `${title} ${desc} ${sunnah.title.en} sunnah`.toLowerCase(),
        onSelect: () => onNavigate('#/sunnah'),
      });
    }

    items.push(
      {
        id: 'hub-hadith',
        group: 'Hadith Library',
        title: 'Hadith Archive & Study Framework',
        description: 'Collections, topics, Daily Hadith placeholder, and verification templates.',
        searchText: 'hadith archive collections daily topics grading'.toLowerCase(),
        onSelect: () => onNavigate('#/hadith'),
      },
      {
        id: 'hub-worship',
        group: 'Worship Guides',
        title: 'Salah, Wudu & Ghusl Learning Hub',
        description: 'Structured templates for Salah, Wudu, and Ghusl learning.',
        searchText: 'salah wudu ghusl prayer ablution worship'.toLowerCase(),
        onSelect: () => onNavigate('#/worship'),
      },
      {
        id: 'hub-learning',
        group: 'Learning Centre',
        title: 'Islamic Learning Centre & Quiz',
        description: 'Beginner course checklists, pathways, terminology, Q&A, and interactive quiz.',
        searchText: 'learning centre courses quiz pathways terminology download'.toLowerCase(),
        onSelect: () => onNavigate('#/learning'),
      },
      {
        id: 'hub-appearance',
        group: 'Personalisation',
        title: 'Appearance & Theme Studio (200 Shades)',
        description: '100 light garden shades, 100 dark midnight shades, atmospheric backgrounds, and reduced motion.',
        searchText: 'appearance theme colour color shade dark light custom background personalisation palette'.toLowerCase(),
        onSelect: () => onNavigate('#/appearance'),
      },
      {
        id: 'hub-ramadan',
        group: 'Ramadan 2027',
        title: 'Ramadan 2027 Companion & Worship Trackers',
        description: 'Configurable Ramadan schedule, Salah tracker, Tasbih counter, Azkaar, personal Duas, Last 10 Nights, charts, and local backup.',
        searchText: 'ramadan 2027 companion salah prayer tasbih dhikr azkaar adhkar dua suhoor iftar tahajjud taraweeh last ten nights'.toLowerCase(),
        onSelect: () => onNavigate('#/ramadan'),
      },
      {
        id: 'hub-prophets',
        group: 'Stories of the Prophets',
        title: 'Interactive Stories of the Prophets (11 Prophets)',
        description: 'Chapters, Quran references, lessons, chronological ordering, matching, word puzzles, and badges.',
        searchText: 'stories prophets qisas anbiya adam nuh ibrahim ismail yusuf musa yunus dawud sulayman isa muhammad'.toLowerCase(),
        onSelect: () => onNavigate('#/prophets'),
      },
    );

    for (const prophet of PROPHET_STORIES) {
      items.push({
        id: `prophet-${prophet.slug}`,
        group: 'Stories of the Prophets',
        title: `${prophet.nameEn} ${prophet.honorific} (${prophet.arabicName})`,
        description: prophet.intro.en,
        searchText: `${prophet.nameEn} ${prophet.arabicName} ${prophet.slug} prophet story`.toLowerCase(),
        onSelect: () => onNavigate(`#/prophets/${prophet.slug}`),
      });
    }

    return items;
  }, [locale, t, onSelectCategory, onSelectSubcategory, onOpenSurah, onNavigate]);

  const directVerse = useMemo(() => parseVerseReference(query), [query]);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return entries.filter((e) => e.id.startsWith('cat-')).slice(0, 8);
    const list: SearchEntry[] = [];
    if (directVerse) {
      const surah = getSurahByNumber(directVerse.surahNumber);
      if (surah) {
        list.push({
          id: `verse-ref-${directVerse.surahNumber}:${directVerse.verseNumber}`,
          group: t.quranSection.jumpToVerseLabel,
          title: `${surah.number}:${directVerse.verseNumber} — ${surah.englishName}`,
          description: surah.arabicName,
          searchText: '',
          onSelect: () => onOpenSurah(directVerse.surahNumber, directVerse.verseNumber),
        });
      }
    }
    const matches = entries.filter((item) => item.searchText.includes(normalized)).slice(0, 14);
    return [...list, ...matches];
  }, [entries, query, directVerse, t, onOpenSurah]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#061F19]/65 backdrop-blur-sm px-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-labelledby="search-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        dir={dir}
        className="w-full max-w-2xl rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-2xl overflow-hidden"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] px-5 py-4">
          <div>
            <h2
              id="search-modal-title"
              className="font-serif text-xl font-semibold text-[var(--text-primary)]"
            >
              {uiT.libraryPage.searchLabel}
            </h2>
            <p className="mt-0.5 text-xs text-[var(--text-muted)]">
              {uiT.quranSection.searchScopeNote}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={uiT.drawer.close}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[var(--text-muted)] hover:text-[#092D24] dark:hover:text-[#F5F0E5] hover:bg-[#092D24]/5 dark:hover:bg-[#F5F0E5]/8 transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="border-b border-[var(--border-subtle)] px-5 py-3 flex items-center gap-3">
          <Search className="w-4 h-4 text-[var(--text-muted)] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={uiT.quranSection.searchPlaceholder}
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none py-1"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs text-[var(--text-muted)] hover:text-[#092D24] dark:hover:text-[#F5F0E5] whitespace-nowrap shrink-0"
            >
              {uiT.libraryPage.clearSearch}
            </button>
          )}
        </div>

        <div className="max-h-[55vh] overflow-y-auto divide-y divide-[var(--border-subtle)]">
          {filtered.length === 0 ? (
            <div className="px-6 py-12 text-center space-y-2">
              <p className="font-serif text-xl text-[var(--text-primary)]">
                {t.libraryPage.noResultsTitle}
              </p>
              <p className="text-xs text-[var(--text-muted)] max-w-sm mx-auto">
                {t.libraryPage.noResultsBody}
              </p>
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onClose();
                  item.onSelect();
                }}
                className="flex w-full items-start justify-between gap-4 px-5 py-4 text-start hover:bg-[#174B3B]/5 dark:hover:bg-[#F5F0E5]/5 transition-colors"
              >
                <div className="space-y-1 min-w-0">
                  <div className="text-xs text-[var(--accent-primary)] font-medium">
                    {item.group}
                  </div>
                  <div className="font-serif text-lg font-medium text-[var(--text-primary)]">
                    {item.title}
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)] line-clamp-2">
                    {item.description}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] shrink-0 mt-1 rtl:-scale-x-100" />
              </button>
            ))
          )}
        </div>

        <div className="border-t border-[var(--border-subtle)] px-5 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
          <span className="tabular-nums">
            {filtered.length} {t.libraryPage.resultsCountLabel}
          </span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenQuranHub();
              }}
              className="font-medium text-[var(--accent-primary)] hover:underline whitespace-nowrap"
            >
              {t.quranSection.openQuranHub}
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenFullLibrary();
              }}
              className="font-medium text-[var(--accent-primary)] hover:underline whitespace-nowrap"
            >
              {t.libraryPage.openFullLibrary}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
