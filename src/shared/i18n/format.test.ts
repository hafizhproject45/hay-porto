import { formatMonth, formatPeriod } from './format';

describe('formatMonth', () => {
  it('memakai nama bulan sesuai locale', () => {
    expect(formatMonth({ year: 2025, month: 8 }, 'id')).toBe('Agu 2025');
    expect(formatMonth({ year: 2025, month: 8 }, 'en')).toBe('Aug 2025');
  });
});

describe('formatPeriod', () => {
  it('menulis rentang dengan en dash', () => {
    expect(
      formatPeriod(
        { year: 2024, month: 5 },
        { year: 2024, month: 7 },
        'en',
        'Present'
      )
    ).toBe('May 2024 \u2013 Jul 2024');
  });

  it('memakai label sekarang untuk periode yang masih berjalan', () => {
    expect(formatPeriod({ year: 2025, month: 3 }, null, 'id', 'Sekarang')).toBe(
      'Mar 2025 \u2013 Sekarang'
    );
  });

  it('mengembalikan null bila awal periode tidak diketahui', () => {
    expect(formatPeriod(null, null, 'id', 'Sekarang')).toBeNull();
  });
});
