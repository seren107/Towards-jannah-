import { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Check,
  CheckCircle2,
  Copy,
  RefreshCw,
  Share2,
} from 'lucide-react';
import { Breadcrumb } from '../components/library/Breadcrumb';
import { EmptyState } from '../components/library/EmptyState';
import { QuranAudioPlaceholder } from '../components/quran/QuranAudioPlaceholder';
import { QuranStatusLabel } from '../components/quran/QuranStatusLabel';
import { useLanguage } from '../context/LanguageContext';
import { getAudioForSurah } from '../data/quranResources';
import { getSurahByNumber } from '../data/quranSurahs';
import {
  QURAN_TRANSLATION_EDITIONS,
  loadSurahData,
  type ImportedSurahData,
} from '../lib/quranDataLoader';
import type { QuranTypographyPrefs, ReadingProgressState } from '../types/quran';

interface SurahReadingPageProps {
  surahNumber: number;
  initialVerse?: number;
  progress: ReadingProgressState;
  typography: QuranTypographyPrefs;
  isBookmarked: (surahNumber: number, verseNumber: number) => boolean;
  onToggleBookmark: (surahNumber: number, verseNumber: number) => void;
  onMarkRead: (surahNumber: number, verseNumber: number) => void;
  onSetArabicScale: (scale: QuranTypographyPrefs['arabicScale']) => void;
  onSetTranslationScale: (scale: QuranTypographyPrefs['translationScale']) => void;
  onNavigate: (path: string) => void;
}

const ARABIC_SCALE_CLASSES: Record<QuranTypographyPrefs['arabicScale'], string> = {
  sm: 'text-xl sm:text-2xl leading-[2.15]',
  md: 'text-2xl sm:text-[30px] leading-[2.25]',
  lg: 'text-[28px] sm:text-3xl leading-[2.35]',
  xl: 'text-3xl sm:text-4xl leading-[2.45]',
};

const TRANS_SCALE_CLASSES: Record<QuranTypographyPrefs['translationScale'], string> = {
  sm: 'text-sm leading-relaxed',
  md: 'text-[15px] leading-relaxed',
  lg: 'text-base sm:text-lg leading-relaxed',
};

/**
 * Enforced Surah reading order:
 * 1. Complete Surah name in Arabic
 * 2. English Surah name & metadata
 * 3. Complete Arabic Surah text (all verses in order, full harakat)
 * 4. Complete translation of the same Surah (same verse order, attributed)
 * 5. Tafseer & explanation section (placeholder until scholar-reviewed)
 */
