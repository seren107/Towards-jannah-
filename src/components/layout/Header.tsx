import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Globe, Menu, Moon, Palette, Search, Sun, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { GeometricMark } from '../ui/GeometricMark';

interface HeaderProps {
  activeView:
    | 'home'
    | 'library'
    | 'category'
    | 'subcategory'
    | 'quran'
    | 'surah'
    | 'tafseer'
    | 'quran-learn'
    | 'quran-bookmarks'
    | 'duas'
    | 'hadith'
    | 'sunnah'
    | 'worship'
    | 'learning'
    | 'appearance'
    | 'ramadan'
    | 'prophets'
    | 'prophet-story';
  onOpenSearch: () => void;
  onNavigateHome: () => void;
  onNavigateLibrary: () => void;
  onNavigateSection: (sectionId: string) => void;
  onNavigateAppearance: () => void;
}

export function Header({
  activeView,
  onOpenSearch,
  onNavigateHome,
  onNavigateLibrary,
  onNavigateSection,
  onNavigateAppearance,
}: HeaderProps) {
  const { learningMeta, uiT, openLanguageModal } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const isLibraryActive =
    activeView === 'library' || activeView === 'category' || activeView === 'subcategory';

  const navItems: Array<{
    key: string;
    href: string;
    label: string;
    active: boolean;
    onClick: () => void;
  }> = [
    { key: 'home', href: '#/', label: uiT.nav.home, active: activeView === 'home', onClick: onNavigateHome },
    {
      key: 'library',
      href: '#/library',
      label: uiT.nav.library,
      active: isLibraryActive,
      onClick: onNavigateLibrary,
    },
    {
      key: 'prophets',
      href: '#/prophets',
      label: 'Prophets',
      active: activeView === 'prophets' || activeView === 'prophet-story',
      onClick: () => {
        window.location.hash = '#/prophets';
      },
    },
    {
      key: 'about',
      href: '#about',
      label: uiT.nav.about,
      active: false,
      onClick: () => onNavigateSection('about'),
    },
    {
      key: 'contact',
      href: '#contact',
      label: uiT.nav.contact,
      active: false,
      onClick: () => onNavigateSection('contact'),
    },
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/92 ${
        scrolled ? 'backdrop-blur-md' : 'backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 md:h-20 max-w-7xl items-center justify-between gap-4 md:gap-8 px-4 sm:px-6 lg:px-10">
        {/* Zone 1: Brand wordmark (single-line) */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHome();
          }}
          className="inline-flex items-center gap-2.5 text-[var(--text-primary)] whitespace-nowrap shrink-0 focus-visible:rounded-sm"
        >
          <GeometricMark className="w-5 h-5 text-[var(--accent-primary)] shrink-0" />
          <span className="font-serif text-xl md:text-[22px] font-semibold tracking-tight whitespace-nowrap shrink-0">
            Towards Jannah
          </span>
        </a>

        {/* Zone 2: Clean typographic navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-8 text-sm font-medium text-[var(--text-secondary)]"
        >
          {navItems.map((item) => (
            <a
              key={item.key}
              href={item.href}
              aria-current={item.active ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                item.onClick();
              }}
              className={`relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#092D24] dark:hover:text-[#F5F0E5] after:content-[''] after:absolute after:bottom-0 after:inset-x-0 after:h-px after:bg-[#C6A45B] after:origin-center after:transition-transform after:duration-200 ${
                item.active
                  ? 'text-[var(--text-primary)] after:scale-x-100'
                  : 'after:scale-x-0 hover:after:scale-x-100'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Essential utility controls */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label={uiT.nav.search}
            title={uiT.nav.search}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[var(--text-secondary)] hover:text-[#092D24] dark:hover:text-[#F5F0E5] hover:bg-[#092D24]/5 dark:hover:bg-[#F5F0E5]/8 transition-colors shrink-0"
          >
            <Search className="w-[18px] h-[18px]" strokeWidth={1.6} />
          </button>

          {/* Language preferences trigger */}
          <div className="relative" ref={langRef}>
            <button
              type="button"
              onClick={openLanguageModal}
              aria-label="Open language preferences"
              title="Language Preferences (Learning & Quran Translation)"
              className="inline-flex h-10 items-center gap-1.5 rounded-md px-2.5 text-xs sm:text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] transition-colors whitespace-nowrap shrink-0"
            >
              <Globe className="w-[16px] h-[16px] shrink-0" strokeWidth={1.6} />
              <span className="hidden sm:inline whitespace-nowrap shrink-0" lang={learningMeta.htmlLang}>
                {learningMeta.nativeLabel}
              </span>
              <span className="sm:hidden whitespace-nowrap shrink-0">{learningMeta.shortCode}</span>
              <ChevronDown className="w-3.5 h-3.5 shrink-0 opacity-70" strokeWidth={1.6} />
            </button>
          </div>

          {/* Theme Personalisation Studio button */}
          <button
            type="button"
            onClick={onNavigateAppearance}
            aria-label="Appearance & Personalisation"
            title="Appearance & Personalisation (200 shades)"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-md transition-colors shrink-0 ${
              activeView === 'appearance'
                ? 'bg-[var(--accent-primary)] text-[var(--accent-text)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)]'
            }`}
          >
            <Palette className="w-[18px] h-[18px]" strokeWidth={1.6} />
          </button>

          {/* Theme toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? uiT.nav.switchToLight : uiT.nav.switchToDark}
            title={theme === 'dark' ? uiT.nav.switchToLight : uiT.nav.switchToDark}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] transition-colors shrink-0"
          >
            {theme === 'dark' ? (
              <Sun className="w-[18px] h-[18px]" strokeWidth={1.6} />
            ) : (
              <Moon className="w-[18px] h-[18px]" strokeWidth={1.6} />
            )}
          </button>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? uiT.nav.closeMenu : uiT.nav.openMenu}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-md text-[var(--text-secondary)] hover:text-[#092D24] dark:hover:text-[#F5F0E5] hover:bg-[#092D24]/5 dark:hover:bg-[#F5F0E5]/8 transition-colors shrink-0"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" strokeWidth={1.6} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.6} />
            )}
          </button>
        </div>
      </div>

      {/* Responsive mobile drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]"
        >
          <nav
            aria-label="Mobile navigation"
            className="mx-auto max-w-7xl px-4 py-4 flex flex-col divide-y divide-[var(--border-subtle)]"
          >
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                aria-current={item.active ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  setMobileMenuOpen(false);
                  item.onClick();
                }}
                className={`py-3.5 text-base font-medium transition-colors ${
                  item.active
                    ? 'text-[var(--accent-primary)]'
                    : 'text-[var(--text-primary)] hover:text-[#174B3B] dark:hover:text-[#C6A45B]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
