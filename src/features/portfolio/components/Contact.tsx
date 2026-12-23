import { ExternalLink } from 'lucide-react';
import { buttonClass } from '@/shared/ui/Button';
import { Glow } from '@/shared/ui/Glow';
import { MetaText } from '@/shared/ui/MetaText';
import { textLinkClass } from '@/shared/ui/TextLink';
import { cn } from '@/shared/lib/cn';
import type { Dictionary } from '@/shared/i18n/get-dictionary';
import type { Contact as ContactData } from '../types';

export function Contact({
  contact,
  t,
}: {
  contact: ContactData;
  t: Dictionary['contact'];
}) {
  return (
    <section
      id='kontak'
      aria-labelledby='kontak-title'
      className='relative page-container pt-[100px] pb-16 lg:pt-moment lg:pb-section'
    >
      <Glow
        variant='halo'
        className='-bottom-[12%] -left-[18%] h-[42%] w-[70%] lg:-left-[10%] lg:w-[38%]'
      />
      <div className='relative grid gap-12 lg:grid-cols-12 lg:gap-x-6'>
        <div className='lg:col-span-7'>
          <h2 id='kontak-title' className='type-h1 text-ink'>
            {t.title}
          </h2>
          <p className='mt-6 max-w-[48ch] text-body-lg text-muted'>{t.lead}</p>
          <a
            href={`mailto:${contact.email}`}
            className={cn(
              textLinkClass,
              'mt-10 inline-flex min-h-11 items-center text-h3 font-semibold break-all'
            )}
          >
            {contact.email}
          </a>
          <div className='mt-10'>
            {/* Tombol utama di layar ini: CV generate dari data yang sama (D24). */}
            <a href='/cv' download className={buttonClass('primary')}>
              {t.download}
            </a>
          </div>
        </div>

        <dl className='flex flex-col gap-6 text-body lg:col-span-4 lg:col-start-9 lg:self-end'>
          <div>
            <dt>
              <MetaText>{t.phone}</MetaText>
            </dt>
            <dd className='mt-1'>
              <a href={contact.phone.href} className={textLinkClass}>
                {contact.phone.display}
              </a>
            </dd>
          </div>
          <div>
            <dt>
              <MetaText>{t.city}</MetaText>
            </dt>
            <dd className='mt-1 text-ink'>{contact.city}</dd>
          </div>
          <div>
            <dt>
              <MetaText>{t.elsewhere}</MetaText>
            </dt>
            <dd className='mt-1'>
              <ul className='flex flex-col gap-1'>
                {contact.links.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      target='_blank'
                      rel='noopener noreferrer'
                      className={cn(
                        textLinkClass,
                        'inline-flex min-h-11 items-center gap-1.5'
                      )}
                    >
                      {link.label}
                      <ExternalLink
                        aria-hidden='true'
                        className='size-4'
                        strokeWidth={1.75}
                      />
                      <span className='sr-only'>({t.external})</span>
                    </a>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
