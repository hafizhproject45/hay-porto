import {
  MOTION_COOKIE,
  PREFERENCE_MAX_AGE,
  THEME_COOKIE,
  applyRootAttribute,
  buildPreferenceScript,
  parseMotion,
  parseTheme,
} from './preferences';

describe('parseTheme', () => {
  it.each(['system', 'light', 'dark'] as const)('menerima %s', (value) => {
    expect(parseTheme(value)).toBe(value);
  });

  it.each([undefined, null, '', 'DARK', 'sepia'])(
    'jatuh ke system untuk %s',
    (value) => {
      expect(parseTheme(value)).toBe('system');
    }
  );
});

describe('parseMotion', () => {
  it('menerima on dan paused', () => {
    expect(parseMotion('on')).toBe('on');
    expect(parseMotion('paused')).toBe('paused');
  });

  it.each([undefined, null, '', 'off'])('jatuh ke on untuk %s', (value) => {
    expect(parseMotion(value)).toBe('on');
  });
});

describe('cookie preferensi', () => {
  it('memakai nama cookie tetap dan umur satu tahun', () => {
    expect(THEME_COOKIE).toBe('porto_theme');
    expect(MOTION_COOKIE).toBe('porto_motion');
    expect(PREFERENCE_MAX_AGE).toBe(60 * 60 * 24 * 365);
  });
});

describe('applyRootAttribute', () => {
  it('mengubah atribut <html>', () => {
    applyRootAttribute('data-theme', 'dark');
    applyRootAttribute('lang', 'en');
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(document.documentElement.lang).toBe('en');
  });
});

describe('buildPreferenceScript', () => {
  const root = document.documentElement;

  function clearCookies() {
    for (const name of ['porto_locale', 'porto_theme', 'porto_motion']) {
      document.cookie = `${name}=; max-age=0; path=/`;
    }
  }

  beforeEach(() => {
    clearCookies();
    root.lang = 'id';
    root.dataset.theme = 'system';
    root.dataset.motion = 'on';
  });

  afterAll(clearCookies);

  it('menerapkan cookie ke <html> sebelum hydrate', () => {
    document.cookie = 'porto_locale=en; path=/';
    document.cookie = 'porto_theme=dark; path=/';
    document.cookie = 'porto_motion=paused; path=/';

    new Function(buildPreferenceScript())();

    expect(root.lang).toBe('en');
    expect(root.dataset.theme).toBe('dark');
    expect(root.dataset.motion).toBe('paused');
  });

  it('memakai default untuk cookie kosong atau tidak valid', () => {
    document.cookie = 'porto_theme=neon; path=/';

    new Function(buildPreferenceScript())();

    expect(root.lang).toBe('id');
    expect(root.dataset.theme).toBe('system');
    expect(root.dataset.motion).toBe('on');
  });
});
