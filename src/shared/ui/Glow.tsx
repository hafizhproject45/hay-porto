import { cn } from '@/shared/lib/cn';

/**
 * Motif identitas: cahaya biru-ungu di belakang subjek. Dekoratif, jadi
 * disembunyikan dari pembaca layar dan tidak menangkap klik.
 */
export function Glow({
  variant = 'field',
  className,
}: {
  variant?: 'field' | 'halo';
  className?: string;
}) {
  return (
    <div
      aria-hidden='true'
      data-glow={variant}
      className={cn('pointer-events-none absolute', className)}
    >
      <div
        className={cn(
          'absolute inset-0',
          variant === 'field'
            ? 'motion-drift animate-drift glow-field'
            : 'glow-halo'
        )}
      />
      {variant === 'field' ? <div className='absolute inset-0 grain' /> : null}
    </div>
  );
}
