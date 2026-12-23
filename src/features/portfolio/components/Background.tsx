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
        <li key={entry.id} className='flex flex-col'>
          {/* Urutan sama dengan Riwayat kerja: judul, subjudul, lalu periode. */}
          <h3 className='text-h3 font-semibold text-ink'>{entry.title}</h3>
          <p className='mt-1 text-body text-muted'>{entry.subtitle}</p>
          {entry.period ? (
            <MetaText className='mt-2 block'>{entry.period}</MetaText>
          ) : null}
          {entry.points.map((point) => (
            <p key={point} className='mt-2 text-body-sm text-muted'>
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
    <ul className='mt-8 flex max-w-[68ch] flex-wrap gap-y-2 text-body-lg text-ink'>
      {skills.map((skill, index) => (
        <li key={skill} className='whitespace-nowrap'>
          {skill}
          {index < skills.length - 1 ? (
            <span aria-hidden='true' className='px-3 text-muted'>
              &middot;
            </span>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
