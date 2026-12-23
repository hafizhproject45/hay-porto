import type { Portfolio } from '@/features/portfolio';
import type { Dictionary } from '@/shared/i18n/get-dictionary';
import type { Locale } from '@/shared/i18n/locale';

export type CvEntry = {
  title: string;
  subtitle?: string;
  period?: string;
  bullets: string[];
};

export type CvSectionId =
  | 'summary'
  | 'experience'
  | 'projects'
  | 'education'
  | 'organizations'
  | 'skills';

export type CvSection = {
  id: CvSectionId;
  heading: string;
  paragraphs?: string[];
  entries?: CvEntry[];
  items?: string[];
};

export type CvModel = {
  name: string;
  role: string;
  contact: string[];
  sections: CvSection[];
};

function present(value: string | null | undefined): value is string {
  return typeof value === 'string' && value.trim() !== '';
}

/** Field kosong tidak dicetak; ATS membaca label tanpa isi sebagai noise. */
function entry(
  title: string,
  subtitle: string | null | undefined,
  period: string | null | undefined,
  bullets: string[]
): CvEntry {
  return {
    title,
    ...(present(subtitle) ? { subtitle } : {}),
    ...(present(period) ? { period } : {}),
    bullets: bullets.filter(present),
  };
}

function displayUrl(href: string): string {
  return href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
}

/**
 * Model CV satu kolom dengan urutan heading baku. Murni: data portofolio yang
 * sama dengan beranda masuk, struktur siap render keluar.
 */
export function buildCvModel(
  portfolio: Portfolio,
  headings: Dictionary['cv']
): CvModel {
  const { profile, contact } = portfolio;

  const sections: CvSection[] = [
    {
      id: 'summary',
      heading: headings.summary,
      paragraphs: [profile.summary].filter(present),
    },
    {
      id: 'experience',
      heading: headings.experience,
      entries: portfolio.experience.map((item) =>
        entry(item.role, item.company, item.period, item.points)
      ),
    },
    {
      id: 'projects',
      heading: headings.projects,
      entries: portfolio.projects.map((project) =>
        entry(
          project.title,
          project.stack.length > 0 ? project.stack.join(', ') : null,
          String(project.year),
          [
            ...(project.work.length > 0 ? project.work : [project.summary]),
            ...project.outcome,
          ]
        )
      ),
    },
    {
      id: 'education',
      heading: headings.education,
      entries: portfolio.education.map((item) =>
        entry(item.school, item.program, item.period, item.points)
      ),
    },
    {
      id: 'organizations',
      heading: headings.organizations,
      entries: portfolio.organizations.map((item) =>
        entry(item.role, item.organization, item.period, item.points)
      ),
    },
    {
      id: 'skills',
      heading: headings.skills,
      items: portfolio.skills.filter(present),
    },
  ];

  return {
    name: profile.name,
    role: profile.role,
    contact: [
      contact.email,
      contact.phone.display,
      contact.city,
      ...contact.links.map((link) => displayUrl(link.href)),
    ].filter(present),
    sections: sections.filter(
      (section) =>
        (section.paragraphs?.length ?? 0) +
          (section.entries?.length ?? 0) +
          (section.items?.length ?? 0) >
        0
    ),
  };
}

export function cvFileName(name: string, locale: Locale): string {
  return `${name.trim().split(/\s+/).join('-')}-CV-${locale}.pdf`;
}
