import { useMemo, useState } from 'react';
import {
  Bell,
  BellOff,
  Check,
  CheckSquare,
  Download,
  MoonStar,
  Plus,
  RotateCcw,
  Square,
  Trash2,
} from 'lucide-react';
import { Breadcrumb } from '../components/library/Breadcrumb';
import { PWAInstallButton } from '../components/pwa/PWAInstallButton';
import { useLanguage } from '../context/LanguageContext';
import {
  todayKey,
  useRamadanTracker,
  type ObligatoryPrayer,
} from '../hooks/useRamadanTracker';

interface RamadanPageProps {
  onNavigate: (path: string) => void;
}

type RamadanTab =
  | 'overview'
  | 'salah'
  | 'tasbih'
  | 'azkaar-dua'
  | 'last-ten'
  | 'charts'
  | 'settings';

const PRAYERS: Array<{ key: ObligatoryPrayer; label: string }> = [
  { key: 'fajr', label: 'Fajr' },
  { key: 'dhuhr', label: 'Dhuhr' },
  { key: 'asr', label: 'Asr' },
  { key: 'maghrib', label: 'Maghrib' },
  { key: 'isha', label: 'Isha' },
];

const TRANSLITERATION_GUIDE = [
  {
    preferred: 'Azkaar',
    avoid: 'Adhkar',
    note: 'Project-preferred Roman spelling for remembrance/supplication headings. Always verify individual occurrences against Arabic text.',
  },
  {
    preferred: 'Zaalimeen',
    avoid: 'Dhalimeen',
    note: 'Preferred editorial spelling subject to teacher verification on each Arabic verse or Dua.',
  },
  {
    preferred: 'Summa',
    avoid: 'Thumma',
    note: 'Preferred editorial spelling — never applied via blind global replacement.',
  },
  {
    preferred: 'Zulzila',
    avoid: 'Dhuldila',
    note: 'Preferred editorial spelling — verify pronunciation against the original Arabic letter.',
  },
];

function addDaysIso(baseDate: string, days: number): string {
  if (!baseDate) return '';
  const dt = new Date(`${baseDate}T12:00:00`);
  if (Number.isNaN(dt.getTime())) return '';
  dt.setDate(dt.getDate() + days);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
}

