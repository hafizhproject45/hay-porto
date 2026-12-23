import Image from 'next/image';
import { Glow } from '@/shared/ui/Glow';
import { SectionHeading } from './SectionHeading';
import type { Dictionary } from '@/shared/i18n/get-dictionary';
import type { Profile } from '../types';

export function About({
  profile,
  t,
}: {
  profile: Profile;
  t: Dictionary['about'];
}) {
  return (
    <section
      id='tentang'
      aria-labelledby='tentang-title'
      className='page-container grid gap-10 py-16 lg:grid-cols-12 lg:gap-x-6 lg:py-section'
    >
      <div className='relative mx-auto w-full max-w-[420px] lg:col-span-5 lg:mx-0'>
        <Glow variant='halo' className='inset-x-[10%] top-[8%] bottom-[30%]' />
        <Image
          src='/images/profile/hafizh-portrait-halfbody.png'
          width={1402}
          height={1752}
          alt={t.photoAlt}
          sizes='(min-width: 1024px) 420px, 80vw'
          className='relative h-auto w-full [mask-image:linear-gradient(to_bottom,black_80%,transparent)] grayscale'
        />
      </div>
      <div className='lg:col-span-6 lg:col-start-7 lg:self-center'>
        <SectionHeading id='tentang-title'>{t.title}</SectionHeading>
        <div className='mt-8 flex max-w-[68ch] flex-col gap-6 text-body-lg text-ink'>
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
