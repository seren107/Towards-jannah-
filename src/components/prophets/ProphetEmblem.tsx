import type { ProphetEmblemKey } from '../../types/prophets';

interface ProphetEmblemProps {
  emblem: ProphetEmblemKey;
  className?: string;
}

/**
 * Strictly non-figurative, abstract landscape / architectural / natural emblems.
 * Never depicts Prophets, human figures, faces, bodies, or silhouettes.
 */
export function ProphetEmblem({ emblem, className = 'w-8 h-8' }: ProphetEmblemProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {emblem === 'leaf' && (
        <>
          <path d="M9 31C11 17 20 10 31 9 29 22 21 30 9 31Z" />
          <path d="M11 29L27 13" />
        </>
      )}
      {emblem === 'waves' && (
        <>
          <path d="M6 21c3-4 6-4 9 0s6 4 9 0 6-4 10 0" />
          <path d="M6 28c3-4 6-4 9 0s6 4 9 0 6-4 10 0" />
          <path d="M13 15l7-6 7 6" />
        </>
      )}
      {emblem === 'arch' && (
        <>
          <path d="M9 32V19a11 11 0 0 1 22 0v13" />
          <path d="M6 32h28" />
          <path d="M15 32v-9a5 5 0 0 1 10 0v9" />
        </>
      )}
      {emblem === 'spring' && (
        <>
          <circle cx="20" cy="14" r="3" />
          <path d="M20 17v13" />
          <path d="M10 26c3 4 17 4 20 0" />
          <path d="M14 21c2 2 10 2 12 0" />
        </>
      )}
      {emblem === 'stars' && (
        <>
          <path d="M20 8l2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z" />
          <circle cx="11" cy="27" r="1.4" fill="currentColor" stroke="none" />
          <circle cx="29" cy="26" r="1.6" fill="currentColor" stroke="none" />
          <circle cx="21" cy="31" r="1.2" fill="currentColor" stroke="none" />
        </>
      )}
      {emblem === 'mountain' && (
        <>
          <path d="M6 30L16 12l7 11 4-6 7 13H6Z" />
          <path d="M13 18l3-2 3 2" opacity="0.65" />
        </>
      )}
      {emblem === 'moon' && (
        <>
          <path d="M23 9a11 11 0 1 0 8 18A9 9 0 1 1 23 9Z" />
          <path d="M9 31c4-2 8-2 12 0s8 2 10 0" opacity="0.65" />
        </>
      )}
      {emblem === 'scroll' && (
        <>
          <rect x="10" y="9" width="20" height="22" rx="3" />
          <path d="M15 16h10M15 21h10M15 26h6" />
        </>
      )}
      {emblem === 'geometry' && (
        <>
          <rect x="11" y="11" width="18" height="18" />
          <rect x="11" y="11" width="18" height="18" transform="rotate(45 20 20)" />
        </>
      )}
      {emblem === 'olive' && (
        <>
          <path d="M10 30c6-8 13-14 20-20" />
          <ellipse cx="18" cy="18" rx="4" ry="2.2" transform="rotate(-35 18 18)" />
          <ellipse cx="24" cy="22" rx="4" ry="2.2" transform="rotate(20 24 22)" />
        </>
      )}
      {emblem === 'light' && (
        <>
          <circle cx="20" cy="20" r="6" />
          <path d="M20 7v4M20 29v4M7 20h4M29 20h4M11 11l3 3M26 26l3 3M29 11l-3 3M14 26l-3 3" />
        </>
      )}
    </svg>
  );
}