export function RamadanPage({ onNavigate }: RamadanPageProps) {
  const { t } = useLanguage();
  const tracker = useRamadanTracker();
  const { state } = tracker;

  const [activeTab, setActiveTab] = useState<RamadanTab>('overview');
  const [selectedDate, setSelectedDate] = useState(todayKey);
  const [newCounterLabel, setNewCounterLabel] = useState('');
  const [newCounterTarget, setNewCounterTarget] = useState(33);
  const [confirmResetCounterId, setConfirmResetCounterId] = useState<string | null>(null);
  const [newDuaText, setNewDuaText] = useState('');
  const [newAzkaarText, setNewAzkaarText] = useState('');
  const [confirmClearAll, setConfirmClearAll] = useState(false);
  const [notifStatus, setNotifStatus] = useState<string>(() => {
    if (typeof window === 'undefined' || !('Notification' in window)) return 'unsupported';
    return Notification.permission;
  });

  const activeLog = tracker.getLog(selectedDate);
  const activeCounter =
    state.tasbihCounters.find((c) => c.id === state.activeCounterId) ?? state.tasbihCounters[0];

  const todaySalahDone = PRAYERS.filter((p) => activeLog.salah[p.key]).length;
  const todayAzkaarDone =
    Number(activeLog.azkaarMorning) +
    Number(activeLog.azkaarEvening) +
    Number(activeLog.azkaarAfterSalah) +
    Number(activeLog.azkaarSleeping);

  // Ramadan day calculation ONLY when user configures a moon-sighting start date
  const ramadanDayNumber = useMemo(() => {
    if (!state.config.ramadanStartDate) return null;
    const start = new Date(`${state.config.ramadanStartDate}T00:00:00`);
    const current = new Date(`${selectedDate}T00:00:00`);
    if (Number.isNaN(start.getTime()) || Number.isNaN(current.getTime())) return null;
    const diff = Math.floor((current.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    if (diff < 1 || diff > 30) return null;
    return diff;
  }, [state.config.ramadanStartDate, selectedDate]);

  const formattedGregorian = useMemo(() => {
    const dt = new Date(`${selectedDate}T12:00:00`);
    if (Number.isNaN(dt.getTime())) return selectedDate;
    return dt.toLocaleDateString(undefined, {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }, [selectedDate]);

  const monthDates = useMemo(() => {
    const base = state.config.ramadanStartDate || selectedDate;
    return Array.from({ length: 30 }, (_, idx) => {
      const dateStr = state.config.ramadanStartDate
        ? addDaysIso(base, idx)
        : addDaysIso(todayKey(), idx - 29);
      const log = tracker.getLog(dateStr);
      const salahCount = PRAYERS.filter((p) => log.salah[p.key]).length;
      return { day: idx + 1, dateStr, salahCount, log };
    });
  }, [state.config.ramadanStartDate, selectedDate, tracker]);

  const lastTenNights = useMemo(() => {
    return Array.from({ length: 10 }, (_, idx) => {
      const nightNum = 21 + idx;
      const dateStr = state.config.ramadanStartDate
        ? addDaysIso(state.config.ramadanStartDate, 20 + idx)
        : `night-${nightNum}`;
      const displayDate = state.config.ramadanStartDate
        ? dateStr
        : 'Date pending local Ramadan calendar';
      return { nightNum, dateStr, displayDate, log: tracker.getLog(dateStr) };
    });
  }, [state.config.ramadanStartDate, tracker]);

  const handleTapTasbih = () => {
    tracker.incrementCounter(activeCounter.id);
    if (state.config.vibrateOnTasbih && typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(12);
    }
  };

  const handleRequestNotifications = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      setNotifStatus('unsupported');
      return;
    }
    const perm = await Notification.requestPermission();
    setNotifStatus(perm);
    if (perm === 'granted') {
      tracker.updateConfig({ notificationsEnabled: true });
    }
  };

  const tabs: Array<{ id: RamadanTab; label: string }> = [
    { id: 'overview', label: 'Dashboard' },
    { id: 'salah', label: 'Salah' },
    { id: 'tasbih', label: 'Tasbih' },
    { id: 'azkaar-dua', label: 'Azkaar & Dua' },
    { id: 'last-ten', label: 'Last 10 Nights' },
    { id: 'charts', label: 'Progress Charts' },
    { id: 'settings', label: 'Calendar & Data' },
  ];

  const activeCounterToday = activeCounter.historyByDate[todayKey()] ?? 0;
  const activeCounterMonthTotal = Object.values(activeCounter.historyByDate).reduce(
    (sum, n) => sum + n,
    0,
  );

  return (
    <div className="w-full pb-20 lg:pb-8">
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-10 sm:py-14 space-y-6">
          <Breadcrumb
            items={[
              { label: t.libraryPage.breadcrumbHome, onClick: () => onNavigate('#/') },
              { label: 'Ramadan 2027 Companion' },
            ]}
          />

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[var(--accent-primary)]">
                <MoonStar className="w-4 h-4" aria-hidden="true" />
                <span>Private Local Worship Companion · No Account Required</span>
              </p>
              <h1 className="font-serif text-[clamp(2.25rem,4.2vw,3.5rem)] font-medium text-[var(--text-primary)] leading-[1.1]">
                Ramadan 2027 Companion
              </h1>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)]">
                {formattedGregorian}
                {' · '}
                {ramadanDayNumber
                  ? `Ramadan Day ${ramadanDayNumber} (configured local calendar)`
                  : 'Ramadan start date not configured — set your local moon-sighting authority date below.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <PWAInstallButton compact />
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value || todayKey())}
                aria-label="Select tracker date"
                className="rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs text-[var(--text-primary)]"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-1" role="tablist" aria-label="Ramadan sections">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-md border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-text)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-10 sm:py-14 space-y-10">
        {/* OVERVIEW DASHBOARD */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-1.5">
                <p className="text-xs text-[var(--text-muted)]">Five Daily Salah</p>
                <p className="font-serif text-3xl text-[var(--text-primary)] tabular-nums">
                  {todaySalahDone} / 5
                </p>
                <p className="text-xs text-[var(--text-secondary)]">Recorded on {selectedDate}</p>
              </div>
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-1.5">
                <p className="text-xs text-[var(--text-muted)]">Tasbih Today</p>
                <p className="font-serif text-3xl text-[var(--text-primary)] tabular-nums">
                  {activeCounterToday}
                </p>
                <p className="text-xs text-[var(--text-secondary)] truncate">
                  {activeCounter.label} (Target {activeCounter.target})
                </p>
              </div>
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-1.5">
                <p className="text-xs text-[var(--text-muted)]">Azkaar Sections</p>
                <p className="font-serif text-3xl text-[var(--text-primary)] tabular-nums">
                  {todayAzkaarDone} / 4
                </p>
                <p className="text-xs text-[var(--text-secondary)]">Morning, Evening, Salah, Sleep</p>
              </div>
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-1.5">
                <p className="text-xs text-[var(--text-muted)]">Suhoor / Iftar</p>
                <p className="font-serif text-xl text-[var(--text-primary)] tabular-nums">
                  {state.config.suhoorTime && state.config.iftarTime
                    ? `${state.config.suhoorTime} / ${state.config.iftarTime}`
                    : 'Not configured'}
                </p>
                <p className="text-xs text-[var(--text-secondary)] truncate">
                  {state.config.locationLabel || 'Configure in Calendar & Data'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <article className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-4">
                <h2 className="font-serif text-2xl text-[var(--text-primary)]">
                  Quick Daily Checklist
                </h2>
                <p className="text-xs text-[var(--text-secondary)]">
                  Personal tracking only — never calculated as reward, acceptance, or religious status.
                </p>
                <div className="flex flex-wrap gap-2">
                  {PRAYERS.map((p) => {
                    const done = activeLog.salah[p.key];
                    return (
                      <button
                        key={p.key}
                        type="button"
                        aria-pressed={done}
                        onClick={() => tracker.toggleSalah(selectedDate, p.key)}
                        className={`inline-flex items-center gap-1.5 rounded-md border px-3.5 py-2 text-xs font-medium transition-colors ${
                          done
                            ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-text)]'
                            : 'border-[var(--border-strong)] text-[var(--text-primary)]'
                        }`}
                      >
                        {done ? <Check className="w-3.5 h-3.5" /> : null}
                        <span>{p.label}</span>
                      </button>
                    );
                  })}
                </div>
                <div className="flex flex-wrap gap-3 pt-2 border-t border-[var(--border-subtle)] text-xs">
                  <button
                    type="button"
                    onClick={() => setActiveTab('tasbih')}
                    className="font-medium text-[var(--accent-primary)] hover:underline"
                  >
                    Open Tasbih Counter →
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('last-ten')}
                    className="font-medium text-[var(--accent-primary)] hover:underline"
                  >
                    Last 10 Nights →
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('#/quran')}
                    className="font-medium text-[var(--accent-primary)] hover:underline"
                  >
                    Read Quran (114 Surahs) →
                  </button>
                </div>
              </article>

              <article className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-3">
                <h2 className="font-serif text-2xl text-[var(--text-primary)]">
                  Ramadan 2027 Calendar Notice
                </h2>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  The Gregorian start date of Ramadan 2027 is intentionally not hardcoded because it depends on moon sighting and the local authority you follow. Set your start date and local Suhoor/Iftar timetable in the <strong>Calendar &amp; Data</strong> tab.
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  Active source: {state.config.calendarSource}
                </p>
              </article>
            </div>
          </div>
        )}

        {/* SALAH & VOLUNTARY WORSHIP */}
        {activeTab === 'salah' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <article className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-4">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[var(--accent-primary)]">
                    Obligatory Prayers · {selectedDate}
                  </p>
                  <h2 className="font-serif text-2xl text-[var(--text-primary)]">
                    Five Daily Salah
                  </h2>
                </div>
                <ul className="divide-y divide-[var(--border-subtle)]">
                  {PRAYERS.map((p) => {
                    const checked = activeLog.salah[p.key];
                    return (
                      <li key={p.key} className="py-3">
                        <button
                          type="button"
                          onClick={() => tracker.toggleSalah(selectedDate, p.key)}
                          aria-pressed={checked}
                          className="flex w-full items-center justify-between text-sm"
                        >
                          <span className="flex items-center gap-3 text-[var(--text-primary)] font-medium">
                            {checked ? (
                              <CheckSquare className="w-5 h-5 text-[var(--accent-primary)]" />
                            ) : (
                              <Square className="w-5 h-5 text-[var(--text-muted)]" />
                            )}
                            <span>{p.label}</span>
                          </span>
                          <span className="text-xs text-[var(--text-muted)]">
                            {checked ? 'Recorded' : 'Not yet marked'}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
                <p className="text-xs text-[var(--text-muted)]">
                  Every step counts gently — update any day at your own pace. Nothing is auto-marked.
                </p>
              </article>

              <article className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-4">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#654B3C] dark:text-[#D9B9A6]">
                    Optional / Voluntary Worship (Clearly Separate)
                  </p>
                  <h2 className="font-serif text-2xl text-[var(--text-primary)]">
                    Taraweeh, Tahajjud &amp; Personal
                  </h2>
                </div>
                <div className="space-y-3">
                  <button
                    type="button"
                    aria-pressed={activeLog.taraweeh}
                    onClick={() => tracker.updateLog(selectedDate, { taraweeh: !activeLog.taraweeh })}
                    className="flex w-full items-center gap-3 rounded-md border border-[var(--border-subtle)] p-3.5 text-sm text-[var(--text-primary)]"
                  >
                    {activeLog.taraweeh ? (
                      <CheckSquare className="w-4 h-4 text-[var(--accent-primary)]" />
                    ) : (
                      <Square className="w-4 h-4 text-[var(--text-muted)]" />
                    )}
                    <span>Taraweeh (optional)</span>
                  </button>
                  <button
                    type="button"
                    aria-pressed={activeLog.tahajjud}
                    onClick={() => tracker.updateLog(selectedDate, { tahajjud: !activeLog.tahajjud })}
                    className="flex w-full items-center gap-3 rounded-md border border-[var(--border-subtle)] p-3.5 text-sm text-[var(--text-primary)]"
                  >
                    {activeLog.tahajjud ? (
                      <CheckSquare className="w-4 h-4 text-[var(--accent-primary)]" />
                    ) : (
                      <Square className="w-4 h-4 text-[var(--text-muted)]" />
                    )}
                    <span>Tahajjud (optional)</span>
                  </button>
                  <div className="space-y-1.5">
                    <label htmlFor="voluntary-note" className="text-xs font-medium text-[var(--text-primary)]">
                      Personal voluntary worship note
                    </label>
                    <textarea
                      id="voluntary-note"
                      rows={3}
                      value={activeLog.voluntaryNote}
                      onChange={(e) => tracker.updateLog(selectedDate, { voluntaryNote: e.target.value })}
                      placeholder="Optional private note…"
                      className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-sm text-[var(--text-primary)]"
                    />
                  </div>
                </div>
              </article>
            </div>

            {/* 30-day grid */}
            <article className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-4">
              <h3 className="font-serif text-2xl text-[var(--text-primary)]">
                30-Day Salah Overview
              </h3>
              <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-10 gap-2">
                {monthDates.map((d) => (
                  <button
                    key={d.dateStr}
                    type="button"
                    onClick={() => setSelectedDate(d.dateStr)}
                    className={`rounded-md border p-2 text-center text-xs transition-colors ${
                      selectedDate === d.dateStr
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)]/15'
                        : 'border-[var(--border-subtle)]'
                    }`}
                  >
                    <span className="block font-medium text-[var(--text-primary)] tabular-nums">
                      {state.config.ramadanStartDate ? `D${d.day}` : d.dateStr.slice(5)}
                    </span>
                    <span className="text-[11px] text-[var(--text-muted)] tabular-nums">
                      {d.salahCount}/5
                    </span>
                  </button>
                ))}
              </div>
            </article>
          </div>
        )}

        {/* TASBIH COUNTER */}
        {activeTab === 'tasbih' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <article className="lg:col-span-7 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-10 text-center space-y-6">
              <div className="space-y-1">
                <p className="text-xs font-medium text-[var(--accent-primary)]">
                  Personal Digital Tasbih · Target {activeCounter.target}
                </p>
                <h2 className="font-serif text-3xl text-[var(--text-primary)]">
                  {activeCounter.label}
                </h2>
              </div>

              <button
                type="button"
                onClick={handleTapTasbih}
                className="mx-auto flex h-48 w-48 sm:h-56 sm:w-56 flex-col items-center justify-center rounded-full border-2 border-[var(--accent-primary)] bg-[var(--bg-canvas)] text-[var(--text-primary)] shadow-sm active:scale-95 transition-transform select-none"
              >
                <span className="font-serif text-6xl tabular-nums font-medium">
                  {activeCounter.count}
                </span>
                <span className="mt-2 text-xs text-[var(--text-muted)]">Tap to count</span>
              </button>

              <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-[var(--text-secondary)]">
                <span className="tabular-nums">Today: {activeCounterToday}</span>
                <span>·</span>
                <span className="tabular-nums">Saved total: {activeCounterMonthTotal}</span>
                <span>·</span>
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={state.config.vibrateOnTasbih}
                    onChange={(e) => tracker.updateConfig({ vibrateOnTasbih: e.target.checked })}
                  />
                  <span>Vibration</span>
                </label>
              </div>

              <div className="flex justify-center gap-3 pt-2">
                {confirmResetCounterId === activeCounter.id ? (
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-[var(--text-secondary)]">Reset count to 0?</span>
                    <button
                      type="button"
                      onClick={() => {
                        tracker.resetCounter(activeCounter.id);
                        setConfirmResetCounterId(null);
                      }}
                      className="rounded-md bg-[#8A2E2E] px-3 py-1.5 text-white font-medium"
                    >
                      Confirm Reset
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmResetCounterId(null)}
                      className="rounded-md border border-[var(--border-strong)] px-3 py-1.5"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmResetCounterId(activeCounter.id)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] px-4 py-2 text-xs font-medium text-[var(--text-primary)]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Counter</span>
                  </button>
                )}
              </div>

              <p className="text-[11px] text-[var(--text-muted)] max-w-md mx-auto">
                Enter your own Dhikr phrase below. No predefined unreviewed religious phrases or reward claims are displayed.
              </p>
            </article>

            <div className="lg:col-span-5 space-y-5">
              <article className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-3">
                <h3 className="font-serif text-xl text-[var(--text-primary)]">Saved Counters</h3>
                <ul className="space-y-2">
                  {state.tasbihCounters.map((c) => (
                    <li
                      key={c.id}
                      className={`flex items-center justify-between gap-2 rounded-md border px-3 py-2 text-xs ${
                        c.id === activeCounter.id
                          ? 'border-[var(--accent-primary)] bg-[var(--bg-surface-muted)]/60'
                          : 'border-[var(--border-subtle)]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => tracker.setActiveCounter(c.id)}
                        className="flex-1 text-start"
                      >
                        <span className="block font-medium text-[var(--text-primary)]">
                          {c.label}
                        </span>
                        <span className="text-[var(--text-muted)] tabular-nums">
                          {c.count} / {c.target}
                        </span>
                      </button>
                      {state.tasbihCounters.length > 1 && (
                        <button
                          type="button"
                          onClick={() => tracker.deleteCounter(c.id)}
                          aria-label={`Delete ${c.label}`}
                          className="text-[var(--text-muted)] hover:text-[#8A2E2E]"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              </article>

              <article className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-3">
                <h3 className="font-serif text-xl text-[var(--text-primary)]">
                  Add Personal Counter
                </h3>
                <input
                  type="text"
                  value={newCounterLabel}
                  onChange={(e) => setNewCounterLabel(e.target.value)}
                  placeholder="Custom Dhikr label…"
                  className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--text-primary)]"
                />
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={1}
                    max={10000}
                    value={newCounterTarget}
                    onChange={(e) => setNewCounterTarget(Number(e.target.value) || 33)}
                    aria-label="Custom counter target"
                    className="w-24 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--text-primary)] tabular-nums"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      tracker.addCounter(newCounterLabel, newCounterTarget);
                      setNewCounterLabel('');
                    }}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-xs font-medium text-[var(--accent-text)]"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Counter</span>
                  </button>
                </div>
              </article>
            </div>
          </div>
        )}

        {/* AZKAAR & DUA TRACKER */}
        {activeTab === 'azkaar-dua' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <article className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-5">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[var(--accent-primary)]">
                  Preferred Term: AZKAAR · {selectedDate}
                </p>
                <h2 className="font-serif text-2xl text-[var(--text-primary)]">
                  Azkaar Tracker
                </h2>
                <p className="text-xs text-[var(--text-secondary)]">
                  Sourced Arabic Azkaar entries await review by a qualified Arabic teacher. Track your personal daily routine below without invented counts or virtues.
                </p>
              </div>
              <div className="space-y-2.5">
                {(
                  [
                    ['azkaarMorning', 'Morning Azkaar'],
                    ['azkaarEvening', 'Evening Azkaar'],
                    ['azkaarAfterSalah', 'After-Salah Azkaar'],
                    ['azkaarSleeping', 'Sleeping Azkaar'],
                  ] as const
                ).map(([field, label]) => (
                  <button
                    key={field}
                    type="button"
                    aria-pressed={activeLog[field]}
                    onClick={() => tracker.updateLog(selectedDate, { [field]: !activeLog[field] })}
                    className="flex w-full items-center gap-3 rounded-md border border-[var(--border-subtle)] p-3 text-sm text-[var(--text-primary)]"
                  >
                    {activeLog[field] ? (
                      <CheckSquare className="w-4 h-4 text-[var(--accent-primary)]" />
                    ) : (
                      <Square className="w-4 h-4 text-[var(--text-muted)]" />
                    )}
                    <span>{label}</span>
                  </button>
                ))}
              </div>
              <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2.5">
                <h3 className="text-xs font-semibold text-[var(--text-primary)]">
                  Personal Azkaar Checklist
                </h3>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newAzkaarText}
                    onChange={(e) => setNewAzkaarText(e.target.value)}
                    placeholder="Add personal Azkaar item…"
                    className="flex-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--text-primary)]"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      tracker.addPersonalAzkaar(newAzkaarText);
                      setNewAzkaarText('');
                    }}
                    className="rounded-md bg-[var(--accent-primary)] px-3 py-2 text-xs font-medium text-[var(--accent-text)]"
                  >
                    Add
                  </button>
                </div>
                <ul className="space-y-1.5">
                  {state.personalAzkaar.map((item) => (
                    <li key={item.id} className="flex items-center justify-between gap-2 text-xs">
                      <button
                        type="button"
                        onClick={() => tracker.togglePersonalAzkaar(item.id)}
                        className="flex items-center gap-2 text-start text-[var(--text-primary)]"
                      >
                        {item.done ? (
                          <CheckSquare className="w-4 h-4 text-[var(--accent-primary)]" />
                        ) : (
                          <Square className="w-4 h-4 text-[var(--text-muted)]" />
                        )}
                        <span className={item.done ? 'line-through text-[var(--text-muted)]' : ''}>
                          {item.text}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => tracker.removePersonalAzkaar(item.id)}
                        aria-label="Remove item"
                        className="text-[var(--text-muted)] hover:text-[#8A2E2E]"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            <article className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-5">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#243B52] dark:text-[#9FC0DF]">
                  Personal Supplications (Separate from Sourced Duas)
                </p>
                <h2 className="font-serif text-2xl text-[var(--text-primary)]">
                  Dua Tracker &amp; Reflections
                </h2>
                <p className="text-xs text-[var(--text-secondary)]">
                  Write your own private Duas below. Sourced religious Duas remain separate in the Duas library awaiting verification.
                </p>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newDuaText}
                  onChange={(e) => setNewDuaText(e.target.value)}
                  placeholder="Write a personal Dua…"
                  className="flex-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--text-primary)]"
                />
                <button
                  type="button"
                  onClick={() => {
                    tracker.addPersonalDua(newDuaText);
                    setNewDuaText('');
                  }}
                  className="rounded-md bg-[var(--accent-primary)] px-3 py-2 text-xs font-medium text-[var(--accent-text)]"
                >
                  Save
                </button>
              </div>
              <ul className="space-y-2 max-h-56 overflow-y-auto">
                {state.personalDuas.length === 0 ? (
                  <li className="text-xs text-[var(--text-muted)]">
                    No personal Duas saved yet. Stored privately on this device.
                  </li>
                ) : (
                  state.personalDuas.map((d) => (
                    <li
                      key={d.id}
                      className="flex items-start justify-between gap-2 rounded-md border border-[var(--border-subtle)] p-2.5 text-xs"
                    >
                      <button
                        type="button"
                        onClick={() => tracker.togglePersonalDua(d.id)}
                        className="flex items-start gap-2 text-start text-[var(--text-primary)]"
                      >
                        {d.done ? (
                          <CheckSquare className="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-0.5" />
                        ) : (
                          <Square className="w-4 h-4 text-[var(--text-muted)] shrink-0 mt-0.5" />
                        )}
                        <span className={d.done ? 'line-through text-[var(--text-muted)]' : ''}>
                          {d.text}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => tracker.removePersonalDua(d.id)}
                        aria-label="Remove Dua"
                        className="text-[var(--text-muted)] hover:text-[#8A2E2E]"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </li>
                  ))
                )}
              </ul>
              <div className="space-y-1.5 pt-3 border-t border-[var(--border-subtle)]">
                <label htmlFor="daily-reflection" className="text-xs font-medium text-[var(--text-primary)]">
                  Personal reflection ({selectedDate})
                </label>
                <textarea
                  id="daily-reflection"
                  rows={3}
                  value={activeLog.reflection}
                  onChange={(e) => tracker.updateLog(selectedDate, { reflection: e.target.value })}
                  placeholder="Write a quiet personal reflection…"
                  className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-sm text-[var(--text-primary)]"
                />
              </div>
              <button
                type="button"
                onClick={() => onNavigate('#/duas/ramadan-duas')}
                className="text-xs font-medium text-[var(--accent-primary)] hover:underline"
              >
                Open Ramadan Duas category slot →
              </button>
            </article>
          </div>
        )}

        {/* LAST 10 NIGHTS */}
        {activeTab === 'last-ten' && (
          <div className="space-y-6">
            <div className="max-w-3xl space-y-2">
              <h2 className="font-serif text-3xl text-[var(--text-primary)]">
                Last Ten Nights Tracker (Nights 21–30)
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                Private editable cards for each night. No public rankings, competition, or automatic claims about dates — configure your local Ramadan start date under Calendar &amp; Data.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {lastTenNights.map(({ nightNum, dateStr, displayDate, log }) => (
                <article
                  key={nightNum}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-4"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
                    <h3 className="font-serif text-2xl text-[var(--text-primary)]">
                      Night {nightNum}
                    </h3>
                    <span className="text-xs text-[var(--text-muted)] tabular-nums">
                      {displayDate}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs">
                    {(
                      [
                        ['quranRead', 'Quran'],
                        ['taraweeh', 'Taraweeh'],
                        ['tahajjud', 'Tahajjud'],
                        ['azkaarEvening', 'Azkaar'],
                        ['duaRead', 'Dua'],
                      ] as const
                    ).map(([key, label]) => (
                      <button
                        key={key}
                        type="button"
                        aria-pressed={log[key]}
                        onClick={() => tracker.updateLog(dateStr, { [key]: !log[key] })}
                        className={`rounded-md border px-2.5 py-1.5 font-medium transition-colors ${
                          log[key]
                            ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-text)]'
                            : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <textarea
                    rows={2}
                    value={log.reflection}
                    onChange={(e) => tracker.updateLog(dateStr, { reflection: e.target.value })}
                    placeholder={`Private note for Night ${nightNum}…`}
                    aria-label={`Private note for Night ${nightNum}`}
                    className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--text-primary)]"
                  />
                </article>
              ))}
            </div>
          </div>
        )}

        {/* PROGRESS CHARTS */}
        {activeTab === 'charts' && (
          <div className="space-y-6">
            <div className="max-w-3xl space-y-2">
              <h2 className="font-serif text-3xl text-[var(--text-primary)]">
                Your Recorded Progress
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                Calm visual summary reflecting only your own locally saved entries. Never represents spiritual reward or acceptance of worship.
              </p>
            </div>
            <article className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-4">
              <h3 className="font-serif text-2xl text-[var(--text-primary)]">
                30-Day Salah Check-In Chart
              </h3>
              <div className="flex items-end gap-1.5 h-40 overflow-x-auto pb-2">
                {monthDates.map((d) => {
                  const pct = (d.salahCount / 5) * 100;
                  return (
                    <div key={d.dateStr} className="flex flex-col items-center gap-1 min-w-[16px] flex-1">
                      <div className="w-full bg-[var(--bg-surface-muted)] rounded-t h-28 flex items-end overflow-hidden">
                        <div
                          className="w-full bg-[var(--accent-primary)] transition-all"
                          style={{ height: `${pct}%` }}
                          title={`${d.dateStr}: ${d.salahCount}/5 recorded`}
                        />
                      </div>
                      <span className="text-[10px] text-[var(--text-muted)] tabular-nums">
                        {d.day}
                      </span>
                    </div>
                  );
                })}
              </div>
            </article>
          </div>
        )}

        {/* CALENDAR, NOTIFICATIONS, TRANSLITERATION GUIDE, PRIVACY & EXPORT */}
        {activeTab === 'settings' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <article className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-4">
                <h2 className="font-serif text-2xl text-[var(--text-primary)]">
                  Ramadan 2027 &amp; Suhoor/Iftar Setup
                </h2>
                <div className="space-y-3 text-xs">
                  <label className="block space-y-1">
                    <span className="font-medium text-[var(--text-primary)]">
                      Local Ramadan 2027 Start Date (Moon Sighting)
                    </span>
                    <input
                      type="date"
                      value={state.config.ramadanStartDate}
                      onChange={(e) => tracker.updateConfig({ ramadanStartDate: e.target.value })}
                      className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--text-primary)]"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="font-medium text-[var(--text-primary)]">
                      Calendar Authority / Source
                    </span>
                    <input
                      type="text"
                      value={state.config.calendarSource}
                      onChange={(e) => tracker.updateConfig({ calendarSource: e.target.value })}
                      className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--text-primary)]"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="font-medium text-[var(--text-primary)]">Location Label</span>
                    <input
                      type="text"
                      value={state.config.locationLabel}
                      onChange={(e) => tracker.updateConfig({ locationLabel: e.target.value })}
                      placeholder="e.g., Your city / local masjid"
                      className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--text-primary)]"
                    />
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <label className="block space-y-1">
                      <span className="font-medium text-[var(--text-primary)]">Suhoor Time</span>
                      <input
                        type="time"
                        value={state.config.suhoorTime}
                        onChange={(e) => tracker.updateConfig({ suhoorTime: e.target.value })}
                        className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--text-primary)]"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="font-medium text-[var(--text-primary)]">Iftar Time</span>
                      <input
                        type="time"
                        value={state.config.iftarTime}
                        onChange={(e) => tracker.updateConfig({ iftarTime: e.target.value })}
                        className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--text-primary)]"
                      />
                    </label>
                  </div>
                </div>
              </article>

              <article className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-4">
                <h2 className="font-serif text-2xl text-[var(--text-primary)]">
                  Optional Reminders &amp; Notifications
                </h2>
                <p className="text-xs text-[var(--text-secondary)]">
                  Disabled by default. Requires explicit browser permission. Background scheduled alarms vary by Android browser/OS power settings.
                </p>
                <div className="flex items-center justify-between text-xs border border-[var(--border-subtle)] rounded-md p-3">
                  <span>Permission status: <strong>{notifStatus}</strong></span>
                  {state.config.notificationsEnabled ? (
                    <button
                      type="button"
                      onClick={() => tracker.updateConfig({ notificationsEnabled: false })}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] px-3 py-1.5 font-medium"
                    >
                      <BellOff className="w-3.5 h-3.5" />
                      <span>Disable</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleRequestNotifications}
                      className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-3 py-1.5 font-medium text-[var(--accent-text)]"
                    >
                      <Bell className="w-3.5 h-3.5" />
                      <span>Enable</span>
                    </button>
                  )}
                </div>
                <div className="space-y-2 text-xs">
                  {(
                    [
                      ['suhoorReminder', 'Suhoor reminder'],
                      ['iftarReminder', 'Iftar reminder'],
                      ['prayerReminder', 'Configured prayer reminder'],
                    ] as const
                  ).map(([key, label]) => (
                    <label key={key} className="flex items-center gap-2.5 text-[var(--text-primary)]">
                      <input
                        type="checkbox"
                        disabled={!state.config.notificationsEnabled}
                        checked={state.config[key]}
                        onChange={(e) => tracker.updateConfig({ [key]: e.target.checked })}
                      />
                      <span>{label}</span>
                    </label>
                  ))}
                </div>
              </article>
            </div>

            {/* Project Roman Transliteration Review Guide */}
            <article className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-4">
              <div className="space-y-1">
                <h2 className="font-serif text-2xl text-[var(--text-primary)]">
                  Project Roman Transliteration Review Guide
                </h2>
                <p className="text-xs text-[var(--text-secondary)]">
                  Editorial guidelines only — never applied via blind global replacement. Each transliteration must be checked individually against the original Arabic by a qualified Arabic teacher.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                {TRANSLITERATION_GUIDE.map((item) => (
                  <div key={item.preferred} className="rounded-md border border-[var(--border-subtle)] p-4 space-y-1.5">
                    <p className="font-semibold text-[var(--accent-primary)]">
                      Prefer &ldquo;{item.preferred}&rdquo;
                    </p>
                    <p className="text-[var(--text-muted)]">Not &ldquo;{item.avoid}&rdquo;</p>
                    <p className="text-[var(--text-secondary)] leading-relaxed">{item.note}</p>
                  </div>
                ))}
              </div>
            </article>

            {/* Privacy, Export & Reset */}
            <article className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-4">
              <h2 className="font-serif text-2xl text-[var(--text-primary)]">
                Private Local Data Management
              </h2>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                All Salah records, Tasbih counts, Azkaar checklists, personal Duas, reflections, and calendar preferences are stored solely in your browser&apos;s <code>localStorage</code>. Nothing is sent to third parties. Clearing browser data or uninstalling the app may remove locally stored records — export a backup regularly.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={tracker.exportJson}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-xs font-medium text-[var(--accent-text)]"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export Tracker Data (JSON)</span>
                </button>
                {confirmClearAll ? (
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-[#8A2E2E] dark:text-[#E59898]">
                      Erase all local Ramadan records?
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        tracker.clearAllTrackerData();
                        setConfirmClearAll(false);
                      }}
                      className="rounded-md bg-[#8A2E2E] px-3 py-1.5 text-white font-medium"
                    >
                      Yes, Clear
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmClearAll(false)}
                      className="rounded-md border border-[var(--border-strong)] px-3 py-1.5"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmClearAll(true)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] px-4 py-2 text-xs font-medium text-[var(--text-primary)]"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear Tracker Data</span>
                  </button>
                )}
              </div>
            </article>
          </div>
        )}
      </div>
    </div>
  );
}
