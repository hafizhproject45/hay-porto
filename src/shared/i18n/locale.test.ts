import {
  DEFAULT_LOCALE,
  LOCALES,
  LOCALE_COOKIE,
  isLocale,
  parseLocale,
} from './locale';

describe('locale', () => {
  it('mendukung id dan en dengan default id', () => {
    expect(LOCALES).toEqual(['id', 'en']);
    expect(DEFAULT_LOCALE).toBe('id');
    expect(LOCALE_COOKIE).toBe('porto_locale');
  });

  it.each(['id', 'en'] as const)('parseLocale menerima %s', (value) => {
    expect(parseLocale(value)).toBe(value);
  });

  it.each([undefined, null, '', 'EN', 'fr'])(
    'parseLocale jatuh ke id untuk %s',
    (value) => {
      expect(parseLocale(value)).toBe('id');
    }
  );

  it('isLocale hanya benar untuk nilai yang didukung', () => {
    expect(isLocale('en')).toBe(true);
    expect(isLocale('de')).toBe(false);
    expect(isLocale(undefined)).toBe(false);
  });
});
