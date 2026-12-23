import { useId } from 'react';
import { cn } from '@/shared/lib/cn';
import type { ComponentProps, ReactNode } from 'react';

const control =
  'w-full rounded-sm border border-muted/70 bg-surface px-4 text-body text-ink transition-colors duration-150 placeholder:text-muted hover:border-ink focus-visible:border-accent aria-invalid:border-danger disabled:opacity-60';

type Common = {
  label: string;
  error?: string;
  hint?: ReactNode;
  className?: { wrapper?: string; label?: string; control?: string };
};

type InputFieldProps = Common &
  Omit<ComponentProps<'input'>, 'className'> & { multiline?: false };
type TextareaFieldProps = Common &
  Omit<ComponentProps<'textarea'>, 'className'> & { multiline: true };

export function Field(props: InputFieldProps | TextareaFieldProps) {
  const generatedId = useId();
  const { label, error, hint, className, multiline, ...rest } = props;
  const id = rest.id ?? generatedId;
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={cn('flex flex-col gap-2', className?.wrapper)}>
      <label
        htmlFor={id}
        className={cn('text-label font-medium text-ink', className?.label)}
      >
        {label}
      </label>
      {multiline ? (
        <textarea
          {...(rest as ComponentProps<'textarea'>)}
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            control,
            'field-sizing-content min-h-28 py-3',
            className?.control
          )}
        />
      ) : (
        <input
          {...(rest as ComponentProps<'input'>)}
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(control, 'h-12', className?.control)}
        />
      )}
      {hint ? (
        <p id={hintId} className='text-body-sm text-muted'>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className='text-body-sm text-danger'>
          {error}
        </p>
      ) : null}
    </div>
  );
}
