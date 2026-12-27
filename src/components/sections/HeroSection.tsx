import { useLanguage } from '../../context/LanguageContext';

interface HeroSectionProps {
  onExploreQuran: () => void;
  onExploreLibrary: () => void;
}

const HERO_STARS = [
  { cx: 12, cy: 18, r: 1.2, delay: '0s', opacity: 0.65 },
  { cx: 21, cy: 36, r: 0.8, delay: '1.4s', opacity: 0.45 },
  { cx: 31, cy: 14, r: 0.9, delay: '2.2s', opacity: 0.5 },
  { cx: 70, cy: 16, r: 1.0, delay: '0.8s', opacity: 0.55 },
  { cx: 81, cy: 34, r: 0.85, delay: '2.7s', opacity: 0.4 },
  { cx: 90, cy: 20, r: 1.3, delay: '1.7s', opacity: 0.7 },
  { cx: 16, cy: 72, r: 0.75, delay: '3.0s', opacity: 0.35 },
  { cx: 84, cy: 70, r: 0.9, delay: '1.1s', opacity: 0.45 },
  { cx: 50, cy: 10, r: 0.7, delay: '2.4s', opacity: 0.4 },
  { cx: 40, cy: 84, r: 0.65, delay: '0.5s', opacity: 0.3 },
  { cx: 63, cy: 80, r: 0.75, delay: '1.9s', opacity: 0.35 },
];

