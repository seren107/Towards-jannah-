import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { useLanguage } from '../../context/LanguageContext';
import { FEATURED_COLLECTIONS, type PlaceholderDetailPayload } from '../../data/libraryCatalog';
import { SafeImage } from '../ui/SafeImage';

interface FeaturedCollectionsSectionProps {
  onOpenDetail: (payload: PlaceholderDetailPayload) => void;
}

export function FeaturedCollectionsSection({ onOpenDetail }: FeaturedCollectionsSectionProps) {
  const { t } = useLanguage();

  const mediaById = {
    foundations: {
      src: SITE_CONFIG.media.geometricLight,
      alt: t.collections.geometricImageAlt,
    },
    seasonal: {
      src: SITE_CONFIG.media.natureOlive,
      alt: t.collections.natureImageAlt,
    },
    family: {
      src: SITE_CONFIG.media.heroCourtyard,
      alt: t.hero.imageAlt,
    },
  };

  return (
    <section
      id="collections"
      aria-labelledby="collections-heading"
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-16 sm:py-24"
    >
      <div className="max-w-2xl space-y-3 mb-12">
        <p className="text-xs font-medium tracking-wide text-[var(--accent-primary)]">
          {t.collections.sectionLabel}
        </p>
        <h2
          id="collections-heading"
          className="font-serif text-3xl sm:text-4xl font-medium text-[var(--text-primary)] text-balance"
        >
          {t.collections.sectionTitle}
        </h2>
        <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
          {t.collections.intro}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Dominant editorial lead collection */}
        {FEATURED_COLLECTIONS[0] && (() => {
          const item = FEATURED_COLLECTIONS[0];
          const copy = t.collections.items[item.id];
          const media = mediaById[item.id];
          return (
            <button
              type="button"
              onClick={() =>
                onOpenDetail({
                  kind: 'module',
                  kicker: copy.kicker,
                  title: copy.title,
                  description: copy.description,
                  plannedPhase: item.plannedPhase,
                  requiresArabicReview: true,
                })
              }
              className="group lg:col-span-7 flex flex-col overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-start transition-colors hover:border-[#C6A45B]/70"
            >
              <div className="aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)]">
                <SafeImage
                  src={media.src}
                  alt={media.alt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div className="p-6 sm:p-8 flex flex-1 flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="text-xs text-[var(--text-muted)]">
                    <span className="font-medium text-[var(--accent-primary)]">
                      {copy.kicker}
                    </span>
                    <span aria-hidden="true" className="mx-2 text-[#C6A45B]">
                      ·
                    </span>
                    <span>
                      {t.collections.plannedLabel} ({item.plannedPhase})
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[var(--text-primary)] group-hover:text-[#174B3B] dark:group-hover:text-[#C6A45B] transition-colors">
                    {copy.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)] max-w-xl">
                    {copy.description}
                  </p>
                </div>
                <div className="flex justify-end">
                  <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[#174B3B] dark:group-hover:text-[#C6A45B]" />
                </div>
              </div>
            </button>
          );
        })()}

        {/* Secondary stacked collections */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {FEATURED_COLLECTIONS.slice(1).map((item) => {
            const copy = t.collections.items[item.id];
            const media = mediaById[item.id];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  onOpenDetail({
                    kind: 'module',
                    kicker: copy.kicker,
                    title: copy.title,
                    description: copy.description,
                    plannedPhase: item.plannedPhase,
                    requiresArabicReview: true,
                  })
                }
                className="group flex flex-1 flex-col overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-start transition-colors hover:border-[#C6A45B]/70"
              >
                <div className="aspect-[16/9] w-full overflow-hidden border-b border-[var(--border-subtle)]">
                  <SafeImage
                    src={media.src}
                    alt={media.alt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-6 flex flex-1 flex-col justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="text-xs text-[var(--text-muted)]">
                      <span className="font-medium text-[var(--accent-primary)]">
                        {copy.kicker}
                      </span>
                      <span aria-hidden="true" className="mx-2 text-[#C6A45B]">
                        ·
                      </span>
                      <span>{item.plannedPhase}</span>
                    </div>
                    <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)] group-hover:text-[#174B3B] dark:group-hover:text-[#C6A45B] transition-colors">
                      {copy.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {copy.description}
                    </p>
                  </div>
                  <div className="flex justify-end">
                    <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[#174B3B] dark:group-hover:text-[#C6A45B]" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
