import { formatPeriod } from '@/shared/i18n/format';
import type { Locale } from '@/shared/i18n/locale';
import type {
  Portfolio,
  PortfolioSource,
  Project,
  ProjectSource,
} from './types';

export function resolveProject(source: ProjectSource, locale: Locale): Project {
  return {
    slug: source.slug,
    title: source.title[locale],
    year: source.year,
    stack: source.stack,
    summary: source.summary[locale],
    problem: source.problem[locale],
    work: source.work[locale],
    outcome: source.outcome[locale],
  };
}

/** Mengubah data dua bahasa menjadi data satu bahasa, siap dirender. */
export function resolvePortfolio(
  source: PortfolioSource,
  locale: Locale,
  presentLabel: string
): Portfolio {
  const period = (
    start: Parameters<typeof formatPeriod>[0],
    end: Parameters<typeof formatPeriod>[1]
  ) => formatPeriod(start, end, locale, presentLabel);

  return {
    profile: {
      name: source.profile.name,
      wordmark: source.profile.wordmark,
      role: source.profile.role[locale],
      headline: source.profile.headline[locale],
      about: source.profile.about[locale],
      summary: source.profile.summary[locale],
    },
    projects: source.projects.map((project) => resolveProject(project, locale)),
    experience: source.experience.map((item) => ({
      id: item.id,
      company: item.company,
      role: item.role[locale],
      period: period(item.start, item.end),
      points: item.points[locale],
    })),
    education: source.education.map((item) => ({
      id: item.id,
      school: item.school,
      program: item.program[locale],
      period: period(item.start, item.end),
      points: item.points[locale],
    })),
    organizations: source.organizations.map((item) => ({
      id: item.id,
      organization: item.organization[locale],
      role: item.role[locale],
      period: period(item.start, item.end),
      points: item.points[locale],
    })),
    skills: source.skills.map((skill) => skill[locale]),
    contact: {
      email: source.contact.email,
      phone: source.contact.phone,
      city: source.contact.city[locale],
      links: source.contact.links,
    },
  };
}
