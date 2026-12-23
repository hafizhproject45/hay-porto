'use client';

import { saveContact } from '../actions';
import { contactSchema } from '../schemas';
import { BilingualField, CmsField } from './CmsFields';
import { CmsForm } from './CmsForm';
import type { ContactSource } from '@/features/portfolio';
import type { Dictionary } from '@/shared/i18n/get-dictionary';

export function ContactForm({
  contact,
  t,
}: {
  contact: ContactSource;
  t: Dictionary['cms'];
}) {
  const link = (id: 'github' | 'linkedin') =>
    contact.links.find((item) => item.id === id)?.href ?? '';

  return (
    <CmsForm action={saveContact} schema={contactSchema} text={t}>
      <div className='grid gap-6 md:grid-cols-2'>
        <CmsField
          name='email'
          label={t.contact.email}
          type='email'
          autoComplete='email'
          defaultValue={contact.email}
        />
        <CmsField
          name='phone'
          label={t.contact.phone}
          type='tel'
          autoComplete='tel'
          hint={t.contact.phoneHint}
          defaultValue={contact.phone.display}
        />
      </div>
      <BilingualField
        name='city'
        label={t.contact.city}
        defaults={contact.city}
        languages={{ id: t.form.indonesian, en: t.form.english }}
      />
      <div className='grid gap-6 md:grid-cols-2'>
        <CmsField
          name='github'
          label={t.contact.github}
          type='url'
          defaultValue={link('github')}
        />
        <CmsField
          name='linkedin'
          label={t.contact.linkedin}
          type='url'
          defaultValue={link('linkedin')}
        />
      </div>
    </CmsForm>
  );
}
