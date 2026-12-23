import { PreferenceControls } from '@/features/preferences';
import { getPreferences } from '@/features/preferences/server';
import { getDictionary } from '@/shared/i18n/get-dictionary';
import { HeaderFrame } from './HeaderFrame';
import { MobileMenu } from './MobileMenu';

const NAV = [
  ['about', '/#tentang'],
  ['projects', '/#proyek'],
  ['experience', '/#pengalaman'],
  ['contact', '/#kontak'],
] as const;

/** Membaca cookie preferensi; render di dalam <Suspense fallback={<HeaderFrame/>}>. */
export async function SiteHeader() {
  const preferences = await getPreferences();
  const t = getDictionary(preferences.locale);
  const links = NAV.map(([key, href]) => ({ href, label: t.nav[key] }));

  return (
    <HeaderFrame skipLabel={t.nav.skip}>
      <MobileMenu
        links={links}
        labels={{ nav: t.nav.label, open: t.nav.menu, close: t.nav.closeMenu }}
      >
        <PreferenceControls preferences={preferences} labels={t.preferences} />
      </MobileMenu>
    </HeaderFrame>
  );
}
