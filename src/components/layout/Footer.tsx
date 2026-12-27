import { useLanguage } from '../../context/LanguageContext';
import type { PlaceholderDetailPayload } from '../../data/libraryCatalog';
import { GeometricMark } from '../ui/GeometricMark';

interface FooterProps {
  onOpenDetail: (payload: PlaceholderDetailPayload) => void;
  onNavigateHome: () => void;
  onNavigateLibrary: () => void;
  onNavigateSection: (sectionId: string) => void;
  onNavigateAppearance: () => void;
}

export function Footer({
  onOpenDetail,
  onNavigateHome,
  onNavigateLibrary,
  onNavigateSection,
  onNavigateAppearance,
}: FooterProps) {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]/75 text-[var(--text-secondary)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          <div className="md:col-span-5 space-y-4">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome();
              }}
              className="inline-flex items-center gap-2.5 text-[var(--text-primary)]"
            >
              <GeometricMark className="w-5 h-5 text-[var(--accent-primary)]" />
              <span className="font-serif text-2xl font-semibold tracking-tight">
                Towards Jannah
              </span>
            </a>
            <p className="text-sm leading-relaxed max-w-sm text-[var(--text-secondary)]">
              {t.footer.tagline}
            </p>
            <p className="text-xs leading-relaxed max-w-sm text-[var(--text-muted)]">
              {t.footer.phaseNotice}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="text-xs font-semibold tracking-wide text-[var(--text-primary)]">
              {t.footer.navigationHeading}
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="#/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome();
                  }}
                  className="hover:text-[#092D24] dark:hover:text-[#C6A45B] transition-colors"
                >
                  {t.nav.home}
                </a>
              </li>
              <li>
                <a
                  href="#/library"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateLibrary();
                  }}
                  className="hover:text-[#092D24] dark:hover:text-[#C6A45B] transition-colors"
                >
                  {t.nav.library}
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection('about');
                  }}
                  className="hover:text-[#092D24] dark:hover:text-[#C6A45B] transition-colors"
                >
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection('contact');
                  }}
                  className="hover:text-[#092D24] dark:hover:text-[#C6A45B] transition-colors"
                >
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h2 className="text-xs font-semibold tracking-wide text-[var(--text-primary)]">
              {t.footer.informationHeading}
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onOpenDetail({
                      kind: 'privacy',
                      title: t.drawer.privacyTitle,
                    })
                  }
                  className="hover:text-[#092D24] dark:hover:text-[#C6A45B] transition-colors text-start"
                >
                  {t.footer.privacyPolicy}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onOpenDetail({
                      kind: 'standards',
                      title: t.drawer.standardsTitle,
                    })
                  }
                  className="hover:text-[var(--text-primary)] transition-colors text-start"
                >
                  {t.footer.scholarlyStandards}
                </button>
              </li>
              <li>
                <a
                  href="#/appearance"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateAppearance();
                  }}
                  className="hover:text-[var(--text-primary)] transition-colors text-start"
                >
                  Appearance & Personalisation
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-[var(--text-muted)] pb-16 lg:pb-0">
          <p>{t.footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#/prophets"
              className="hover:text-[var(--text-primary)] transition-colors"
            >
              Stories of the Prophets
            </a>
            <a
              href="#/ramadan"
              className="hover:text-[var(--text-primary)] transition-colors"
            >
              Ramadan 2027 Companion
            </a>
            <span className="tabular-nums">12 Languages (Hybrid)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
