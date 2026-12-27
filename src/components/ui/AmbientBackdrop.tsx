import { useTheme } from '../../context/ThemeContext';

const STAR_POINTS = [
  { cx: 8, cy: 12, r: 1.1, delay: '0s' },
  { cx: 18, cy: 26, r: 0.8, delay: '1.2s' },
  { cx: 29, cy: 9, r: 1.0, delay: '0.6s' },
  { cx: 42, cy: 19, r: 0.7, delay: '2.1s' },
  { cx: 56, cy: 8, r: 1.2, delay: '1.8s' },
  { cx: 68, cy: 24, r: 0.9, delay: '0.4s' },
  { cx: 79, cy: 14, r: 1.1, delay: '2.6s' },
  { cx: 91, cy: 21, r: 0.8, delay: '1.5s' },
  { cx: 14, cy: 48, r: 0.7, delay: '2.9s' },
  { cx: 88, cy: 52, r: 0.9, delay: '0.9s' },
  { cx: 34, cy: 38, r: 0.65, delay: '3.1s' },
  { cx: 64, cy: 44, r: 0.75, delay: '2.3s' },
];

/**
 * Featherweight, zero-image atmospheric background layer.
 * Respects plain reading modes and reduced motion preferences.
 */
export function AmbientBackdrop() {
  const { activeBackground, prefs } = useTheme();

  if (activeBackground === 'plain-dark' || activeBackground === 'plain-light') {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* DARK: Moonlit Sky */}
      {activeBackground === 'moonlit-sky' && (
        <>
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 68% 42% at 84% 12%, color-mix(in srgb, var(--ambient-a) 55%, transparent), transparent 72%), radial-gradient(ellipse 75% 48% at 15% 88%, color-mix(in srgb, var(--ambient-b) 42%, transparent), transparent 75%)',
            }}
          />
          <svg
            viewBox="0 0 120 120"
            className="absolute top-16 end-8 sm:end-16 w-20 sm:w-28 opacity-30 text-[var(--accent-primary)]"
          >
            <path
              d="M72 18a42 42 0 1 0 30 71A34 34 0 1 1 72 18Z"
              fill="currentColor"
            />
          </svg>
        </>
      )}

      {/* DARK: Starry Night */}
      {activeBackground === 'starry-night' && (
        <>
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 80% 45% at 50% 0%, color-mix(in srgb, var(--ambient-a) 45%, transparent), transparent 70%)',
            }}
          />
          <svg viewBox="0 0 100 65" className="absolute inset-x-0 top-0 w-full h-auto opacity-45">
            {STAR_POINTS.map((s) => (
              <circle
                key={`${s.cx}-${s.cy}`}
                cx={s.cx}
                cy={s.cy}
                r={s.r * 0.25}
                fill="currentColor"
                className={`text-[var(--text-primary)] ${prefs.reducedMotion ? '' : 'ambient-twinkle'}`}
                style={{ animationDelay: s.delay }}
              />
            ))}
          </svg>
        </>
      )}

      {/* DARK: Twilight Clouds */}
      {activeBackground === 'twilight-clouds' && (
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 90% 40% at 25% 18%, color-mix(in srgb, var(--ambient-a) 55%, transparent), transparent 68%), radial-gradient(ellipse 70% 38% at 78% 36%, color-mix(in srgb, var(--ambient-b) 50%, transparent), transparent 72%)',
          }}
        />
      )}

      {/* DARK: Night Garden */}
      {activeBackground === 'night-garden' && (
        <>
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 70% 36% at 50% 100%, color-mix(in srgb, var(--ambient-a) 48%, transparent), transparent 72%)',
            }}
          />
          <svg
            viewBox="0 0 800 120"
            preserveAspectRatio="none"
            className="absolute inset-x-0 bottom-0 h-20 sm:h-28 w-full opacity-20 text-[var(--accent-soft)]"
          >
            <path
              d="M0 120V82c60-22 120-26 180-6s130 16 210-14 150-24 230 2 120 12 180-8v64H0Z"
              fill="currentColor"
            />
          </svg>
        </>
      )}

      {/* LIGHT: Flower Garden */}
      {activeBackground === 'flower-garden' && (
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 65% 45% at 10% 8%, color-mix(in srgb, var(--ambient-a) 52%, transparent), transparent 68%), radial-gradient(ellipse 60% 42% at 92% 90%, color-mix(in srgb, var(--ambient-b) 48%, transparent), transparent 70%)',
          }}
        />
      )}

      {/* LIGHT: Soft Floral */}
      {activeBackground === 'soft-floral' && (
        <>
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 58% 40% at 88% 14%, color-mix(in srgb, var(--ambient-a) 58%, transparent), transparent 70%), radial-gradient(ellipse 50% 36% at 12% 84%, color-mix(in srgb, var(--ambient-b) 46%, transparent), transparent 72%)',
            }}
          />
          <svg
            viewBox="0 0 120 120"
            className="absolute top-20 end-6 w-28 sm:w-36 opacity-20 text-[var(--accent-soft)]"
          >
            <circle cx="60" cy="40" r="14" fill="currentColor" />
            <circle cx="80" cy="56" r="14" fill="currentColor" />
            <circle cx="72" cy="78" r="14" fill="currentColor" />
            <circle cx="48" cy="78" r="14" fill="currentColor" />
            <circle cx="40" cy="56" r="14" fill="currentColor" />
          </svg>
        </>
      )}

      {/* LIGHT: Morning Sky */}
      {activeBackground === 'morning-sky' && (
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, color-mix(in srgb, var(--ambient-a) 50%, transparent) 0%, transparent 45%)',
          }}
        />
      )}

      {/* LIGHT: Nature & Leaves */}
      {activeBackground === 'nature-leaves' && (
        <>
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 68% 40% at 95% 20%, color-mix(in srgb, var(--ambient-b) 48%, transparent), transparent 72%)',
            }}
          />
          <svg
            viewBox="0 0 100 100"
            className="absolute bottom-6 start-4 w-24 sm:w-32 opacity-15 text-[var(--accent-soft)]"
          >
            <path d="M10 90C18 46 48 18 90 10 82 52 54 82 10 90Z" fill="currentColor" />
          </svg>
        </>
      )}
    </div>
  );
}
