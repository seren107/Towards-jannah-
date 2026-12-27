import { useMemo, useState } from 'react';
import { Check, Globe, Monitor, Moon, Palette, RotateCcw, Save, Sparkles, Sun } from 'lucide-react';
import { Breadcrumb } from '../components/library/Breadcrumb';
import { PWAInstallButton } from '../components/pwa/PWAInstallButton';
import { useLanguage } from '../context/LanguageContext';
import { useTheme, type ThemePreference } from '../context/ThemeContext';
import {
  DARK_BACKGROUNDS,
  DARK_SHADES,
  DARK_SHADE_FAMILIES,
  LIGHT_BACKGROUNDS,
  LIGHT_SHADES,
  LIGHT_SHADE_FAMILIES,
  type CuratedShade,
} from '../data/themeShades';

interface AppearancePageProps {
  onNavigate: (path: string) => void;
}

const MODE_OPTIONS: Array<{
  id: ThemePreference;
  label: string;
  description: string;
  icon: typeof Sun;
}> = [
  {
    id: 'light',
    label: 'Light Mode',
    description: 'Peaceful flower garden & gentle sunlight',
    icon: Sun,
  },
  {
    id: 'dark',
    label: 'Dark Mode',
    description: 'Quiet crescent night & starry stillness',
    icon: Moon,
  },
  {
    id: 'system',
    label: 'System Default',
    description: 'Follows your device preference automatically',
    icon: Monitor,
  },
  {
    id: 'custom',
    label: 'Custom Theme',
    description: 'Lock any one of 200 curated shades permanently',
    icon: Palette,
  },
];

