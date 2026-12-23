import 'server-only';

import { renderToBuffer } from '@react-pdf/renderer';
import { getPortfolio } from '@/features/portfolio/server';
import { getDictionary } from '@/shared/i18n/get-dictionary';
import { CvDocument } from './CvDocument';
import { buildCvModel, cvFileName } from './model';
import type { Locale } from '@/shared/i18n/locale';

export async function renderCv(
  locale: Locale
): Promise<{ pdf: Buffer; fileName: string }> {
  const portfolio = await getPortfolio(locale);
  const model = buildCvModel(portfolio, getDictionary(locale).cv);
  const pdf = await renderToBuffer(<CvDocument model={model} lang={locale} />);
  return { pdf, fileName: cvFileName(model.name, locale) };
}
