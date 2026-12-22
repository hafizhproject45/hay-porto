import { getSupabaseEnv, hasSupabaseEnv } from './env';

describe('supabase env', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('mengembalikan url dan anon key bila terisi', () => {
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'https://x.supabase.co');
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY', 'anon');
    expect(hasSupabaseEnv()).toBe(true);
    expect(getSupabaseEnv()).toEqual({
      url: 'https://x.supabase.co',
      anonKey: 'anon',
    });
  });

  it('melempar error bila env kosong', () => {
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', '');
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY', '');
    expect(hasSupabaseEnv()).toBe(false);
    expect(() => getSupabaseEnv()).toThrow(
      'Supabase env vars are not configured.'
    );
  });
});
