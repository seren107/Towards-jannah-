import { BookOpen, Home, Library, MoonStar, SlidersHorizontal } from 'lucide-react';

interface MobileBottomNavProps {
  activeView: string;
  onNavigate: (path: string) => void;
}

export function MobileBottomNav({ activeView, onNavigate }: MobileBottomNavProps) {
  const items = [
    {
      key: 'home',
      label: 'Home',
      href: '#/',
      icon: Home,
      active: activeView === 'home',
    },
    {
      key: 'quran',
      label: 'Quran',
      href: '#/quran',
      icon: BookOpen,
      active:
        activeView === 'quran' ||
        activeView === 'surah' ||
        activeView === 'tafseer' ||
        activeView === 'quran-learn' ||
        activeView === 'quran-bookmarks',
    },
    {
      key: 'library',
      label: 'Library',
      href: '#/library',
      icon: Library,
      active:
        activeView === 'library' || activeView === 'category' || activeView === 'subcategory',
    },
    {
      key: 'ramadan',
      label: 'Ramadan',
      href: '#/ramadan',
      icon: MoonStar,
      active: activeView === 'ramadan',
    },
    {
      key: 'preferences',
      label: 'Preferences',
      href: '#/appearance',
      icon: SlidersHorizontal,
      active: activeView === 'appearance',
    },
  ];

  return (
    <nav
      aria-label="Mobile application navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)]/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-5 h-16">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.key}
              href={item.href}
              aria-current={item.active ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.href);
              }}
              className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors ${
                item.active
                  ? 'text-[var(--accent-primary)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Icon className="w-[18px] h-[18px]" strokeWidth={item.active ? 2 : 1.6} />
              <span className="truncate">{item.label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