export function SurahReadingPage({
  surahNumber,
  initialVerse,
  progress,
  typography,
  isBookmarked,
  onToggleBookmark,
  onMarkRead,
  onSetArabicScale,
  onSetTranslationScale,
  onNavigate,
}: SurahReadingPageProps) {
  const { t, quranTranslationId, setQuranTranslationId } = useLanguage();
  const surah = getSurahByNumber(surahNumber);

  const selectedEditionId = quranTranslationId;
  const setSelectedEditionId = setQuranTranslationId;
  const [surahData, setSurahData] = useState<ImportedSurahData | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [jumpInput, setJumpInput] = useState('');
  const [copiedVerse, setCopiedVerse] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<'continuous' | 'verse-list'>('continuous');

  const fetchSurah = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const data = await loadSurahData(surahNumber);
      setSurahData(data);
    } catch (err) {
      setSurahData(null);
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Unknown network or validation error while loading Surah data.',
      );
    } finally {
      setLoading(false);
    }
  }, [surahNumber]);

  useEffect(() => {
    fetchSurah();
  }, [fetchSurah]);

  useEffect(() => {
    if (!loading && surahData && initialVerse && initialVerse >= 1 && initialVerse <= surahData.numberOfAyahs) {
      window.setTimeout(() => {
        document.getElementById(`verse-${initialVerse}`)?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
      }, 120);
    }
  }, [loading, surahData, initialVerse]);

  if (!surah) {
    return (
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10 py-20">
        <EmptyState
          title={t.quranSection.surahNotFound}
          description={t.quranSection.searchScopeNote}
          action={
            <button
              type="button"
              onClick={() => onNavigate('#/quran')}
              className="rounded-md bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-medium text-[var(--accent-text)]"
            >
              {t.quranSection.backToSurahs}
            </button>
          }
        />
      </div>
    );
  }

  const audio = getAudioForSurah(surah.number);
  const selectedEdition =
    QURAN_TRANSLATION_EDITIONS.find((ed) => ed.id === selectedEditionId) ??
    QURAN_TRANSLATION_EDITIONS[0];

  const revLabel =
    surah.revelationType === 'meccan'
      ? t.quranSection.revelationMeccanLabel
      : surah.revelationType === 'medinan'
        ? t.quranSection.revelationMedinanLabel
        : t.quranSection.revelationPendingLabel;

  const prevSurah = surah.number > 1 ? getSurahByNumber(surah.number - 1) : undefined;
  const nextSurah = surah.number < 114 ? getSurahByNumber(surah.number + 1) : undefined;

  const handleJump = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(jumpInput.trim());
    if (!Number.isInteger(num) || num < 1 || num > surah.verseCount) return;
    setJumpInput('');
    document.getElementById(`verse-${num}`)?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  };

  const handleCopyVerse = async (verseNumber: number, arabic?: string) => {
    const transText = surahData?.verses[verseNumber - 1]?.translations[selectedEdition.id] ?? '';
    const refText = `Quran ${surah.number}:${verseNumber} (${surah.englishName})`;
    const shareUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}${window.location.pathname}#/quran/surah/${surah.number}?v=${verseNumber}`
        : `#/quran/surah/${surah.number}?v=${verseNumber}`;
    const payload = arabic
      ? `${refText}\n${arabic}\n${transText}\n[${selectedEdition.translator}]\n${shareUrl}`
      : `${refText} — ${shareUrl}`;
    try {
      await navigator.clipboard.writeText(payload);
      setCopiedVerse(verseNumber);
      window.setTimeout(() => setCopiedVerse(null), 1800);
    } catch {
      setCopiedVerse(null);
    }
  };

  const handleShareVerse = async (verseNumber: number) => {
    const refText = `Quran ${surah.number}:${verseNumber} (${surah.englishName})`;
    const shareUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}${window.location.pathname}#/quran/surah/${surah.number}?v=${verseNumber}`
        : `#/quran/surah/${surah.number}?v=${verseNumber}`;
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: refText, text: refText, url: shareUrl });
        return;
      } catch {
        // Fallback to copy
      }
    }
    await handleCopyVerse(verseNumber, surahData?.verses[verseNumber - 1]?.arabicText);
  };

  return (
    <div className="w-full">
      {/* 1. Complete Surah name in Arabic -> 2. English Surah name & metadata */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 backdrop-blur-sm">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10 py-10 sm:py-14 space-y-6">
          <Breadcrumb
            items={[
              { label: t.libraryPage.breadcrumbHome, onClick: () => onNavigate('#/') },
              { label: t.quranSection.title, onClick: () => onNavigate('#/quran') },
              { label: `${surah.number}. ${surah.englishName}` },
            ]}
          />

          <div className="space-y-4">
            <p
              dir="rtl"
              lang="ar"
              className="arabic-text text-4xl sm:text-6xl text-[var(--text-primary)] leading-tight text-center sm:text-start"
            >
              {surahData?.arabicName || surah.arabicName}
            </p>

            <div className="space-y-2.5 pt-2 border-t border-[var(--border-subtle)]">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--text-muted)]">
                <span className="tabular-nums font-semibold text-[var(--text-primary)]">
                  Surah {surah.number}
                </span>
                <span aria-hidden="true">·</span>
                <span>{revLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {surahData?.numberOfAyahs ?? surah.verseCount} {t.quranSection.versesLabel}
                </span>
                <span aria-hidden="true">·</span>
                <QuranStatusLabel status={surahData ? 'under_review' : 'not_yet_added'} />
              </div>

              <h1 className="font-serif text-[clamp(2.25rem,4vw,3.4rem)] font-medium leading-[1.1] text-[var(--text-primary)]">
                {surah.englishName}
                {surahData?.englishNameTranslation && (
                  <span className="block sm:inline sm:ms-3 font-serif italic text-xl sm:text-2xl text-[var(--text-secondary)]">
                    — {surahData.englishNameTranslation}
                  </span>
                )}
              </h1>

              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                Source: AlQuran Cloud API (<code>quran-uthmani</code>) · Review status: Imported &amp; validated automatically; formal scholarly verification remains pending.
              </p>
            </div>
          </div>

          <nav aria-label="Surah reading sections" className="flex flex-wrap gap-2 pt-2 text-xs font-medium">
            <a
              href="#arabic-surah-section"
              className="rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
            >
              Complete Arabic Surah
            </a>
            <a
              href="#translation-surah-section"
              className="rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
            >
              Complete Translation
            </a>
            <a
              href="#tafseer-surah-section"
              className="rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
            >
              Tafseer
            </a>
          </nav>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10 py-10 sm:py-14 space-y-10">
        {/* Reading controls */}
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-end">
            <div className="md:col-span-5 space-y-1.5">
              <label
                htmlFor="translation-select"
                className="block text-xs font-medium text-[var(--text-primary)]"
              >
                {t.quranSection.translationSelectorLabel}
              </label>
              <select
                id="translation-select"
                value={selectedEditionId}
                onChange={(e) => setSelectedEditionId(e.target.value)}
                className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]"
              >
                {QURAN_TRANSLATION_EDITIONS.map((ed) => (
                  <option key={ed.id} value={ed.id}>
                    {ed.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-4 flex flex-wrap gap-4">
              <div className="space-y-1.5">
                <span className="block text-xs font-medium text-[var(--text-primary)]">
                  {t.quranSection.arabicTextSizeLabel}
                </span>
                <div className="inline-flex rounded-md border border-[var(--border-subtle)] overflow-hidden">
                  {(['sm', 'md', 'lg', 'xl'] as const).map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => onSetArabicScale(sz)}
                      aria-pressed={typography.arabicScale === sz}
                      className={`px-2.5 py-1.5 text-xs uppercase transition-colors ${
                        typography.arabicScale === sz
                          ? 'bg-[var(--accent-primary)] text-[var(--accent-text)] font-semibold'
                          : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="block text-xs font-medium text-[var(--text-primary)]">
                  {t.quranSection.translationTextSizeLabel}
                </span>
                <div className="inline-flex rounded-md border border-[var(--border-subtle)] overflow-hidden">
                  {(['sm', 'md', 'lg'] as const).map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => onSetTranslationScale(sz)}
                      aria-pressed={typography.translationScale === sz}
                      className={`px-2.5 py-1.5 text-xs uppercase transition-colors ${
                        typography.translationScale === sz
                          ? 'bg-[var(--accent-primary)] text-[var(--accent-text)] font-semibold'
                          : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <form onSubmit={handleJump} className="md:col-span-3 flex items-end gap-2">
              <div className="flex-1 space-y-1.5">
                <label
                  htmlFor="jump-verse"
                  className="block text-xs font-medium text-[var(--text-primary)]"
                >
                  {t.quranSection.jumpToVerseLabel} (1–{surah.verseCount})
                </label>
                <input
                  id="jump-verse"
                  type="number"
                  min={1}
                  max={surah.verseCount}
                  value={jumpInput}
                  onChange={(e) => setJumpInput(e.target.value)}
                  placeholder="1"
                  className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1.5 text-sm text-[var(--text-primary)] tabular-nums"
                />
              </div>
              <button
                type="submit"
                className="rounded-md border border-[var(--border-strong)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)]"
              >
                Go
              </button>
            </form>
          </div>

          <div className="border-t border-[var(--border-subtle)] pt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
            <span>
              Arabic Reading Style:{' '}
              <button
                type="button"
                onClick={() => setViewMode('continuous')}
                className={`ms-1 font-medium ${viewMode === 'continuous' ? 'text-[var(--accent-primary)] underline' : 'hover:text-[var(--text-primary)]'}`}
              >
                Continuous Mushaf Flow
              </button>
              <span className="mx-1.5">·</span>
              <button
                type="button"
                onClick={() => setViewMode('verse-list')}
                className={`font-medium ${viewMode === 'verse-list' ? 'text-[var(--accent-primary)] underline' : 'hover:text-[var(--text-primary)]'}`}
              >
                Verse-Numbered Rows (Actions)
              </button>
            </span>
            <span>Translation Attribution: {selectedEdition.translator}</span>
          </div>
        </div>

        {/* Loading state */}
        {loading && (
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-10 text-center space-y-2">
            <p className="font-serif text-2xl text-[var(--text-primary)]">
              Loading Surah {surah.number}: {surah.englishName}…
            </p>
            <p className="text-xs text-[var(--text-muted)]">
              Validating Arabic verse count, continuity, and translation alignment.
            </p>
          </div>
        )}

        {/* Explicit error fallback (never fake verses!) */}
        {!loading && errorMsg && (
          <div className="rounded-lg border border-[#8A2E2E]/40 bg-[var(--bg-surface)] p-6 sm:p-8 space-y-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-[#8A2E2E] dark:text-[#E59898] shrink-0 mt-0.5" />
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-serif text-2xl text-[var(--text-primary)]">
                    Unable to Load Surah Data
                  </h2>
                  <QuranStatusLabel status="not_yet_added" />
                </div>
                <p className="text-sm text-[var(--text-secondary)]">
                  Technical reason: {errorMsg}
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  No placeholder or fabricated verses are displayed. Please check your internet connection or retry.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={fetchSurah}
              className="inline-flex items-center gap-2 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-xs font-medium text-[var(--accent-text)]"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retry loading Surah</span>
            </button>
          </div>
        )}

        {!loading && surahData && (
          <>
            <QuranAudioPlaceholder
              surahNumber={surah.number}
              surahName={surah.englishName}
              audio={audio}
            />

            {/* 3. COMPLETE ARABIC SURAH SECTION */}
            <section
              id="arabic-surah-section"
              aria-labelledby="arabic-surah-heading"
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-10 space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[var(--accent-primary)]">
                    Complete Arabic Surah · {surahData.numberOfAyahs} Verses (Uthmani Script)
                  </p>
                  <h2
                    id="arabic-surah-heading"
                    className="font-serif text-2xl sm:text-3xl font-medium text-[var(--text-primary)]"
                  >
                    {surahData.arabicName}
                  </h2>
                </div>
                <QuranStatusLabel status="under_review" />
              </div>

              {viewMode === 'continuous' ? (
                <div
                  dir="rtl"
                  lang="ar"
                  className={`arabic-text text-justify text-[var(--text-primary)] ${ARABIC_SCALE_CLASSES[typography.arabicScale]}`}
                >
                  {surahData.verses.map((v) => (
                    <span
                      key={v.numberInSurah}
                      id={`verse-${v.numberInSurah}`}
                      className={
                        initialVerse === v.numberInSurah
                          ? 'rounded bg-[var(--accent-primary)]/15 px-1'
                          : undefined
                      }
                    >
                      {v.arabicText}{' '}
                      <span className="inline-flex items-center justify-center rounded-full border border-[var(--border-strong)] px-1.5 py-0.5 text-[11px] font-sans tabular-nums text-[var(--accent-primary)] align-middle mx-1">
                        {v.numberInSurah}
                      </span>{' '}
                    </span>
                  ))}
                </div>
              ) : (
                <div dir="rtl" lang="ar" className="divide-y divide-[var(--border-subtle)]">
                  {surahData.verses.map((v) => {
                    const saved = isBookmarked(surah.number, v.numberInSurah);
                    const isLastRead =
                      progress.lastReadSurah === surah.number &&
                      progress.lastReadVerse === v.numberInSurah;
                    return (
                      <div
                        key={v.numberInSurah}
                        id={`verse-${v.numberInSurah}`}
                        className={`py-5 first:pt-1 last:pb-1 space-y-2.5 ${
                          initialVerse === v.numberInSurah
                            ? 'bg-[var(--accent-primary)]/10 -mx-3 px-3 rounded-md'
                            : ''
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2" dir="ltr">
                          <span className="text-xs font-semibold tabular-nums text-[var(--text-primary)]">
                            {surah.number}:{v.numberInSurah}
                          </span>
                          <div className="flex flex-wrap items-center gap-1">
                            <button
                              type="button"
                              onClick={() => onMarkRead(surah.number, v.numberInSurah)}
                              aria-label={`Mark ${surah.number}:${v.numberInSurah} as last read`}
                              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs ${
                                isLastRead
                                  ? 'bg-[var(--accent-primary)]/15 text-[var(--accent-primary)] font-medium'
                                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                              }`}
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span className="hidden sm:inline">
                                {isLastRead ? t.quranSection.markedLastRead : t.quranSection.markLastRead}
                              </span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onToggleBookmark(surah.number, v.numberInSurah)}
                              aria-pressed={saved}
                              aria-label={`Bookmark ${surah.number}:${v.numberInSurah}`}
                              className={`inline-flex items-center rounded-md px-2 py-1 text-xs ${
                                saved
                                  ? 'text-[var(--accent-primary)]'
                                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                              }`}
                            >
                              {saved ? (
                                <BookmarkCheck className="w-3.5 h-3.5" />
                              ) : (
                                <Bookmark className="w-3.5 h-3.5" />
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleCopyVerse(v.numberInSurah, v.arabicText)}
                              aria-label={`Copy ${surah.number}:${v.numberInSurah}`}
                              className="inline-flex items-center rounded-md px-2 py-1 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                            >
                              {copiedVerse === v.numberInSurah ? (
                                <Check className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleShareVerse(v.numberInSurah)}
                              aria-label={`Share ${surah.number}:${v.numberInSurah}`}
                              className="inline-flex items-center rounded-md px-2 py-1 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                            >
                              <Share2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <p
                          className={`arabic-text text-end text-[var(--text-primary)] ${ARABIC_SCALE_CLASSES[typography.arabicScale]}`}
                        >
                          {v.arabicText}{' '}
                          <span className="inline-block text-xs font-sans tabular-nums text-[var(--accent-primary)] ms-1">
                            ({v.numberInSurah})
                          </span>
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* 4. COMPLETE TRANSLATION SECTION */}
            <section
              id="translation-surah-section"
              aria-labelledby="translation-surah-heading"
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-10 space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[var(--accent-primary)]">
                    Complete Translation · {selectedEdition.label}
                  </p>
                  <h2
                    id="translation-surah-heading"
                    className="font-serif text-2xl sm:text-3xl font-medium text-[var(--text-primary)]"
                  >
                    {surah.englishName} — Translation
                  </h2>
                </div>
                <QuranStatusLabel status="under_review" />
              </div>

              <p className="text-xs text-[var(--text-muted)]">
                Translator / Edition: <strong className="text-[var(--text-primary)]">{selectedEdition.translator}</strong> (Source: <code>api.alquran.cloud</code>, edition <code>{selectedEdition.id}</code>). Subject to final scholarly review.
              </p>

              <ol
                dir={selectedEdition.dir}
                lang={selectedEdition.language}
                className="divide-y divide-[var(--border-subtle)]"
              >
                {surahData.verses.map((v) => {
                  const text = v.translations[selectedEdition.id];
                  return (
                    <li
                      key={`tr-${v.numberInSurah}`}
                      className="py-3.5 first:pt-1 last:pb-1 flex items-baseline gap-3"
                    >
                      <span
                        dir="ltr"
                        className="text-xs font-semibold tabular-nums text-[var(--accent-primary)] shrink-0"
                      >
                        {surah.number}:{v.numberInSurah}
                      </span>
                      <p
                        className={`text-[var(--text-primary)] ${TRANS_SCALE_CLASSES[typography.translationScale]}`}
                      >
                        {text || 'Translation record unavailable for this verse.'}
                      </p>
                    </li>
                  );
                })}
              </ol>
            </section>

            {/* 5. TAFSEER SECTION */}
            <section
              id="tafseer-surah-section"
              aria-labelledby="tafseer-surah-heading"
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#654B3C] dark:text-[#D9B9A6]">
                    Tafseer &amp; Explanation
                  </p>
                  <h2
                    id="tafseer-surah-heading"
                    className="font-serif text-2xl sm:text-3xl font-medium text-[var(--text-primary)]"
                  >
                    {surah.englishName} — Tafseer Notes
                  </h2>
                </div>
                <QuranStatusLabel status="not_yet_added" />
              </div>

              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                Verified Tafseer for Surah {surah.number} has not yet been imported. No unreviewed commentary or AI-generated explanation is displayed here.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('#/quran/tafseer')}
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] px-4 py-2 text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
              >
                <span>{t.quranSection.openTafseerHub}</span>
                <ArrowRight className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
              </button>
            </section>
          </>
        )}

        {/* Previous / Next Surah */}
        <div className="border-t border-[var(--border-subtle)] pt-8 flex flex-wrap items-center justify-between gap-4">
          {prevSurah ? (
            <button
              type="button"
              onClick={() => onNavigate(`#/quran/surah/${prevSurah.number}`)}
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-primary)] hover:underline"
            >
              <ArrowLeft className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
              <span>
                {t.quranSection.prevSurah}: {prevSurah.englishName}
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('#/quran')}
              className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <ArrowLeft className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
              <span>{t.quranSection.backToSurahs}</span>
            </button>
          )}

          {nextSurah && (
            <button
              type="button"
              onClick={() => onNavigate(`#/quran/surah/${nextSurah.number}`)}
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-primary)] hover:underline"
            >
              <span>
                {t.quranSection.nextSurah}: {nextSurah.englishName}
              </span>
              <ArrowRight className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
