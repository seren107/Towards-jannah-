import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Breadcrumb } from '../components/library/Breadcrumb';
import { QuranStatusLabel } from '../components/quran/QuranStatusLabel';
import { useLanguage } from '../context/LanguageContext';
import { GHUSL_SLOTS, SALAH_TOPICS, WUDU_SLOTS } from '../data/learningCatalog';
import type { WorshipSectionItem } from '../types/learning';

interface WorshipPageProps {
  onNavigate: (path: string) => void;
}

type WorshipTab = 'salah' | 'wudu' | 'ghusl';

const TAB_DATA: Record<
  WorshipTab,
  { label: string; heading: string; intro: string; items: WorshipSectionItem[] }
> = {
  salah: {
    label: 'Salah',
    heading: 'Salah Learning Structure',
    intro:
      'Six organised study sections prepared for authentic prayer guidance. Specific postures, wordings, and juristic rulings await confirmed methodology and scholarly review.',
    items: SALAH_TOPICS,
  },
  wudu: {
    label: 'Wudu',
    heading: 'Wudu Learning Structure',
    intro:
      'Structured template for step-by-step ablution guidance, verified supplications, common mistakes, and traceable references. Obligatory and recommended acts are not invented prior to review.',
    items: WUDU_SLOTS,
  },
  ghusl: {
    label: 'Ghusl',
    heading: 'Ghusl Learning Structure',
    intro:
      'Calm educational layout covering beginner orientation, verified guidance, respectful Q&A, and explicit notes wherever scholars hold differing views.',
    items: GHUSL_SLOTS,
  },
};

export function WorshipPage({ onNavigate }: WorshipPageProps) {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<WorshipTab>('salah');
  const current = TAB_DATA[activeTab];

  return (
    <div className="w-full">
      <section className="border-b border-[var(--border-subtle)] geometric-lattice-bg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-6">
          <Breadcrumb
            items={[
              { label: t.libraryPage.breadcrumbHome, onClick: () => onNavigate('#/') },
              { label: t.libraryPage.breadcrumbLibrary, onClick: () => onNavigate('#/library') },
              { label: 'Salah & Worship' },
            ]}
          />

          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-medium tracking-wide text-[var(--accent-primary)]">
              Phase 6 · Worship Guides
            </p>
            <h1 className="font-serif text-[clamp(2.3rem,4.2vw,3.5rem)] font-medium text-[var(--text-primary)]">
              Salah, Wudu & Ghusl Learning Hub
            </h1>
            <p className="text-[15px] sm:text-base leading-relaxed text-[var(--text-secondary)]">
              Practical worship guides organised with restraint and honesty. No single school of thought is assumed, and disputed rulings will always remain clearly marked once reviewed content is added.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 pt-2" role="tablist" aria-label="Worship guides">
            {(['salah', 'wudu', 'ghusl'] as WorshipTab[]).map((tab) => {
              const selected = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-md border px-5 py-2.5 text-sm font-medium transition-colors ${
                    selected
                      ? 'border-[#174B3B] bg-[#174B3B] text-[#FAF7F0] dark:border-[#C6A45B] dark:bg-[#C6A45B] dark:text-[#061F19]'
                      : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[#C6A45B]'
                  }`}
                >
                  {TAB_DATA[tab].label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-10">
        <div className="max-w-3xl space-y-2">
          <h2 className="font-serif text-3xl font-medium text-[var(--text-primary)]">
            {current.heading}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{current.intro}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {current.items.map((item, idx) => (
            <article
              key={item.id}
              className="flex h-full flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                  <span className="tabular-nums font-medium">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <QuranStatusLabel status={item.status} />
                </div>
                <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </div>
              <p className="pt-3 border-t border-[var(--border-subtle)] text-xs text-[var(--text-muted)]">
                Methodology status: Pending confirmation
              </p>
            </article>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-4 border-t border-[var(--border-subtle)] pt-8 text-sm">
          <button
            type="button"
            onClick={() => onNavigate('#/duas/salah-related-duas')}
            className="inline-flex items-center gap-1.5 font-medium text-[var(--accent-primary)] hover:underline"
          >
            <span>Open Salah-Related Duas slot</span>
            <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('#/learning')}
            className="inline-flex items-center gap-1.5 font-medium text-[var(--accent-primary)] hover:underline"
          >
            <span>Visit Islamic Learning Centre</span>
            <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
