# Workflow Git, Task, dan Quality Gate

## Branch

```
feat/<deskripsi-singkat>      # fitur baru
fix/<deskripsi-singkat>       # perbaikan bug
chore/<deskripsi-singkat>     # tooling, config, dependency
refactor/<deskripsi-singkat>  # restrukturisasi tanpa ubah perilaku
docs/<deskripsi-singkat>      # dokumentasi
```

Cabang dari `development` terbaru (default branch). Satu branch = satu topik.

| Branch        | Peran                     | Deploy Vercel                                        | Database            |
| ------------- | ------------------------- | ---------------------------------------------------- | ------------------- |
| `development` | integrasi, default branch | Preview (URL tetap `…-git-development-….vercel.app`) | `dev-porto`         |
| `production`  | rilis                     | Production                                           | `prod-porto`        |
| `feat/*` dll. | kerja harian              | tidak deploy                                         | lokal → `dev-porto` |

## Commit

```
type(scope): deskripsi singkat dalam bahasa Indonesia atau Inggris, huruf kecil

type : feat, fix, chore, refactor, docs, test, style, ci
scope: nama fitur (mis. submissions, auth) atau area: ui, db, supabase, api, tooling, deps, design
```

Contoh: `feat(submissions): tambah form pengajuan baru`.

- Commit kecil dan sering; satu commit = satu perubahan yang bisa direview.
- Reformat massal dipisah ke commit `style: ...` dan SHA-nya ditambahkan ke `.git-blame-ignore-revs`.
- Stage path eksplisit (`git add <path>`); jangan `git commit -a`.
- Jangan `--no-verify` untuk menyembunyikan kegagalan hook.

## Pull Request

- PR fitur → `development`. Rilis = PR `development → production` setelah dicek di deployment development.
- Merge hanya bila CI hijau.
- Perubahan schema: jalankan workflow **DB migrate** ke environment yang sesuai sebelum/bersamaan merge (lihat `docs/standards/DEPLOYMENT.md`).
- Judul PR mengikuti format commit.
- Strategi merge: **merge commit** (squash dan rebase dinonaktifkan di pengaturan repo). Riwayat commit PR dipertahankan, dan PR rilis `development → production` memakai merge commit agar kedua branch berbagi riwayat yang sama. Pastikan tiap commit di PR sudah mengikuti format commit.
- Body: ringkasan perubahan, cara verifikasi, screenshot untuk perubahan UI.

## Quality gate (lokal = CI)

Pre-commit (Husky): `lint-staged` (eslint --fix + prettier --write untuk file staged) lalu `npm run typecheck`.

Sebelum membuka/memperbarui PR jalankan:

```sh
npm run check        # format:check → lint:ci → typecheck → test:ci → build
git diff --check
```

CI GitHub Actions (`.github/workflows/ci.yml`) menjalankan langkah yang sama pada PR dan push ke `development`/`production`.

- ESLint dan Prettier adalah cek terpisah; lolos satu tidak membuktikan yang lain.
- Threshold coverage di `vitest.config.ts` hanya boleh naik.

## Test-first

Untuk perilaku baru dan bug: RED → GREEN → REFACTOR per slice. Tulis tes, jalankan sampai gagal karena perilaku belum ada, implementasi minimum, jalankan sampai lulus, lalu rapikan.

## Database

- Jangan menjalankan `prisma migrate reset`, `db push`, atau migrasi ke database Supabase bersama/production tanpa persetujuan eksplisit dan backup.
- Detail di `docs/standards/backend/RULES.md`.
