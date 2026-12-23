'use client';

import {
  createContext,
  useActionState,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { Button } from '@/shared/ui/Button';
import { cn } from '@/shared/lib/cn';
import { formDataToObject, issuesToFieldErrors } from '@/shared/lib/form-data';
import type { FormEvent, ReactNode } from 'react';
import type { z } from 'zod';
import type { Dictionary } from '@/shared/i18n/get-dictionary';
import type { FieldErrors } from '@/shared/lib/action-result';
import type { CmsActionState } from '../actions';

type ErrorLookup = (name: string) => string | undefined;

const ErrorContext = createContext<ErrorLookup>(() => undefined);

export function useFieldError(name: string): string | undefined {
  return useContext(ErrorContext)(name);
}

export type CmsFormText = {
  form: Dictionary['cms']['form'];
  errors: Dictionary['cms']['errors'];
};

function translate(code: string, errors: CmsFormText['errors']): string {
  const [key, ratio] = code.split(':');
  const template = errors[key as keyof typeof errors] ?? code;
  return ratio ? template.replace('{ratio}', ratio) : template;
}

/**
 * Form CMS: schema Zod yang sama dijalankan di client sebelum submit dan di
 * Server Action (RULES.md "Form"). Error per field dibagikan lewat context.
 */
export function CmsForm({
  action,
  schema,
  text,
  children,
  className,
}: {
  action: (
    state: CmsActionState,
    formData: FormData
  ) => Promise<CmsActionState>;
  schema: z.ZodType;
  text: CmsFormText;
  children: ReactNode;
  className?: string;
}) {
  const [state, formAction, pending] = useActionState(action, null);
  const [clientErrors, setClientErrors] = useState<FieldErrors | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const serverErrors = state && !state.ok ? state.fieldErrors : undefined;
  const errors = clientErrors ?? serverErrors ?? {};
  const lookup: ErrorLookup = (name) => {
    const code = errors[name]?.[0];
    return code ? translate(code, text.errors) : undefined;
  };

  useEffect(() => {
    if (!clientErrors) return;
    formRef.current
      ?.querySelector<HTMLElement>('[aria-invalid="true"]')
      ?.focus();
  }, [clientErrors]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    const parsed = schema.safeParse(
      formDataToObject(new FormData(event.currentTarget))
    );
    if (!parsed.success) {
      event.preventDefault();
      setClientErrors(issuesToFieldErrors(parsed.error.issues));
      return;
    }
    setClientErrors(null);
  }

  const message = clientErrors ? text.form.invalid : state?.message;
  const failed = Boolean(clientErrors) || (state ? !state.ok : false);

  return (
    <ErrorContext value={lookup}>
      <form
        ref={formRef}
        action={formAction}
        onSubmit={onSubmit}
        noValidate
        className={cn('flex flex-col gap-10', className)}
      >
        <p className='-mt-6 text-body-sm text-muted'>
          {text.form.requiredNote}
        </p>
        {children}
        <div className='sticky bottom-0 -mx-6 flex flex-wrap items-center gap-4 border-t border-line bg-background px-6 py-4 lg:-mx-10 lg:px-10'>
          <Button type='submit' disabled={pending} aria-busy={pending}>
            {pending ? text.form.saving : text.form.save}
          </Button>
          <p
            role='status'
            className={cn(
              'text-body-sm',
              failed ? 'text-danger' : 'text-muted'
            )}
          >
            {message ?? ''}
          </p>
        </div>
      </form>
    </ErrorContext>
  );
}
