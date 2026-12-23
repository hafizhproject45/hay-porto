import { getLocale } from '@/features/preferences/server';
import { getDictionary } from '@/shared/i18n/get-dictionary';
import { getPortfolio } from '../queries';
import { About } from './About';
import { Hero } from './Hero';

/** Beranda; membaca locale dari cookie, jadi dirender di dalam <Suspense>. */
export async function HomeView() {
  const locale = await getLocale();
  const t = getDictionary(locale);
  const { profile, contact } = await getPortfolio(locale);

  return (
    <>
      <Hero profile={profile} contact={contact} t={t.hero} />
      <About profile={profile} t={t.about} />
    </>
  );
}
