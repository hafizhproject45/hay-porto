import { NextRequest, NextResponse } from 'next/server';
import { proxy } from './proxy';

const updateSession = vi.hoisted(() => vi.fn());
vi.mock('@/shared/supabase/middleware', () => ({ updateSession }));

function request(path: string, cookie?: string) {
  const headers = cookie ? { cookie } : undefined;
  return new NextRequest(new URL(path, 'http://localhost:3000'), { headers });
}

describe('proxy guard /cms', () => {
  beforeEach(() => {
    updateSession.mockReset();
    updateSession.mockResolvedValue(NextResponse.next());
  });

  it.each(['/cms', '/cms/proyek', '/cms/proyek/baru'])(
    '%s tanpa cookie diarahkan ke /cms/login dengan 307',
    async (path) => {
      const response = await proxy(request(path));
      expect(response.status).toBe(307);
      expect(response.headers.get('location')).toBe(
        'http://localhost:3000/cms/login'
      );
      expect(updateSession).not.toHaveBeenCalled();
    }
  );

  it('dengan cookie, /cms lanjut dan sesi Supabase tetap di-refresh', async () => {
    const response = await proxy(request('/cms', 'porto_cms_preview=1'));
    expect(response.status).toBe(200);
    expect(updateSession).toHaveBeenCalledTimes(1);
  });

  it('/cms/login tetap terbuka tanpa cookie', async () => {
    const response = await proxy(request('/cms/login'));
    expect(response.status).toBe(200);
    expect(updateSession).toHaveBeenCalledTimes(1);
  });

  it('/cms/login dengan cookie aktif diarahkan ke /cms', async () => {
    const response = await proxy(request('/cms/login', 'porto_cms_preview=1'));
    expect(response.status).toBe(307);
    expect(response.headers.get('location')).toBe('http://localhost:3000/cms');
  });

  it('POST Server Action tanpa cookie tidak di-redirect; action yang menolak', async () => {
    const actionRequest = new NextRequest('http://localhost:3000/cms/kontak', {
      method: 'POST',
      headers: { 'next-action': 'abc123' },
    });
    const response = await proxy(actionRequest);
    expect(response.status).toBe(200);
    expect(updateSession).toHaveBeenCalledTimes(1);
  });

  it.each(['/', '/proyek/standar-backend-mbu', '/cv', '/cmsx'])(
    'route publik %s tidak tersentuh guard',
    async (path) => {
      const response = await proxy(request(path));
      expect(response.status).toBe(200);
      expect(updateSession).toHaveBeenCalledTimes(1);
    }
  );
});
