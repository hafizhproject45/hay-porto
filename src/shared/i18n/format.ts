import type { Locale } from './locale';

export type YearMonth = { year: number; month: number };

const INTL_LOCALE: Record<Locale, string> = { id: 'id-ID', en: 'en-US' };

const monthFormatters = new Map<Locale, Intl.DateTimeFormat>();

function monthFormatter(locale: Locale): Intl.DateTimeFormat {
  let formatter = monthFormatters.get(locale);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(INTL_LOCALE[locale], {
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    });
    monthFormatters.set(locale, formatter);
  }
  return formatter;
}

export function formatMonth(value: YearMonth, locale: Locale): string {
  // id-ID menulis "Agu 2025" tanpa titik; buang titik singkatan bila ada.
  return monthFormatter(locale)
    .format(new Date(Date.UTC(value.year, value.month - 1, 1)))
    .replace('.', '');
}

/** Rentang "Mar 2025 – Sekarang"; null bila awal periode belum diketahui. */
export function formatPeriod(
  start: YearMonth | null,
  end: YearMonth | null,
  locale: Locale,
  presentLabel: string
): string | null {
  if (!start) return null;
  const to = end ? formatMonth(end, locale) : presentLabel;
  return `${formatMonth(start, locale)} \u2013 ${to}`;
}
