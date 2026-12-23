import { getLocale } from '@/features/preferences/server';
import { ButtonLink } from '@/shared/ui/Button';
import { getDictionary } from '@/shared/i18n/get-dictionary';

export async function NotFoundView() {
  const t = getDictionary(await getLocale()).notFound;
  return (
    <section className='page-container py-20 lg:py-section'>
      <h1 className='max-w-[18ch] type-h1 text-ink'>{t.title}</h1>
      <p className='mt-6 max-w-[52ch] text-body-lg text-muted'>{t.body}</p>
      <ButtonLink href='/' className='mt-10'>
        {t.back}
      </ButtonLink>
    </section>
  );
}
