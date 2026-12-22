# PORTO

Situs portofolio pribadi Hafizh Athallah Yovanka. Fondasi repo sudah siap; fitur dan desain belum dibuat.

## Stack

- Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4
- Prisma 7 dan Supabase (PostgreSQL, Auth)
- Vitest, ESLint, Prettier, Husky
- Deploy: Vercel Hobby dan Supabase Free

## Jalan lokal

```sh
nvm use            # Node 22
npm ci
cp .env.example .env.local   # isi nilai Supabase dev-porto
npm run dev
```

Sebelum membuka PR:

```sh
npm run check      # format:check, lint:ci, typecheck, test:ci, build
```

## Dokumentasi

- Panduan agent: `AGENTS.md`
- Workflow git dan quality gate: `docs/standards/WORKFLOW.md`
- Deploy: `docs/standards/DEPLOYMENT.md`
- Frontend: `docs/standards/frontend/`
- Backend: `docs/standards/backend/`
