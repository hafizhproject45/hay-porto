'use client';

import { joinLines, joinParagraphs } from '@/shared/lib/form-data';
import { saveProject } from '../actions';
import { projectSchema } from '../schemas';
import { BilingualField, CmsField } from './CmsFields';
import { CmsForm } from './CmsForm';
import type { ProjectSource } from '@/features/portfolio';
import type { Dictionary } from '@/shared/i18n/get-dictionary';

export function ProjectForm({
  project,
  t,
}: {
  project: ProjectSource | null;
  t: Dictionary['cms'];
}) {
  const languages = { id: t.form.indonesian, en: t.form.english };
  return (
    <CmsForm action={saveProject} schema={projectSchema} text={t}>
      <div className='grid gap-6 md:grid-cols-[2fr_1fr]'>
        <CmsField
          name='slug'
          label={t.projects.slug}
          hint={t.projects.slugHint}
          defaultValue={project?.slug ?? ''}
        />
        <CmsField
          name='year'
          label={t.projects.year}
          inputMode='numeric'
          defaultValue={project ? String(project.year) : ''}
        />
      </div>
      <BilingualField
        name='title'
        label={t.projects.name}
        defaults={project?.title}
        languages={languages}
      />
      <CmsField
        name='stack'
        label={`${t.projects.stack} ${t.form.optional}`}
        hint={t.projects.stackHint}
        defaultValue={project?.stack.join(', ') ?? ''}
      />
      <BilingualField
        name='summary'
        label={t.projects.summary}
        defaults={project?.summary}
        languages={languages}
        multiline
        rows={3}
      />
      <BilingualField
        name='problem'
        label={t.projects.problem}
        hint={t.form.paragraphsHint}
        defaults={
          project
            ? {
                id: joinParagraphs(project.problem.id),
                en: joinParagraphs(project.problem.en),
              }
            : undefined
        }
        languages={languages}
        multiline
        rows={6}
      />
      <BilingualField
        name='work'
        label={t.projects.work}
        hint={t.form.linesHint}
        defaults={
          project
            ? { id: joinLines(project.work.id), en: joinLines(project.work.en) }
            : undefined
        }
        languages={languages}
        multiline
        rows={6}
      />
      <BilingualField
        name='outcome'
        label={`${t.projects.outcome} ${t.form.optional}`}
        hint={t.projects.outcomeHint}
        defaults={
          project
            ? {
                id: joinParagraphs(project.outcome.id),
                en: joinParagraphs(project.outcome.en),
              }
            : undefined
        }
        languages={languages}
        multiline
        rows={4}
      />
    </CmsForm>
  );
}
