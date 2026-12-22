# Aturan Database, API, dan Server Action

## Penamaan Prisma

- Field Prisma `camelCase`; setiap kolom fisik `snake_case` dengan `@map("...")` (termasuk id, FK, timestamp).
- Setiap model dipetakan ke tabel `snake_case` jamak dengan `@@map("...")`.
- Timestamp: `@db.Timestamptz(6)`.

```prisma
model Submission {
  id        String    @id @default(uuid()) @map("id") @db.Uuid
  ownerId   String    @map("owner_id") @db.Uuid // = auth.users.id
  title     String    @map("title") @db.VarChar(255)
  createdAt DateTime  @default(now()) @map("created_at") @db.Timestamptz(6)
  updatedAt DateTime  @updatedAt @map("updated_at") @db.Timestamptz(6)
  deletedAt DateTime? @map("deleted_at") @db.Timestamptz(6)

  @@index([ownerId, createdAt(sort: Desc)], map: "submissions_owner_created_idx") // listMySubmissions
  @@map("submissions")
}
```

## Soft delete

- Setiap tabel domain punya `deleted_at` nullable tanpa default. `NULL` = aktif.
- Hapus = `updateMany({ where: { id, ownerId, deletedAt: null }, data: { deletedAt: new Date() } })`; `count === 0` → not found (404 / `actionFail`). Hard delete butuh persetujuan eksplisit.
- Semua query list/detail/count/cek duplikat menyertakan `deletedAt: null`, termasuk lewat relasi.
- Unique kolom bisnis = partial unique index: `@@unique([code], map: "<tabel>_code_active_key", where: raw("deleted_at IS NULL"))`. Tangkap Prisma `P2002` → 409 / `actionFail`.
- FK `onDelete: Restrict`; menghapus baris yang masih dirujuk baris aktif ditolak (409). Jangan cascade.
- Pengecualian (log append-only, pivot) dinyatakan dan disetujui saat review schema.

## Index

- Index untuk FK dan untuk query nyata (filter + sort + pagination), urutan kolom mengikuti query. Tulis query yang dilayani di komentar schema/migrasi. Tanpa index spekulatif.

## Migrasi (Prisma Migrate → Supabase)

- `prisma/schema.prisma` dan `prisma/migrations/**/migration.sql` selalu sejalan dan di-commit bersama.
- Buat migrasi: `npm run db:migrate -- --name <nama_snake_case>` ke database **development**; review SQL sebelum commit.
- **RLS wajib**: setiap migrasi yang membuat tabel bisnis menambahkan di `migration.sql`:
  ```sql
  ALTER TABLE "submissions" ENABLE ROW LEVEL SECURITY;
  -- Tanpa policy: memblokir akses anon/authenticated lewat Supabase Data API.
  -- Prisma memakai role postgres (owner) sehingga tidak terdampak.
  ```
- Perubahan destruktif (drop/rename kolom/tabel/enum, backfill) wajib `down.sql` di folder migrasi: SQL pemulihan yang direview, `RAISE EXCEPTION` bila data tak bisa dipetakan balik, dan menghapus baris migrasi dari `_prisma_migrations` di transaksi yang sama. Buktikan up → down → up di database sekali pakai.
- Jangan `migrate reset`/`db push` ke database bersama/production.
- Supabase CLI tidak dipakai untuk tabel bisnis. Policy Storage/Auth bila dibutuhkan diputuskan per kasus.

## Envelope API route (`@/shared/api/response`)

Sukses (single/mutasi): `{ "code": 200, "status": "success", "message": "...", "data": { } }`

Sukses (list): tambah `meta` sebagai sibling `data`:
`{ "code": 200, "status": "success", "message": "...", "data": [ ], "meta": { "page": 1, "limit": 10, "total_pages": 1, "total_results": 1 } }`

Error: `{ "code": 404, "status": "error", "message": "...", "data": null }`

- `code` = HTTP status; jangan 200 untuk kegagalan.
- List menerima `page` & `limit` tervalidasi; `total_pages = 0` bila kosong; data dan total memakai filter yang sama.
- Error validasi boleh di `data` sebagai `{ field: pesan }`.

## Server Action (`@/shared/lib/action-result`)

```ts
'use server';

import { revalidatePath } from 'next/cache';
import { prisma } from '@/shared/db/prisma';
import {
  actionFail,
  actionFromZodError,
  actionOk,
  type ActionResult,
} from '@/shared/lib/action-result';
import { createClient } from '@/shared/supabase/server';
import { submissionSchema } from './schemas';

export async function createSubmission(
  _prev: ActionResult<{ id: string }> | null,
  formData: FormData
): Promise<ActionResult<{ id: string }>> {
  const parsed = submissionSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return actionFromZodError(parsed.error);

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return actionFail('Sesi berakhir. Silakan masuk kembali.');

  const row = await prisma.submission.create({
    data: { ...parsed.data, ownerId: user.id },
    select: { id: true },
  });
  revalidatePath('/submissions');
  return actionOk(row, 'Pengajuan tersimpan.');
}
```

## Checklist perubahan schema/API

- [ ] `@map`/`@@map` snake_case di semua field/model.
- [ ] `deleted_at` + soft delete + `deletedAt: null` di semua query + partial unique.
- [ ] FK `Restrict`, index dengan alasan query.
- [ ] `ENABLE ROW LEVEL SECURITY` untuk tabel baru.
- [ ] `down.sql` untuk perubahan destruktif, teruji di DB sekali pakai.
- [ ] Setiap query/mutasi: `auth.getUser()` + filter kepemilikan.
- [ ] Envelope / `ActionResult` sesuai dokumen ini, dengan tes.
- [ ] Tidak ada secret, dump DB, atau `src/generated/` di diff.
