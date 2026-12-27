import { useLanguage } from '../../context/LanguageContext';

export type QuranSubNavKey = 'surahs' | 'tafseer' | 'learning' | 'bookmarks';

interface QuranSubNavProps {
  active: QuranSubNavKey;
  bookmarkCount: number;
  onNavigate: (path: string) => void;
}

export function QuranSubNav({ active, bookmarkCount, onNavigate }: QuranSubNavProps) {
  const { t } = useLanguage();

  const tabs: Array<{ key: QuranSubNavKey; path: string; label: string }> = [
    { key: 'surahs', path: '#/quran', label: t.quranSection.subNav.surahs },
    { key: 'tafseer', path: '#/quran/tafseer', label: t.quranSection.subNav.tafseer },
    { key: 'learning', path: '#/quran/learn', label: t.quranSection.subNav.learning },
    {
      key: 'bookmarks',
      path: '#/quran/bookmarks',
      label:
        bookmarkCount > 0
          ? `${t.quranSection.subNav.bookmarks} (${bookmarkCount})`
          : t.quranSection.subNav.bookmarks,
    },
  ];

  return (
    <nav
      aria-label="Quran section navigation"
      className="flex flex-wrap items-center gap-1 rounded-lg bg-[#EDE6D6]/80 dark:bg-[#0B2D24] p-1 border border-[var(--border-subtle)] self-start"
    >
      {tabs.map((tab) => {
        const isActive = tab.key === active;
        return (
          <a
            key={tab.key}
            href={tab.path}
            aria-current={isActive ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(tab.path);
            }}
            className={`rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors tabular-nums ${
              isActive
                ? 'bg-[#FAF7F0] dark:bg-[#174B3B] text-[var(--text-primary)] shadow-sm'
                : 'text-[var(--text-secondary)] hover:text-[#092D24] dark:hover:text-[#F5F0E5]'
            }`}
          >
            {tab.label}
          </a>
        );
      })}
    </nav>
  );
}
