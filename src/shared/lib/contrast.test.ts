import {
  DEFAULT_BRAND_COLORS,
  MIN_CONTRAST,
  contrastRatio,
  formatRatio,
  isHexColor,
  relativeLuminance,
  validateBrandColors,
} from './contrast';

describe('relativeLuminance', () => {
  it('putih 1 dan hitam 0', () => {
    expect(relativeLuminance('#FFFFFF')).toBeCloseTo(1, 5);
    expect(relativeLuminance('#000000')).toBeCloseTo(0, 5);
  });

  it('tidak peka huruf besar/kecil', () => {
    expect(relativeLuminance('#7b3ff2')).toBe(relativeLuminance('#7B3FF2'));
  });

  it('melempar untuk hex tidak valid', () => {
    expect(() => relativeLuminance('7B3FF2')).toThrow();
  });
});

describe('contrastRatio (nilai DESIGN.md)', () => {
  it.each([
    ['#FFFFFF', '#7B3FF2', 5.48],
    ['#6A2EE0', '#F6F5FA', 6.29],
    ['#B497FF', '#0F1014', 7.98],
    ['#15131C', '#F6F5FA', 16.96],
    ['#585566', '#F6F5FA', 6.66],
    ['#A6A4B5', '#0F1014', 7.79],
  ])('%s di atas %s sekitar %s:1', (fg, bg, expected) => {
    expect(contrastRatio(fg, bg)).toBeCloseTo(expected, 1);
  });

  it('simetris', () => {
    expect(contrastRatio('#000000', '#FFFFFF')).toBeCloseTo(21, 5);
    expect(contrastRatio('#FFFFFF', '#000000')).toBeCloseTo(21, 5);
  });
});

describe('isHexColor dan formatRatio', () => {
  it.each(['#7B3FF2', '#abcdef'])('%s valid', (value) => {
    expect(isHexColor(value)).toBe(true);
  });

  it.each(['', '#FFF', '7B3FF2', '#GGGGGG', '#7B3FF2AA'])(
    '%s tidak valid',
    (value) => {
      expect(isHexColor(value)).toBe(false);
    }
  );

  it('dibulatkan ke bawah agar 4.499 tidak tampil 4.50', () => {
    expect(formatRatio(4.499)).toBe('4.49');
    expect(formatRatio(5.4821)).toBe('5.48');
  });
});

describe('validateBrandColors', () => {
  it('warna default DESIGN.md lolos', () => {
    const result = validateBrandColors(DEFAULT_BRAND_COLORS);
    expect(result.ok).toBe(true);
    expect(result.errors).toEqual({});
    expect(result.checks.map((check) => check.key)).toEqual([
      'primary',
      'primaryInk',
      'primarySoft',
    ]);
    expect(result.checks.every((check) => check.ratio >= MIN_CONTRAST)).toBe(
      true
    );
  });

  it('menolak kontras di bawah 4.5:1 dengan rasio aktual', () => {
    const result = validateBrandColors({
      ...DEFAULT_BRAND_COLORS,
      primary: '#B497FF',
      primarySoft: '#4B2A8F',
    });
    expect(result.ok).toBe(false);
    expect(result.errors.primary).toEqual({
      kind: 'contrast',
      ratio: contrastRatio('#FFFFFF', '#B497FF'),
    });
    expect(result.errors.primarySoft?.kind).toBe('contrast');
    expect(result.errors.primaryInk).toBeUndefined();
  });

  it('hex tidak valid dilaporkan per field, termasuk stop cahaya', () => {
    const result = validateBrandColors({
      ...DEFAULT_BRAND_COLORS,
      primaryInk: 'ungu',
      glowBlue: '#12',
    });
    expect(result.ok).toBe(false);
    expect(result.errors.primaryInk).toEqual({ kind: 'hex' });
    expect(result.errors.glowBlue).toEqual({ kind: 'hex' });
    expect(result.checks.find((c) => c.key === 'primaryInk')).toBeUndefined();
  });
});
