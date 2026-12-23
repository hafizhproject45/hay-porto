'use client';

import { joinLines } from '@/shared/lib/form-data';
import { saveBackground } from '../actions';
import { toMonthValue } from '../month';
import { backgroundSchema } from '../schemas';
import { BilingualField, CmsField, FormSection } from './CmsFields';
import { CmsForm } from './CmsForm';
import { EntryList } from './EntryList';
import type {
  EducationSource,
  Localized,
  OrganizationSource,
} from '@/features/portfolio';
import type { Dictionary } from '@/shared/i18n/get-dictionary';

const blankEducation = (): EducationSource => ({
  id: '',
  school: '',
  program: { id: '', en: '' },
  start: null,
  end: null,
  points: { id: [], en: [] },
});

const blankOrganization = (): OrganizationSource => ({
  id: '',
  organization: { id: '', en: '' },
  role: { id: '', en: '' },
  start: { year: 0, month: 0 },
  end: null,
  points: { id: [], en: [] },
});

export function BackgroundForm({
  education,
  organizations,
  skills,
  t,
}: {
  education: EducationSource[];
  organizations: OrganizationSource[];
  skills: Localized[];
  t: Dictionary['cms'];
}) {
  const languages = { id: t.form.indonesian, en: t.form.english };
  const b = t.background;

  return (
    <CmsForm action={saveBackground} schema={backgroundSchema} text={t}>
      <FormSection title={b.education}>
        <EntryList
          initial={education}
          blank={blankEducation}
          labels={t.form}
          summary={(entry) => entry.school}
          render={(entry, index) => {
            const base = `education.${index}`;
            return (
              <>
                <CmsField
                  name={`${base}.school`}
                  label={b.school}
                  defaultValue={entry.school}
                />
                <BilingualField
                  name={`${base}.program`}
                  label={b.program}
                  defaults={entry.program}
                  languages={languages}
                />
                <div className='grid gap-4 md:grid-cols-2'>
                  <CmsField
                    name={`${base}.start`}
                    label={`${b.start} ${t.form.optional}`}
                    type='month'
                    hint={t.form.startOptionalHint}
                    defaultValue={toMonthValue(entry.start)}
                  />
                  <CmsField
                    name={`${base}.end`}
                    label={`${b.end} ${t.form.optional}`}
                    type='month'
                    hint={t.form.endHint}
                    defaultValue={toMonthValue(entry.end)}
                  />
                </div>
                <BilingualField
                  name={`${base}.points`}
                  label={`${b.points} ${t.form.optional}`}
                  hint={t.form.linesHint}
                  defaults={{
                    id: joinLines(entry.points.id),
                    en: joinLines(entry.points.en),
                  }}
                  languages={languages}
                  multiline
                  rows={3}
                />
              </>
            );
          }}
        />
      </FormSection>

      <FormSection title={b.organizations}>
        <EntryList
          initial={organizations}
          blank={blankOrganization}
          labels={t.form}
          summary={(entry) =>
            [entry.role.id, entry.organization.id]
              .filter(Boolean)
              .join(' \u00b7 ')
          }
          render={(entry, index) => {
            const base = `organizations.${index}`;
            return (
              <>
                <BilingualField
                  name={`${base}.organization`}
                  label={b.organization}
                  defaults={entry.organization}
                  languages={languages}
                />
                <BilingualField
                  name={`${base}.role`}
                  label={b.role}
                  defaults={entry.role}
                  languages={languages}
                />
                <div className='grid gap-4 md:grid-cols-2'>
                  <CmsField
                    name={`${base}.start`}
                    label={b.start}
                    type='month'
                    hint={t.form.monthHint}
                    defaultValue={
                      entry.start.year ? toMonthValue(entry.start) : ''
                    }
                  />
                  <CmsField
                    name={`${base}.end`}
                    label={`${b.end} ${t.form.optional}`}
                    type='month'
                    hint={t.form.endHint}
                    defaultValue={toMonthValue(entry.end)}
                  />
                </div>
                <BilingualField
                  name={`${base}.points`}
                  label={`${b.points} ${t.form.optional}`}
                  hint={t.form.linesHint}
                  defaults={{
                    id: joinLines(entry.points.id),
                    en: joinLines(entry.points.en),
                  }}
                  languages={languages}
                  multiline
                  rows={3}
                />
              </>
            );
          }}
        />
      </FormSection>

      <FormSection title={b.skills}>
        <BilingualField
          name='skills'
          label={b.skillsField}
          hint={b.skillsHint}
          defaults={{
            id: joinLines(skills.map((skill) => skill.id)),
            en: joinLines(skills.map((skill) => skill.en)),
          }}
          languages={languages}
          multiline
          rows={6}
        />
      </FormSection>
    </CmsForm>
  );
}
