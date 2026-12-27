import { useCallback, useEffect, useState } from 'react';

export type ObligatoryPrayer = 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';

export interface DailyWorshipLog {
  salah: Record<ObligatoryPrayer, boolean>;
  taraweeh: boolean;
  tahajjud: boolean;
  voluntaryNote: string;
  quranRead: boolean;
  azkaarMorning: boolean;
  azkaarEvening: boolean;
  azkaarAfterSalah: boolean;
  azkaarSleeping: boolean;
  duaRead: boolean;
  reflection: string;
}

export interface TasbihCounterItem {
  id: string;
  label: string;
  count: number;
  target: number;
  historyByDate: Record<string, number>;
}

export interface PersonalDuaItem {
  id: string;
  text: string;
  done: boolean;
  createdAt: string;
}

export interface PersonalAzkaarItem {
  id: string;
  text: string;
  done: boolean;
}

export interface RamadanConfig {
  ramadanStartDate: string; // User-configured YYYY-MM-DD (never hardcoded)
  calendarSource: string;
  locationLabel: string;
  timetableSource: string;
  suhoorTime: string; // User-configured HH:MM (never invented)
  iftarTime: string; // User-configured HH:MM (never invented)
  notificationsEnabled: boolean; // Disabled by default
  suhoorReminder: boolean;
  iftarReminder: boolean;
  prayerReminder: boolean;
  customReminderNote: string;
  vibrateOnTasbih: boolean;
}

export interface RamadanTrackerState {
  config: RamadanConfig;
  logsByDate: Record<string, DailyWorshipLog>;
  tasbihCounters: TasbihCounterItem[];
  activeCounterId: string;
  personalDuas: PersonalDuaItem[];
  personalAzkaar: PersonalAzkaarItem[];
}

const STORAGE_KEY = 'tj-ramadan-2027-v1';

export function todayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createEmptyLog(): DailyWorshipLog {
  return {
    salah: { fajr: false, dhuhr: false, asr: false, maghrib: false, isha: false },
    taraweeh: false,
    tahajjud: false,
    voluntaryNote: '',
    quranRead: false,
    azkaarMorning: false,
    azkaarEvening: false,
    azkaarAfterSalah: false,
    azkaarSleeping: false,
    duaRead: false,
    reflection: '',
  };
}

export const DEFAULT_RAMADAN_STATE: RamadanTrackerState = {
  config: {
    ramadanStartDate: '',
    calendarSource: 'Not configured — enter local moon-sighting authority date',
    locationLabel: '',
    timetableSource: 'Not configured — enter trusted local timetable source',
    suhoorTime: '',
    iftarTime: '',
    notificationsEnabled: false,
    suhoorReminder: false,
    iftarReminder: false,
    prayerReminder: false,
    customReminderNote: '',
    vibrateOnTasbih: true,
  },
  logsByDate: {},
  tasbihCounters: [
    {
      id: 'counter-personal-1',
      label: 'Personal Counter',
      count: 0,
      target: 33,
      historyByDate: {},
    },
  ],
  activeCounterId: 'counter-personal-1',
  personalDuas: [],
  personalAzkaar: [],
};

function loadState(): RamadanTrackerState {
  if (typeof window === 'undefined') return DEFAULT_RAMADAN_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_RAMADAN_STATE;
    const parsed = JSON.parse(raw) as Partial<RamadanTrackerState>;
    return {
      config: { ...DEFAULT_RAMADAN_STATE.config, ...(parsed.config ?? {}) },
      logsByDate: parsed.logsByDate && typeof parsed.logsByDate === 'object' ? parsed.logsByDate : {},
      tasbihCounters:
        Array.isArray(parsed.tasbihCounters) && parsed.tasbihCounters.length > 0
          ? parsed.tasbihCounters
          : DEFAULT_RAMADAN_STATE.tasbihCounters,
      activeCounterId: parsed.activeCounterId || DEFAULT_RAMADAN_STATE.activeCounterId,
      personalDuas: Array.isArray(parsed.personalDuas) ? parsed.personalDuas : [],
      personalAzkaar: Array.isArray(parsed.personalAzkaar) ? parsed.personalAzkaar : [],
    };
  } catch {
    return DEFAULT_RAMADAN_STATE;
  }
}

