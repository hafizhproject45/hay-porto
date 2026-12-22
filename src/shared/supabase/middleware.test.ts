// @vitest-environment node
import { NextRequest } from 'next/server';
import { updateSession } from './middleware';

const getUser = vi.fn();
let capturedCookies: {
  getAll: () => unknown;
  setAll: (cookies: { name: string; value: string; options: object }[]) => void;
};

vi.mock('@supabase/ssr', () => ({
  createServerClient: vi.fn(
    (_url: string, _key: string, opts: { cookies: typeof capturedCookies }) => {
      capturedCookies = opts.cookies;
      return { auth: { getUser } };
    }
  ),
}));

describe('updateSession', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.clearAllMocks();
  });

  it('meneruskan request tanpa memanggil Supabase bila env kosong', async () => {
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', '');
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY', '');
    const response = await updateSession(
      new NextRequest('http://localhost:3000/')
    );
    expect(response.status).toBe(200);
    expect(response.headers.get('x-middleware-next')).toBe('1');
    expect(getUser).not.toHaveBeenCalled();
  });

  it('me-refresh sesi dan menulis cookie ke response bila env terisi', async () => {
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'https://x.supabase.co');
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY', 'anon');
    getUser.mockImplementation(async () => {
      capturedCookies.setAll([{ name: 'sb-token', value: 'abc', options: {} }]);
      return { data: { user: null } };
    });

    const request = new NextRequest('http://localhost:3000/', {
      headers: { cookie: 'a=1' },
    });
    expect(capturedCookies).toBeUndefined();
    const response = await updateSession(request);

    expect(getUser).toHaveBeenCalledTimes(1);
    expect(response.cookies.get('sb-token')?.value).toBe('abc');
    expect(request.cookies.get('sb-token')?.value).toBe('abc');
    expect(capturedCookies.getAll()).toEqual(request.cookies.getAll());
  });
});
