import { DEFAULT_LOCALE, LOCALE_COOKIE, LOCALES } from '@/shared/i18n/locale';

export const THEMES = ['system', 'light', 'dark'] as const;
export type Theme = (typeof THEMES)[number];

export const MOTIONS = ['on', 'paused'] as const;
export type Motion = (typeof MOTIONS)[number];

export const THEME_COOKIE = 'porto_theme';
export const MOTION_COOKIE = 'porto_motion';

export const PREFERENCE_MAX_AGE = 60 * 60 * 24 * 365;

export function parseTheme(value: string | null | undefined): Theme {
  return THEMES.includes(value as Theme) ? (value as Theme) : 'system';
}

export function parseMotion(value: string | null | undefined): Motion {
  return value === 'paused' ? 'paused' : 'on';
}

/** Dipanggil dari toggle client agar perubahan terlihat sebelum cookie tersimpan. */
export function applyRootAttribute(
  name: 'lang' | 'data-theme' | 'data-motion',
  value: string
): void {
  document.documentElement.setAttribute(name, value);
}

/**
 * Skrip inline untuk <head>: menyalin cookie preferensi ke atribut <html>
 * sebelum hydrate agar tema, bahasa, dan jeda gerak tidak berkedip.
 */
export function buildPreferenceScript(): string {
  const config = JSON.stringify({
    locale: LOCALE_COOKIE,
    theme: THEME_COOKIE,
    motion: MOTION_COOKIE,
    locales: LOCALES,
    themes: THEMES,
    fallbackLocale: DEFAULT_LOCALE,
  });

  return `(function(){try{var c=${config};var read=function(n){var m=document.cookie.match(new RegExp('(?:^|; )'+n+'=([^;]*)'));return m?decodeURIComponent(m[1]):null};var r=document.documentElement;var l=read(c.locale);r.lang=c.locales.indexOf(l)>-1?l:c.fallbackLocale;var t=read(c.theme);r.dataset.theme=c.themes.indexOf(t)>-1?t:'system';r.dataset.motion=read(c.motion)==='paused'?'paused':'on'}catch(e){}})();`;
}
