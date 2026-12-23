import Link from 'next/link';
import { redirect } from 'next/navigation';
import { PreferenceControls } from '@/features/preferences';
import { getPreferences } from '@/features/preferences/server';
import { Glow } from '@/shared/ui/Glow';
import { getDictionary } from '@/shared/i18n/get-dictionary';
import { CMS_HOME } from '@/shared/lib/cms-session';
import { hasCmsSession } from '../queries';
import { LoginForm } from './LoginForm';

export async function LoginView() {
  const [preferences, signedIn] = await Promise.all([
    getPreferences(),
    hasCmsSession(),
  ]);
  if (signedIn) redirect(CMS_HOME);
  const t = getDictionary(preferences.locale);

  return (
    <div className='page-container flex min-h-dvh flex-col py-6'>
      <header className='flex flex-wrap items-center justify-between gap-4'>
        <Link
          href='/'
          className='inline-flex min-h-11 items-center font-display text-[1.625rem] leading-none font-semibold tracking-[-0.02em]'
        >
          Hafizh
        </Link>
        <PreferenceControls preferences={preferences} labels={t.preferences} />
      </header>
      <main id='isi' className='relative flex flex-1 items-center py-16'>
        <Glow
          variant='halo'
          className='top-[10%] left-1/2 h-[60%] w-[min(520px,90vw)] -translate-x-1/2'
        />
        <div className='relative mx-auto w-full max-w-[420px] rounded-lg border border-line bg-surface p-8'>
          <h1 className='type-h2 text-ink'>{t.cms.login.title}</h1>
          <p className='mt-3 mb-8 text-body text-muted'>{t.cms.login.lead}</p>
          <LoginForm t={t.cms.login} />
        </div>
      </main>
      <Link
        href='/'
        className='inline-flex min-h-11 items-center self-center text-label font-medium text-muted hover:text-ink'
      >
        {t.cms.login.back}
      </Link>
    </div>
  );
}
