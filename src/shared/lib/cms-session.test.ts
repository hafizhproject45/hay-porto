import { CMS_COOKIE, CMS_SESSION_MAX_AGE, isCmsPath } from './cms-session';

describe('cms-session', () => {
  it('nama cookie dan umur sesi sesuai plan', () => {
    expect(CMS_COOKIE).toBe('porto_cms_preview');
    expect(CMS_SESSION_MAX_AGE).toBe(604800);
  });

  it.each([
    ['/cms', true],
    ['/cms/', true],
    ['/cms/proyek/baru', true],
    ['/cmsx', false],
    ['/', false],
    ['/proyek/cms', false],
  ])('isCmsPath(%s) = %s', (path, expected) => {
    expect(isCmsPath(path)).toBe(expected);
  });
});
