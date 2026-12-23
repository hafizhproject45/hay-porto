import Link from 'next/link';
import { cn } from '@/shared/lib/cn';
import type { ComponentProps } from 'react';

type Variant = 'primary' | 'secondary';

const base =
  'inline-flex h-12 items-center justify-center gap-2 rounded-sm px-[22px] text-label font-medium whitespace-nowrap transition-colors duration-150 active:translate-y-px disabled:opacity-60 disabled:active:translate-y-0';

const variants: Record<Variant, string> = {
  primary: 'bg-action text-on-action hover:bg-action-hover',
  secondary:
    'border border-line bg-surface text-ink hover:border-accent hover:text-accent dark:border-muted/60',
};

export function buttonClass(variant: Variant = 'primary', className?: string) {
  return cn(base, variants[variant], className);
}

export function Button({
  variant = 'primary',
  className,
  type = 'button',
  ...props
}: ComponentProps<'button'> & { variant?: Variant }) {
  return (
    <button
      type={type}
      className={buttonClass(variant, className)}
      {...props}
    />
  );
}

export function ButtonLink({
  variant = 'primary',
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={buttonClass(variant, className)} {...props} />;
}
