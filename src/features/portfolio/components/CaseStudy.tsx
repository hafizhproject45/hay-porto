import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { getLocale } from '@/features/preferences/server';
import { MetaText } from '@/shared/ui/MetaText';
import { textLinkClass } from '@/shared/ui/TextLink';
import { getDictionary } from '@/shared/i18n/get-dictionary';
import { cn } from '@/shared/lib/cn';
import { getPortfolio, getProject } from '../queries';

export async function CaseStudyView({ slug }: { slug: Promise<string> }) {
  const [locale, resolvedSlug] = await Promise.all([getLocale(), slug]);
  const project = await getProject(resolvedSlug, locale);
  if (!project) notFound();

  const t = getDictionary(locale).caseStudy;
  const { projects, contact } = await getPortfolio(locale);
  const index = projects.findIndex((item) => item.slug === project.slug);
  const next =
    projects.length > 1 ? projects[(index + 1) % projects.length] : null;

  return (
    <article className='page-container animate-fade pt-12 pb-16 lg:pt-20 lg:pb-section'>
      <Link
        href='/#proyek'
        className='inline-flex min-h-11 items-center gap-2 text-label font-medium text-muted transition-colors duration-150 hover:text-ink'
      >
        <ArrowLeft aria-hidden='true' className='size-4' strokeWidth={1.75} />
        {t.back}
      </Link>

      <header className='mt-10 grid gap-10 lg:grid-cols-12 lg:gap-x-6'>
        <div className='lg:col-span-8'>
          <h1 className='max-w-[20ch] type-h1 text-balance text-ink'>
            {project.title}
          </h1>
          <p className='mt-6 max-w-[60ch] text-body-lg text-muted'>
            {project.summary}
          </p>
        </div>
        <dl className='flex flex-col gap-5 lg:col-span-4 lg:pt-3'>
          <div>
            <dt>
              <MetaText>{t.year}</MetaText>
            </dt>
            <dd className='mt-1 text-ink'>{project.year}</dd>
          </div>
          {project.stack.length > 0 ? (
            <div>
              <dt>
                <MetaText>{t.stack}</MetaText>
              </dt>
              <dd className='mt-1 text-ink'>{project.stack.join(', ')}</dd>
            </div>
          ) : null}
        </dl>
      </header>

      <div className='mt-16 max-w-[68ch] border-t border-line pt-12'>
        <section aria-labelledby='masalah'>
          <h2 id='masalah' className='type-h2 text-ink'>
            {t.problem}
          </h2>
          <div className='mt-6 flex flex-col gap-5 text-body-lg text-ink'>
            {project.problem.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section aria-labelledby='pekerjaan' className='mt-16'>
          <h2 id='pekerjaan' className='type-h2 text-ink'>
            {t.work}
          </h2>
          <ol className='mt-6 flex list-decimal flex-col gap-4 pl-6 text-body-lg text-ink marker:font-mono marker:text-meta marker:text-muted'>
            {project.work.map((item) => (
              <li key={item} className='pl-2'>
                {item}
              </li>
            ))}
          </ol>
        </section>

        {project.outcome.length > 0 ? (
          <section aria-labelledby='hasil' className='mt-16'>
            <h2 id='hasil' className='type-h2 text-ink'>
              {t.outcome}
            </h2>
            <div className='mt-6 flex flex-col gap-5 text-body-lg text-ink'>
              {project.outcome.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ) : null}
      </div>

      <div className='mt-20 grid gap-10 border-t border-line pt-10 md:grid-cols-2'>
        {next ? (
          <nav aria-label={t.next} className='flex flex-col gap-2'>
            <MetaText>{t.next}</MetaText>
            <Link
              href={`/proyek/${next.slug}`}
              className={cn(
                textLinkClass,
                'inline-flex min-h-11 w-fit items-center text-h3 font-semibold'
              )}
            >
              {next.title}
            </Link>
          </nav>
        ) : null}
        <div className='flex flex-col gap-2'>
          <MetaText>{t.contact}</MetaText>
          <a
            href={`mailto:${contact.email}`}
            className={cn(
              textLinkClass,
              'inline-flex min-h-11 w-fit items-center text-body-lg break-all'
            )}
          >
            {contact.email}
          </a>
        </div>
      </div>
    </article>
  );
}

export async function caseStudyTitle(slug: string): Promise<string | null> {
  const project = await getProject(slug, await getLocale());
  return project?.title ?? null;
}
