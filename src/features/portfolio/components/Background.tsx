import { MetaText } from '@/shared/ui/MetaText';
import { StatusText } from '@/shared/ui/StatusText';
import { getPortfolio } from '../queries';
import type { Dictionary } from '@/shared/i18n/get-dictionary';
import type { Locale } from '@/shared/i18n/locale';

type Entry = {
  id: string;
  title: string;
  subtitle: string;
  period: string | null;
  points: string[];
};

function Timeline({ entries, empty }: { entries: Entry[]; empty: string }) {
  if (entries.length === 0) return <StatusText>{empty}</StatusText>;
  return (
    <ol className='mt-8 flex flex-col gap-8'>
      {entries.map((entry) => (
        <li key={entry.id} className='flex flex-col gap-1'>
          {entry.period ? <MetaText>{entry.period}</MetaText> : null}
          <h3 className='text-h3 font-semibold text-ink'>{entry.title}</h3>
          <p className='text-body text-muted'>{entry.subtitle}</p>
          {entry.points.map((point) => (
            <p key={point} className='text-body-sm text-muted'>
              {point}
            </p>
          ))}
        </li>
      ))}
    </ol>
  );
}

export async function EducationList({
  locale,
  t,
}: {
  locale: Locale;
  t: Dictionary['education'];
}) {
  const { education } = await getPortfolio(locale);
  return (
    <Timeline
      empty={t.empty}
      entries={education.map((item) => ({
        id: item.id,
        title: item.school,
        subtitle: item.program,
        period: item.period,
        points: item.points,
      }))}
    />
  );
}

export async function OrganizationList({
  locale,
  t,
}: {
  locale: Locale;
  t: Dictionary['organizations'];
}) {
  const { organizations } = await getPortfolio(locale);
  return (
    <Timeline
      empty={t.empty}
      entries={organizations.map((item) => ({
        id: item.id,
        title: item.role,
        subtitle: item.organization,
        period: item.period,
        points: item.points,
      }))}
    />
  );
}

export async function SkillList({
  locale,
  t,
}: {
  locale: Locale;
  t: Dictionary['skills'];
}) {
  const { skills } = await getPortfolio(locale);
  if (skills.length === 0) return <StatusText>{t.empty}</StatusText>;
  return (
    <ul className='mt-8 flex flex-wrap gap-x-8 gap-y-3 font-display text-h2 text-ink [font-variation-settings:"opsz"_48,"SOFT"_30]'>
      {skills.map((skill) => (
        <li key={skill} className='text-balance'>
          {skill}
        </li>
      ))}
    </ul>
  );
}
