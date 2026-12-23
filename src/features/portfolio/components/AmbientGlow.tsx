import { Glow } from '@/shared/ui/Glow';

/** Cahaya latar satu halaman penuh; bergeser saat scroll, drift saat diam. */
export function AmbientGlow() {
  return (
    <div
      aria-hidden='true'
      className='pointer-events-none fixed inset-0 -z-10 overflow-hidden'
    >
      <div className='glow-scroll absolute -inset-[12%]'>
        <Glow className='inset-0' />
      </div>
    </div>
  );
}
