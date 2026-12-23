'use server';

import { cookies } from 'next/headers';
import { LOCALE_COOKIE, parseLocale } from '@/shared/i18n/locale';
import {
  MOTION_COOKIE,
  PREFERENCE_MAX_AGE,
  THEME_COOKIE,
  parseMotion,
  parseTheme,
} from '@/shared/lib/preferences';

// Tidak httpOnly: skrip inline di <head> membacanya sebelum hydrate.
async function remember(name: string, value: string) {
  const store = await cookies();
  store.set(name, value, {
    path: '/',
    maxAge: PREFERENCE_MAX_AGE,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
  });
}

export async function setLocale(value: string) {
  await remember(LOCALE_COOKIE, parseLocale(value));
}

export async function setTheme(value: string) {
  await remember(THEME_COOKIE, parseTheme(value));
}

export async function setMotion(value: string) {
  await remember(MOTION_COOKIE, parseMotion(value));
}
