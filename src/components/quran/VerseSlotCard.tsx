import { useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  Check,
  CheckCircle2,
  Copy,
  Share2,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import type {
  QuranTranslationConfig,
  QuranTypographyPrefs,
  QuranVerse,
} from '../../types/quran';
import { QuranStatusLabel } from './QuranStatusLabel';

interface VerseSlotCardProps {
  verse: QuranVerse;
  surahName: string;
  selectedTranslation: QuranTranslationConfig;
  typography: QuranTypographyPrefs;
  bookmarked: boolean;
  isLastRead: boolean;
  highlighted?: boolean;
  onToggleBookmark: () => void;
  onMarkRead: () => void;
  onOpenTafseer: () => void;
}

const ARABIC_SCALE_CLASSES: Record<QuranTypographyPrefs['arabicScale'], string> = {
  sm: 'text-xl sm:text-2xl leading-[2]',
  md: 'text-2xl sm:text-[28px] leading-[2.1]',
  lg: 'text-[28px] sm:text-3xl leading-[2.2]',
  xl: 'text-3xl sm:text-4xl leading-[2.3]',
};

const TRANS_SCALE_CLASSES: Record<QuranTypographyPrefs['translationScale'], string> = {
  sm: 'text-sm leading-relaxed',
  md: 'text-[15px] leading-relaxed',
  lg: 'text-base sm:text-lg leading-relaxed',
};

export function VerseSlotCard({
  verse,
  surahName,
  selectedTranslation,
  typography,
  bookmarked,
  isLastRead,
  highlighted = false,
  onToggleBookmark,
  onMarkRead,
  onOpenTafseer,
}: VerseSlotCardProps) {
  const { locale, t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const refText = `Quran ${verse.surahNumber}:${verse.verseNumber} (${surahName})`;
  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}#/quran/surah/${verse.surahNumber}?v=${verse.verseNumber}`
      : `#/quran/surah/${verse.surahNumber}?v=${verse.verseNumber}`;

  const matchedTranslation = verse.translations.find(
    (entry) =>
      entry.translationId === selectedTranslation.id && entry.status === 'verified',
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${refText} — ${shareUrl}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleShare = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: refText, text: refText, url: shareUrl });
        return;
      } catch {
        // User cancelled or share unavailable; fallback to copy
      }
    }
    await handleCopy();
  };

  const editionLabel =
    selectedTranslation.displayLabel[locale] || selectedTranslation.displayLabel.en;

  return (
    <article
      id={`verse-${verse.verseNumber}`}
      className={`rounded-lg border p-5 sm:p-7 space-y-5 transition-colors ${
        highlighted
          ? 'border-[#C6A45B] bg-[#FAF7F0] dark:bg-[#0F382D]'
          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]'
      }`}
    >
      {/* Top reference row + local actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-3.5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
          <span className="font-semibold tabular-nums text-[var(--text-primary)]">
            {verse.surahNumber}:{verse.verseNumber}
          </span>
          <span aria-hidden="true" className="text-[#C6A45B]">
            ·
          </span>
          <QuranStatusLabel status={verse.verificationStatus} />
        </div>

        <div className="flex flex-wrap items-center gap-1 sm:gap-1.5">
          <button
            type="button"
            onClick={onMarkRead}
            className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              isLastRead
                ? 'bg-[#174B3B]/12 dark:bg-[#C6A45B]/18 text-[var(--accent-primary)]'
                : 'text-[var(--text-secondary)] hover:bg-[#092D24]/5 dark:hover:bg-[#F5F0E5]/8'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>
              {isLastRead ? t.quranSection.markedLastRead : t.quranSection.markLastRead}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleBookmark}
            aria-pressed={bookmarked}
            className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              bookmarked
                ? 'bg-[#C6A45B]/18 text-[var(--accent-primary)]'
                : 'text-[var(--text-secondary)] hover:bg-[#092D24]/5 dark:hover:bg-[#F5F0E5]/8'
            }`}
          >
            {bookmarked ? (
              <BookmarkCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <Bookmark className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            )}
            <span>
              {bookmarked ? t.quranSection.bookmarkedVerse : t.quranSection.bookmarkVerse}
            </span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs text-[var(--text-secondary)] hover:bg-[#092D24]/5 dark:hover:bg-[#F5F0E5]/8 transition-colors whitespace-nowrap"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
            ) : (
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{copied ? t.quranSection.copiedRef : t.quranSection.copyRef}</span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            aria-label={t.quranSection.shareRef}
            className="inline-flex items-center justify-center h-8 w-8 rounded-md text-[var(--text-secondary)] hover:bg-[#092D24]/5 dark:hover:bg-[#F5F0E5]/8 transition-colors"
          >
            <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Prominent Arabic RTL Quran text area (strictly empty placeholder unless verified) */}
      {verse.verificationStatus === 'verified' && verse.arabicText ? (
        <div
          dir="rtl"
          lang="ar"
          className={`arabic-text text-end text-[var(--text-primary)] py-2 ${ARABIC_SCALE_CLASSES[typography.arabicScale]}`}
        >
          {verse.arabicText}
        </div>
      ) : (
        <div
          dir="rtl"
          lang="ar"
          className="rounded-md border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface-muted)]/70 px-5 py-5 space-y-1.5"
        >
          <p className="text-xs text-[var(--text-muted)] text-start" dir="auto">
            {t.quranSection.arabicSlotHeading}
          </p>
          <p
            className="text-xs leading-relaxed text-[var(--text-secondary)] text-start"
            dir="auto"
          >
            {t.quranSection.arabicSlotNote}
          </p>
        </div>
      )}

      {/* Clearly separated translation area */}
      <div className="space-y-1.5 pt-1">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
          <span>{editionLabel}</span>
          <span>
            {matchedTranslation
              ? `${matchedTranslation.translatorName} · ${matchedTranslation.sourceAttribution}`
              : t.quranSection.translatorPendingLabel}
          </span>
        </div>

        {matchedTranslation ? (
          <p
            className={`text-[var(--text-primary)] ${TRANS_SCALE_CLASSES[typography.translationScale]}`}
          >
            {matchedTranslation.text}
          </p>
        ) : (
          <p
            className={`italic text-[var(--text-muted)] ${TRANS_SCALE_CLASSES[typography.translationScale]}`}
          >
            {t.quranSection.translationSlotNote}
          </p>
        )}
      </div>

      {/* Tafseer reference row */}
      <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3 text-xs">
        <span className="text-[var(--text-muted)]">
          {t.quranSection.tafseerSlotLabel}
        </span>
        <button
          type="button"
          onClick={onOpenTafseer}
          className="font-medium text-[var(--accent-primary)] hover:underline whitespace-nowrap"
        >
          {t.quranSection.openTafseerHub}
        </button>
      </div>
    </article>
  );
}
