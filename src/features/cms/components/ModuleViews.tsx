import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Plus } from 'lucide-react';
import { getPortfolio, getPortfolioSource } from '@/features/portfolio/server';
import { getLocale } from '@/features/preferences/server';
import { ButtonLink } from '@/shared/ui/Button';
import { MetaText } from '@/shared/ui/MetaText';
import { StatusText } from '@/shared/ui/StatusText';
import { getDictionary } from '@/shared/i18n/get-dictionary';
import { BackgroundForm } from './BackgroundForm';
import { BrandColorForm } from './BrandColorForm';
import { ContactForm } from './ContactForm';
import { ExperienceForm } from './ExperienceForm';
import { ModuleHeader } from './ModuleHeader';
import { ProfileForm } from './ProfileForm';
import { ProjectForm } from './ProjectForm';
import type { ReactNode } from 'react';

export const NEW_PROJECT_SLUG = 'baru';

function ModulePage({ children }: { children: ReactNode }) {
  return (
    <main id='isi' className='max-w-[1040px] px-6 py-12 lg:px-10 lg:py-16'>
      {children}
    </main>
  );
}

async function cmsText() {
  return getDictionary(await getLocale()).cms;
}

export async function ProfileView() {
  const [t, source] = await Promise.all([cmsText(), getPortfolioSource()]);
  return (
    <ModulePage>
      <ModuleHeader title={t.profile.title} />
      <div className='mt-12'>
        <ProfileForm profile={source.profile} t={t} />
      </div>
    </ModulePage>
  );
}

export async function ProjectsView() {
  const locale = await getLocale();
  const t = getDictionary(locale).cms;
  const { projects } = await getPortfolio(locale);

  return (
    <ModulePage>
      <ModuleHeader title={t.projects.title} lead={t.projects.lead}>
        <ButtonLink href={`/cms/proyek/${NEW_PROJECT_SLUG}`}>
          <Plus aria-hidden='true' className='size-4' strokeWidth={1.75} />
          {t.projects.create}
        </ButtonLink>
      </ModuleHeader>
      <div className='mt-12'>
        {projects.length === 0 ? (
          <StatusText>{t.projects.empty}</StatusText>
        ) : (
          <ul className='flex flex-col'>
            {projects.map((project) => (
              <li
                key={project.slug}
                className='border-t border-line last:border-b'
              >
                <Link
                  href={`/cms/proyek/${project.slug}`}
                  className='group -mx-3 flex min-h-16 flex-col items-start gap-2 rounded-sm px-3 py-4 transition-colors duration-150 hover:bg-surface sm:flex-row sm:items-center sm:justify-between'
                >
                  <span className='flex flex-col gap-1'>
                    <span className='text-h3 font-semibold text-ink transition-colors duration-150 group-hover:text-accent'>
                      {project.title}
                    </span>
                    <MetaText>
                      {project.year} &middot; /proyek/{project.slug}
                    </MetaText>
                  </span>
                  <span className='text-label font-medium text-accent'>
                    {t.projects.edit}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </ModulePage>
  );
}

export async function ProjectEditView({
  slug: slugPromise,
}: {
  slug: Promise<string>;
}) {
  const [t, source, slug] = await Promise.all([
    cmsText(),
    getPortfolioSource(),
    slugPromise,
  ]);
  const isNew = slug === NEW_PROJECT_SLUG;
  const project = isNew
    ? null
    : (source.projects.find((item) => item.slug === slug) ?? null);
  if (!isNew && !project) notFound();

  return (
    <ModulePage>
      <Link
        href='/cms/proyek'
        className='inline-flex min-h-11 items-center gap-2 text-label font-medium text-muted transition-colors duration-150 hover:text-ink'
      >
        <ArrowLeft aria-hidden='true' className='size-4' strokeWidth={1.75} />
        {t.projects.back}
      </Link>
      <div className='mt-6'>
        <ModuleHeader
          title={project ? project.title.id : t.projects.newTitle}
        />
      </div>
      <div className='mt-12'>
        <ProjectForm project={project} t={t} />
      </div>
    </ModulePage>
  );
}

export async function ExperienceView() {
  const [t, source] = await Promise.all([cmsText(), getPortfolioSource()]);
  return (
    <ModulePage>
      <ModuleHeader title={t.experience.title} />
      <div className='mt-12'>
        <ExperienceForm entries={source.experience} t={t} />
      </div>
    </ModulePage>
  );
}

export async function BackgroundView() {
  const [t, source] = await Promise.all([cmsText(), getPortfolioSource()]);
  return (
    <ModulePage>
      <ModuleHeader title={t.background.title} />
      <div className='mt-12'>
        <BackgroundForm
          education={source.education}
          organizations={source.organizations}
          skills={source.skills}
          t={t}
        />
      </div>
    </ModulePage>
  );
}

export async function ContactView() {
  const [t, source] = await Promise.all([cmsText(), getPortfolioSource()]);
  return (
    <ModulePage>
      <ModuleHeader title={t.contact.title} />
      <div className='mt-12'>
        <ContactForm contact={source.contact} t={t} />
      </div>
    </ModulePage>
  );
}

export async function BrandView() {
  const t = await cmsText();
  return (
    <ModulePage>
      <ModuleHeader title={t.brand.title} lead={t.brand.lead} />
      <div className='mt-12'>
        <BrandColorForm t={t} />
      </div>
    </ModulePage>
  );
}
