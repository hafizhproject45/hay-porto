'use client';

import { Field } from '@/shared/ui/Field';
import { cn } from '@/shared/lib/cn';
import { useFieldError } from './CmsForm';
import type { ComponentProps, ReactNode } from 'react';

type BaseProps = {
  name: string;
  label: string;
  hint?: ReactNode;
  multiline?: boolean;
  rows?: number;
  lang?: string;
  className?: string;
} & Pick<
  ComponentProps<'input'>,
  'type' | 'autoComplete' | 'inputMode' | 'placeholder' | 'defaultValue'
>;

export function CmsField({
  name,
  label,
  hint,
  multiline,
  rows,
  className,
  ...rest
}: BaseProps) {
  const error = useFieldError(name);
  const common = {
    name,
    label,
    hint,
    error,
    className: { wrapper: className },
  };
  if (multiline) {
    return (
      <Field
        {...common}
        multiline
        rows={rows ?? 4}
        lang={rest.lang}
        defaultValue={rest.defaultValue as string | undefined}
      />
    );
  }
  return <Field {...common} {...rest} />;
}

export function BilingualField({
  name,
  label,
  hint,
  multiline,
  rows,
  defaults,
  languages,
}: {
  name: string;
  label: string;
  hint?: ReactNode;
  multiline?: boolean;
  rows?: number;
  defaults?: { id: string; en: string };
  languages: { id: string; en: string };
}) {
  return (
    <fieldset className='flex flex-col gap-3'>
      <legend className='mb-3 text-label font-semibold text-ink'>
        {label}
      </legend>
      <div className='grid gap-4 md:grid-cols-2'>
        <CmsField
          name={`${name}.id`}
          label={languages.id}
          lang='id'
          multiline={multiline}
          rows={rows}
          defaultValue={defaults?.id}
        />
        <CmsField
          name={`${name}.en`}
          label={languages.en}
          lang='en'
          multiline={multiline}
          rows={rows}
          defaultValue={defaults?.en}
        />
      </div>
      {hint ? <p className='text-body-sm text-muted'>{hint}</p> : null}
    </fieldset>
  );
}

export function FormSection({
  title,
  children,
  className,
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn('flex flex-col gap-8', className)}>
      <h2 className='type-h2 text-ink'>{title}</h2>
      {children}
    </section>
  );
}
