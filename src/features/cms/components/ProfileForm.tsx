'use client';

import { joinParagraphs } from '@/shared/lib/form-data';
import { saveProfile } from '../actions';
import { profileSchema } from '../schemas';
import { BilingualField, CmsField } from './CmsFields';
import { CmsForm } from './CmsForm';
import type { ProfileSource } from '@/features/portfolio';
import type { Dictionary } from '@/shared/i18n/get-dictionary';

export function ProfileForm({
  profile,
  t,
}: {
  profile: ProfileSource;
  t: Dictionary['cms'];
}) {
  const languages = { id: t.form.indonesian, en: t.form.english };
  return (
    <CmsForm action={saveProfile} schema={profileSchema} text={t}>
      <CmsField
        name='name'
        label={t.profile.name}
        defaultValue={profile.name}
        autoComplete='name'
      />
      <BilingualField
        name='role'
        label={t.profile.role}
        defaults={profile.role}
        languages={languages}
      />
      <BilingualField
        name='headline'
        label={t.profile.headline}
        defaults={profile.headline}
        languages={languages}
        multiline
        rows={3}
      />
      <BilingualField
        name='about'
        label={t.profile.about}
        hint={t.form.paragraphsHint}
        defaults={{
          id: joinParagraphs(profile.about.id),
          en: joinParagraphs(profile.about.en),
        }}
        languages={languages}
        multiline
        rows={10}
      />
      <BilingualField
        name='summary'
        label={t.profile.summary}
        defaults={profile.summary}
        languages={languages}
        multiline
        rows={5}
      />
    </CmsForm>
  );
}
