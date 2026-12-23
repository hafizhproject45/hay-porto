import { cn } from '@/shared/lib/cn';
import type { ComponentProps } from 'react';

export function MetaText({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span
      className={cn('font-mono text-meta text-muted', className)}
      {...props}
    />
  );
}
