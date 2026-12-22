# PORTO — panduan agent

Situs portofolio pribadi (Hafizh Athallah Yovanka), monolith Next.js 16 (App Router) + Prisma 7 + Supabase, deploy di Vercel, package manager npm. **Bukan Laravel.**

## Next.js versi ini berbeda

Baca dokumen versi terpasang di `node_modules/next/dist/docs/` sebelum menulis kode Next.js (mis. `src/proxy.ts` menggantikan `middleware.ts`). Perhatikan pesan deprecation.

## Standard proyek

- Workflow git & quality gate: `docs/standards/WORKFLOW.md`.
- Deploy (Vercel + Supabase, migrasi, keep-alive): `docs/standards/DEPLOYMENT.md`.
- Frontend (UI, struktur folder, form, styling): `docs/standards/frontend/`.
- Backend (Prisma, Supabase, migrasi, Server Action, API route): `docs/standards/backend/`.

## Desain

- Arah visual berasal dari `DESIGN.md` di root repo. Bila belum ada, semua UI berstatus _draft without direction_ (antislop R-37): minimal, tanpa token buatan sendiri.
- Skill `antislop` dipakai sebagai filter saat membuat atau mengubah UI, copy, dan komentar kode; jalankan Delivery Gate sebelum menyerahkan UI.
- Skill `impeccable` untuk `critique`/`audit`/`polish` setelah draf ada. Jangan jalankan bersamaan dengan antislop mode _during_ pada langkah yang sama.

## Perintah

```sh
npm ci
npm run dev
npm run check   # format:check, lint:ci, typecheck, test:ci, build
```

## Larangan

- Jangan commit `.env*` (kecuali `.env.example`) atau `src/generated/`.
- Jangan migrasi/reset database Supabase bersama tanpa persetujuan.
- Jangan melewati Husky (`--no-verify`).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
