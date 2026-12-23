import Link from 'next/link';
import { cn } from '@/shared/lib/cn';
import type { ComponentProps } from 'react';

export const textLinkClass =
  'text-accent underline decoration-1 underline-offset-[3px] transition-[text-decoration-thickness] duration-150 hover:decoration-2';

export function TextLink({ className, ...props }: ComponentProps<typeof Link>) {
  return <Link className={cn(textLinkClass, className)} {...props} />;
}
