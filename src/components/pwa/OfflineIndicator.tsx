import { RefreshCw, WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 lg:bottom-4 inset-x-4 sm:inset-x-auto sm:start-4 z-50 flex items-center justify-between gap-3 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 shadow-lg text-xs text-[var(--text-primary)]"
    >
      <div className="flex items-center gap-2">
        <WifiOff className="w-4 h-4 text-[var(--accent-primary)] shrink-0" aria-hidden="true" />
        <span>
          Offline mode — saved trackers, themes, and visited pages remain available on this device.
        </span>
      </div>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="inline-flex items-center gap-1 rounded-md border border-[var(--border-strong)] px-2.5 py-1 text-xs font-medium hover:bg-[var(--bg-surface-muted)] shrink-0"
      >
        <RefreshCw className="w-3 h-3" aria-hidden="true" />
        <span>Retry</span>
      </button>
    </div>
  );
}
