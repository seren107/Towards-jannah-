export type LightShadeFamily =
  | 'Blush'
  | 'Rose'
  | 'Lavender'
  | 'Lilac'
  | 'Powder Blue'
  | 'Sky Blue'
  | 'Sage'
  | 'Mint'
  | 'Peach'
  | 'Cream'
  | 'Sand'
  | 'Soft Grey'
  | 'Floral Pastels';

export type DarkShadeFamily =
  | 'Midnight Navy'
  | 'Deep Blue'
  | 'Twilight Purple'
  | 'Plum'
  | 'Forest'
  | 'Deep Emerald'
  | 'Charcoal'
  | 'Slate'
  | 'Midnight Teal'
  | 'Dusky Rose'
  | 'Deep Burgundy';

export type ShadeFamily = LightShadeFamily | DarkShadeFamily;

export interface CuratedShade {
  id: string;
  name: string;
  mode: 'light' | 'dark';
  family: ShadeFamily;
  bgCanvas: string;
  bgSurface: string;
  bgSurfaceMuted: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  accent: string;
  accentHover: string;
  accentText: string;
  accentSoft: string;
  borderSubtle: string;
  borderStrong: string;
  ambientA: string;
  ambientB: string;
}

export type DarkBackgroundStyle =
  | 'moonlit-sky'
  | 'starry-night'
  | 'twilight-clouds'
  | 'night-garden'
  | 'plain-dark';

export type LightBackgroundStyle =
  | 'flower-garden'
  | 'soft-floral'
  | 'morning-sky'
  | 'nature-leaves'
  | 'plain-light';

export interface BackgroundOption<T extends string> {
  id: T;
  label: string;
  description: string;
}

export const DARK_BACKGROUNDS: BackgroundOption<DarkBackgroundStyle>[] = [
  {
    id: 'moonlit-sky',
    label: 'Moonlit Sky',
    description: 'Quiet crescent glow with subtle horizon mist.',
  },
  {
    id: 'starry-night',
    label: 'Starry Night',
    description: 'Soft distant stars drifting gently over calm midnight tones.',
  },
  {
    id: 'twilight-clouds',
    label: 'Twilight Clouds',
    description: 'Dusky layered atmospheric wash across the upper canvas.',
  },
  {
    id: 'night-garden',
    label: 'Night Garden',
    description: 'Subtle botanical silhouettes resting along the quiet lower edge.',
  },
  {
    id: 'plain-dark',
    label: 'Plain Dark',
    description: 'Unadorned solid surface — ideal for focused Quran reading.',
  },
];

