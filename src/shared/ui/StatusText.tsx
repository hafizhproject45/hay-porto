import { cn } from '@/shared/lib/cn';

/** Teks state loading/kosong yang diumumkan ke pembaca layar. */
export function StatusText({
  children,
  busy = false,
  className,
}: {
  children: string;
  busy?: boolean;
  className?: string;
}) {
  return (
    <p
      role='status'
      aria-busy={busy || undefined}
      className={cn('max-w-[60ch] text-body text-muted', className)}
    >
      {children}
    </p>
  );
}
