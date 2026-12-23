'use client';

import { useActionState } from 'react';
import { Button } from '@/shared/ui/Button';
import { Field } from '@/shared/ui/Field';
import { signIn } from '../actions';
import type { Dictionary } from '@/shared/i18n/get-dictionary';

export function LoginForm({ t }: { t: Dictionary['cms']['login'] }) {
  const [, formAction, pending] = useActionState(signIn, null);

  return (
    <form action={formAction} className='flex flex-col gap-6'>
      <p className='rounded-sm border border-line px-4 py-3 text-body-sm text-muted'>
        {t.notice}
      </p>
      <Field
        label={t.email}
        name='email'
        type='email'
        autoComplete='username'
      />
      <Field
        label={t.password}
        name='password'
        type='password'
        autoComplete='current-password'
      />
      <Button type='submit' disabled={pending} aria-busy={pending}>
        {pending ? t.pending : t.submit}
      </Button>
    </form>
  );
}
