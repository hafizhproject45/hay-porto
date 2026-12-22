export type PaginationMeta = {
  page: number;
  limit: number;
  total_pages: number;
  total_results: number;
};

export type ApiSuccess<T> = {
  code: number;
  status: 'success';
  message: string;
  data: T;
};

export type ApiListSuccess<T> = ApiSuccess<T> & { meta: PaginationMeta };

export type ApiError = {
  code: number;
  status: 'error';
  message: string;
  data: Record<string, string | string[]> | null;
};

export function buildPaginationMeta(
  page: number,
  limit: number,
  totalResults: number
): PaginationMeta {
  return {
    page,
    limit,
    total_pages: totalResults === 0 ? 0 : Math.ceil(totalResults / limit),
    total_results: totalResults,
  };
}

export function successResponse<T>(
  data: T,
  message: string,
  statusCode = 200
): Response {
  return Response.json(
    { code: statusCode, status: 'success', message, data },
    { status: statusCode }
  );
}

export function listResponse<T>(
  data: T[],
  meta: PaginationMeta,
  message: string
): Response {
  return Response.json(
    { code: 200, status: 'success', message, data, meta },
    { status: 200 }
  );
}

export function errorResponse(
  statusCode: number,
  message: string,
  data: ApiError['data'] = null
): Response {
  return Response.json(
    { code: statusCode, status: 'error', message, data },
    { status: statusCode }
  );
}
