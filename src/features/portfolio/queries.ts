import 'server-only';

import { cache } from 'react';
import { getDictionary } from '@/shared/i18n/get-dictionary';
import { portfolioSource } from './data';
import { resolvePortfolio, resolveProject } from './resolve';
import type { Locale } from '@/shared/i18n/locale';
import type { Portfolio, PortfolioSource, Project } from './types';

// Async walau membaca mock, supaya pemanggil tidak berubah saat sumbernya DB.
// cache(): beberapa section memanggilnya sendiri-sendiri dalam satu request.
export const getPortfolio = cache(async (locale: Locale): Promise<Portfolio> =>
  resolvePortfolio(
    portfolioSource,
    locale,
    getDictionary(locale).common.present
  )
);

export async function getProject(
  slug: string,
  locale: Locale
): Promise<Project | null> {
  const source = portfolioSource.projects.find((item) => item.slug === slug);
  return source ? resolveProject(source, locale) : null;
}

/** Data dua bahasa apa adanya, untuk nilai awal form CMS. */
export async function getPortfolioSource(): Promise<PortfolioSource> {
  return portfolioSource;
}

export async function listProjectSlugs(): Promise<string[]> {
  return portfolioSource.projects.map((project) => project.slug);
}