export function HeroSection({ onExploreQuran, onExploreLibrary }: HeroSectionProps) {
  const { t, uiT, learningDir, learningMeta } = useLanguage();

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[linear-gradient(160deg,#FAF7F2_0%,#F6ECEE_44%,#EDF2EC_100%)] dark:bg-[linear-gradient(170deg,#0A1220_0%,#111B2E_52%,#0D1826_100%)]"
    >
      {/* Light mode: soft floral-inspired radial wash (no image) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 dark:hidden select-none"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_48%_at_18%_22%,rgba(234,210,218,0.48),transparent_72%),radial-gradient(ellipse_58%_50%_at_86%_76%,rgba(205,222,208,0.46),transparent_72%),radial-gradient(ellipse_40%_36%_at_76%_18%,rgba(225,216,236,0.36),transparent_70%)]" />
        {/* Delicate minimal botanical contour — subtle linework only */}
        <svg
          viewBox="0 0 120 120"
          className="absolute -top-6 -end-6 w-40 sm:w-56 text-[#8C6D79]/18"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.9"
        >
          <path d="M60 18c10 14 10 30 0 42-10-12-10-28 0-42Z" />
          <path d="M102 60c-14 10-30 10-42 0 12-10 28-10 42 0Z" />
          <path d="M60 102c-10-14-10-30 0-42 10 12 10 28 0 42Z" />
          <path d="M18 60c14-10 30-10 42 0-12 10-28 10-42 0Z" />
          <circle cx="60" cy="60" r="3.2" fill="currentColor" stroke="none" />
        </svg>
        <svg
          viewBox="0 0 120 120"
          className="hidden sm:block absolute -bottom-8 -start-8 w-44 text-[#5E7A68]/16"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.9"
        >
          <path d="M18 102C28 60 56 32 98 22 86 64 58 92 18 102Z" />
          <path d="M22 98 88 32" opacity="0.65" />
        </svg>
      </div>

      {/* Dark mode: peaceful midnight navy sky with subtle crescent moon and stars */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden dark:block select-none"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_82%_18%,rgba(198,175,120,0.12),transparent_68%),radial-gradient(ellipse_65%_50%_at_18%_82%,rgba(74,98,148,0.22),transparent_72%)]" />
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full"
        >
          {HERO_STARS.map((star) => (
            <circle
              key={`${star.cx}-${star.cy}`}
              cx={star.cx}
              cy={star.cy}
              r={star.r * 0.24}
              fill="#EAE4D3"
              opacity={star.opacity}
              className="ambient-twinkle"
              style={{ animationDelay: star.delay }}
            />
          ))}
        </svg>
        {/* Subtle crescent moon */}
        <svg
          viewBox="0 0 96 96"
          className="absolute top-8 end-6 sm:top-12 sm:end-16 w-12 sm:w-16 text-[#E2D6B8]/55"
          aria-hidden="true"
        >
          <path
            d="M57 14a32 32 0 1 0 25 52A26 26 0 1 1 57 14Z"
            fill="currentColor"
          />
        </svg>
      </div>

      {/* Image-free, typography-led centered hero */}
      <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8 lg:px-10 py-24 sm:py-32 lg:py-36 text-center">
        <div className="flex flex-col items-center space-y-6 sm:space-y-8">
          {/* Quiet decorative eyebrow */}
          <div className="inline-flex items-center gap-3 text-[11px] sm:text-xs font-medium tracking-[0.2em] uppercase text-[#5C4E52] dark:text-[#C9BFA9]">
            <span className="h-px w-6 sm:w-8 bg-[#A88F95]/55 dark:bg-[#C6A45B]/45" aria-hidden="true" />
            <span>{t.hero.kicker}</span>
            <span className="h-px w-6 sm:w-8 bg-[#A88F95]/55 dark:bg-[#C6A45B]/45" aria-hidden="true" />
          </div>

          {/* Learning content block — direction follows selected learning language */}
          <div
            dir={learningDir}
            lang={learningMeta.htmlLang}
            className="flex flex-col items-center space-y-6 sm:space-y-8"
          >
            {/* Primary Heading */}
            <h1
              id="hero-heading"
              className="font-serif text-[clamp(2.65rem,6.8vw,5rem)] font-medium leading-[1.12] sm:leading-[1.1] tracking-tight text-[#1E2A26] dark:text-[#F4EFE4] text-balance"
              style={
                learningMeta.code === 'ur'
                  ? { lineHeight: 1.75, fontFamily: 'var(--font-urdu)' }
                  : learningMeta.code === 'ar'
                    ? { lineHeight: 1.35, fontFamily: 'var(--font-arabic)' }
                    : learningMeta.code === 'hi'
                      ? { lineHeight: 1.3, fontFamily: 'var(--font-hindi)' }
                      : undefined
              }
            >
              {t.hero.title}
            </h1>

            {/* Soft supporting copy */}
            <p
              className="max-w-xl text-base sm:text-lg leading-relaxed text-[#46534D] dark:text-[#B9C2D3] text-balance"
              style={
                learningMeta.code === 'ur'
                  ? { lineHeight: 2.0, fontFamily: 'var(--font-urdu)' }
                  : learningMeta.code === 'ar'
                    ? { lineHeight: 1.9, fontFamily: 'var(--font-arabic)' }
                    : learningMeta.code === 'hi'
                      ? { lineHeight: 1.75, fontFamily: 'var(--font-hindi)' }
                      : undefined
              }
            >
              {t.hero.mission}
            </p>
          </div>

          {/* Subtle divider glyph */}
          <div className="flex items-center justify-center gap-2.5 pt-1" aria-hidden="true">
            <span className="h-px w-10 bg-[#1E2A26]/18 dark:bg-[#EAE4D3]/20" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#9E7E52]/65 dark:bg-[#D1B578]/70" />
            <span className="h-px w-10 bg-[#1E2A26]/18 dark:bg-[#EAE4D3]/20" />
          </div>

          {/* Primary & Secondary Actions — always English interface labels */}
          <div className="flex w-full sm:w-auto flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 pt-2" dir="ltr" lang="en">
            <a
              href="#/quran"
              onClick={(e) => {
                e.preventDefault();
                onExploreQuran();
              }}
              className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-[var(--accent-primary)] px-7 py-3 text-sm font-medium text-[var(--accent-text)] hover:bg-[var(--accent-primary-hover)] transition-colors whitespace-nowrap"
            >
              {uiT.hero.primaryCta}
            </a>
            <a
              href="#/library"
              onClick={(e) => {
                e.preventDefault();
                onExploreLibrary();
              }}
              className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-[#1E2A26]/24 dark:border-[#EAE4D3]/28 bg-white/45 dark:bg-white/[0.03] px-7 py-3 text-sm font-medium text-[#1E2A26] dark:text-[#F4EFE4] hover:bg-white/75 dark:hover:bg-white/[0.08] transition-colors whitespace-nowrap"
            >
              {uiT.hero.secondaryCta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