export const LIGHT_BACKGROUNDS: BackgroundOption<LightBackgroundStyle>[] = [
  {
    id: 'flower-garden',
    label: 'Flower Garden',
    description: 'Delicate botanical softness with gentle sunlight warmth.',
  },
  {
    id: 'soft-floral',
    label: 'Soft Floral',
    description: 'Whisper-light petal aura along the corners of the page.',
  },
  {
    id: 'morning-sky',
    label: 'Morning Sky',
    description: 'Airy dawn horizon gradient fading into crisp reading canvas.',
  },
  {
    id: 'nature-leaves',
    label: 'Nature & Leaves',
    description: 'Quiet minimalist leaf accents on a peaceful background.',
  },
  {
    id: 'plain-light',
    label: 'Plain Light',
    description: 'Clean unadorned canvas — ideal for focused Quran reading.',
  },
];

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function hslToHex(h: number, s: number, l: number): string {
  const hue = ((h % 360) + 360) % 360;
  const sat = clamp(s, 0, 100) / 100;
  const lig = clamp(l, 0, 100) / 100;
  const c = (1 - Math.abs(2 * lig - 1)) * sat;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = lig - c / 2;
  let r = 0;
  let g = 0;
  let b = 0;
  if (hue < 60) {
    r = c; g = x; b = 0;
  } else if (hue < 120) {
    r = x; g = c; b = 0;
  } else if (hue < 180) {
    r = 0; g = c; b = x;
  } else if (hue < 240) {
    r = 0; g = x; b = c;
  } else if (hue < 300) {
    r = x; g = 0; b = c;
  } else {
    r = c; g = 0; b = x;
  }
  const toHex = (n: number) =>
    Math.round((n + m) * 255)
      .toString(16)
      .padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function buildLightShade(
  family: LightShadeFamily,
  slugPrefix: string,
  name: string,
  h: number,
  s: number,
  l: number,
  accentHue?: number,
  accentSat?: number,
): CuratedShade {
  const ah = accentHue ?? h;
  const as = accentSat ?? clamp(s + 16, 22, 46);
  const bgCanvas = hslToHex(h, s, l);
  const bgSurface = hslToHex(h, clamp(s - 4, 4, 30), clamp(l + 2.5, 95.5, 99));
  const bgSurfaceMuted = hslToHex(h, clamp(s + 2, 6, 34), clamp(l - 4, 86, 93));
  const textPrimary = hslToHex(ah, clamp(as - 10, 14, 28), 14);
  const textSecondary = hslToHex(ah, clamp(as - 12, 12, 24), 25);
  const textMuted = hslToHex(ah, clamp(as - 16, 10, 20), 40);
  const accent = hslToHex(ah, clamp(as, 26, 48), 30);
  const accentHover = hslToHex(ah, clamp(as + 2, 28, 50), 22);
  const accentSoft = hslToHex(ah, clamp(as - 4, 18, 36), 42);
  const ambientA = hslToHex(ah, clamp(s + 18, 20, 48), 86);
  const ambientB = hslToHex((ah + 28) % 360, clamp(s + 12, 16, 38), 89);

  return {
    id: `light-${slugPrefix}`,
    name,
    mode: 'light',
    family,
    bgCanvas,
    bgSurface,
    bgSurfaceMuted,
    textPrimary,
    textSecondary,
    textMuted,
    accent,
    accentHover,
    accentText: '#FAF7F5',
    accentSoft,
    borderSubtle: hexToRgba(textPrimary, 0.12),
    borderStrong: hexToRgba(textPrimary, 0.24),
    ambientA,
    ambientB,
  };
}

function buildDarkShade(
  family: DarkShadeFamily,
  slugPrefix: string,
  name: string,
  h: number,
  s: number,
  l: number,
  accentHue?: number,
  accentSat?: number,
): CuratedShade {
  const ah = accentHue ?? h;
  const as = accentSat ?? clamp(s + 8, 24, 52);
  const bgCanvas = hslToHex(h, s, l);
  const bgSurface = hslToHex(h, clamp(s - 2, 8, 42), clamp(l + 4.5, 11, 20));
  const bgSurfaceMuted = hslToHex(h, clamp(s, 10, 44), clamp(l + 8.5, 16, 25));
  const textPrimary = hslToHex(h, 18, 93);
  const textSecondary = hslToHex(h, 14, 82);
  const textMuted = hslToHex(h, 12, 68);
  const accent = hslToHex(ah, clamp(as, 30, 56), 74);
  const accentHover = hslToHex(ah, clamp(as + 4, 34, 60), 82);
  const accentSoft = hslToHex(ah, clamp(as - 8, 20, 44), 66);
  const ambientA = hslToHex(ah, clamp(s + 16, 24, 55), 34);
  const ambientB = hslToHex((ah + 34) % 360, clamp(s + 10, 18, 46), 28);

  return {
    id: `dark-${slugPrefix}`,
    name,
    mode: 'dark',
    family,
    bgCanvas,
    bgSurface,
    bgSurfaceMuted,
    textPrimary,
    textSecondary,
    textMuted,
    accent,
    accentHover,
    accentText: hslToHex(h, clamp(s, 16, 38), 10),
    accentSoft,
    borderSubtle: hexToRgba(textPrimary, 0.13),
    borderStrong: hexToRgba(textPrimary, 0.26),
    ambientA,
    ambientB,
  };
}

/**
 * Exactly 100 curated light-mode shades across 13 harmonious garden-inspired families:
 * 8+8+8+7+8+8+8+8+8+8+7+7+7 = 100
 */
export const LIGHT_SHADE_FAMILIES: LightShadeFamily[] = [
  'Blush',
  'Rose',
  'Lavender',
  'Lilac',
  'Powder Blue',
  'Sky Blue',
  'Sage',
  'Mint',
  'Peach',
  'Cream',
  'Sand',
  'Soft Grey',
  'Floral Pastels',
];

export const LIGHT_SHADES: CuratedShade[] = [
  // Blush (8)
  buildLightShade('Blush', 'blush-01', 'Morning Blush', 350, 32, 96, 348, 30),
  buildLightShade('Blush', 'blush-02', 'Petal Whisper', 352, 28, 95, 350, 28),
  buildLightShade('Blush', 'blush-03', 'Sakura Mist', 346, 34, 96, 344, 32),
  buildLightShade('Blush', 'blush-04', 'Soft Peony', 354, 30, 94.5, 352, 34),
  buildLightShade('Blush', 'blush-05', 'Blossom Veil', 348, 25, 95.5, 345, 28),
  buildLightShade('Blush', 'blush-06', 'Almond Blossom', 358, 26, 95.5, 354, 28),
  buildLightShade('Blush', 'blush-07', 'Pink Cloud', 344, 30, 95, 342, 30),
  buildLightShade('Blush', 'blush-08', 'Dawn Magnolia', 355, 22, 96, 350, 26),

  // Rose (8)
  buildLightShade('Rose', 'rose-01', 'Garden Rose', 340, 28, 95, 338, 34),
  buildLightShade('Rose', 'rose-02', 'Dusty Rosewater', 336, 22, 94.5, 335, 28),
  buildLightShade('Rose', 'rose-03', 'Tea Rose Silk', 342, 24, 94, 340, 32),
  buildLightShade('Rose', 'rose-04', 'Antique Rose', 334, 20, 93.5, 332, 28),
  buildLightShade('Rose', 'rose-05', 'Velvet Briar', 338, 26, 94, 336, 35),
  buildLightShade('Rose', 'rose-06', 'English Rose', 345, 28, 94.5, 340, 34),
  buildLightShade('Rose', 'rose-07', 'Rose Petal Dew', 332, 24, 95, 330, 30),
  buildLightShade('Rose', 'rose-08', 'Heirloom Camellia', 348, 20, 94, 344, 30),

  // Lavender (8)
  buildLightShade('Lavender', 'lavender-01', 'Quiet Lavender', 262, 28, 95.5, 260, 32),
  buildLightShade('Lavender', 'lavender-02', 'Wisteria Haze', 258, 24, 95, 256, 30),
  buildLightShade('Lavender', 'lavender-03', 'Provence Mist', 266, 26, 95.5, 264, 32),
  buildLightShade('Lavender', 'lavender-04', 'Soft Iris', 255, 22, 94.5, 254, 30),
  buildLightShade('Lavender', 'lavender-05', 'Dusk Violet', 268, 20, 94.5, 265, 28),
  buildLightShade('Lavender', 'lavender-06', 'Lavender Tea', 260, 19, 94, 258, 28),
  buildLightShade('Lavender', 'lavender-07', 'Hyacinth Breeze', 252, 26, 95.5, 250, 32),
  buildLightShade('Lavender', 'lavender-08', 'Morning Periwinkle', 248, 25, 95, 246, 32),

  // Lilac (7)
  buildLightShade('Lilac', 'lilac-01', 'Pale Lilac', 284, 24, 95.5, 282, 30),
  buildLightShade('Lilac', 'lilac-02', 'Orchid Whisper', 290, 22, 95, 288, 30),
  buildLightShade('Lilac', 'lilac-03', 'Sweet Heather', 296, 20, 94.5, 294, 28),
  buildLightShade('Lilac', 'lilac-04', 'Lilac Silk', 278, 25, 95, 276, 32),
  buildLightShade('Lilac', 'lilac-05', 'Evening Mauve', 302, 18, 94, 300, 26),
  buildLightShade('Lilac', 'lilac-06', 'Silver Thistle', 286, 15, 94.5, 282, 26),
  buildLightShade('Lilac', 'lilac-07', 'Garden Clematis', 275, 22, 94.5, 272, 30),

  // Powder Blue (8)
  buildLightShade('Powder Blue', 'powder-01', 'Powder Morning', 210, 30, 95.5, 212, 34),
  buildLightShade('Powder Blue', 'powder-02', 'Porcelain Blue', 206, 26, 95, 208, 32),
  buildLightShade('Powder Blue', 'powder-03', 'Soft Hydrangea', 214, 28, 94.5, 216, 34),
  buildLightShade('Powder Blue', 'powder-04', 'Glacier Mist', 202, 22, 95.5, 204, 28),
  buildLightShade('Powder Blue', 'powder-05', 'Linen Blue', 216, 20, 94.5, 218, 30),
  buildLightShade('Powder Blue', 'powder-06', 'Delphinium Dew', 220, 24, 95, 222, 32),
  buildLightShade('Powder Blue', 'powder-07', 'Harbour Fog', 208, 18, 94, 210, 28),
  buildLightShade('Powder Blue', 'powder-08', 'Whisper Blue', 204, 24, 96, 206, 30),

  // Sky Blue (8)
  buildLightShade('Sky Blue', 'sky-01', 'Clear Sky', 198, 34, 95.5, 200, 36),
  buildLightShade('Sky Blue', 'sky-02', 'Horizon Air', 194, 30, 95, 198, 34),
  buildLightShade('Sky Blue', 'sky-03', 'Summer Breeze', 200, 28, 94.5, 204, 35),
  buildLightShade('Sky Blue', 'sky-04', 'Gentle Rain', 196, 22, 94, 202, 30),
  buildLightShade('Sky Blue', 'sky-05', 'Morning Stream', 190, 26, 95, 196, 32),
  buildLightShade('Sky Blue', 'sky-06', 'Cloudless Dawn', 205, 32, 96, 208, 36),
  buildLightShade('Sky Blue', 'sky-07', 'Lake Reflection', 192, 24, 94.5, 198, 32),
  buildLightShade('Sky Blue', 'sky-08', 'Bluebell Tint', 212, 30, 95, 215, 36),

  // Sage (8)
  buildLightShade('Sage', 'sage-01', 'Quiet Sage', 142, 18, 94.5, 150, 30),
  buildLightShade('Sage', 'sage-02', 'Olive Leaf', 105, 14, 94, 120, 26),
  buildLightShade('Sage', 'sage-03', 'Eucalyptus Mist', 156, 18, 94.5, 162, 30),
  buildLightShade('Sage', 'sage-04', 'Garden Moss', 130, 15, 93.5, 138, 28),
  buildLightShade('Sage', 'sage-05', 'Rosemary Dew', 148, 16, 94.5, 152, 32),
  buildLightShade('Sage', 'sage-06', 'Botanical Linen', 120, 12, 94.5, 136, 26),
  buildLightShade('Sage', 'sage-07', 'Cypress Shade', 162, 14, 94, 166, 28),
  buildLightShade('Sage', 'sage-08', 'Morning Herb', 136, 20, 95, 144, 30),

  // Mint (8)
  buildLightShade('Mint', 'mint-01', 'Fresh Mint', 165, 28, 95.5, 168, 34),
  buildLightShade('Mint', 'mint-02', 'Seafoam Silk', 174, 24, 95, 176, 32),
  buildLightShade('Mint', 'mint-03', 'Celadon Tea', 158, 22, 94.5, 162, 30),
  buildLightShade('Mint', 'mint-04', 'Jade Vapour', 170, 20, 94.5, 172, 32),
  buildLightShade('Mint', 'mint-05', 'Dewdrop Mint', 162, 26, 96, 166, 32),
  buildLightShade('Mint', 'mint-06', 'Pistachio Cloud', 146, 22, 95, 154, 30),
  buildLightShade('Mint', 'mint-07', 'Spring Brook', 178, 22, 95, 182, 32),
  buildLightShade('Mint', 'mint-08', 'Cool Verbena', 168, 18, 94, 170, 30),

  // Peach (8)
  buildLightShade('Peach', 'peach-01', 'Pale Peach', 22, 38, 95.5, 20, 34),
  buildLightShade('Peach', 'peach-02', 'Apricot Morning', 28, 36, 95, 24, 32),
  buildLightShade('Peach', 'peach-03', 'Warm Nectar', 18, 32, 94.5, 16, 32),
  buildLightShade('Peach', 'peach-04', 'Coral Silk', 14, 30, 95, 12, 34),
  buildLightShade('Peach', 'peach-05', 'Sunlit Blossom', 26, 28, 95.5, 22, 30),
  buildLightShade('Peach', 'peach-06', 'Soft Cantaloupe', 30, 30, 94.5, 26, 30),
  buildLightShade('Peach', 'peach-07', 'Peach Blossom', 16, 26, 95.5, 14, 30),
  buildLightShade('Peach', 'peach-08', 'Evening Apricot', 24, 24, 94, 20, 30),

  // Cream (8)
  buildLightShade('Cream', 'cream-01', 'Warm Ivory', 40, 34, 93, 155, 32),
  buildLightShade('Cream', 'cream-02', 'Vanilla Linen', 42, 32, 95.5, 34, 28),
  buildLightShade('Cream', 'cream-03', 'Jasmine Cream', 46, 30, 95, 38, 26),
  buildLightShade('Cream', 'cream-04', 'Oat Milk', 38, 26, 94.5, 30, 26),
  buildLightShade('Cream', 'cream-05', 'Soft Chiffon', 44, 24, 96, 34, 26),
  buildLightShade('Cream', 'cream-06', 'Parchment Silk', 36, 28, 94, 28, 28),
  buildLightShade('Cream', 'cream-07', 'Pearl Butter', 48, 26, 95.5, 40, 26),
  buildLightShade('Cream', 'cream-08', 'Alabaster Dawn', 40, 18, 96, 32, 24),

  // Sand (7)
  buildLightShade('Sand', 'sand-01', 'Warm Sand', 34, 24, 92.5, 28, 28),
  buildLightShade('Sand', 'sand-02', 'Desert Linen', 32, 20, 93, 26, 26),
  buildLightShade('Sand', 'sand-03', 'Travertine', 36, 18, 92, 30, 24),
  buildLightShade('Sand', 'sand-04', 'Pale Limestone', 38, 16, 93.5, 32, 24),
  buildLightShade('Sand', 'sand-05', 'Dune Whisper', 30, 22, 93.5, 24, 26),
  buildLightShade('Sand', 'sand-06', 'Clay Parchment', 24, 18, 92.5, 20, 28),
  buildLightShade('Sand', 'sand-07', 'Almond Pebble', 35, 14, 93, 28, 24),

  // Soft Grey (7)
  buildLightShade('Soft Grey', 'grey-01', 'Silver Mist', 210, 10, 95, 214, 22),
  buildLightShade('Soft Grey', 'grey-02', 'Dove Grey', 220, 8, 94, 222, 20),
  buildLightShade('Soft Grey', 'grey-03', 'Warm Ash', 36, 8, 94, 30, 18),
  buildLightShade('Soft Grey', 'grey-04', 'Cloud Pebble', 200, 9, 94.5, 204, 22),
  buildLightShade('Soft Grey', 'grey-05', 'Stone Linen', 40, 7, 93.5, 150, 18),
  buildLightShade('Soft Grey', 'grey-06', 'Morning Fog', 216, 11, 95.5, 218, 22),
  buildLightShade('Soft Grey', 'grey-07', 'Quiet Graphite', 240, 6, 94, 242, 18),

  // Floral Pastels (7)
  buildLightShade('Floral Pastels', 'floral-01', 'Magnolia Garden', 325, 22, 95.5, 318, 30),
  buildLightShade('Floral Pastels', 'floral-02', 'Sweet Pea', 312, 24, 95, 305, 30),
  buildLightShade('Floral Pastels', 'floral-03', 'Chamomile Glow', 50, 30, 95, 148, 28),
  buildLightShade('Floral Pastels', 'floral-04', 'Meadow Daisy', 65, 22, 95, 145, 28),
  buildLightShade('Floral Pastels', 'floral-05', 'Wild Tulip', 352, 24, 95, 152, 26),
  buildLightShade('Floral Pastels', 'floral-06', 'Lotus Dew', 330, 26, 95.5, 168, 26),
  buildLightShade('Floral Pastels', 'floral-07', 'Secret Orchard', 132, 18, 95, 338, 28),
];

/**
 * Exactly 100 curated dark-mode shades across 11 peaceful midnight-inspired families:
 * 10+9+10+9+9+9+9+9+9+9+8 = 100
 */
export const DARK_SHADE_FAMILIES: DarkShadeFamily[] = [
  'Midnight Navy',
  'Deep Blue',
  'Twilight Purple',
  'Plum',
  'Forest',
  'Deep Emerald',
  'Charcoal',
  'Slate',
  'Midnight Teal',
  'Dusky Rose',
  'Deep Burgundy',
];

export const DARK_SHADES: CuratedShade[] = [
  // Midnight Navy (10)
  buildDarkShade('Midnight Navy', 'navy-01', 'Crescent Midnight', 222, 42, 9, 44, 46),
  buildDarkShade('Midnight Navy', 'navy-02', 'Starlit Indigo', 226, 40, 10, 220, 50),
  buildDarkShade('Midnight Navy', 'navy-03', 'Quiet Observatory', 220, 38, 8.5, 212, 48),
  buildDarkShade('Midnight Navy', 'navy-04', 'Velvet Horizon', 228, 36, 11, 250, 42),
  buildDarkShade('Midnight Navy', 'navy-05', 'Moonlight Harbour', 218, 40, 10.5, 200, 46),
  buildDarkShade('Midnight Navy', 'navy-06', 'Deep Astral', 230, 42, 9.5, 42, 42),
  buildDarkShade('Midnight Navy', 'navy-07', 'North Star Navy', 216, 36, 11.5, 208, 48),
  buildDarkShade('Midnight Navy', 'navy-08', 'Stillness Sky', 224, 34, 9, 216, 44),
  buildDarkShade('Midnight Navy', 'navy-09', 'Twilight Marine', 214, 42, 10, 198, 46),
  buildDarkShade('Midnight Navy', 'navy-10', 'Nocturne Blue', 228, 32, 8.5, 240, 44),

  // Deep Blue (9)
  buildDarkShade('Deep Blue', 'blue-01', 'Dusky Sapphire', 210, 44, 10.5, 206, 50),
  buildDarkShade('Deep Blue', 'blue-02', 'Midnight Lagoon', 204, 42, 10, 194, 48),
  buildDarkShade('Deep Blue', 'blue-03', 'Evening Fjord', 212, 38, 11.5, 205, 44),
  buildDarkShade('Deep Blue', 'blue-04', 'Calm Atlantic', 208, 40, 9.5, 198, 46),
  buildDarkShade('Deep Blue', 'blue-05', 'Blue Hour Mist', 216, 36, 12, 210, 46),
  buildDarkShade('Deep Blue', 'blue-06', 'Rainy Cobalt', 220, 42, 11, 214, 50),
  buildDarkShade('Deep Blue', 'blue-07', 'Nightfall Cove', 202, 38, 9.5, 188, 46),
  buildDarkShade('Deep Blue', 'blue-08', 'Serene Prussian', 206, 46, 10, 40, 44),
  buildDarkShade('Deep Blue', 'blue-09', 'Clouded Cerulean', 214, 34, 11.5, 206, 42),

  // Twilight Purple (10)
  buildDarkShade('Twilight Purple', 'purple-01', 'Twilight Lavender', 258, 32, 10.5, 260, 46),
  buildDarkShade('Twilight Purple', 'purple-02', 'Starlight Violet', 264, 34, 11, 266, 48),
  buildDarkShade('Twilight Purple', 'purple-03', 'Dusk Amethyst', 268, 30, 10, 272, 44),
  buildDarkShade('Twilight Purple', 'purple-04', 'Nebula Mist', 254, 34, 9.5, 250, 48),
  buildDarkShade('Twilight Purple', 'purple-05', 'Quiet Wisteria', 272, 28, 11.5, 276, 42),
  buildDarkShade('Twilight Purple', 'purple-06', 'Purple Hour', 262, 36, 9, 44, 42),
  buildDarkShade('Twilight Purple', 'purple-07', 'Soft Cosmic', 250, 32, 10.5, 248, 46),
  buildDarkShade('Twilight Purple', 'purple-08', 'Midnight Iris', 260, 30, 11.5, 262, 44),
  buildDarkShade('Twilight Purple', 'purple-09', 'Dreamer Dusk', 266, 26, 10.5, 280, 40),
  buildDarkShade('Twilight Purple', 'purple-10', 'Silver Twilight', 256, 24, 11, 254, 38),

  // Plum (9)
  buildDarkShade('Plum', 'plum-01', 'Velvet Plum', 292, 28, 10, 300, 40),
  buildDarkShade('Plum', 'plum-02', 'Night Fig', 298, 26, 10.5, 312, 38),
  buildDarkShade('Plum', 'plum-03', 'Dusky Mulberry', 306, 28, 9.5, 320, 40),
  buildDarkShade('Plum', 'plum-04', 'Aubergine Calm', 286, 26, 10, 290, 38),
  buildDarkShade('Plum', 'plum-05', 'Evening Orchid', 302, 24, 11.5, 310, 38),
  buildDarkShade('Plum', 'plum-06', 'Raisin Shadow', 295, 22, 9.5, 38, 40),
  buildDarkShade('Plum', 'plum-07', 'Quiet Heather', 288, 24, 11, 296, 36),
  buildDarkShade('Plum', 'plum-08', 'Plum Blossom Night', 310, 26, 10.5, 326, 40),
  buildDarkShade('Plum', 'plum-09', 'Blackberry Ink', 282, 24, 9, 276, 38),

  // Forest (9)
  buildDarkShade('Forest', 'forest-01', 'Night Forest', 148, 28, 9.5, 42, 42),
  buildDarkShade('Forest', 'forest-02', 'Quiet Pine', 152, 26, 10, 148, 38),
  buildDarkShade('Forest', 'forest-03', 'Deep Cedar', 138, 24, 9.5, 132, 34),
  buildDarkShade('Forest', 'forest-04', 'Moss After Rain', 142, 22, 11, 138, 34),
  buildDarkShade('Forest', 'forest-05', 'Moonlit Cypress', 156, 24, 10.5, 152, 36),
  buildDarkShade('Forest', 'forest-06', 'Shadowed Fern', 134, 22, 10, 128, 34),
  buildDarkShade('Forest', 'forest-07', 'Evergreen Mist', 146, 20, 11.5, 142, 32),
  buildDarkShade('Forest', 'forest-08', 'Timber Dusk', 120, 16, 10, 40, 38),
  buildDarkShade('Forest', 'forest-09', 'Whispering Woods', 150, 25, 9, 146, 36),

  // Deep Emerald (9)
  buildDarkShade('Deep Emerald', 'emerald-01', 'Heritage Emerald', 164, 58, 7.5, 41, 48),
  buildDarkShade('Deep Emerald', 'emerald-02', 'Emerald Night', 162, 52, 8.5, 42, 46),
  buildDarkShade('Deep Emerald', 'emerald-03', 'Malachite Shadow', 160, 48, 9.5, 156, 40),
  buildDarkShade('Deep Emerald', 'emerald-04', 'Botanical Jade', 166, 42, 10, 162, 38),
  buildDarkShade('Deep Emerald', 'emerald-05', 'Oasis Midnight', 168, 46, 9, 164, 42),
  buildDarkShade('Deep Emerald', 'emerald-06', 'Sanctuary Green', 158, 40, 10.5, 42, 42),
  buildDarkShade('Deep Emerald', 'emerald-07', 'Velvet Viridian', 170, 40, 9.5, 166, 40),
  buildDarkShade('Deep Emerald', 'emerald-08', 'Nocturne Emerald', 163, 44, 8, 40, 44),
  buildDarkShade('Deep Emerald', 'emerald-09', 'Garden Emerald', 156, 36, 10, 150, 36),

  // Charcoal (9)
  buildDarkShade('Charcoal', 'charcoal-01', 'Warm Charcoal', 30, 6, 10, 38, 36),
  buildDarkShade('Charcoal', 'charcoal-02', 'Soft Obsidian', 220, 6, 9, 210, 28),
  buildDarkShade('Charcoal', 'charcoal-03', 'Graphite Quiet', 210, 7, 11, 204, 28),
  buildDarkShade('Charcoal', 'charcoal-04', 'Ink & Paper', 240, 5, 9.5, 40, 34),
  buildDarkShade('Charcoal', 'charcoal-05', 'Hearth Ash', 24, 7, 10.5, 32, 34),
  buildDarkShade('Charcoal', 'charcoal-06', 'Basalt Night', 200, 6, 10, 196, 26),
  buildDarkShade('Charcoal', 'charcoal-07', 'Calm Carbon', 0, 0, 9.5, 42, 30),
  buildDarkShade('Charcoal', 'charcoal-08', 'Soot Linen', 36, 5, 11.5, 38, 32),
  buildDarkShade('Charcoal', 'charcoal-09', 'Night Pebble', 225, 5, 10.5, 220, 26),

  // Slate (9)
  buildDarkShade('Slate', 'slate-01', 'Moonlight Slate', 215, 18, 11.5, 212, 34),
  buildDarkShade('Slate', 'slate-02', 'Storm Slate', 218, 16, 10.5, 216, 32),
  buildDarkShade('Slate', 'slate-03', 'Harbour Slate', 208, 18, 11, 204, 34),
  buildDarkShade('Slate', 'slate-04', 'Steel Dusk', 222, 15, 12, 220, 32),
  buildDarkShade('Slate', 'slate-05', 'Blue Slate Mist', 212, 20, 10, 208, 36),
  buildDarkShade('Slate', 'slate-06', 'Quiet Pewter', 228, 12, 11.5, 232, 28),
  buildDarkShade('Slate', 'slate-07', 'River Stone', 204, 15, 10.5, 198, 30),
  buildDarkShade('Slate', 'slate-08', 'Evening Shale', 220, 14, 9.5, 40, 32),
  buildDarkShade('Slate', 'slate-09', 'Silver Slate', 216, 12, 12.5, 212, 30),

  // Midnight Teal (9)
  buildDarkShade('Midnight Teal', 'teal-01', 'Midnight Teal', 184, 42, 9.5, 180, 44),
  buildDarkShade('Midnight Teal', 'teal-02', 'Deep Peacock', 188, 44, 10, 184, 48),
  buildDarkShade('Midnight Teal', 'teal-03', 'Oceanic Dusk', 192, 40, 9.5, 188, 44),
  buildDarkShade('Midnight Teal', 'teal-04', 'Abyssal Calm', 180, 38, 9, 42, 42),
  buildDarkShade('Midnight Teal', 'teal-05', 'Tidal Night', 186, 36, 11, 182, 42),
  buildDarkShade('Midnight Teal', 'teal-06', 'Sea Glass Dark', 178, 34, 10.5, 174, 40),
  buildDarkShade('Midnight Teal', 'teal-07', 'North Teal', 194, 38, 10.5, 190, 44),
  buildDarkShade('Midnight Teal', 'teal-08', 'Evening Petrol', 190, 42, 8.5, 186, 46),
  buildDarkShade('Midnight Teal', 'teal-09', 'Moonlit Fjord', 182, 32, 11.5, 178, 38),

  // Dusky Rose (9)
  buildDarkShade('Dusky Rose', 'drose-01', 'Dusky Rose Night', 340, 22, 10.5, 344, 40),
  buildDarkShade('Dusky Rose', 'drose-02', 'Twilight Peony', 336, 24, 10, 340, 42),
  buildDarkShade('Dusky Rose', 'drose-03', 'Evening Briar', 346, 20, 11, 348, 38),
  buildDarkShade('Dusky Rose', 'drose-04', 'Muted Camellia', 332, 20, 10.5, 336, 38),
  buildDarkShade('Dusky Rose', 'drose-05', 'Night Rosewater', 344, 18, 11.5, 346, 36),
  buildDarkShade('Dusky Rose', 'drose-06', 'Velvet Mauve', 328, 22, 10, 332, 40),
  buildDarkShade('Dusky Rose', 'drose-07', 'Distant Blush', 350, 18, 11, 352, 36),
  buildDarkShade('Dusky Rose', 'drose-08', 'Rosewood Shadow', 356, 20, 10, 32, 38),
  buildDarkShade('Dusky Rose', 'drose-09', 'Soft Cedar Rose', 342, 16, 11.5, 344, 34),

  // Deep Burgundy (8)
  buildDarkShade('Deep Burgundy', 'burgundy-01', 'Velvet Burgundy', 346, 34, 9.5, 348, 42),
  buildDarkShade('Deep Burgundy', 'burgundy-02', 'Night Garnet', 350, 36, 9, 40, 44),
  buildDarkShade('Deep Burgundy', 'burgundy-03', 'Quiet Wine', 342, 32, 10, 344, 40),
  buildDarkShade('Deep Burgundy', 'burgundy-04', 'Deep Claret', 354, 30, 9.5, 352, 40),
  buildDarkShade('Deep Burgundy', 'burgundy-05', 'Mahogany Dusk', 8, 26, 9.5, 34, 40),
  buildDarkShade('Deep Burgundy', 'burgundy-06', 'Pomegranate Ink', 348, 38, 8.5, 350, 44),
  buildDarkShade('Deep Burgundy', 'burgundy-07', 'Dark Mulberry', 338, 30, 10.5, 340, 38),
  buildDarkShade('Deep Burgundy', 'burgundy-08', 'Warm Oxblood', 358, 28, 10, 36, 42),
];

export const DEFAULT_LIGHT_SHADE_ID = 'light-cream-01';
export const DEFAULT_DARK_SHADE_ID = 'dark-navy-01';

export function findShadeById(id: string): CuratedShade | undefined {
  return [...LIGHT_SHADES, ...DARK_SHADES].find((s) => s.id === id);
}
