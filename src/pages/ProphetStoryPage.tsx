import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Heart,
  Info,
  ShieldCheck,
} from 'lucide-react';
import { Breadcrumb } from '../components/library/Breadcrumb';
import { EmptyState } from '../components/library/EmptyState';
import { ProphetEmblem } from '../components/prophets/ProphetEmblem';
import { StoryActivities } from '../components/prophets/StoryActivities';
import { useLanguage } from '../context/LanguageContext';
import { resolveLocalizedText } from '../data/librarySchema';
import { PROPHET_STORIES, getProphetStoryBySlug } from '../data/prophetStories';
import type { ProphetProgressState } from '../hooks/useProphetStories';

interface ProphetStoryPageProps {
  slug: string;
  progress: ProphetProgressState;
  onToggleChapterRead: (chapterId: string) => void;
  onMarkActivityComplete: (key: string) => void;
  onToggleStoryComplete: (slug: string) => void;
  onToggleFavourite: (slug: string) => void;
  onNavigate: (path: string) => void;
}

export function ProphetStoryPage({
  slug,
  progress,
  onToggleChapterRead,
  onMarkActivityComplete,
  onToggleStoryComplete,
  onToggleFavourite,
  onNavigate,
}: ProphetStoryPageProps) {
  const { locale, learningDir, learningMeta } = useLanguage();
  const story = getProphetStoryBySlug(slug);
  const [reflectionNote, setReflectionNote] = useState('');

  if (!story) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20">
        <EmptyState
          title="Story framework not found"
          description="Select one of the 11 Prophets from the Stories of the Prophets hub."
          action={
            <button
              type="button"
              onClick={() => onNavigate('#/prophets')}
              className="rounded-md bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-medium text-[var(--accent-text)]"
            >
              Back to Stories
            </button>
          }
        />
      </div>
    );
  }

  const idx = PROPHET_STORIES.findIndex((p) => p.slug === story.slug);
  const prevStory = idx > 0 ? PROPHET_STORIES[idx - 1] : undefined;
  const nextStory = idx < PROPHET_STORIES.length - 1 ? PROPHET_STORIES[idx + 1] : undefined;
  const isFav = progress.favourites.includes(story.slug);
  const isComplete = progress.storiesCompleted.includes(story.slug);

  const editorial = resolveLocalizedText(story.editorialNote, locale);
  const intro = resolveLocalizedText(story.intro, locale);
  const disputed = resolveLocalizedText(story.disputedDetailsNote, locale);
  const reflection = resolveLocalizedText(story.reflectionPrompt, locale);

  return (
    <div className="w-full">
      {/* 1. Introduction Banner */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 backdrop-blur-sm">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10 py-10 sm:py-14 space-y-6">
          <Breadcrumb
            items={[
              { label: 'Home', onClick: () => onNavigate('#/') },
              { label: 'Stories of the Prophets', onClick: () => onNavigate('#/prophets') },
              { label: story.nameEn },
            ]}
          />

          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-surface-muted)] text-[var(--accent-primary)]">
                <ProphetEmblem emblem={story.emblem} className="w-8 h-8" />
              </div>
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-[var(--text-muted)]">
                  {story.index} · {story.collection}
                </p>
                <h1 className="font-serif text-[clamp(2.1rem,4.5vw,3.3rem)] font-medium text-[var(--text-primary)] leading-[1.1]">
                  {story.nameEn}{' '}
                  <span className="arabic-text text-2xl text-[var(--accent-primary)] ms-1">
                    {story.honorific}
                  </span>
                </h1>
                <p className="arabic-text text-2xl text-[var(--text-secondary)]">
                  {story.arabicName}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                aria-pressed={isFav}
                onClick={() => onToggleFavourite(story.slug)}
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)]"
              >
                <Heart
                  className={`w-3.5 h-3.5 ${isFav ? 'text-[#B45353] dark:text-[#E59898]' : ''}`}
                  fill={isFav ? 'currentColor' : 'none'}
                />
                <span>{isFav ? 'Saved' : 'Save'}</span>
              </button>
              <button
                type="button"
                onClick={() => onToggleStoryComplete(story.slug)}
                className={`inline-flex items-center gap-1.5 rounded-md px-4 py-2 text-xs font-medium transition-colors ${
                  isComplete
                    ? 'border border-[var(--accent-primary)] bg-[var(--bg-canvas)] text-[var(--accent-primary)]'
                    : 'bg-[var(--accent-primary)] text-[var(--accent-text)]'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{isComplete ? 'Explored' : 'Mark Story Explored'}</span>
              </button>
            </div>
          </div>

          <p
            dir={intro.isFallback ? 'ltr' : learningDir}
            lang={intro.isFallback ? 'en' : learningMeta.htmlLang}
            className="text-[15px] sm:text-base leading-relaxed text-[var(--text-secondary)] max-w-3xl"
          >
            {intro.value}
          </p>

          <div className="rounded-lg border border-[#654B3C]/30 bg-[var(--bg-canvas)] p-3.5 flex items-start gap-2.5 text-xs text-[var(--text-secondary)]">
            <Info className="w-4 h-4 text-[#654B3C] dark:text-[#D9B9A6] shrink-0 mt-0.5" />
            <p dir={editorial.isFallback ? 'ltr' : learningDir} lang={editorial.isFallback ? 'en' : learningMeta.htmlLang}>
              <strong>Status: Pending Scholarly Review</strong> — {editorial.value}
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10 py-10 sm:py-14 space-y-10">
        {/* 2. Primary Quran References Strip */}
        <section className="space-y-3">
          <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
            Primary Quran References
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {story.primaryQuranRefs.map((ref) => (
              <button
                key={ref.id}
                type="button"
                onClick={() => onNavigate(`#/quran/surah/${ref.surahNumber}?v=${ref.ayahStart}`)}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 text-start hover:border-[var(--accent-primary)] transition-colors space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)]">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{ref.label}</span>
                  </span>
                  <span className="arabic-text text-sm text-[var(--text-secondary)]">
                    {ref.arabicSurahName}
                  </span>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  {resolveLocalizedText(ref.topicNote, locale).value}
                </p>
              </button>
            ))}
          </div>
        </section>

        {/* 3. Interactive Timeline & Chapters */}
        <section aria-labelledby="chapters-heading" className="space-y-5">
          <h2
            id="chapters-heading"
            className="font-serif text-2xl sm:text-3xl font-medium text-[var(--text-primary)]"
          >
            Interactive Timeline &amp; Chapters
          </h2>

          <ol className="relative border-s border-[var(--border-strong)] ms-3 space-y-6 ps-6">
            {story.chapters.map((chapter) => {
              const read = progress.chaptersRead.includes(chapter.id);
              const chTitle = resolveLocalizedText(chapter.title, locale);
              const chSummary = resolveLocalizedText(chapter.summary, locale);
              return (
                <li key={chapter.id} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -start-[31px] top-4 h-3.5 w-3.5 rounded-full border-2 ${
                      read
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)]'
                        : 'border-[var(--border-strong)] bg-[var(--bg-canvas)]'
                    }`}
                  />
                  <article className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1">
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--accent-primary)] tabular-nums">
                          Chapter {chapter.number}
                        </p>
                        <h3
                          dir={chTitle.isFallback ? 'ltr' : learningDir}
                          lang={chTitle.isFallback ? 'en' : learningMeta.htmlLang}
                          className="font-serif text-2xl font-medium text-[var(--text-primary)]"
                        >
                          {chTitle.value}
                        </h3>
                      </div>

                      <button
                        type="button"
                        aria-pressed={read}
                        onClick={() => onToggleChapterRead(chapter.id)}
                        className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                          read
                            ? 'border-[var(--accent-primary)] bg-[var(--bg-canvas)] text-[var(--accent-primary)]'
                            : 'border-[var(--border-strong)] text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)]'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{read ? 'Chapter Read' : 'Mark Read'}</span>
                      </button>
                    </div>

                    <p
                      dir={chSummary.isFallback ? 'ltr' : learningDir}
                      lang={chSummary.isFallback ? 'en' : learningMeta.htmlLang}
                      className="text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      {chSummary.value}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      <div className="rounded-md bg-[var(--bg-canvas)] border border-[var(--border-subtle)] p-3.5 space-y-1">
                        <p className="font-semibold text-[var(--text-primary)]">Quranic Focus</p>
                        <p className="text-[var(--text-secondary)]">
                          {resolveLocalizedText(chapter.quranicFactNote, locale).value}
                        </p>
                      </div>
                      <div className="rounded-md bg-[var(--bg-canvas)] border border-[var(--border-subtle)] p-3.5 space-y-1">
                        <p className="font-semibold text-[var(--text-primary)]">
                          Hadith Slot ({chapter.hadithSlotStatus.replace(/_/g, ' ')})
                        </p>
                        <p className="text-[var(--text-secondary)]">
                          {resolveLocalizedText(chapter.hadithSlotNote, locale).value}
                        </p>
                      </div>
                    </div>

                    {chapter.historicalDistinctionNote && (
                      <p className="text-[11px] italic text-[var(--text-muted)]">
                        {resolveLocalizedText(chapter.historicalDistinctionNote, locale).value}
                      </p>
                    )}

                    <div className="flex flex-wrap gap-2">
                      {chapter.quranRefs.map((ref) => (
                        <button
                          key={ref.id}
                          type="button"
                          onClick={() => onNavigate(`#/quran/surah/${ref.surahNumber}?v=${ref.ayahStart}`)}
                          className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] px-3 py-1 text-xs font-medium text-[var(--accent-primary)] hover:bg-[var(--bg-surface-muted)]"
                        >
                          <BookOpen className="w-3 h-3" />
                          <span>Read {ref.label}</span>
                        </button>
                      ))}
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>

          <p className="text-xs text-[var(--text-muted)] ps-1">
            <strong>Disputed / Historical Details Note:</strong> {disputed.value}
          </p>
        </section>

        {/* 4. Important Lessons */}
        <section className="space-y-4">
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[var(--text-primary)]">
            Key Lessons &amp; Reflections
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {story.lessons.map((lesson) => (
              <div
                key={lesson.id}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-2"
              >
                <h3 className="font-serif text-xl font-medium text-[var(--text-primary)]">
                  {resolveLocalizedText(lesson.title, locale).value}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                  {resolveLocalizedText(lesson.explanation, locale).value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Interactive Non-MCQ Activities */}
        <StoryActivities
          story={story}
          completedKeys={progress.activitiesCompleted}
          onCompleteActivity={onMarkActivityComplete}
          onNavigate={onNavigate}
        />

        {/* 6. Final Reflection */}
        <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-4">
          <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
            Final Reflection
          </h2>
          <p
            dir={reflection.isFallback ? 'ltr' : learningDir}
            lang={reflection.isFallback ? 'en' : learningMeta.htmlLang}
            className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]"
          >
            {reflection.value}
          </p>
          <textarea
            value={reflectionNote}
            onChange={(e) => setReflectionNote(e.target.value)}
            rows={3}
            placeholder="Write a quiet personal reflection (stays only on this page unless saved locally)…"
            className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)]"
          />
        </section>

        {/* 7. Editorial / Source Metadata */}
        <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5 sm:p-6 space-y-3 text-xs text-[var(--text-secondary)]">
          <h2 className="font-semibold text-[var(--text-primary)] flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[var(--accent-primary)]" />
            <span>Editorial &amp; Scholarly Review Record</span>
          </h2>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <dt className="text-[var(--text-muted)]">Quran Source</dt>
              <dd>{story.sourcesMeta.quranEdition}</dd>
            </div>
            <div>
              <dt className="text-[var(--text-muted)]">Translation Attribution</dt>
              <dd>{story.sourcesMeta.translationAttribution}</dd>
            </div>
            <div>
              <dt className="text-[var(--text-muted)]">Hadith Verification</dt>
              <dd>{story.sourcesMeta.hadithVerification}</dd>
            </div>
            <div>
              <dt className="text-[var(--text-muted)]">Publication Status</dt>
              <dd>
                {story.publicationApproved ? 'Approved' : 'Draft / Pending Scholarly Review'} ({story.sourcesMeta.reviewerRequired})
              </dd>
            </div>
          </dl>
        </section>

        {/* Prev / Next Navigation */}
        <div className="border-t border-[var(--border-subtle)] pt-8 flex flex-wrap items-center justify-between gap-4">
          {prevStory ? (
            <button
              type="button"
              onClick={() => onNavigate(`#/prophets/${prevStory.slug}`)}
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-primary)] hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous: {prevStory.nameEn}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('#/prophets')}
              className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Stories</span>
            </button>
          )}
          {nextStory && (
            <button
              type="button"
              onClick={() => onNavigate(`#/prophets/${nextStory.slug}`)}
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-primary)] hover:underline"
            >
              <span>Next: {nextStory.nameEn}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
