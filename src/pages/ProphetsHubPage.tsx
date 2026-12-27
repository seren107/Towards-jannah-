import { useMemo, useState } from 'react';
import { Award, CheckCircle2, Heart, RotateCcw, Search, ShieldCheck } from 'lucide-react';
import { Breadcrumb } from '../components/library/Breadcrumb';
import { ProphetEmblem } from '../components/prophets/ProphetEmblem';
import { useLanguage } from '../context/LanguageContext';
import { resolveLocalizedText } from '../data/librarySchema';
import { PROPHET_STORIES } from '../data/prophetStories';
import type { ProphetProgressState } from '../hooks/useProphetStories';
import type { EducationalBadge } from '../types/prophets';

interface ProphetsHubPageProps {
  progress: ProphetProgressState;
  unlockedBadges: EducationalBadge[];
  allBadges: EducationalBadge[];
  onToggleFavourite: (slug: string) => void;
  onResetProgress: () => void;
  onNavigate: (path: string) => void;
}

const COLLECTIONS = [
  'All',
  'Early Messengers',
  'Prophets of Faith & Patience',
  'Kingdoms & Scripture',
  'Final Messenger',
  'Saved Favourites',
] as const;

export function ProphetsHubPage({
  progress,
  unlockedBadges,
  allBadges,
  onToggleFavourite,
  onResetProgress,
  onNavigate,
}: ProphetsHubPageProps) {
  const { locale, learningDir, learningMeta } = useLanguage();
  const [query, setQuery] = useState('');
  const [collection, setCollection] = useState<(typeof COLLECTIONS)[number]>('All');
  const [confirmReset, setConfirmReset] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROPHET_STORIES.filter((p) => {
      if (collection === 'Saved Favourites' && !progress.favourites.includes(p.slug)) return false;
      if (
        collection !== 'All' &&
        collection !== 'Saved Favourites' &&
        p.collection !== collection
      ) {
        return false;
      }
      if (!q) return true;
      return (
        p.nameEn.toLowerCase().includes(q) ||
        p.arabicName.includes(query.trim()) ||
        p.intro.en.toLowerCase().includes(q)
      );
    });
  }, [query, collection, progress.favourites]);

  const completedPct = Math.round(
    (progress.storiesCompleted.length / PROPHET_STORIES.length) * 100,
  );

  return (
    <div className="w-full">
      {/* Header Banner */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-10 sm:py-16 space-y-6">
          <Breadcrumb
            items={[
              { label: 'Home', onClick: () => onNavigate('#/') },
              { label: 'Stories of the Prophets' },
            ]}
          />

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div dir={learningDir} lang={learningMeta.htmlLang} className="max-w-3xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-primary)]">
                Interactive Learning Adventures
              </p>
              <h1 className="font-serif text-[clamp(2.2rem,4.5vw,3.6rem)] font-medium text-[var(--text-primary)] leading-[1.1]">
                Stories of the Prophets
              </h1>
              <p className="text-[15px] sm:text-base leading-relaxed text-[var(--text-secondary)]">
                Explore Quran-linked chapters, timelines, lessons, and hands-on learning activities across 11 Prophets. Strictly non-figurative illustrations and transparent scholarly review status throughout.
              </p>
            </div>

            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 min-w-[230px] space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[var(--text-muted)]">Collection Progress</span>
                <span className="font-semibold tabular-nums text-[var(--text-primary)]">
                  {progress.storiesCompleted.length} / {PROPHET_STORIES.length}
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-[var(--bg-surface-muted)] overflow-hidden">
                <div
                  className="h-full bg-[var(--accent-primary)] transition-all"
                  style={{ width: `${completedPct}%` }}
                />
              </div>
              <p className="text-[11px] text-[var(--text-muted)] tabular-nums">
                {progress.activitiesCompleted.length} activities · {unlockedBadges.length} badges unlocked
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 p-3.5 flex items-start gap-2.5 text-xs text-[var(--text-secondary)]">
            <ShieldCheck className="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong>Representation &amp; Source Safeguard:</strong> Prophets are never depicted visually (no faces, bodies, or silhouettes), no dialogue is invented, and Hadith/historical prose remains marked <em>Pending Scholarly Review</em>. Quran references open directly in the full reader.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-10 sm:py-14 space-y-12">
        {/* Search + Collection filters */}
        <div className="space-y-4">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute start-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Prophet name or Arabic…"
              aria-label="Search Prophet stories"
              className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] ps-9 pe-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)]"
            />
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter story collections">
            {COLLECTIONS.map((col) => {
              const active = collection === col;
              return (
                <button
                  key={col}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCollection(col)}
                  className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-text)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  {col}
                </button>
              );
            })}
          </div>
        </div>

        {/* Story Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((story) => {
            const isFav = progress.favourites.includes(story.slug);
            const isComplete = progress.storiesCompleted.includes(story.slug);
            const chaptersDone = story.chapters.filter((ch) =>
              progress.chaptersRead.includes(ch.id),
            ).length;
            const intro = resolveLocalizedText(story.intro, locale);
            return (
              <article
                key={story.id}
                className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 transition-colors hover:border-[var(--border-strong)] space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--bg-surface-muted)] text-[var(--accent-primary)]">
                      <ProphetEmblem emblem={story.emblem} className="w-6 h-6" />
                    </div>
                    <div className="flex items-center gap-2">
                      {isComplete && (
                        <CheckCircle2
                          className="w-4 h-4 text-[var(--accent-primary)]"
                          aria-label="Story explored"
                        />
                      )}
                      <button
                        type="button"
                        aria-pressed={isFav}
                        aria-label={isFav ? `Remove ${story.nameEn} from favourites` : `Save ${story.nameEn} to favourites`}
                        onClick={() => onToggleFavourite(story.slug)}
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-md transition-colors ${
                          isFav
                            ? 'text-[#B45353] dark:text-[#E59898]'
                            : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <Heart className="w-4 h-4" fill={isFav ? 'currentColor' : 'none'} />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <p className="text-[11px] font-medium text-[var(--text-muted)] tabular-nums">
                      {story.index} · {story.collection}
                    </p>
                    <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
                      {story.nameEn}{' '}
                      <span className="arabic-text text-lg text-[var(--accent-primary)] ms-1">
                        {story.honorific}
                      </span>
                    </h2>
                    <p className="arabic-text text-xl text-[var(--text-secondary)]">
                      {story.arabicName}
                    </p>
                  </div>

                  <p
                    dir={intro.isFallback ? 'ltr' : learningDir}
                    lang={intro.isFallback ? 'en' : learningMeta.htmlLang}
                    className="text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)] line-clamp-3"
                  >
                    {intro.value}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-[var(--border-subtle)]">
                  <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                    <span className="tabular-nums">
                      {chaptersDone}/{story.chapters.length} chapters read
                    </span>
                    <span className="text-[#654B3C] dark:text-[#D9B9A6] font-medium">
                      Pending Review
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate(`#/prophets/${story.slug}`)}
                    className="w-full rounded-md bg-[var(--accent-primary)] py-2.5 text-xs font-medium text-[var(--accent-text)] hover:bg-[var(--accent-primary-hover)] transition-colors"
                  >
                    {isComplete ? 'Revisit Story' : 'Explore Story'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Non-monetary Educational Knowledge Badges */}
        <section
          aria-labelledby="badges-heading"
          className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-5"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <h2
                id="badges-heading"
                className="font-serif text-2xl sm:text-3xl font-medium text-[var(--text-primary)] flex items-center gap-2"
              >
                <Award className="w-5 h-5 text-[var(--accent-primary)]" aria-hidden="true" />
                <span>Educational Knowledge Badges</span>
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                Purely personal study milestones saved on this device — unrelated to spiritual status, worship rewards, or religious merit.
              </p>
            </div>

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] px-3 py-1.5 text-xs text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Story Progress</span>
              </button>
            ) : (
              <div className="flex items-center gap-2 text-xs">
                <span className="text-[var(--text-secondary)]">Clear local progress?</span>
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                  }}
                  className="rounded-md bg-[#8A2E2E] px-3 py-1.5 font-medium text-white"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-md border border-[var(--border-strong)] px-3 py-1.5 text-[var(--text-primary)]"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {allBadges.map((badge) => {
              const unlocked = unlockedBadges.some((b) => b.id === badge.id);
              return (
                <div
                  key={badge.id}
                  className={`rounded-lg border p-4 space-y-1.5 transition-colors ${
                    unlocked
                      ? 'border-[var(--accent-primary)] bg-[var(--bg-canvas)]'
                      : 'border-[var(--border-subtle)] opacity-60'
                  }`}
                >
                  <p className="text-xs font-semibold text-[var(--text-primary)]">
                    {badge.title}
                  </p>
                  <p className="text-[11px] leading-relaxed text-[var(--text-secondary)]">
                    {badge.description}
                  </p>
                  <p className="text-[10px] font-medium uppercase tracking-wide text-[var(--accent-primary)] pt-1">
                    {unlocked ? 'Unlocked' : 'Not yet earned'}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
