/**
 * Central site configuration for Towards Jannah.
 * All mosque photography has been removed and replaced with serene nature
 * and quiet study imagery.
 */

export const SITE_CONFIG = {
  brandName: 'Towards Jannah',
  phase: 8,
  scholarlyMethodology: {
    status: 'pending_approval' as const,
    configurable: true,
    requiredReviewers: [
      'qualified_islamic_scholar',
      'qualified_arabic_teacher',
    ] as const,
  },
  privacyDefaults: {
    requiresRegistration: false,
    usesTracking: false,
    showsAdvertising: false,
  },
  media: {
    heroCourtyard: '/src/assets/images/hero_botanical_dawn_1798369842028.jpg',
    quranSanctuary: '/src/assets/images/quran_study_sanctuary_1798368495799.jpg',
    libraryCorridor: '/src/assets/images/study_desk_linen_1798369840587.jpg',
    natureOlive: '/src/assets/images/nature_olive_serenity_1798368496954.jpg',
    geometricLight: '/src/assets/images/featured_geometric_light_1798368495102.jpg',
  },
} as const;
