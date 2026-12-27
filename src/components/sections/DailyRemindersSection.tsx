import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { DAILY_REMINDER_SLOTS, type PlaceholderDetailPayload } from '../../data/libraryCatalog';

interface DailyRemindersSectionProps {
  onOpenDetail: (payload: PlaceholderDetailPayload) => void;
}

export function DailyRemindersSection({ onOpenDetail }: DailyRemindersSectionProps) {
  const { t, uiT, learningDir, learningMeta } = useLanguage();

  return (
    <section
      id="reminders"
      aria-labelledby="reminders-heading"
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-16 sm:py-24"
    >
      <div dir={learningDir} lang={learningMeta.htmlLang} className="max-w-3xl space-y-3 mb-12">
        <p className="text-xs font-medium tracking-wide text-[var(--accent-primary)]">
          {t.reminders.sectionLabel}
        </p>
        <h2
          id="reminders-heading"
          className="font-serif text-3xl sm:text-4xl font-medium text-[var(--text-primary)] text-balance"
        >
          {t.reminders.sectionTitle}
        </h2>
        <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
          {t.reminders.sectionIntro}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {DAILY_REMINDER_SLOTS.map((slot) => {
          const copy = t.reminders.items[slot.id];
          return (
            <article
              key={slot.id}
              className="flex flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8"
            >
              <div className="space-y-5">
                {/* Quiet unboxed metadata header */}
                <div className="flex items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
                  <span>
                    <span className="tabular-nums font-medium">{slot.index}</span>
                    <span aria-hidden="true" className="mx-2 text-[#C6A45B]">
                      ·
                    </span>
                    <span>{copy.label}</span>
                  </span>
                  <span className="text-[var(--accent-primary)] font-medium">
                    {t.reminders.emptyStatusLabel}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
                  {copy.title}
                </h3>

                {/* Dedicated RTL Arabic text slot — intentionally empty of invented religious text */}
                <div
                  dir="rtl"
                  lang="ar"
                  className="rounded-md border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface-muted)]/70 px-5 py-6 text-end space-y-1.5"
                >
                  <div className="text-xs font-sans text-[var(--text-muted)] text-start" dir="auto">
                    {t.reminders.arabicLabel}
                  </div>
                  <p className="arabic-text text-lg text-[var(--text-secondary)]">
                    {copy.arabicSlotHeading}
                  </p>
                  <p className="text-xs leading-relaxed text-[var(--text-muted)]" dir="auto">
                    {copy.arabicSlotNote}
                  </p>
                </div>

                <div className="space-y-2 text-sm text-[var(--text-secondary)]">
                  <p>{copy.translationSlotNote}</p>
                  <p className="text-xs text-[var(--text-muted)]">{copy.referenceSlotNote}</p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-4">
                <span className="text-xs text-[var(--text-muted)] leading-snug">
                  {t.reminders.reviewNote}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onOpenDetail({
                      kind: 'module',
                      kicker: `${t.reminders.sectionLabel} · ${copy.label}`,
                      title: copy.title,
                      description: copy.translationSlotNote,
                      plannedPhase: 'Scholarly Review Queue',
                      requiresArabicReview: true,
                    })
                  }
                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-primary)] hover:underline whitespace-nowrap shrink-0"
                >
                  <span>{uiT.reminders.viewWorkflowAction}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
