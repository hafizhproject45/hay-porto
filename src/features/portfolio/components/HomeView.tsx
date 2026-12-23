import { Suspense } from 'react';
import { getLocale } from '@/features/preferences/server';
import { SectionBoundary } from '@/shared/ui/SectionBoundary';
import { StatusText } from '@/shared/ui/StatusText';
import { getDictionary } from '@/shared/i18n/get-dictionary';
import { getPortfolio } from '../queries';
import { About } from './About';
import { EducationList, OrganizationList, SkillList } from './Background';
import { Contact } from './Contact';
import { ExperienceList } from './Experience';
import { Hero } from './Hero';
import { ProjectList } from './ProjectIndex';
import { SectionHeading } from './SectionHeading';
import type { ReactNode } from 'react';

/** Setiap daftar punya state loading dan error sendiri (DESIGN.md "State data"). */
function ListState({
  loading,
  error,
  retry,
  children,
}: {
  loading: string;
  error: string;
  retry: string;
  children: ReactNode;
}) {
  return (
    <SectionBoundary message={error} retryLabel={retry}>
      <Suspense fallback={<StatusText busy>{loading}</StatusText>}>
        {children}
      </Suspense>
    </SectionBoundary>
  );
}

/** Beranda; membaca locale dari cookie, jadi dirender di dalam <Suspense>. */
export async function HomeView() {
  const locale = await getLocale();
  const t = getDictionary(locale);
  const { profile, contact } = await getPortfolio(locale);

  return (
    <>
      <Hero profile={profile} contact={contact} t={t.hero} />
      <About profile={profile} t={t.about} />
      <section
        id='proyek'
        aria-labelledby='proyek-title'
        className='page-container py-16 lg:py-section'
      >
        <div className='grid gap-4 lg:grid-cols-12 lg:gap-x-6'>
          <SectionHeading id='proyek-title' className='lg:col-span-4'>
            {t.projects.title}
          </SectionHeading>
          <p className='max-w-[52ch] text-body-lg text-muted lg:col-span-6 lg:col-start-7'>
            {t.projects.lead}
          </p>
        </div>
        <div className='mt-12'>
          <ListState
            loading={t.projects.loading}
            error={t.projects.error}
            retry={t.common.retry}
          >
            <ProjectList locale={locale} t={t.projects} />
          </ListState>
        </div>
      </section>
      <section
        id='pengalaman'
        aria-labelledby='pengalaman-title'
        className='page-container grid gap-10 py-16 lg:grid-cols-12 lg:gap-x-6 lg:py-section'
      >
        <div className='lg:col-span-4'>
          <SectionHeading id='pengalaman-title' className='lg:sticky lg:top-28'>
            {t.experience.title}
          </SectionHeading>
        </div>
        <div className='lg:col-span-8'>
          <ListState
            loading={t.experience.loading}
            error={t.experience.error}
            retry={t.common.retry}
          >
            <ExperienceList locale={locale} t={t.experience} />
          </ListState>
        </div>
      </section>
      <div className='page-container grid gap-16 py-16 md:grid-cols-2 md:gap-x-6 lg:py-section'>
        <section aria-labelledby='pendidikan-title'>
          <SectionHeading id='pendidikan-title'>
            {t.education.title}
          </SectionHeading>
          <ListState
            loading={t.common.loading}
            error={t.experience.error}
            retry={t.common.retry}
          >
            <EducationList locale={locale} t={t.education} />
          </ListState>
        </section>
        <section aria-labelledby='organisasi-title'>
          <SectionHeading id='organisasi-title'>
            {t.organizations.title}
          </SectionHeading>
          <ListState
            loading={t.common.loading}
            error={t.experience.error}
            retry={t.common.retry}
          >
            <OrganizationList locale={locale} t={t.organizations} />
          </ListState>
        </section>
      </div>
      <section
        aria-labelledby='kemampuan-title'
        className='page-container pb-16 lg:pb-section'
      >
        <SectionHeading id='kemampuan-title'>{t.skills.title}</SectionHeading>
        <ListState
          loading={t.common.loading}
          error={t.experience.error}
          retry={t.common.retry}
        >
          <SkillList locale={locale} t={t.skills} />
        </ListState>
      </section>
      <Contact contact={contact} t={t.contact} />
    </>
  );
}
