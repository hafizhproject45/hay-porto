import { cn } from './cn';

describe('cn', () => {
  it('menggabungkan class dan membuang nilai falsy', () => {
    expect(cn('px-2', false, undefined, 'py-1')).toBe('px-2 py-1');
  });

  it('class Tailwind yang bentrok dimenangkan yang terakhir', () => {
    expect(cn('px-2 text-sm', 'px-4')).toBe('text-sm px-4');
  });
});