export function AppearancePage({ onNavigate }: AppearancePageProps) {
  const { t, openLanguageModal, learningMeta } = useLanguage();
  const { prefs, theme, activeShade, updatePrefs, resetAppearance, saveSnapshot } = useTheme();
  const [browseTab, setBrowseTab] = useState<'light' | 'dark'>(theme);
  const [selectedFamily, setSelectedFamily] = useState<string>('All');
  const [savedNotice, setSavedNotice] = useState(false);

  const families = browseTab === 'light' ? LIGHT_SHADE_FAMILIES : DARK_SHADE_FAMILIES;
  const allShades = browseTab === 'light' ? LIGHT_SHADES : DARK_SHADES;

  const visibleShades = useMemo(() => {
    if (selectedFamily === 'All') return allShades;
    return allShades.filter((s) => s.family === selectedFamily);
  }, [allShades, selectedFamily]);

  const handleSelectShade = (shade: CuratedShade) => {
    if (shade.mode === 'light') {
      updatePrefs({
        lightShadeId: shade.id,
        customShadeId: shade.id,
        preference: prefs.preference === 'custom' ? 'custom' : 'light',
      });
    } else {
      updatePrefs({
        darkShadeId: shade.id,
        customShadeId: shade.id,
        preference: prefs.preference === 'custom' ? 'custom' : 'dark',
      });
    }
  };

  const handleSave = () => {
    saveSnapshot();
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2400);
  };

  const handleReset = () => {
    resetAppearance();
    setSelectedFamily('All');
  };

  const handleTabSwitch = (nextTab: 'light' | 'dark') => {
    setBrowseTab(nextTab);
    setSelectedFamily('All');
  };

  return (
    <div className="w-full">
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-6">
          <Breadcrumb
            items={[
              { label: t.libraryPage.breadcrumbHome, onClick: () => onNavigate('#/') },
              { label: 'Appearance & Personalisation' },
            ]}
          />

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <p className="text-xs font-semibold tracking-wide text-[var(--accent-primary)]">
                Personalisation Studio · 100 Light + 100 Dark Curated Shades
              </p>
              <h1 className="font-serif text-[clamp(2.25rem,4.2vw,3.5rem)] font-medium text-[var(--text-primary)] leading-[1.1]">
                Shape Your Peaceful Reading Space
              </h1>
              <p className="text-[15px] sm:text-base leading-relaxed text-[var(--text-secondary)]">
                Choose between a quiet starry night, a gentle flower garden, or any of 200 harmonious shades and atmospheric backdrops. Every choice saves privately on your device — no account required.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <PWAInstallButton />
              <button
                type="button"
                onClick={openLanguageModal}
                className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] transition-colors"
              >
                <Globe className="w-4 h-4" />
                <span>Language: {learningMeta.englishLabel}</span>
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="inline-flex items-center gap-2 rounded-md bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-medium text-[var(--accent-text)] hover:bg-[var(--accent-primary-hover)] transition-colors"
              >
                {savedNotice ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
                <span>{savedNotice ? 'Preferences saved' : 'Save preference'}</span>
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset to default</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-14">
        {/* 1. Theme Mode Selector + Live Preview */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-serif text-3xl font-medium text-[var(--text-primary)]">
              Theme Mode
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {MODE_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const active = prefs.preference === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      updatePrefs({ preference: opt.id });
                      if (opt.id === 'light' || opt.id === 'dark') {
                        handleTabSwitch(opt.id);
                      }
                    }}
                    className={`flex items-start gap-3.5 rounded-lg border p-5 text-start transition-colors ${
                      active
                        ? 'border-[var(--accent-primary)] bg-[var(--bg-surface)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-md shrink-0 ${
                        active
                          ? 'bg-[var(--accent-primary)] text-[var(--accent-text)]'
                          : 'bg-[var(--bg-surface-muted)] text-[var(--text-secondary)]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-[var(--text-primary)]">
                        {opt.label}
                      </p>
                      <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                        {opt.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Reduced motion toggle */}
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 flex items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  Reduced Motion
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  Pauses subtle starlight twinkling and softens transitions for calm reading.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={prefs.reducedMotion}
                onClick={() => updatePrefs({ reducedMotion: !prefs.reducedMotion })}
                className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
                  prefs.reducedMotion
                    ? 'bg-[var(--accent-primary)]'
                    : 'bg-[var(--border-strong)]'
                }`}
              >
                <span className="sr-only">Toggle reduced motion</span>
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-[var(--bg-surface)] transition-transform ${
                    prefs.reducedMotion
                      ? 'translate-x-6 rtl:-translate-x-6'
                      : 'translate-x-1 rtl:-translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Live Preview Card */}
          <div className="lg:col-span-5 space-y-3">
            <h2 className="font-serif text-3xl font-medium text-[var(--text-primary)]">
              Live Preview
            </h2>
            <div
              className="rounded-xl border border-[var(--border-strong)] p-6 space-y-5 transition-colors"
              style={{
                backgroundColor: activeShade.bgSurface,
                color: activeShade.textPrimary,
              }}
            >
              <div className="flex items-center justify-between gap-3 text-xs">
                <span
                  className="font-semibold"
                  style={{ color: activeShade.accent }}
                >
                  {activeShade.family} · {activeShade.name}
                </span>
                <span
                  className="tabular-nums uppercase"
                  style={{ color: activeShade.textMuted }}
                >
                  {activeShade.bgCanvas}
                </span>
              </div>

              <div
                dir="rtl"
                lang="ar"
                className="arabic-text text-3xl text-center py-2 border-y"
                style={{
                  color: activeShade.textPrimary,
                  borderColor: activeShade.borderSubtle,
                }}
              >
                سورة الفاتحة
              </div>

              <div className="space-y-1.5">
                <h3 className="font-serif text-2xl font-medium" style={{ color: activeShade.textPrimary }}>
                  Quiet Reflection & Verified Study
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: activeShade.textSecondary }}>
                  Readable foreground contrast stays safeguarded across navigation, cards, buttons, and Quran reading sections.
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-1">
                <span
                  className="rounded-md px-4 py-2 text-xs font-medium"
                  style={{
                    backgroundColor: activeShade.accent,
                    color: activeShade.accentText,
                  }}
                >
                  Primary Button
                </span>
                <span
                  className="rounded-md border px-4 py-2 text-xs font-medium"
                  style={{
                    borderColor: activeShade.borderStrong,
                    color: activeShade.textPrimary,
                  }}
                >
                  Secondary Action
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Atmospheric Backgrounds */}
        <section aria-labelledby="background-heading" className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <h2
                id="background-heading"
                className="font-serif text-3xl font-medium text-[var(--text-primary)] flex items-center gap-2.5"
              >
                <Sparkles className="w-5 h-5 text-[var(--accent-primary)]" aria-hidden="true" />
                <span>Subtle Atmospheric Backgrounds</span>
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                Zero heavy image downloads — lightweight inline shapes and gradients that never distract from Quran reading.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Dark Backgrounds */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                Dark Mode Atmospheres
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {DARK_BACKGROUNDS.map((bg) => {
                  const selected = prefs.darkBg === bg.id;
                  return (
                    <button
                      key={bg.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => updatePrefs({ darkBg: bg.id })}
                      className={`rounded-lg border p-4 text-start transition-colors space-y-1 ${
                        selected
                          ? 'border-[var(--accent-primary)] bg-[var(--bg-surface)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]/65 hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-medium text-[var(--text-primary)]">
                          {bg.label}
                        </span>
                        {selected && <Check className="w-4 h-4 text-[var(--accent-primary)]" />}
                      </div>
                      <p className="text-xs text-[var(--text-secondary)]">{bg.description}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Light Backgrounds */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                Light Mode Atmospheres
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {LIGHT_BACKGROUNDS.map((bg) => {
                  const selected = prefs.lightBg === bg.id;
                  return (
                    <button
                      key={bg.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => updatePrefs({ lightBg: bg.id })}
                      className={`rounded-lg border p-4 text-start transition-colors space-y-1 ${
                        selected
                          ? 'border-[var(--accent-primary)] bg-[var(--bg-surface)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]/65 hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-medium text-[var(--text-primary)]">
                          {bg.label}
                        </span>
                        {selected && <Check className="w-4 h-4 text-[var(--accent-primary)]" />}
                      </div>
                      <p className="text-xs text-[var(--text-secondary)]">{bg.description}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Curated 100 Light / 100 Dark Shade Library */}
        <section aria-labelledby="shade-library-heading" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
            <div className="space-y-1">
              <h2
                id="shade-library-heading"
                className="font-serif text-3xl font-medium text-[var(--text-primary)]"
              >
                Curated Shade Library
              </h2>
              <p className="text-xs text-[var(--text-secondary)] tabular-nums">
                {LIGHT_SHADES.length} light shades · {DARK_SHADES.length} dark shades ({LIGHT_SHADES.length + DARK_SHADES.length} total) — select any swatch to apply immediately.
              </p>
            </div>

            <div className="inline-flex rounded-md border border-[var(--border-strong)] overflow-hidden self-start">
              <button
                type="button"
                onClick={() => handleTabSwitch('light')}
                aria-pressed={browseTab === 'light'}
                className={`px-4 py-2 text-xs font-medium transition-colors ${
                  browseTab === 'light'
                    ? 'bg-[var(--accent-primary)] text-[var(--accent-text)]'
                    : 'bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                }`}
              >
                100 Light Shades
              </button>
              <button
                type="button"
                onClick={() => handleTabSwitch('dark')}
                aria-pressed={browseTab === 'dark'}
                className={`px-4 py-2 text-xs font-medium transition-colors ${
                  browseTab === 'dark'
                    ? 'bg-[var(--accent-primary)] text-[var(--accent-text)]'
                    : 'bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                }`}
              >
                100 Dark Shades
              </button>
            </div>
          </div>

          {/* Family filter row */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by shade family">
            <button
              type="button"
              onClick={() => setSelectedFamily('All')}
              aria-pressed={selectedFamily === 'All'}
              className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                selectedFamily === 'All'
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-text)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
              }`}
            >
              All ({allShades.length})
            </button>
            {families.map((fam) => {
              const count = allShades.filter((s) => s.family === fam).length;
              const active = selectedFamily === fam;
              return (
                <button
                  key={fam}
                  type="button"
                  onClick={() => setSelectedFamily(fam)}
                  aria-pressed={active}
                  className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-text)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  {fam} ({count})
                </button>
              );
            })}
          </div>

          {/* Swatch Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
            {visibleShades.map((shade) => {
              const isSelected = activeShade.id === shade.id;
              return (
                <button
                  key={shade.id}
                  type="button"
                  onClick={() => handleSelectShade(shade)}
                  aria-pressed={isSelected}
                  className={`group flex flex-col overflow-hidden rounded-lg border text-start transition-all ${
                    isSelected
                      ? 'border-[var(--accent-primary)] ring-2 ring-[var(--accent-primary)]/40'
                      : 'border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                  }`}
                  style={{ backgroundColor: shade.bgSurface }}
                >
                  <div
                    className="relative h-16 w-full flex items-end justify-between p-2"
                    style={{ backgroundColor: shade.bgCanvas }}
                  >
                    <span
                      className="h-5 w-5 rounded-full border"
                      style={{
                        backgroundColor: shade.accent,
                        borderColor: shade.borderStrong,
                      }}
                    />
                    {isSelected && (
                      <span
                        className="inline-flex h-5 w-5 items-center justify-center rounded-full"
                        style={{
                          backgroundColor: shade.accent,
                          color: shade.accentText,
                        }}
                      >
                        <Check className="w-3 h-3" />
                      </span>
                    )}
                  </div>
                  <div className="p-2.5 space-y-0.5">
                    <p
                      className="text-xs font-semibold truncate"
                      style={{ color: shade.textPrimary }}
                    >
                      {shade.name}
                    </p>
                    <p
                      className="text-[11px] flex items-center justify-between gap-1 tabular-nums"
                      style={{ color: shade.textMuted }}
                    >
                      <span className="truncate">{shade.family}</span>
                      <span>{shade.bgCanvas}</span>
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
