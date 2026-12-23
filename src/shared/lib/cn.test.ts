import { cn } from './cn';

describe('cn', () => {
  it('menggabungkan class dan membuang nilai falsy', () => {
    expect(cn('px-2', false, undefined, 'py-1')).toBe('px-2 py-1');
  });

  it('class Tailwind yang bentrok dimenangkan yang terakhir', () => {
    expect(cn('px-2 text-sm', 'px-4')).toBe('text-sm px-4');
  });

  it('ukuran teks token DESIGN.md tidak dianggap bentrok dengan warna teks', () => {
    expect(cn('text-accent', 'text-h3')).toBe('text-accent text-h3');
    expect(cn('text-label text-on-action')).toBe('text-label text-on-action');
    expect(cn('text-body', 'text-body-sm')).toBe('text-body-sm');
  });

  it('spacing token section dan moment dikenali', () => {
    expect(cn('py-16', 'py-section')).toBe('py-section');
    expect(cn('pt-moment', 'pt-4')).toBe('pt-4');
  });
});
