import type { YearMonth } from '@/shared/i18n/format';
import type { Locale } from '@/shared/i18n/locale';

export type Localized<T = string> = Record<Locale, T>;

export type ProfileSource = {
  name: string;
  wordmark: string;
  role: Localized;
  headline: Localized;
  about: Localized<string[]>;
  summary: Localized;
};

export type ProjectSource = {
  slug: string;
  title: Localized;
  year: number;
  /** Kosong selama stack belum dikonfirmasi pemilik; meta disembunyikan. */
  stack: string[];
  summary: Localized;
  problem: Localized<string[]>;
  work: Localized<string[]>;
  /** Opsional; section Hasil disembunyikan bila kosong. */
  outcome: Localized<string[]>;
};

export type ExperienceSource = {
  id: string;
  company: string;
  role: Localized;
  start: YearMonth;
  end: YearMonth | null;
  points: Localized<string[]>;
};

export type EducationSource = {
  id: string;
  school: string;
  program: Localized;
  start: YearMonth | null;
  end: YearMonth | null;
  points: Localized<string[]>;
};

export type OrganizationSource = {
  id: string;
  organization: Localized;
  role: Localized;
  start: YearMonth;
  end: YearMonth | null;
  points: Localized<string[]>;
};

export type ContactLink = {
  id: 'github' | 'linkedin';
  label: string;
  href: string;
};

export type ContactSource = {
  email: string;
  phone: { display: string; href: string };
  city: Localized;
  links: ContactLink[];
};

export type PortfolioSource = {
  profile: ProfileSource;
  projects: ProjectSource[];
  experience: ExperienceSource[];
  education: EducationSource[];
  organizations: OrganizationSource[];
  skills: Localized[];
  contact: ContactSource;
};

export type Profile = {
  name: string;
  wordmark: string;
  role: string;
  headline: string;
  about: string[];
  summary: string;
};

export type Project = {
  slug: string;
  title: string;
  year: number;
  stack: string[];
  summary: string;
  problem: string[];
  work: string[];
  outcome: string[];
};

export type Experience = {
  id: string;
  company: string;
  role: string;
  period: string | null;
  points: string[];
};

export type Education = {
  id: string;
  school: string;
  program: string;
  period: string | null;
  points: string[];
};

export type Organization = {
  id: string;
  organization: string;
  role: string;
  period: string | null;
  points: string[];
};

export type Contact = {
  email: string;
  phone: { display: string; href: string };
  city: string;
  links: ContactLink[];
};

export type Portfolio = {
  profile: Profile;
  projects: Project[];
  experience: Experience[];
  education: Education[];
  organizations: Organization[];
  skills: string[];
  contact: Contact;
};
