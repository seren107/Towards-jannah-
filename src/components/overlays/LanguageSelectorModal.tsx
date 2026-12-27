import { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Check, Clock, Globe, Info, Search, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import type { LocaleCode } from '../../i18n/types';
import { QURAN_TRANSLATION_EDITIONS } from '../../lib/quranDataLoader';

export function LanguageSelectorModal() {
  const {
    locales,
    recentLocales,
    learningLocale,
    quranTranslationId,
    languageModalOpen,
    closeLanguageModal,
    setLearningLocale,
    setQuranTranslationId,
  } = useLanguage();

  const [tab, setTab] = useState<'learning' | 'quran' | 'interface'>('learning');
  const [query, setQuery] = useState('');
  const [draftLearning, setDraftLearning] = useState<LocaleCode>(learningLocale);
  const [draftQuran, setDraftQuran] = useState<string>(quranTranslationId);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!languageModalOpen) return;
    setDraftLearning(learningLocale);
    setDraftQuran(quranTranslationId);
    setQuery('');
    const timer = window.setTimeout(() => searchRef.current?.focus(), 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLanguageModal();
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [languageModalOpen, learningLocale, quranTranslationId, closeLanguageModal]);

  const filteredLocales = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return locales;
    return locales.filter(
      (l) =>
        l.englishLabel.toLowerCase().includes(q) ||
        l.nativeLabel.toLowerCase().includes(q) ||
        l.code.toLowerCase().includes(q),
    );
  }, [locales, query]);

  const previewMeta = useMemo(
    () => locales.find((l) => l.code === draftLearning) ?? locales[0],
    [locales, draftLearning],
  );

  const previewQuran = useMemo(
    () =>
      QURAN_TRANSLATION_EDITIONS.find((ed) => ed.id === draftQuran) ??
      QURAN_TRANSLATION_EDITIONS[0],
    [draftQuran],
  );

  const recentMetas = useMemo(
    () =>
      recentLocales
        .map((code) => locales.find((l) => l.code === code))
        .filter((item): item is NonNullable<typeof item> => Boolean(item)),
    [recentLocales, locales],
  );

  if (!languageModalOpen) return null;

  const handleApply = () => {
    setLearningLocale(draftLearning);
    setQuranTranslationId(draftQuran);
    closeLanguageModal();
  };

  const handleReset = () => {
    setDraftLearning('en');
    setDraftQuran(QURAN_TRANSLATION_EDITIONS[0].id);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lang-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeLanguageModal();
      }}
    >
      <div
        dir="ltr"
        lang="en"
        className="w-full max-w-2xl max-h-[90vh] flex flex-col rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl overflow-hidden"
      >
        {/* Header — always English interface */}
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] px-5 py-4">
          <div className="space-y-1">
            <h2
              id="lang-modal-title"
              className="font-serif text-2xl font-medium text-[var(--text-primary)] flex items-center gap-2"
            >
              <Globe className="w-5 h-5 text-[var(--accent-primary)]" aria-hidden="true" />
              <span>Language Preferences</span>
            </h2>
            <p className="text-xs text-[var(--text-secondary)]">
              Interface controls stay in English while learning content and Quran translation update independently.
            </p>
          </div>
          <button
            type="button"
            onClick={closeLanguageModal}
            aria-label="Close language settings"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Section Tabs */}
        <div
          role="tablist"
          aria-label="Language settings sections"
          className="flex border-b border-[var(--border-subtle)] px-5 gap-6 text-xs font-medium bg-[var(--bg-canvas)]/50"
        >
          {(
            [
              { id: 'learning', label: 'Learning Language' },
              { id: 'quran', label: 'Quran Translation' },
              { id: 'interface', label: 'Interface Language' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={`py-3 border-b-2 transition-colors whitespace-nowrap ${
                tab === item.id
                  ? 'border-[var(--accent-primary)] text-[var(--text-primary)] font-semibold'
                  : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {tab === 'learning' && (
            <>
              {/* Search languages */}
              <div className="relative">
                <Search
                  className="w-4 h-4 text-[var(--text-muted)] absolute start-3 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  ref={searchRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search languages (e.g. Urdu, Arabic, Hindi, Bengali)…"
                  className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] ps-9 pe-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)]"
                />
              </div>

              {/* Recent languages */}
              {recentMetas.length > 0 && !query.trim() && (
                <div className="space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--text-muted)] flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Recently Selected</span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {recentMetas.map((meta) => {
                      const active = draftLearning === meta.code;
                      return (
                        <button
                          key={meta.code}
                          type="button"
                          onClick={() => setDraftLearning(meta.code)}
                          className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs transition-colors ${
                            active
                              ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-text)] font-medium'
                              : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                          }`}
                        >
                          <span lang={meta.htmlLang} dir={meta.dir}>
                            {meta.nativeLabel}
                          </span>
                          <span className="opacity-75">({meta.shortCode})</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Language grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {filteredLocales.map((item) => {
                  const selected = draftLearning === item.code;
                  const available = item.contentStatus !== 'not_yet_available';
                  return (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => setDraftLearning(item.code)}
                      aria-pressed={selected}
                      className={`flex items-start justify-between gap-2 rounded-lg border p-3.5 text-start transition-colors ${
                        selected
                          ? 'border-[var(--accent-primary)] bg-[var(--bg-canvas)] ring-1 ring-[var(--accent-primary)]/40'
                          : 'border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <div className="space-y-0.5 min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            lang={item.htmlLang}
                            dir={item.dir}
                            className="text-sm font-semibold text-[var(--text-primary)]"
                          >
                            {item.nativeLabel}
                          </span>
                          <span className="text-[10px] font-medium uppercase text-[var(--text-muted)]">
                            {item.dir}
                          </span>
                        </div>
                        <p className="text-xs text-[var(--text-secondary)]">
                          {item.englishLabel}
                        </p>
                        <p
                          className={`text-[11px] font-medium ${
                            available
                              ? 'text-[var(--accent-primary)]'
                              : 'text-[#654B3C] dark:text-[#D9B9A6]'
                          }`}
                        >
                          {available ? 'Content pack ready' : 'Translation not yet available'}
                        </p>
                      </div>
                      {selected && (
                        <Check
                          className="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
              {filteredLocales.length === 0 && (
                <p className="text-sm text-[var(--text-muted)] text-center py-6">
                  No matching language found for &ldquo;{query}&rdquo;.
                </p>
              )}
            </>
          )}

          {tab === 'quran' && (
            <div className="space-y-4">
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                Original Arabic Quran script (<code>quran-uthmani</code>, full harakat) is always preserved verbatim. Choose your preferred attributed translation independently of the learning language.
              </p>
              <div className="space-y-2.5">
                {QURAN_TRANSLATION_EDITIONS.map((ed) => {
                  const selected = draftQuran === ed.id;
                  return (
                    <button
                      key={ed.id}
                      type="button"
                      onClick={() => setDraftQuran(ed.id)}
                      aria-pressed={selected}
                      className={`w-full flex items-start justify-between gap-3 rounded-lg border p-4 text-start transition-colors ${
                        selected
                          ? 'border-[var(--accent-primary)] bg-[var(--bg-canvas)] ring-1 ring-[var(--accent-primary)]/40'
                          : 'border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <BookOpen className="w-4 h-4 text-[var(--accent-primary)] shrink-0" />
                          <span className="text-sm font-semibold text-[var(--text-primary)]">
                            {ed.label}
                          </span>
                          <span className="text-[10px] uppercase text-[var(--text-muted)]">
                            {ed.dir}
                          </span>
                        </div>
                        <p className="text-xs text-[var(--text-secondary)]">
                          Translator: {ed.translator} · Edition <code>{ed.id}</code>
                        </p>
                      </div>
                      {selected && (
                        <Check className="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>
              <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
                Additional languages (Arabic tafseer, Bengali, Turkish, French, Spanish, Indonesian, Malay, Persian) are planned only after verified, attributed editions undergo scholarly approval.
              </p>
            </div>
          )}

          {tab === 'interface' && (
            <div className="space-y-4">
              <div className="rounded-lg border border-[var(--accent-primary)]/40 bg-[var(--bg-canvas)] p-4 flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    English (Default — Active)
                  </p>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    Navigation menus, buttons, search interface, settings, notifications, error messages, and accessibility labels stay in English (LTR) for consistent app usability regardless of your selected learning language.
                  </p>
                </div>
                <Check className="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-1" />
              </div>

              <div className="rounded-lg border border-[var(--border-subtle)] p-4 flex items-start gap-2.5 text-xs text-[var(--text-secondary)]">
                <Info className="w-4 h-4 text-[#654B3C] dark:text-[#D9B9A6] shrink-0 mt-0.5" />
                <p>
                  Switching your learning language to Urdu, Arabic, or Persian scopes right-to-left (RTL) direction only to the learning content blocks — the global navigation layout never flips.
                </p>
              </div>
            </div>
          )}

          {/* Live Preview before applying */}
          <div className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--text-muted)]">
              <span className="font-semibold uppercase tracking-wide text-[var(--accent-primary)]">
                Preview Before Applying
              </span>
              <span>
                Learning: {previewMeta.englishLabel} ({previewMeta.dir.toUpperCase()}) · Quran: {previewQuran.label}
              </span>
            </div>
            <div
              dir={previewMeta.dir}
              lang={previewMeta.htmlLang}
              className="space-y-1 pt-1"
            >
              <p className="font-serif text-xl font-medium text-[var(--text-primary)]">
                {previewMeta.previewTitle}
              </p>
              <p className="text-xs text-[var(--text-secondary)]">
                {previewMeta.previewSubtitle}
              </p>
            </div>
            {previewMeta.contentStatus === 'not_yet_available' && (
              <p className="text-[11px] text-[#654B3C] dark:text-[#D9B9A6] pt-1">
                Notice: Original English content will be shown with a clear &ldquo;Translation not yet available&rdquo; indicator.
              </p>
            )}
          </div>
        </div>

        {/* Footer — always English controls */}
        <div className="border-t border-[var(--border-subtle)] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 bg-[var(--bg-surface)]">
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            Reset to English
          </button>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={closeLanguageModal}
              className="rounded-md border border-[var(--border-strong)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)]"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleApply}
              className="rounded-md bg-[var(--accent-primary)] px-5 py-2 text-xs font-medium text-[var(--accent-text)] hover:bg-[var(--accent-primary-hover)]"
            >
              Apply Preferences
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
