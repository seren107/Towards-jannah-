import { useLanguage } from '../../context/LanguageContext';
import type { SurahMetadata } from '../../types/quran';

interface SurahCardProps {
  surah: SurahMetadata;
  readUpTo?: number;
  onSelect: (surahNumber: number) => void;
}

export function SurahCard({ surah, readUpTo, onSelect }: SurahCardProps) {
  const { t } = useLanguage();

  const revLabel =
    surah.revelationType === 'meccan'
      ? t.quranSection.revelationMeccanLabel
      : surah.revelationType === 'medinan'
        ? t.quranSection.revelationMedinanLabel
        : t.quranSection.revelationPendingLabel;

  const percent =
    readUpTo && readUpTo > 0
      ? Math.min(100, Math.round((readUpTo / surah.verseCount) * 100))
      : 0;

  return (
    <a
      href={`#/quran/surah/${surah.number}`}
      onClick={(e) => {
        e.preventDefault();
        onSelect(surah.number);
      }}
      className="group flex h-full flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[#C6A45B]/80 dark:hover:border-[#C6A45B]/70"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3.5 min-w-0">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-[#174B3B]/8 dark:bg-[#C6A45B]/12 text-xs font-semibold tabular-nums text-[var(--accent-primary)] shrink-0">
            {surah.number}
          </span>
          <div className="min-w-0 space-y-0.5">
            <h3 className="font-serif text-xl font-medium text-[var(--text-primary)] group-hover:text-[#174B3B] dark:group-hover:text-[#C6A45B] transition-colors leading-snug">
              {surah.englishName}
            </h3>
            <p className="text-xs text-[var(--text-muted)]">
              {surah.transliterationVerified && surah.transliteration
                ? surah.transliteration
                : `${surah.verseCount} ${t.quranSection.versesLabel}`}
            </p>
          </div>
        </div>

        <span
          dir="rtl"
          lang="ar"
          className="arabic-text text-xl sm:text-2xl text-[var(--text-primary)] shrink-0 leading-none pt-1"
        >
          {surah.arabicName}
        </span>
      </div>

      <div className="mt-5 space-y-2.5">
        <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
          <span>{revLabel}</span>
          <span className="tabular-nums">
            {surah.verseCount} {t.quranSection.versesLabel}
          </span>
        </div>

        {percent > 0 && (
          <div className="space-y-1">
            <div className="h-1 w-full rounded-full bg-[#092D24]/10 dark:bg-[#F5F0E5]/10 overflow-hidden">
              <div
                className="h-full bg-[#174B3B] dark:bg-[#C6A45B]"
                style={{ width: `${percent}%` }}
              />
            </div>
            <p className="text-[11px] text-[var(--text-muted)] tabular-nums">
              {t.quranSection.markedLastRead}: {readUpTo} / {surah.verseCount}
            </p>
          </div>
        )}
      </div>
    </a>
  );
}
