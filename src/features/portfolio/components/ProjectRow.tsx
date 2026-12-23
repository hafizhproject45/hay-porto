import Link from 'next/link';
import { MetaText } from '@/shared/ui/MetaText';
import type { Project } from '../types';

export function ProjectRow({ project }: { project: Project }) {
  return (
    <li className='border-t border-line last:border-b'>
      <Link
        href={`/proyek/${project.slug}`}
        className='group -mx-4 grid gap-x-6 gap-y-2 rounded-sm px-4 py-6 transition-colors duration-200 hover:bg-surface focus-visible:bg-surface md:grid-cols-12'
      >
        <MetaText className='md:col-span-2 md:pt-1'>{project.year}</MetaText>
        <h3 className='text-h3 font-semibold text-ink transition-colors duration-200 group-hover:text-accent group-focus-visible:text-accent md:col-span-5'>
          {project.title}
        </h3>
        <div className='flex flex-col gap-2 md:col-span-5'>
          <p className='text-body-sm text-muted'>{project.summary}</p>
          {project.stack.length > 0 ? (
            <MetaText>{project.stack.join(', ')}</MetaText>
          ) : null}
        </div>
      </Link>
    </li>
  );
}