export function useRamadanTracker() {
  const [state, setState] = useState<RamadanTrackerState>(loadState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors
    }
  }, [state]);

  const updateConfig = useCallback((patch: Partial<RamadanConfig>) => {
    setState((prev) => ({ ...prev, config: { ...prev.config, ...patch } }));
  }, []);

  const getLog = useCallback(
    (dateKey: string): DailyWorshipLog => state.logsByDate[dateKey] ?? createEmptyLog(),
    [state.logsByDate],
  );

  const toggleSalah = useCallback((dateKey: string, prayer: ObligatoryPrayer) => {
    setState((prev) => {
      const current = prev.logsByDate[dateKey] ?? createEmptyLog();
      return {
        ...prev,
        logsByDate: {
          ...prev.logsByDate,
          [dateKey]: {
            ...current,
            salah: { ...current.salah, [prayer]: !current.salah[prayer] },
          },
        },
      };
    });
  }, []);

  const updateLog = useCallback((dateKey: string, patch: Partial<DailyWorshipLog>) => {
    setState((prev) => {
      const current = prev.logsByDate[dateKey] ?? createEmptyLog();
      return {
        ...prev,
        logsByDate: {
          ...prev.logsByDate,
          [dateKey]: { ...current, ...patch },
        },
      };
    });
  }, []);

  const incrementCounter = useCallback((counterId: string) => {
    const dk = todayKey();
    setState((prev) => ({
      ...prev,
      tasbihCounters: prev.tasbihCounters.map((c) => {
        if (c.id !== counterId) return c;
        return {
          ...c,
          count: c.count + 1,
          historyByDate: {
            ...c.historyByDate,
            [dk]: (c.historyByDate[dk] ?? 0) + 1,
          },
        };
      }),
    }));
  }, []);

  const resetCounter = useCallback((counterId: string) => {
    setState((prev) => ({
      ...prev,
      tasbihCounters: prev.tasbihCounters.map((c) => (c.id === counterId ? { ...c, count: 0 } : c)),
    }));
  }, []);

  const updateCounterMeta = useCallback(
    (counterId: string, patch: { label?: string; target?: number }) => {
      setState((prev) => ({
        ...prev,
        tasbihCounters: prev.tasbihCounters.map((c) =>
          c.id === counterId ? { ...c, ...patch } : c,
        ),
      }));
    },
    [],
  );

  const addCounter = useCallback((label: string, target: number) => {
    const id = `counter-${Date.now()}`;
    setState((prev) => ({
      ...prev,
      activeCounterId: id,
      tasbihCounters: [
        ...prev.tasbihCounters,
        { id, label: label.trim() || 'Personal Dhikr', count: 0, target: Math.max(1, target), historyByDate: {} },
      ],
    }));
  }, []);

  const deleteCounter = useCallback((counterId: string) => {
    setState((prev) => {
      if (prev.tasbihCounters.length <= 1) return prev;
      const next = prev.tasbihCounters.filter((c) => c.id !== counterId);
      return {
        ...prev,
        tasbihCounters: next,
        activeCounterId: prev.activeCounterId === counterId ? next[0].id : prev.activeCounterId,
      };
    });
  }, []);

  const setActiveCounter = useCallback((counterId: string) => {
    setState((prev) => ({ ...prev, activeCounterId: counterId }));
  }, []);

  const addPersonalDua = useCallback((text: string) => {
    const clean = text.trim();
    if (!clean) return;
    setState((prev) => ({
      ...prev,
      personalDuas: [
        { id: `dua-${Date.now()}`, text: clean, done: false, createdAt: todayKey() },
        ...prev.personalDuas,
      ],
    }));
  }, []);

  const togglePersonalDua = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      personalDuas: prev.personalDuas.map((d) => (d.id === id ? { ...d, done: !d.done } : d)),
    }));
  }, []);

  const removePersonalDua = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      personalDuas: prev.personalDuas.filter((d) => d.id !== id),
    }));
  }, []);

  const addPersonalAzkaar = useCallback((text: string) => {
    const clean = text.trim();
    if (!clean) return;
    setState((prev) => ({
      ...prev,
      personalAzkaar: [...prev.personalAzkaar, { id: `azk-${Date.now()}`, text: clean, done: false }],
    }));
  }, []);

  const togglePersonalAzkaar = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      personalAzkaar: prev.personalAzkaar.map((a) => (a.id === id ? { ...a, done: !a.done } : a)),
    }));
  }, []);

  const removePersonalAzkaar = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      personalAzkaar: prev.personalAzkaar.filter((a) => a.id !== id),
    }));
  }, []);

  const exportJson = useCallback(() => {
    const blob = new Blob(
      [JSON.stringify({ exportedAt: new Date().toISOString(), app: 'Towards Jannah', ...state }, null, 2)],
      { type: 'application/json' },
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `towards-jannah-ramadan-backup-${todayKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [state]);

  const clearAllTrackerData = useCallback(() => {
    setState(DEFAULT_RAMADAN_STATE);
  }, []);

  return {
    state,
    getLog,
    updateConfig,
    toggleSalah,
    updateLog,
    incrementCounter,
    resetCounter,
    updateCounterMeta,
    addCounter,
    deleteCounter,
    setActiveCounter,
    addPersonalDua,
    togglePersonalDua,
    removePersonalDua,
    addPersonalAzkaar,
    togglePersonalAzkaar,
    removePersonalAzkaar,
    exportJson,
    clearAllTrackerData,
  };
}
