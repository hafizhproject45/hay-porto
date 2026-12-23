// Dipakai proxy dan fitur cms-auth; di shared agar proxy tidak ikut
// membundel Server Action.
export const CMS_COOKIE = 'porto_cms_preview';
export const CMS_HOME = '/cms';
export const CMS_LOGIN = '/cms/login';
export const CMS_SESSION_MAX_AGE = 60 * 60 * 24 * 7;

export function isCmsPath(pathname: string): boolean {
  return pathname === CMS_HOME || pathname.startsWith(`${CMS_HOME}/`);
}
