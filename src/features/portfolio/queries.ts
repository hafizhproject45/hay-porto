import 'server-only';

import { getDictionary } from '@/shared/i18n/get-dictionary';
import { portfolioSource } from './data';
import { resolvePortfolio, resolveProject } from './resolve';
import type { Locale } from '@/shared/i18n/locale';
import type { Portfolio, Project } from './types';

// Async walau membaca mock, supaya pemanggil tidak berubah saat sumbernya DB.
export async function getPortfolio(locale: Locale): Promise<Portfolio> {
  return resolvePortfolio(
    portfolioSource,
    locale,
    getDictionary(locale).common.present
  );
}

export async function getProject(
  slug: string,
  locale: Locale
): Promise<Project | null> {
  const source = portfolioSource.projects.find((item) => item.slug === slug);
  return source ? resolveProject(source, locale) : null;
}

export async function listProjectSlugs(): Promise<string[]> {
  return portfolioSource.projects.map((project) => project.slug);
}
