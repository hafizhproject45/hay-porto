'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import {
  CMS_COOKIE,
  CMS_HOME,
  CMS_LOGIN,
  CMS_SESSION_MAX_AGE,
} from '@/shared/lib/cms-session';

// Slicing: isi email dan password sengaja tidak diperiksa (D7). Diganti
// Supabase Auth di plan backend.
export async function signIn(): Promise<null> {
  const store = await cookies();
  store.set(CMS_COOKIE, '1', {
    httpOnly: true,
    sameSite: 'lax',
    path: CMS_HOME,
    secure: process.env.NODE_ENV === 'production',
    maxAge: CMS_SESSION_MAX_AGE,
  });
  redirect(CMS_HOME);
}

export async function signOut(): Promise<void> {
  const store = await cookies();
  store.delete({ name: CMS_COOKIE, path: CMS_HOME });
  redirect(CMS_LOGIN);
}
