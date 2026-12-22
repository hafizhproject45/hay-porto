# Aturan Kode Frontend

## Umum

- TypeScript strict; hindari `any` (pakai `unknown` + type guard); tanpa `@ts-ignore`.
- Server Component default; `'use client'` hanya bila butuh state, effect, event handler, atau browser API. Letakkan `'use client'` serendah mungkin di pohon komponen.
- Named export untuk komponen; default export hanya untuk `page.tsx`/`layout.tsx` dan file konvensi Next.
- Gabungkan class dengan `cn()`; jangan template literal untuk class Tailwind kondisional.
- Jangan naik lebih dari 2 level dengan import relatif; pakai `@/`.

## Urutan import

1. React / Next.js
2. Library eksternal
3. `@/features/**`
4. `@/shared/ui/**`
5. `@/shared/**` lainnya (lib, api, db, supabase)
6. Import relatif
7. `import type` di akhir grup masing-masing

## Styling

- Utility Tailwind. Tanpa DaisyUI dan tanpa CSS Modules.
- Warna hanya dari token tema di `src/app/globals.css` (diisi dari `DESIGN.md`); jangan hex langsung di className.
- Nilai visual yang berulang didefinisikan sebagai token di `src/app/globals.css`, lalu dipakai lewat komponen `src/shared/ui`.
- Sebelum `DESIGN.md` ada, UI hanya boleh minimal dan berlabel _draft without direction_.

## Komponen shared (`src/shared/ui`)

- Hanya presentasi dan interaksi generik; tanpa fetch, Prisma, Supabase, atau envelope API.
- Props bertipe, perilaku aksesibel (label, `aria-*`, fokus keyboard), dan state loading/kosong/error yang jelas.
- Kustomisasi className memakai sub-object bila komponen punya beberapa elemen:
  ```ts
  interface Props {
    className?: { wrapper?: string; label?: string; input?: string };
  }
  ```
- Jangan membuat abstraksi untuk kasus hipotetis; minimal dua pemakai nyata.

## Form

- Schema Zod di `features/<x>/schemas.ts`, diekspor beserta tipe `z.infer`.
- Server Action selalu memvalidasi ulang dengan schema yang sama (`safeParse`); validasi client bukan batas keamanan.
- Server Action mengembalikan `ActionResult` (`@/shared/lib/action-result`); tampilkan `fieldErrors` per field dan `message` sebagai toast/alert.

```tsx
'use client';

import { useActionState } from 'react';
import { createSubmission } from '@/features/submissions';

export function SubmissionForm() {
  const [state, formAction, pending] = useActionState(createSubmission, null);
  return (
    <form action={formAction}>
      <input name='title' />
      {state && !state.ok && state.fieldErrors?.title && (
        <p>{state.fieldErrors.title[0]}</p>
      )}
      <button disabled={pending}>Simpan</button>
    </form>
  );
}
```

## Tes

- Uji perilaku yang terlihat user (Testing Library: `getByRole`, `getByLabelText`), bukan detail implementasi.
- Helper murni di `src/shared/**` wajib punya unit test (masuk gate coverage).
