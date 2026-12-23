import { getLocale } from '@/features/preferences/server';
import { ButtonLink } from '@/shared/ui/Button';
import { TextLink } from '@/shared/ui/TextLink';
import { getDictionary } from '@/shared/i18n/get-dictionary';

export async function NotFoundView() {
  const t = getDictionary(await getLocale()).notFound;
  return (
    <section className='page-container py-20 lg:py-section'>
      <h1 className='max-w-[18ch] type-h1 text-ink'>{t.title}</h1>
      <p className='mt-6 max-w-[52ch] text-body-lg text-muted'>{t.body}</p>
      <div className='mt-10 flex flex-wrap items-center gap-6'>
        <ButtonLink href='/'>{t.back}</ButtonLink>
        <TextLink
          href='/#proyek'
          className='inline-flex min-h-11 items-center text-body'
        >
          {t.projects}
        </TextLink>
      </div>
    </section>
  );
}
