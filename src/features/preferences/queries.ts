import 'server-only';

import { cache } from 'react';
import { cookies } from 'next/headers';
import { LOCALE_COOKIE, parseLocale } from '@/shared/i18n/locale';
import {
  MOTION_COOKIE,
  THEME_COOKIE,
  parseMotion,
  parseTheme,
} from '@/shared/lib/preferences';
import type { Locale } from '@/shared/i18n/locale';
import type { Motion, Theme } from '@/shared/lib/preferences';

export type Preferences = { locale: Locale; theme: Theme; motion: Motion };

/** Wajib dipanggil di dalam <Suspense>: membaca cookie request. */
export const getPreferences = cache(async (): Promise<Preferences> => {
  const store = await cookies();
  return {
    locale: parseLocale(store.get(LOCALE_COOKIE)?.value),
    theme: parseTheme(store.get(THEME_COOKIE)?.value),
    motion: parseMotion(store.get(MOTION_COOKIE)?.value),
  };
});

export async function getLocale(): Promise<Locale> {
  return (await getPreferences()).locale;
}
