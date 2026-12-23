import Image from 'next/image';
import { buttonClass } from '@/shared/ui/Button';
import { Glow } from '@/shared/ui/Glow';
import { Parallax } from './Parallax';
import type { Dictionary } from '@/shared/i18n/get-dictionary';
import type { Contact, Profile } from '../types';

const portrait = {
  src: '/images/profile/hafizh-portrait-closeup.png',
  width: 785,
  height: 981,
};

export function Hero({
  profile,
  contact,
  t,
}: {
  profile: Profile;
  contact: Contact;
  t: Dictionary['hero'];
}) {
  const nameLines = profile.name.split(' ');

  return (
    <section
      aria-labelledby='hero-name'
      className='page-container grid items-center gap-y-8 pb-16 md:grid-cols-12 md:gap-x-6 md:pb-0 lg:min-h-[calc(100svh-72px)]'
    >
      <div className='relative order-2 md:order-1 md:col-span-7 md:py-16 lg:col-span-6'>
        <h1 id='hero-name' className='type-display text-ink'>
          {nameLines.map((line, index) => (
            <span
              key={line}
              className='block animate-rise'
              style={{ animationDelay: `${index * 110}ms` }}
            >
              {line}
            </span>
          ))}
        </h1>
        <p className='mt-6 text-h3 font-semibold text-ink md:mt-8'>
          {profile.role}
        </p>
        <p className='mt-3 max-w-[36ch] text-body-lg text-muted'>
          {profile.headline}
        </p>
        <div className='mt-8 flex flex-wrap gap-3 md:mt-10'>
          <a
            href={`mailto:${contact.email}`}
            className={buttonClass('primary')}
          >
            {t.primary}
          </a>
          {/* Anchor biasa: next/link tidak menggulir ke hash di halaman yang sama. */}
          <a href='#proyek' className={buttonClass('secondary')}>
            {t.secondary}
          </a>
        </div>
      </div>

      <div className='relative order-1 -mx-6 h-[34svh] overflow-hidden md:order-2 md:col-span-5 md:mx-0 md:-mr-10 md:h-auto md:self-end md:overflow-visible lg:col-span-6 lg:-mr-16'>
        <Glow
          variant='halo'
          className='inset-x-[8%] top-[6%] bottom-[18%] md:inset-x-[4%]'
        />
        <Parallax className='relative h-full [mask-image:linear-gradient(to_bottom,black_72%,transparent)]'>
          <Image
            src={portrait.src}
            width={portrait.width}
            height={portrait.height}
            alt={t.photoAlt}
            loading='eager'
            fetchPriority='high'
            preload
            sizes='(min-width: 1024px) 50vw, (min-width: 768px) 42vw, 100vw'
            className='mx-auto h-full w-auto max-w-none object-cover object-top grayscale md:h-auto md:w-full md:max-w-[620px]'
          />
        </Parallax>
      </div>
    </section>
  );
}

/** Placeholder di static shell: menahan tinggi hero sampai konten berbahasa tiba. */
export function HeroFallback() {
  return (
    <section
      aria-busy='true'
      className='page-container min-h-[calc(100svh-72px)]'
    >
      <p role='status' className='sr-only'>
        Memuat
      </p>
    </section>
  );
}
