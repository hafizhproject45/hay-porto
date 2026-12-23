import { MetaText } from '@/shared/ui/MetaText';
import { StatusText } from '@/shared/ui/StatusText';
import { getPortfolio } from '../queries';
import type { Dictionary } from '@/shared/i18n/get-dictionary';
import type { Locale } from '@/shared/i18n/locale';

export async function ExperienceList({
  locale,
  t,
}: {
  locale: Locale;
  t: Dictionary['experience'];
}) {
  const { experience } = await getPortfolio(locale);
  if (experience.length === 0) return <StatusText>{t.empty}</StatusText>;

  return (
    <ol className='flex flex-col'>
      {experience.map((item) => (
        <li
          key={item.id}
          className='grid gap-x-6 gap-y-3 border-t border-line py-8 first:border-t-0 first:pt-0 md:grid-cols-8'
        >
          <div className='md:col-span-3'>
            <h3 className='text-h3 font-semibold text-ink'>{item.role}</h3>
            <p className='mt-1 text-body-sm text-muted'>{item.company}</p>
            {item.period ? (
              <MetaText className='mt-2 block'>{item.period}</MetaText>
            ) : null}
          </div>
          {item.points.length > 0 ? (
            <ul className='flex list-disc flex-col gap-2 pl-5 text-body text-ink marker:text-muted md:col-span-5'>
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
