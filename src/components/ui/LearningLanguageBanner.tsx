import { Globe, Info } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export function LearningLanguageBanner() {
  const { learningMeta, isLearningFallback, learningLoading, openLanguageModal, setLearningLocale } =
    useLanguage();

  if (learningLoading) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]/70 px-4 py-2 text-center text-xs text-[var(--text-secondary)]"
      >
        Loading {learningMeta.englishLabel} learning content…
      </div>
    );
  }

  if (!isLearningFallback) return null;

  return (
    <div
      role="status"
      className="border-b border-[#654B3C]/30 bg-[var(--bg-surface)] px-4 sm:px-6 py-2.5"
    >
      <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-2.5 text-xs">
        <div className="flex items-start sm:items-center gap-2 text-[var(--text-primary)]">
          <Info className="w-4 h-4 text-[#654B3C] dark:text-[#D9B9A6] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
          <span>
            <strong>Translation not yet available</strong> for{' '}
            <span lang={learningMeta.htmlLang}>{learningMeta.nativeLabel}</span> ({learningMeta.englishLabel}).
            Showing original English learning content — no unreviewed translations are generated automatically.
          </span>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setLearningLocale('en')}
            className="font-medium text-[var(--accent-primary)] hover:underline"
          >
            Switch to English
          </button>
          <button
            type="button"
            onClick={openLanguageModal}
            className="inline-flex items-center gap-1 rounded-md border border-[var(--border-strong)] px-2.5 py-1 font-medium text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)]"
          >
            <Globe className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Language Settings</span>
          </button>
        </div>
      </div>
    </div>
  );
}
