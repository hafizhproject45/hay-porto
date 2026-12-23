export const MIN_CONTRAST = 4.5;

// Netral terkunci dari DESIGN.md; hanya warna brand yang boleh diubah CMS.
export const LOCKED_NEUTRALS = {
  onPrimary: '#FFFFFF',
  background: '#F6F5FA',
  backgroundDark: '#0F1014',
  ink: '#15131C',
  inkDark: '#F1F0F5',
  lineDark: '#2A2B33',
} as const;

export const BRAND_COLOR_KEYS = [
  'primary',
  'primaryInk',
  'primarySoft',
  'glowViolet',
  'glowVioletDeep',
  'glowBlue',
  'glowBlueDeep',
] as const;

export type BrandColorKey = (typeof BRAND_COLOR_KEYS)[number];
export type BrandColors = Record<BrandColorKey, string>;

export const DEFAULT_BRAND_COLORS: BrandColors = {
  primary: '#7B3FF2',
  primaryInk: '#6A2EE0',
  primarySoft: '#B497FF',
  glowViolet: '#7A44E0',
  glowVioletDeep: '#4B2A8F',
  glowBlue: '#3B82F6',
  glowBlueDeep: '#2559D9',
};

const HEX = /^#[0-9a-f]{6}$/i;

export function isHexColor(value: string): boolean {
  return HEX.test(value);
}

function channel(value: number): number {
  const c = value / 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

/** Relative luminance WCAG 2.x untuk hex #RRGGBB. */
export function relativeLuminance(hex: string): number {
  if (!isHexColor(hex)) throw new Error(`Hex tidak valid: ${hex}`);
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

export function contrastRatio(foreground: string, background: string): number {
  const a = relativeLuminance(foreground);
  const b = relativeLuminance(background);
  const [light, dark] = a > b ? [a, b] : [b, a];
  return (light + 0.05) / (dark + 0.05);
}

/** Dibulatkan ke bawah supaya rasio di bawah batas tidak tampil lolos. */
export function formatRatio(ratio: number): string {
  return (Math.floor(ratio * 100) / 100).toFixed(2);
}

export type ContrastCheck = {
  key: 'primary' | 'primaryInk' | 'primarySoft';
  foreground: string;
  background: string;
  ratio: number;
  pass: boolean;
};

export type BrandColorError =
  { kind: 'hex' } | { kind: 'contrast'; ratio: number };

export type BrandValidation = {
  ok: boolean;
  checks: ContrastCheck[];
  errors: Partial<Record<BrandColorKey, BrandColorError>>;
};

const PAIRS: {
  key: ContrastCheck['key'];
  fg: (c: BrandColors) => string;
  bg: (c: BrandColors) => string;
}[] = [
  { key: 'primary', fg: () => LOCKED_NEUTRALS.onPrimary, bg: (c) => c.primary },
  {
    key: 'primaryInk',
    fg: (c) => c.primaryInk,
    bg: () => LOCKED_NEUTRALS.background,
  },
  {
    key: 'primarySoft',
    fg: (c) => c.primarySoft,
    bg: () => LOCKED_NEUTRALS.backgroundDark,
  },
];

/** Aturan "Warna dari CMS" di DESIGN.md: tiga pasangan teks wajib >= 4.5:1. */
export function validateBrandColors(colors: BrandColors): BrandValidation {
  const errors: BrandValidation['errors'] = {};
  for (const key of BRAND_COLOR_KEYS) {
    if (!isHexColor(colors[key])) errors[key] = { kind: 'hex' };
  }

  const checks: ContrastCheck[] = [];
  for (const pair of PAIRS) {
    if (errors[pair.key]) continue;
    const foreground = pair.fg(colors);
    const background = pair.bg(colors);
    const ratio = contrastRatio(foreground, background);
    const pass = ratio >= MIN_CONTRAST;
    checks.push({ key: pair.key, foreground, background, ratio, pass });
    if (!pass) errors[pair.key] = { kind: 'contrast', ratio };
  }

  return { ok: Object.keys(errors).length === 0, checks, errors };
}
