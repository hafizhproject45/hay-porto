import { cn } from '@/shared/lib/cn';

export function SectionHeading({
  id,
  children,
  className,
}: {
  id: string;
  children: string;
  className?: string;
}) {
  return (
    <h2 id={id} className={cn('type-h2 text-ink', className)}>
      {children}
    </h2>
  );
}
