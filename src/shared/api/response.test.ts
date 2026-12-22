// @vitest-environment node
import {
  buildPaginationMeta,
  errorResponse,
  listResponse,
  successResponse,
} from './response';

describe('api response envelope', () => {
  it('successResponse: code sama dengan HTTP status', async () => {
    const res = successResponse({ id: 1 }, 'Data berhasil disimpan.', 201);
    expect(res.status).toBe(201);
    expect(await res.json()).toEqual({
      code: 201,
      status: 'success',
      message: 'Data berhasil disimpan.',
      data: { id: 1 },
    });
  });

  it('listResponse: meta sibling dari data', async () => {
    const meta = buildPaginationMeta(1, 10, 1);
    const res = listResponse([{ id: 1 }], meta, 'Data berhasil diambil.');
    expect(await res.json()).toEqual({
      code: 200,
      status: 'success',
      message: 'Data berhasil diambil.',
      data: [{ id: 1 }],
      meta: { page: 1, limit: 10, total_pages: 1, total_results: 1 },
    });
  });

  it('buildPaginationMeta: hasil kosong → total_pages 0', () => {
    expect(buildPaginationMeta(1, 10, 0)).toEqual({
      page: 1,
      limit: 10,
      total_pages: 0,
      total_results: 0,
    });
    expect(buildPaginationMeta(2, 10, 21).total_pages).toBe(3);
  });

  it('errorResponse: data null, tanpa meta', async () => {
    const res = errorResponse(404, 'Data tidak ditemukan.');
    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({
      code: 404,
      status: 'error',
      message: 'Data tidak ditemukan.',
      data: null,
    });
  });
});
