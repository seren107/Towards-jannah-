import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { useLanguage } from '../../context/LanguageContext';
import { QURAN_ENTRIES, type PlaceholderDetailPayload } from '../../data/libraryCatalog';
import { SafeImage } from '../ui/SafeImage';

interface ExploreQuranSectionProps {
  onOpenDetail: (payload: PlaceholderDetailPayload) => void;
  onNavigate: (path: string) => void;
}

export function ExploreQuranSection({ onOpenDetail, onNavigate }: ExploreQuranSectionProps) {
  const { t, learningDir, learningMeta } = useLanguage();

  const routeByEntry: Record<string, string> = {
    surahCollection: '#/quran',
    translation: '#/quran/surah/1',
    tafseer: '#/quran/tafseer',
  };

  return (
    <section
      id="quran"
      aria-labelledby="quran-heading"
      className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 flex">
            <figure className="w-full overflow-hidden rounded-lg border border-[var(--border-subtle)] aspect-[4/3] lg:aspect-auto lg:min-h-[440px]">
              <SafeImage
                src={SITE_CONFIG.media.quranSanctuary}
                alt={t.quran.imageAlt}
                className="h-full w-full object-cover object-center"
              />
            </figure>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center space-y-8">
            <div dir={learningDir} lang={learningMeta.htmlLang} className="space-y-3">
              <p className="text-xs font-medium tracking-wide text-[var(--accent-primary)]">
                {t.quran.sectionLabel}
              </p>
              <h2
                id="quran-heading"
                className="font-serif text-3xl sm:text-4xl font-medium text-[var(--text-primary)] text-balance"
              >
                {t.quran.sectionTitle}
              </h2>
              <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
                {t.quran.intro}
              </p>
              <p className="text-xs leading-relaxed text-[var(--text-muted)] pt-1">
                {t.quran.arabicNote}
              </p>
            </div>

            <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
              {QURAN_ENTRIES.map((entry) => {
                const copy = t.quran.entries[entry.id];
                const targetPath = routeByEntry[entry.id];
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => {
                      if (targetPath) {
                        onNavigate(targetPath);
                      } else {
                        onOpenDetail({
                          kind: 'module',
                          kicker: t.quran.sectionLabel,
                          title: copy.title,
                          description: copy.description,
                          plannedPhase: entry.plannedPhase,
                          requiresArabicReview: true,
                        });
                      }
                    }}
                    className="group flex w-full items-start justify-between gap-4 py-5 text-start hover:bg-[#174B3B]/[0.03] dark:hover:bg-[#F5F0E5]/[0.03] transition-colors px-2 -mx-2 rounded-md"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-baseline gap-3">
                        <span className="text-xs font-medium tabular-nums text-[var(--accent-primary)]">
                          {entry.index}
                        </span>
                        <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)] group-hover:text-[#174B3B] dark:group-hover:text-[#C6A45B] transition-colors">
                          {copy.title}
                        </h3>
                      </div>
                      <p className="text-sm leading-relaxed text-[var(--text-secondary)] ps-6">
                        {copy.description}
                      </p>
                      <p className="text-xs text-[var(--text-muted)] ps-6">
                        {copy.status}
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[#174B3B] dark:group-hover:text-[#C6A45B] shrink-0 mt-2 transition-colors rtl:-scale-x-100" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
