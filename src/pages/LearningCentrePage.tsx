import { CheckSquare, Download, Square, Trash2 } from 'lucide-react';
import { QuizEngine } from '../components/learning/QuizEngine';
import { Breadcrumb } from '../components/library/Breadcrumb';
import { QuranStatusLabel } from '../components/quran/QuranStatusLabel';
import { useLanguage } from '../context/LanguageContext';
import {
  BEGINNER_COURSES,
  DOWNLOADABLE_RESOURCES,
  LEARNING_PATHWAYS,
  QA_PLACEHOLDERS,
  TERMINOLOGY_DIRECTORY,
} from '../data/learningCatalog';

interface LearningCentrePageProps {
  completedLessons: Record<string, string[]>;
  onToggleLesson: (courseId: string, lessonId: string) => void;
  onClearProgress: () => void;
  onNavigate: (path: string) => void;
}

export function LearningCentrePage({
  completedLessons,
  onToggleLesson,
  onClearProgress,
  onNavigate,
}: LearningCentrePageProps) {
  const { t } = useLanguage();
  const totalSaved = Object.values(completedLessons).reduce((acc, list) => acc + list.length, 0);

  return (
    <div className="w-full">
      <section className="border-b border-[var(--border-subtle)] geometric-lattice-bg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-6">
          <Breadcrumb
            items={[
              { label: t.libraryPage.breadcrumbHome, onClick: () => onNavigate('#/') },
              { label: t.libraryPage.breadcrumbLibrary, onClick: () => onNavigate('#/library') },
              { label: 'Learning Centre' },
            ]}
          />

          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold tracking-wide text-[#243B52] dark:text-[#9FC0DF]">
              Phase 6 · Islamic Learning Centre
            </p>
            <h1 className="font-serif text-[clamp(2.3rem,4.2vw,3.5rem)] font-medium text-[var(--text-primary)]">
              Structured Learning & Self-Paced Study
            </h1>
            <p className="text-[15px] sm:text-base leading-relaxed text-[var(--text-secondary)]">
              Beginner course checklists, structured pathways, terminology, Q&A, downloadable resource placeholders, and an interactive platform literacy quiz. All progress stays privately on this device.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-16">
        {/* Interactive Quiz */}
        <section aria-labelledby="quiz-section-heading" className="space-y-4">
          <h2 id="quiz-section-heading" className="sr-only">
            Interactive Quiz
          </h2>
          <QuizEngine />
        </section>

        {/* Beginner Courses with localStorage Progress */}
        <section aria-labelledby="courses-heading" className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <h2
                id="courses-heading"
                className="font-serif text-3xl font-medium text-[var(--text-primary)]"
              >
                Beginner Courses & Local Progress
              </h2>
              <p className="text-xs text-[var(--text-muted)]">
                Checklists are stored in your browser (localStorage) on this device only — no account required.
              </p>
            </div>
            {totalSaved > 0 && (
              <button
                type="button"
                onClick={onClearProgress}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)] hover:text-[#8A2E2E] dark:hover:text-[#E59898]"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset local progress</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {BEGINNER_COURSES.map((course) => {
              const doneIds = completedLessons[course.id] ?? [];
              const doneCount = course.lessons.filter((l) => doneIds.includes(l.id)).length;
              const pct =
                course.lessons.length > 0
                  ? Math.round((doneCount / course.lessons.length) * 100)
                  : 0;

              return (
                <article
                  key={course.id}
                  className="flex flex-col rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-5"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                      <span className="tabular-nums font-medium">{course.index}</span>
                      <span>{course.level}</span>
                    </div>
                    <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
                      {course.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                      {course.summary}
                    </p>
                  </div>

                  {/* Progress bar */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs text-[var(--text-muted)] tabular-nums">
                      <span>
                        {doneCount} / {course.lessons.length} complete
                      </span>
                      <span>{pct}%</span>
                    </div>
                    <div
                      role="progressbar"
                      aria-valuenow={pct}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${course.title} progress`}
                      className="h-1.5 w-full overflow-hidden rounded-full bg-[#092D24]/10 dark:bg-[#F5F0E5]/10"
                    >
                      <div
                        className="h-full bg-[#174B3B] dark:bg-[#C6A45B] transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  <ul className="divide-y divide-[var(--border-subtle)]">
                    {course.lessons.map((lesson) => {
                      const checked = doneIds.includes(lesson.id);
                      return (
                        <li key={lesson.id} className="py-2.5">
                          <button
                            type="button"
                            onClick={() => onToggleLesson(course.id, lesson.id)}
                            aria-pressed={checked}
                            className="flex w-full items-start gap-2.5 text-start text-xs group"
                          >
                            {checked ? (
                              <CheckSquare className="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-0.5" />
                            ) : (
                              <Square className="w-4 h-4 text-[var(--text-muted)] shrink-0 mt-0.5 group-hover:text-[#174B3B] dark:group-hover:text-[#C6A45B]" />
                            )}
                            <span className="flex-1 space-y-1">
                              <span
                                className={`block leading-snug ${
                                  checked
                                    ? 'line-through text-[var(--text-muted)]'
                                    : 'text-[var(--text-primary)]'
                                }`}
                              >
                                {lesson.title}
                              </span>
                              <QuranStatusLabel status={lesson.status} />
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>

        {/* Pathways */}
        <section aria-labelledby="pathways-heading" className="space-y-6">
          <h2
            id="pathways-heading"
            className="font-serif text-3xl font-medium text-[var(--text-primary)]"
          >
            Structured Learning Pathways
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {LEARNING_PATHWAYS.map((path) => (
              <article
                key={path.id}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-4"
              >
                <div className="space-y-1">
                  <p className="text-xs text-[var(--accent-primary)] font-medium">
                    {path.index} · {path.audience}
                  </p>
                  <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
                    {path.title}
                  </h3>
                </div>
                <ol className="space-y-2 text-xs leading-relaxed text-[var(--text-secondary)] list-decimal list-inside">
                  {path.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        </section>

        {/* Terminology + Q&A */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <section aria-labelledby="terminology-heading" className="space-y-5">
            <h2
              id="terminology-heading"
              className="font-serif text-3xl font-medium text-[var(--text-primary)]"
            >
              Study Terminology
            </h2>
            <div className="divide-y divide-[var(--border-subtle)] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              {TERMINOLOGY_DIRECTORY.map((item) => (
                <div key={item.term} className="p-5 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-serif text-xl font-medium text-[var(--text-primary)]">
                      {item.term}
                    </h3>
                    <QuranStatusLabel status={item.status} />
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="qa-heading" className="space-y-5">
            <h2
              id="qa-heading"
              className="font-serif text-3xl font-medium text-[var(--text-primary)]"
            >
              Questions & Answers
            </h2>
            <div className="divide-y divide-[var(--border-subtle)] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              {QA_PLACEHOLDERS.map((qa) => (
                <div key={qa.id} className="p-5 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-serif text-lg font-medium text-[var(--text-primary)]">
                      {qa.question}
                    </h3>
                    <QuranStatusLabel status={qa.status} />
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {qa.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Downloadable resources placeholder */}
        <section aria-labelledby="downloads-heading" className="space-y-5">
          <h2
            id="downloads-heading"
            className="font-serif text-3xl font-medium text-[var(--text-primary)]"
          >
            Downloadable Learning Resources
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {DOWNLOADABLE_RESOURCES.map((res) => (
              <div
                key={res.id}
                className="flex flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-4"
              >
                <div className="space-y-1.5">
                  <QuranStatusLabel status={res.status} />
                  <h3 className="font-serif text-xl font-medium text-[var(--text-primary)]">
                    {res.title}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)]">{res.format}</p>
                </div>
                <button
                  type="button"
                  disabled
                  title="Available once verified files are uploaded"
                  className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[var(--border-subtle)] px-3 py-2 text-xs text-[var(--text-muted)] opacity-55 cursor-not-allowed"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Unavailable</span>
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
