# Stack Frontend

| Tech            | Versi                                     | Catatan                                                                      |
| --------------- | ----------------------------------------- | ---------------------------------------------------------------------------- |
| Next.js         | 16.5.3                                    | App Router, `cacheComponents`, `partialPrefetching` (lihat `next.config.ts`) |
| React           | 19.3.1                                    | Server Component default                                                     |
| TypeScript      | ^5                                        | `strict: true`, `moduleResolution: bundler`                                  |
| Node            | 22 (CI, `.nvmrc`), `>=20.9.0` (`engines`) |                                                                              |
| Package manager | npm                                       | `package-lock.json` wajib ikut commit                                        |

Baca dokumen versi terpasang di `node_modules/next/dist/docs/` sebelum memakai API Next.js; versi 16 berbeda dari pengetahuan umum (mis. `src/proxy.ts` menggantikan `middleware.ts`).

## Styling

- Tailwind CSS v4 (`@import 'tailwindcss'`, tanpa `tailwind.config.js`), tanpa DaisyUI.
- Token visual (warna, tipografi, radius, breakpoint) belum ada: diisi dari `DESIGN.md` saat dibuat. Sampai itu ada, semua UI berstatus _draft without direction_ dan memakai font sistem.
- `cn()` dari `@/shared/lib/cn` untuk menggabungkan class.
- Library ikon dipilih saat ikon pertama dibutuhkan.

## Form & validasi

- Zod 4 untuk schema (`schemas.ts` per fitur), dipakai bersama di client dan server.
- Form sederhana: `<form action={serverAction}>` + `useActionState`.
- Form kompleks (field dinamis, validasi live, multi-step): React Hook Form + `@hookform/resolvers/zod`. Install saat form kompleks pertama dibuat.

## Data

- Read: Server Component memanggil fungsi dari `queries.ts` / `@/features/<fitur>/server`.
- Mutasi: Server Action di `actions.ts`.
- Tidak memakai Axios, SWR, atau service class HTTP untuk data internal.

## Kualitas kode

- ESLint 9 (`eslint-config-next` core-web-vitals + typescript) + aturan batas import.
- Prettier 3 (`.prettierrc`, single quote, `prettier-plugin-tailwindcss`).
- Vitest 4 + Testing Library + jsdom.
- Husky 9 + lint-staged.
- Alias `@/*` → `./src/*`.
