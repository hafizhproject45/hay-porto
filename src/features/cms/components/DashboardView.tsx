import Link from 'next/link';
import { getPortfolio } from '@/features/portfolio/server';
import { getLocale } from '@/features/preferences/server';
import { MetaText } from '@/shared/ui/MetaText';
import { buttonClass } from '@/shared/ui/Button';
import { getDictionary } from '@/shared/i18n/get-dictionary';
import { DEFAULT_BRAND_COLORS } from '@/shared/lib/contrast';
import { ModuleHeader } from './ModuleHeader';

export async function DashboardView() {
  const locale = await getLocale();
  const t = getDictionary(locale);
  const portfolio = await getPortfolio(locale);

  const modules = [
    {
      href: '/cms/profil',
      label: t.cms.nav.profile,
      detail: portfolio.profile.name,
    },
    {
      href: '/cms/proyek',
      label: t.cms.nav.projects,
      count: portfolio.projects.length,
    },
    {
      href: '/cms/riwayat',
      label: t.cms.nav.experience,
      count: portfolio.experience.length,
    },
    {
      href: '/cms/latar-belakang',
      label: t.cms.nav.background,
      detail: [
        `${portfolio.education.length} ${t.cms.dashboard.educationCount}`,
        `${portfolio.organizations.length} ${t.cms.dashboard.organizationCount}`,
        `${portfolio.skills.length} ${t.cms.dashboard.skillCount}`,
      ].join(' \u00b7 '),
    },
    {
      href: '/cms/kontak',
      label: t.cms.nav.contact,
      detail: portfolio.contact.email,
    },
    {
      href: '/cms/warna',
      label: t.cms.nav.brand,
      detail: DEFAULT_BRAND_COLORS.primary,
    },
  ];

  return (
    <main id='isi' className='max-w-[960px] px-6 py-12 lg:px-10 lg:py-16'>
      <ModuleHeader title={t.cms.dashboard.title} lead={t.cms.dashboard.lead} />

      <ul className='mt-12 flex flex-col'>
        {modules.map((module) => (
          <li key={module.href} className='border-t border-line last:border-b'>
            <Link
              href={module.href}
              className='group -mx-3 flex min-h-16 flex-col items-start gap-2 rounded-sm px-3 py-4 transition-colors duration-150 hover:bg-surface sm:flex-row sm:items-center sm:justify-between sm:gap-4'
            >
              <span className='text-h3 font-semibold text-ink transition-colors duration-150 group-hover:text-accent'>
                {module.label}
              </span>
              <span className='flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1'>
                {'count' in module ? (
                  <MetaText>
                    {module.count} {t.cms.dashboard.count}
                  </MetaText>
                ) : module.detail ? (
                  <MetaText className='break-all'>{module.detail}</MetaText>
                ) : null}
                <span className='text-label font-medium text-accent'>
                  {t.cms.dashboard.open}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <section
        aria-labelledby='cv-title'
        className='mt-12 flex flex-wrap items-center justify-between gap-6 rounded-lg border border-line bg-surface p-6'
      >
        <div className='max-w-[48ch]'>
          <h2 id='cv-title' className='type-h2 text-ink'>
            {t.cms.dashboard.cvTitle}
          </h2>
          <p className='mt-2 text-body text-muted'>{t.cms.dashboard.cvLead}</p>
        </div>
        {/* Tombol utama layar ini; route /cv yang sama dengan tombol Unduh CV publik. */}
        <a href='/cv' download className={buttonClass('primary')}>
          {t.cms.dashboard.generateCv}
        </a>
      </section>
    </main>
  );
}
