import { useRef, useState } from 'react';
import { Pause, Play, Volume2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import type { QuranAudioSource } from '../../types/quran';
import { QuranStatusLabel } from './QuranStatusLabel';

interface QuranAudioPlaceholderProps {
  surahNumber: number;
  surahName: string;
  audio: QuranAudioSource | null;
}

export function QuranAudioPlaceholder({
  surahNumber,
  surahName,
  audio,
}: QuranAudioPlaceholderProps) {
  const { t } = useLanguage();
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  const togglePlay = () => {
    const el = audioRef.current;
    if (!el) return;
    if (playing) {
      el.pause();
      setPlaying(false);
    } else {
      el.play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    }
  };

  if (audio && audio.status === 'verified' && audio.audioUrl) {
    return (
      <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? 'Pause recitation' : 'Play recitation'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[var(--accent-primary)] text-[var(--accent-text)] shrink-0"
          >
            {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          <div className="space-y-0.5 text-sm">
            <p className="font-medium text-[var(--text-primary)]">
              {surahNumber}. {surahName}
            </p>
            <p className="text-xs text-[var(--text-muted)]">
              {t.quranSection.audioReciterLabel}: {audio.reciterName} ·{' '}
              {t.quranSection.audioSourceLabel}: {audio.sourceAttribution}
            </p>
          </div>
        </div>
        <audio
          ref={audioRef}
          src={audio.audioUrl}
          onEnded={() => setPlaying(false)}
          preload="none"
        />
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-dashed border-[var(--border-strong)] bg-[#FAF7F0]/70 dark:bg-[#0B2D24]/60 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div className="flex items-start gap-3.5">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#092D24]/5 dark:bg-[#F5F0E5]/8 text-[var(--text-muted)] shrink-0">
          <Volume2 className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
        </div>
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h3 className="text-sm font-medium text-[var(--text-primary)]">
              {t.quranSection.audioUnavailableTitle}
            </h3>
            <QuranStatusLabel status="not_yet_added" />
          </div>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)] max-w-2xl">
            {t.quranSection.audioUnavailableBody}
          </p>
          <p className="text-xs text-[var(--text-muted)]">
            {t.quranSection.audioReciterLabel}: {t.quranSection.audioNotConnected} ·{' '}
            {t.quranSection.audioSourceLabel}: {t.quranSection.audioNotConnected}
          </p>
        </div>
      </div>
    </div>
  );
}
