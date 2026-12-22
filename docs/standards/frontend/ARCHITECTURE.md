# Arsitektur & Struktur Folder

Hibrida **Feature-Based** + **Atomic Design ringan** untuk monolith Next.js App Router dengan Prisma dan Supabase.

```
src/
├── app/                       # HANYA routing: page, layout, loading, error, not-found, api/**/route.ts
├── proxy.ts                   # refresh sesi Supabase
├── features/
│   └── <fitur>/               # kebab-case, mis. submissions
│       ├── actions.ts         # 'use server' — mutasi
│       ├── queries.ts         # import 'server-only' — read via Prisma
│       ├── schemas.ts         # Zod murni, tanpa import DB/Supabase
│       ├── types.ts
│       ├── components/        # UI khusus fitur (PascalCase.tsx)
│       ├── index.ts           # entry publik client-safe
│       └── server.ts          # entry publik server-only
├── shared/
│   ├── ui/                    # dibuat saat ada komponen dipakai minimal 2 fitur
│   ├── db/prisma.ts           # singleton Prisma (server-only)
│   ├── supabase/              # env.ts, client.ts, server.ts, middleware.ts
│   ├── api/                   # envelope API route
│   └── lib/                   # utilitas murni (cn, action-result)
└── generated/prisma/          # hasil prisma generate (gitignored, jangan diedit)
```

## Aturan

1. `src/app/` tipis: page/layout hanya merangkai komponen dan memanggil fungsi dari `features/`. Tidak ada query Prisma atau logika bisnis di `src/app/`.
2. Buat file/subfolder di fitur hanya saat dibutuhkan; jangan membuat struktur kosong.
3. Tidak ada `templates/` atau `pages/` di `shared/ui` — perannya diganti `layout.tsx` dan `page.tsx`.
4. Komponen UI fitur dipindah ke `shared/ui/` hanya bila dipakai minimal **2 fitur**.

## Entry point publik fitur

| File        | Isi                                                                     | Boleh diimpor dari                             |
| ----------- | ----------------------------------------------------------------------- | ---------------------------------------------- |
| `index.ts`  | components, schemas, types, actions (Server Action aman diimpor client) | mana saja                                      |
| `server.ts` | `import 'server-only'` + re-export queries                              | Server Component, Server Action, Route Handler |

`index.ts` **tidak boleh** me-re-export `queries.ts`: client component yang mengimpor index akan gagal build karena `server-only`.

```ts
// contoh: src/features/<fitur>/server.ts
import 'server-only';
export { listMySubmissions, getMySubmission } from './queries';
```

## Arah import (ditegakkan ESLint `no-restricted-imports`)

| Dari            | Boleh ke                                                                         | Dilarang                                                                                          |
| --------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `app/`          | `@/features/<x>`, `@/features/<x>/server`, `@/shared/**`                         | deep import fitur (`@/features/<x>/components/...`)                                               |
| `features/<x>/` | file sendiri (relatif), `@/features/<y>`, `@/features/<y>/server`, `@/shared/**` | deep import fitur lain                                                                            |
| `shared/**`     | `@/shared/**`                                                                    | `@/features/**`                                                                                   |
| `shared/ui/**`  | `@/shared/lib/**`, `@/shared/ui/**`                                              | `@/features/**`, `@/shared/db`, `@/shared/supabase`, `@prisma/*`, `@supabase/*`, `@/generated/**` |

## Penamaan

| Jenis        | Format                              | Contoh                      |
| ------------ | ----------------------------------- | --------------------------- |
| Folder fitur | kebab-case                          | `features/budget-requests/` |
| Komponen     | PascalCase.tsx                      | `SubmissionForm.tsx`        |
| Hook         | `useNama.ts`                        | `useDebounce.ts`            |
| Utilitas     | camelCase/kebab-case `.ts`          | `cn.ts`, `action-result.ts` |
| Tes          | `<nama>.test.ts(x)` di samping file | `cn.test.ts`                |
