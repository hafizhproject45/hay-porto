# Stack Backend

- Next.js 16 Route Handlers (`src/app/api/**/route.ts`) dan Server Actions.
- PostgreSQL di Supabase.
- Prisma 7: generator `prisma-client`, output `src/generated/prisma`, `previewFeatures = ["partialIndexes"]`, config CLI di `prisma.config.ts`, runtime lewat `@prisma/adapter-pg`.
- Supabase (`@supabase/ssr`, `@supabase/supabase-js`): **Auth, Storage, Realtime**. Tabel bisnis tidak diakses lewat Supabase client/Data API.

## Pembagian tanggung jawab

| Kebutuhan                   | Pakai                                      |
| --------------------------- | ------------------------------------------ |
| Query/mutasi tabel bisnis   | Prisma (`@/shared/db/prisma`)              |
| Login, sesi, identitas user | Supabase Auth (`@/shared/supabase/server`) |
| File/gambar                 | Supabase Storage                           |
| Update realtime             | Supabase Realtime                          |
| Migrasi schema              | Prisma Migrate                             |

## Environment

| Variabel                        | Dipakai oleh           | Nilai                                             |
| ------------------------------- | ---------------------- | ------------------------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`      | Supabase client/server | URL project                                       |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase client/server | anon/publishable key                              |
| `DATABASE_URL`                  | Prisma runtime         | Supavisor pooler mode **transaction** (port 6543) |
| `DIRECT_URL`                    | Prisma CLI (migrate)   | koneksi langsung / session (port 5432)            |

- Lokal: `.env` (dibaca Next.js dan `prisma.config.ts`; di-gitignore, jangan di-commit). `.env.local` hanya untuk token yang dibuat `vercel link`. Vercel: Project Settings → Environment Variables.
- `service_role` key tidak pernah di `NEXT_PUBLIC_*` atau dikirim ke browser.

## Script

| Script                                  | Fungsi                                                                 |
| --------------------------------------- | ---------------------------------------------------------------------- |
| `npm run db:migrate`                    | `prisma migrate dev` — buat & terapkan migrasi di database development |
| `npm run db:deploy`                     | `prisma migrate deploy` — terapkan migrasi yang sudah di-commit        |
| `npm run db:validate`                   | `prisma validate`                                                      |
| `prebuild` / `pretypecheck` / `pretest` | `prisma generate` otomatis                                             |

Jangan menambah dependency/framework baru tanpa alasan dan review.
