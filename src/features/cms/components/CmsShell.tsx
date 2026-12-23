import Link from 'next/link';
import { signOut } from '@/features/cms-auth';
import { PreferenceControls } from '@/features/preferences';
import { getPreferences } from '@/features/preferences/server';
import { Button } from '@/shared/ui/Button';
import { getDictionary } from '@/shared/i18n/get-dictionary';
import { CmsFrame } from './CmsNav';
import type { ReactNode } from 'react';

export const CMS_ROUTES = [
  ['dashboard', '/cms'],
  ['profile', '/cms/profil'],
  ['projects', '/cms/proyek'],
  ['experience', '/cms/riwayat'],
  ['background', '/cms/latar-belakang'],
  ['contact', '/cms/kontak'],
  ['brand', '/cms/warna'],
] as const;

export async function CmsShell({ children }: { children: ReactNode }) {
  const preferences = await getPreferences();
  const t = getDictionary(preferences.locale);

  return (
    <CmsFrame
      items={CMS_ROUTES.map(([key, href]) => ({
        href,
        label: t.cms.nav[key],
      }))}
      labels={{
        nav: t.cms.nav.label,
        open: t.cms.nav.menu,
        close: t.cms.nav.closeMenu,
        skip: t.nav.skip,
      }}
      brand={
        <Link
          href='/cms'
          className='flex min-h-11 items-center gap-2 font-display text-[1.5rem] leading-none font-semibold tracking-[-0.02em] text-ink'
        >
          Hafizh
          <span className='font-mono text-meta font-normal tracking-normal text-muted'>
            cms
          </span>
        </Link>
      }
      footer={
        <>
          <PreferenceControls
            preferences={preferences}
            labels={t.preferences}
          />
          <Link
            href='/'
            className='flex min-h-11 items-center text-label font-medium text-muted hover:text-ink'
          >
            {t.cms.nav.site}
          </Link>
          <form action={signOut}>
            <Button type='submit' variant='secondary' className='w-full'>
              {t.cms.nav.signOut}
            </Button>
          </form>
        </>
      }
    >
      {children}
    </CmsFrame>
  );
}
