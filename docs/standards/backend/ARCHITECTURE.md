# Arsitektur Backend

## Alur

- **Read**: Server Component → `features/<x>/queries.ts` (`import 'server-only'`) → Prisma.
- **Mutasi dari UI**: form → `features/<x>/actions.ts` (`'use server'`) → validasi Zod → cek sesi → Prisma → `revalidatePath`/`revalidateTag` → `ActionResult`.
- **API route** (hanya bila dibutuhkan pihak luar, webhook, atau client non-React): `src/app/api/**/route.ts` → panggil fungsi fitur → envelope dari `@/shared/api/response`.

## Batas

- Satu Prisma client: `@/shared/db/prisma`. Jangan `new PrismaClient()` di tempat lain.
- `schemas.ts` murni (Zod saja) agar aman diimpor client.
- Route Handler/Server Action tidak membocorkan error Prisma, SQL, stack trace, atau detail koneksi.
- Helper generik di `src/shared/**` tanpa aturan bisnis satu fitur. Ekstrak abstraksi saat ada ≥ 2 pemakai nyata.
- Pagination: buat `src/shared/api/pagination.ts` (parser `page`/`limit` + batas maksimum) saat endpoint list pertama dibuat, beserta unit test.

## Otorisasi (wajib di setiap query/mutasi)

1. Ambil user dari Supabase **server** client dengan `auth.getUser()` (memvalidasi token ke Supabase; jangan percaya `getSession()` di server).
2. Tidak ada user → `redirect('/login')` (halaman), `actionFail(...)` (Server Action), atau `errorResponse(401, ...)` (API).
3. Filter kepemilikan eksplisit di `where` Prisma (mis. `ownerId: user.id`) bersama `deletedAt: null`.

```ts
// src/features/submissions/queries.ts
import 'server-only';
import { redirect } from 'next/navigation';
import { prisma } from '@/shared/db/prisma';
import { createClient } from '@/shared/supabase/server';

export async function listMySubmissions() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  return prisma.submission.findMany({
    where: { ownerId: user.id, deletedAt: null },
    orderBy: { createdAt: 'desc' },
  });
}
```

`src/proxy.ts` hanya me-refresh cookie sesi; bukan pengganti cek di atas.
