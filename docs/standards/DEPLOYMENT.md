# Deployment (Vercel Hobby + Supabase Free)

Target biaya: **Rp0**. Semua batas di bawah adalah batas paket gratis; melewatinya berarti harus upgrade.

## Peta environment

| Branch        | Vercel                                               | URL                                | Supabase            | Secret / env                    |
| ------------- | ---------------------------------------------------- | ---------------------------------- | ------------------- | ------------------------------- |
| `production`  | Production deployment                                | `https://hay-porto.vercel.app`     | `prod-porto`        | Vercel env scope **Production** |
| `development` | Preview deployment (domain tetap per branch)         | `https://dev-hay-porto.vercel.app` | `dev-porto`         | Vercel env scope **Preview**    |
| branch lain   | tidak deploy (`vercel.json` `git.deploymentEnabled`) | —                                  | lokal → `dev-porto` | `.env.local`                    |

- Vercel project: akun pribadi `hafizhproject45`, project `hay-porto`. Production Branch = `production`, diatur di Project Settings → **Environments → Production → Branch Tracking** (tidak bisa diubah lewat API di Hobby).
- Domain `*.vercel.app` ditambahkan di Project Settings → **Domains**; `dev-hay-porto.vercel.app` diikat ke branch `development`. Nama bebas `*.vercel.app` bisa sudah dipakai akun lain (mis. `hay.vercel.app` sudah dipakai pihak lain).
- **Vercel Authentication (deployment protection) sengaja dimatikan** agar Preview dapat dibuka publik tanpa login Vercel. Konsekuensinya setiap deployment Preview terbuka untuk siapa saja yang tahu URL-nya: jangan menaruh data rahasia di halaman yang belum dilindungi aplikasi.
- Repo `hafizhproject45/hay-porto` **public** di akun pribadi. Karena public, **jangan pernah commit secret**.
- Vercel Hobby hanya untuk penggunaan non-komersial.

## Supabase

| Project      | Ref                    | Region      | Host pooler                           |
| ------------ | ---------------------- | ----------- | ------------------------------------- |
| `dev-porto`  | `slbgjepsjmcvuhbswyxm` | `eu-west-1` | `aws-0-eu-west-1.pooler.supabase.com` |
| `prod-porto` | `ssuvwtqgszudlonumqgq` | `eu-west-1` | `aws-1-eu-west-1.pooler.supabase.com` |

Region tidak bisa diubah setelah project dibuat. Prefix host pooler (`aws-0` atau `aws-1`) berbeda per project, seperti tabel di atas; host yang salah menghasilkan error `tenant/user ... not found`. Ambil string koneksi dari dashboard → **Connect**, jangan menebak host.

## Environment variable

| Variabel                                                  | Vercel Production                     | Vercel Preview  | GitHub                                                          |
| --------------------------------------------------------- | ------------------------------------- | --------------- | --------------------------------------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`                                | prod-porto                            | dev-porto       | —                                                               |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY`                           | prod-porto                            | dev-porto       | —                                                               |
| `DATABASE_URL` (pooler transaction, 6543)                 | prod-porto                            | dev-porto       | —                                                               |
| `DIRECT_URL` (pooler session, 5432)                       | **tidak diisi** (build tidak migrate) | **tidak diisi** | Environment secret `DIRECT_URL` di `development` & `production` |
| `SUPABASE_DEV_DATABASE_URL`, `SUPABASE_PROD_DATABASE_URL` | —                                     | —               | Repository secret (keep-alive)                                  |

URI database harus berupa satu baris `postgresql://postgres.<ref>:<password>@aws-0-<region>.pooler.supabase.com:<port>/postgres`, tanpa kutip dan tanpa spasi; karakter khusus di password di-URL-encode (`@` → `%40`). Nilai yang salah bentuk membuat `prisma migrate` gagal dengan `P1013` dan keep-alive jatuh ke socket lokal.

`DIRECT_URL` memakai Supavisor **session mode** (host pooler, port 5432), bukan `db.<ref>.supabase.co`, karena direct connection Supabase Free hanya IPv6 dan runner GitHub Actions tidak mendukung IPv6.

## Build

Vercel menjalankan `npm run build` → `prebuild` (`prisma generate`) → `next build`. Build tidak menyentuh database.

## Migrasi database

1. Developer membuat migrasi di lokal terhadap `dev-porto`: `npm run db:migrate -- --name <nama>`; commit `prisma/migrations/**`.
2. Setelah PR merge ke `development`: GitHub → Actions → **DB migrate** → Run workflow → `development`.
3. Rilis: sebelum merge PR `development → production`, jalankan **DB migrate** → `production`. Workflow meng-checkout branch sesuai environment.
4. Migrasi harus kompatibel mundur (expand → deploy kode → contract) karena ada jeda antara migrasi dan deploy kode.
5. Perubahan destruktif: siapkan `down.sql` dan backup manual dulu (Free **tanpa backup otomatis**): `pg_dump "$DIRECT_URL" -Fc -f backup-<tanggal>.dump` di mesin maintainer, file jangan di-commit.

## Keep-alive

Project Supabase Free di-pause setelah 1 minggu tidak aktif. Workflow **Supabase keep-alive** menjalankan `select 1` ke `dev-porto` dan `prod-porto` setiap Senin & Kamis 08:00 WIB.

- Workflow terjadwal hanya berjalan dari default branch (`development`).
- GitHub menonaktifkan workflow terjadwal di repo public setelah 60 hari tanpa aktivitas repo; aktifkan lagi dari tab Actions.
- Bila tetap ter-pause: Supabase dashboard → project → **Restore**.

## Batas paket gratis

| Layanan        | Batas utama                                                                                             |
| -------------- | ------------------------------------------------------------------------------------------------------- |
| Supabase Free  | DB 500 MB, storage 1 GB, egress 5 GB, 50.000 MAU, 2 project aktif, tanpa backup, pause setelah 1 minggu |
| Vercel Hobby   | non-komersial, tanpa kolaborasi repo private, kuota bandwidth/function sesuai halaman pricing Vercel    |
| GitHub Actions | gratis tanpa batas menit untuk repo public                                                              |

## Rollback

- Kode: Vercel → Deployments → pilih deployment production sebelumnya → **Promote to Production** (atau revert commit di `production`).
- Database: jalankan `down.sql` migrasi terkait (lihat `backend/RULES.md`) setelah backup.
