import type { YearMonth } from '@/shared/i18n/format';

/** YearMonth menjadi nilai input `YYYY-MM`; kosong bila null. */
export function toMonthValue(value: YearMonth | null): string {
  if (!value) return '';
  return `${value.year}-${String(value.month).padStart(2, '0')}`;
}
