import { z } from 'zod';
import { actionFail, actionFromZodError, actionOk } from './action-result';

describe('ActionResult', () => {
  it('actionOk', () => {
    expect(actionOk({ id: 'a' }, 'Tersimpan.')).toEqual({
      ok: true,
      message: 'Tersimpan.',
      data: { id: 'a' },
    });
  });

  it('actionFail tanpa field error', () => {
    expect(actionFail('Gagal.')).toEqual({ ok: false, message: 'Gagal.' });
  });

  it('actionFromZodError memetakan field error', () => {
    const schema = z.object({ name: z.string().min(1, 'Wajib diisi') });
    const parsed = schema.safeParse({ name: '' });
    if (parsed.success) throw new Error('harus gagal');
    expect(actionFromZodError(parsed.error)).toEqual({
      ok: false,
      message: 'Data tidak valid.',
      fieldErrors: { name: ['Wajib diisi'] },
    });
  });

  it('actionFromZodError memakai pesan kustom', () => {
    const parsed = z.object({ a: z.string() }).safeParse({});
    if (parsed.success) throw new Error('harus gagal');
    expect(actionFromZodError(parsed.error, 'Periksa isian.').message).toBe(
      'Periksa isian.'
    );
  });

  it('actionFail dengan field error', () => {
    expect(actionFail('Gagal.', { a: ['x'] })).toEqual({
      ok: false,
      message: 'Gagal.',
      fieldErrors: { a: ['x'] },
    });
  });
});
