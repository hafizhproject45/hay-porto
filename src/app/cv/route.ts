import { renderCv } from '@/features/cv/server';
import { errorResponse } from '@/shared/api/response';
import { getDictionary } from '@/shared/i18n/get-dictionary';
import { LOCALE_COOKIE, parseLocale } from '@/shared/i18n/locale';
import type { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  const locale = parseLocale(request.cookies.get(LOCALE_COOKIE)?.value);

  try {
    const { pdf, fileName } = await renderCv(locale);
    return new Response(new Uint8Array(pdf), {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${fileName}"`,
        'Cache-Control': 'private, no-store',
      },
    });
  } catch (error) {
    console.error('Gagal membuat CV', error);
    return errorResponse(500, getDictionary(locale).cv.error);
  }
}
