import { StatusText } from '@/shared/ui/StatusText';
import { getPortfolio } from '../queries';
import { ProjectRow } from './ProjectRow';
import type { Dictionary } from '@/shared/i18n/get-dictionary';
import type { Locale } from '@/shared/i18n/locale';

export async function ProjectList({
  locale,
  t,
}: {
  locale: Locale;
  t: Dictionary['projects'];
}) {
  const { projects } = await getPortfolio(locale);
  if (projects.length === 0) return <StatusText>{t.empty}</StatusText>;

  return (
    <ol className='flex flex-col'>
      {projects.map((project) => (
        <ProjectRow key={project.slug} project={project} />
      ))}
    </ol>
  );
}
