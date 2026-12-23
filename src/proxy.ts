import { NextResponse, type NextRequest } from 'next/server';
import {
  CMS_COOKIE,
  CMS_HOME,
  CMS_LOGIN,
  isCmsPath,
} from '@/shared/lib/cms-session';
import { updateSession } from '@/shared/supabase/middleware';

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Optimistic check saja: layout panel CMS membaca cookie lagi di server.
  // POST Server Action dilewatkan: redirect HTML akan merusak respons RSC,
  // dan action sendiri menolak tanpa sesi.
  const isServerAction =
    request.method === 'POST' && request.headers.has('next-action');
  if (isCmsPath(pathname) && !isServerAction) {
    const signedIn = request.cookies.has(CMS_COOKIE);
    const onLogin = pathname === CMS_LOGIN;
    if (!signedIn && !onLogin) {
      return NextResponse.redirect(new URL(CMS_LOGIN, request.url));
    }
    if (signedIn && onLogin) {
      return NextResponse.redirect(new URL(CMS_HOME, request.url));
    }
  }

  return updateSession(request);
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)',
  ],
};
