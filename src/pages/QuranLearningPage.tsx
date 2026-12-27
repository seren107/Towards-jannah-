import { Breadcrumb } from '../components/library/Breadcrumb';
import { QuranStatusLabel } from '../components/quran/QuranStatusLabel';
import { QuranSubNav } from '../components/quran/QuranSubNav';
import { useLanguage } from '../context/LanguageContext';
import { QURAN_LEARNING_TOPICS } from '../data/quranResources';

interface QuranLearningPageProps {
  bookmarkCount: number;
  onNavigate: (path: string) => void;
}

export function QuranLearningPage({ bookmarkCount, onNavigate }: QuranLearningPageProps) {
  const { locale, t } = useLanguage();

  return (
    <div className="w-full">
      <section className="border-b border-[var(--border-subtle)] geometric-lattice-bg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-7">
          <Breadcrumb
            items={[
              { label: t.libraryPage.breadcrumbHome, onClick: () => onNavigate('#/') },
              { label: t.quranSection.title, onClick: () => onNavigate('#/quran') },
              { label: t.quranSection.subNav.learning },
            ]}
          />

          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-medium tracking-wide text-[var(--accent-primary)]">
              {t.quranSection.kicker}
            </p>
            <h1 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-medium leading-[1.1] text-[var(--text-primary)]">
              {t.quranSection.learningTitle}
            </h1>
            <p className="text-[15px] sm:text-base leading-relaxed text-[var(--text-secondary)]">
              {t.quranSection.learningIntro}
            </p>
            <p className="text-xs font-medium text-[var(--accent-primary)]">
              {t.quranSection.noTajweedNote}
            </p>
          </div>

          <QuranSubNav
            active="learning"
            bookmarkCount={bookmarkCount}
            onNavigate={onNavigate}
          />
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {QURAN_LEARNING_TOPICS.map((topic) => (
            <article
              key={topic.id}
              className="flex flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                  <span className="tabular-nums font-medium">{topic.index}</span>
                  <QuranStatusLabel status="not_yet_added" />
                </div>
                <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)] leading-snug">
                  {topic.title[locale] || topic.title.en}
                </h2>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {topic.description[locale] || topic.description.en}
                </p>
              </div>

              {topic.requiresTeacherReview && (
                <p className="pt-3 border-t border-[var(--border-subtle)] text-xs text-[var(--text-muted)]">
                  {t.quranSection.teacherReviewNote}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
