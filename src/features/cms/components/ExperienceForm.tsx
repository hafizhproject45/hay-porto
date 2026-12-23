'use client';

import { joinLines } from '@/shared/lib/form-data';
import { saveExperience } from '../actions';
import { toMonthValue } from '../month';
import { experienceSchema } from '../schemas';
import { BilingualField, CmsField } from './CmsFields';
import { CmsForm } from './CmsForm';
import { EntryList } from './EntryList';
import type { ExperienceSource } from '@/features/portfolio';
import type { Dictionary } from '@/shared/i18n/get-dictionary';

const blank = (): ExperienceSource => ({
  id: '',
  company: '',
  role: { id: '', en: '' },
  start: { year: 0, month: 0 },
  end: null,
  points: { id: [], en: [] },
});

export function ExperienceForm({
  entries,
  t,
}: {
  entries: ExperienceSource[];
  t: Dictionary['cms'];
}) {
  const languages = { id: t.form.indonesian, en: t.form.english };
  return (
    <CmsForm action={saveExperience} schema={experienceSchema} text={t}>
      <EntryList
        initial={entries}
        blank={blank}
        labels={t.form}
        summary={(entry) =>
          [entry.role.id, entry.company].filter(Boolean).join(' \u00b7 ')
        }
        render={(entry, index) => {
          const base = `entries.${index}`;
          return (
            <>
              <CmsField
                name={`${base}.company`}
                label={t.experience.company}
                defaultValue={entry.company}
              />
              <BilingualField
                name={`${base}.role`}
                label={t.experience.role}
                defaults={entry.role}
                languages={languages}
              />
              <div className='grid gap-4 md:grid-cols-2'>
                <CmsField
                  name={`${base}.start`}
                  label={t.experience.start}
                  type='month'
                  hint={t.form.monthHint}
                  defaultValue={
                    entry.start.year ? toMonthValue(entry.start) : ''
                  }
                />
                <CmsField
                  name={`${base}.end`}
                  label={`${t.experience.end} ${t.form.optional}`}
                  type='month'
                  hint={t.form.endHint}
                  defaultValue={toMonthValue(entry.end)}
                />
              </div>
              <BilingualField
                name={`${base}.points`}
                label={`${t.experience.points} ${t.form.optional}`}
                hint={t.form.linesHint}
                defaults={{
                  id: joinLines(entry.points.id),
                  en: joinLines(entry.points.en),
                }}
                languages={languages}
                multiline
                rows={4}
              />
            </>
          );
        }}
      />
    </CmsForm>
  );
}
