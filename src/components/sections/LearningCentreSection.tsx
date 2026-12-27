import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { useLanguage } from '../../context/LanguageContext';
import { LEARNING_ITEMS, type PlaceholderDetailPayload } from '../../data/libraryCatalog';
import { SafeImage } from '../ui/SafeImage';

interface LearningCentreSectionProps {
  onOpenDetail: (payload: PlaceholderDetailPayload) => void;
}

export function LearningCentreSection({ onOpenDetail }: LearningCentreSectionProps) {
  const { t } = useLanguage();

  return (
    <section
      id="learning"
      aria-labelledby="learning-heading"
      className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-8 order-2 lg:order-1">
            <div className="space-y-3">
              <p className="text-xs font-medium tracking-wide text-[var(--accent-primary)]">
                {t.learning.sectionLabel}
              </p>
              <h2
                id="learning-heading"
                className="font-serif text-3xl sm:text-4xl font-medium text-[var(--text-primary)] text-balance"
              >
                {t.learning.sectionTitle}
              </h2>
              <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
                {t.learning.intro}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-2">
              {LEARNING_ITEMS.map((item) => {
                const copy = t.learning.items[item.id];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      onOpenDetail({
                        kind: 'module',
                        kicker: t.learning.sectionLabel,
                        title: copy.title,
                        description: copy.description,
                        plannedPhase: item.plannedPhase,
                        requiresArabicReview: true,
                      })
                    }
                    className="group flex flex-col justify-between border-t border-[var(--border-subtle)] pt-4 text-start transition-colors hover:border-[#C6A45B]"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                        <span className="tabular-nums">{item.index}</span>
                        <span>{t.learning.plannedLabel}</span>
                      </div>
                      <h3 className="font-serif text-xl font-medium text-[var(--text-primary)] group-hover:text-[#174B3B] dark:group-hover:text-[#C6A45B] transition-colors flex items-start justify-between gap-2">
                        <span>{copy.title}</span>
                        <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] shrink-0 mt-1" />
                      </h3>
                      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                        {copy.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6 flex order-1 lg:order-2">
            <figure className="w-full overflow-hidden rounded-lg border border-[var(--border-subtle)] aspect-[4/3] lg:aspect-auto lg:min-h-[460px]">
              <SafeImage
                src={SITE_CONFIG.media.libraryCorridor}
                alt={t.learning.imageAlt}
                className="h-full w-full object-cover object-center"
              />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
