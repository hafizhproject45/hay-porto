import 'server-only';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { CMS_COOKIE, CMS_LOGIN } from '@/shared/lib/cms-session';

/** Sesi dummy tahap slicing: cukup keberadaan cookie (D7). */
export async function hasCmsSession(): Promise<boolean> {
  return (await cookies()).has(CMS_COOKIE);
}

export async function requireCmsSession(): Promise<void> {
  if (!(await hasCmsSession())) redirect(CMS_LOGIN);
}
