---
version: alpha
name: Hay Porto
description: Portofolio engineer yang tenang dan teliti, dengan satu momen berani di hero dan cahaya biru-ungu yang hidup di latar.
colors:
  # Brand: boleh ditimpa dari CMS (lihat "Warna dari CMS").
  primary: '#7B3FF2'
  primary-ink: '#6A2EE0'
  primary-soft: '#B497FF'
  glow-violet: '#7A44E0'
  glow-violet-deep: '#4B2A8F'
  glow-blue: '#3B82F6'
  glow-blue-deep: '#2559D9'
  # Netral light: terkunci, tidak bisa diubah dari CMS.
  background: '#F6F5FA'
  surface: '#FFFFFF'
  ink: '#15131C'
  muted: '#585566'
  line: '#DCD9E6'
  # Netral dark: terkunci, tidak bisa diubah dari CMS.
  background-dark: '#0F1014'
  surface-dark: '#18191F'
  ink-dark: '#F1F0F5'
  muted-dark: '#A6A4B5'
  line-dark: '#2A2B33'
  on-primary: '#FFFFFF'
typography:
  display:
    fontFamily: Fraunces
    fontSize: 5.5rem
    fontWeight: 600
    lineHeight: 0.95
    letterSpacing: '-0.03em'
    fontVariation: "'opsz' 144, 'SOFT' 50"
  h1:
    fontFamily: Fraunces
    fontSize: 3.5rem
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: '-0.02em'
    fontVariation: "'opsz' 96, 'SOFT' 50"
  h2:
    fontFamily: Fraunces
    fontSize: 2.25rem
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: '-0.015em'
    fontVariation: "'opsz' 48, 'SOFT' 30"
  h3:
    fontFamily: Hanken Grotesk
    fontSize: 1.375rem
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: '-0.01em'
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 1.25rem
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.65
  body-sm:
    fontFamily: Hanken Grotesk
    fontSize: 0.9375rem
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: Hanken Grotesk
    fontSize: 0.9375rem
    fontWeight: 500
    lineHeight: 1.2
  meta:
    fontFamily: IBM Plex Mono
    fontSize: 0.8125rem
    fontWeight: 400
    lineHeight: 1.4
rounded:
  sm: 10px
  md: 12px
  lg: 16px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  2xl: 64px
  3xl: 104px
  4xl: 168px
components:
  button-primary:
    backgroundColor: '{colors.primary}'
    textColor: '{colors.on-primary}'
    typography: '{typography.label}'
    rounded: '{rounded.sm}'
    padding: 14px 22px
    height: 48px
  button-primary-hover:
    backgroundColor: '{colors.primary-ink}'
    textColor: '{colors.on-primary}'
  button-primary-dark:
    backgroundColor: '{colors.primary-soft}'
    textColor: '{colors.background-dark}'
    typography: '{typography.label}'
    rounded: '{rounded.sm}'
    padding: 14px 22px
    height: 48px
  button-secondary:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.ink}'
    typography: '{typography.label}'
    rounded: '{rounded.sm}'
    padding: 14px 22px
    height: 48px
  button-secondary-dark:
    backgroundColor: '{colors.surface-dark}'
    textColor: '{colors.ink-dark}'
    typography: '{typography.label}'
    rounded: '{rounded.sm}'
    padding: 14px 22px
    height: 48px
  link:
    backgroundColor: '{colors.background}'
    textColor: '{colors.primary-ink}'
    typography: '{typography.body-md}'
  link-dark:
    backgroundColor: '{colors.background-dark}'
    textColor: '{colors.primary-soft}'
    typography: '{typography.body-md}'
  page:
    backgroundColor: '{colors.background}'
    textColor: '{colors.ink}'
    typography: '{typography.body-md}'
  page-dark:
    backgroundColor: '{colors.background-dark}'
    textColor: '{colors.ink-dark}'
    typography: '{typography.body-md}'
  meta-text:
    backgroundColor: '{colors.background}'
    textColor: '{colors.muted}'
    typography: '{typography.meta}'
  meta-text-dark:
    backgroundColor: '{colors.background-dark}'
    textColor: '{colors.muted-dark}'
    typography: '{typography.meta}'
  project-row:
    backgroundColor: '{colors.background}'
    textColor: '{colors.ink}'
    typography: '{typography.h3}'
    padding: 24px 0
  project-row-hover:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.primary-ink}'
  project-row-dark:
    backgroundColor: '{colors.background-dark}'
    textColor: '{colors.ink-dark}'
    typography: '{typography.h3}'
    padding: 24px 0
  project-row-dark-hover:
    backgroundColor: '{colors.surface-dark}'
    textColor: '{colors.primary-soft}'
  case-study-figure:
    backgroundColor: '{colors.surface}'
    rounded: '{rounded.lg}'
  case-study-figure-dark:
    backgroundColor: '{colors.surface-dark}'
    rounded: '{rounded.lg}'
  input:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.ink}'
    typography: '{typography.body-md}'
    rounded: '{rounded.sm}'
    padding: 12px 16px
    height: 48px
  input-dark:
    backgroundColor: '{colors.surface-dark}'
    textColor: '{colors.ink-dark}'
    typography: '{typography.body-md}'
    rounded: '{rounded.sm}'
    padding: 12px 16px
    height: 48px
  divider:
    backgroundColor: '{colors.line}'
    height: 1px
  divider-dark:
    backgroundColor: '{colors.line-dark}'
    height: 1px
  hero-glow:
    backgroundColor: '{colors.glow-violet}'
  hero-glow-deep:
    backgroundColor: '{colors.glow-violet-deep}'
  hero-glow-blue:
    backgroundColor: '{colors.glow-blue}'
  hero-glow-blue-deep:
    backgroundColor: '{colors.glow-blue-deep}'
---

## Overview

Portofolio Hafizh Athallah Yovanka, pengembang full stack dan backend. Pembacanya recruiter dan hiring manager tech, calon klien, serta sesama developer. Ketiganya perlu cepat menangkap dua hal: orang ini teliti, dan ada manusia di balik kodenya.

> Design Read: situs portofolio personal untuk recruiter, klien, dan developer, dengan bahasa visual editorial yang tenang di atas cahaya biru-ungu. Dial: ENERGY 2 / RHYTHM 2 / MOTION 3.

Tiga lapis karakter, dengan urutan prioritas yang tetap:

1. **Fondasi tenang dan teliti.** Grid rapi, banyak ruang kosong, hierarki jelas. Inilah yang membuat isi (proyek, riwayat kerja) mudah dipindai.
2. **Hangat lewat manusia.** Kehangatan datang dari foto diri dan nada copy yang personal, bukan dari dekorasi.
3. **Berani di satu momen.** Nama di hero ditulis dengan serif Fraunces ukuran display, di atas cahaya biru-ungu yang bergerak. Hanya ada satu momen seperti ini per halaman.

Motif identitas yang diulang: **cahaya biru-ungu di belakang subjek**. Di hero, cahaya itu menjadi halo di belakang foto. Di bagian lain, cahaya yang sama muncul lagi dengan dosis kecil, misalnya di belakang gambar case study atau di footer kontak.

Referensi visual: banner portofolio gelap dengan latar charcoal dan glow radial biru (kiri bawah) serta ungu (kanan dan atas tengah), foto grayscale hasil cutout, dan teks di sisi kiri. Referensi ini dipakai sebagai arah, bukan untuk disalin. Yang sengaja **tidak** diambil dari referensi: judul sans geometris (diganti serif), serta label mono UPPERCASE dengan tracking lebar.

## Colors

Palet terdiri dari dua warna brand (ungu dan biru) di atas netral. Ungu adalah aksen, satu-satunya warna untuk interaksi. Biru hanya muncul sebagai cahaya.

- **Primary (#7B3FF2):** violet elektrik. Dipakai untuk tombol utama dan momen penting. Teks putih di atasnya memiliki kontras 5.48:1.
- **Primary ink (#6A2EE0):** ungu yang sedikit lebih gelap, untuk link dan focus ring di light mode (6.29:1 di atas `background`). Juga dipakai untuk hover tombol utama.
- **Primary soft (#B497FF):** ungu terang untuk link, focus ring, dan tombol utama di dark mode (7.98:1 di atas `background-dark`).
- **Glow violet (#7A44E0 → #4B2A8F) dan glow blue (#3B82F6 → #2559D9):** hanya untuk cahaya latar. **Biru tidak boleh dipakai untuk teks**, karena kontrasnya di light mode hanya 3.39:1.
- **Netral light:** `background` #F6F5FA (putih dengan sedikit rona lilac agar senada dengan ungu), `surface` #FFFFFF, `ink` #15131C (16.96:1), `muted` #585566 (6.66:1), `line` #DCD9E6.
- **Netral dark:** `background-dark` #0F1014 (charcoal sesuai referensi), `surface-dark` #18191F, `ink-dark` #F1F0F5 (16.77:1), `muted-dark` #A6A4B5 (7.79:1), `line-dark` #2A2B33.

### Resep cahaya biru-ungu

Cahaya latar bukan gradient linear. Bentuknya beberapa gradient radial yang di-blur dan ditumpuk di atas netral, mengikuti referensi:

- Biru dari pojok kiri bawah, memudar ke tengah.
- Ungu dari tepi kanan (di belakang foto), plus kabut tipis di atas tengah.
- Area tengah tempat teks berada tetap netral. Teks tidak pernah melintasi bagian cahaya yang pekat (R-25).
- Lapisan grain halus (opasitas sekitar 4 sampai 6 persen). Tujuannya fungsional: mencegah color banding pada gradient besar.
- **Dark mode:** opasitas cahaya 35 sampai 55 persen di atas `background-dark`, seperti referensi.
- **Light mode:** hue yang sama dengan opasitas 12 sampai 20 persen di atas `background`. Hasilnya rona pastel, bukan blok warna.

### Warna dari CMS

Token di atas adalah nilai default. Yang boleh diubah lewat CMS hanya warna brand: `primary`, `primary-ink`, `primary-soft`, dan keempat stop glow. Netral dan teks dikunci supaya kontras tidak bisa rusak dari panel admin. Saat warna brand disimpan, CMS wajib memvalidasi kontras: `on-primary` di atas `primary` minimal 4.5:1, `primary-ink` di atas `background` minimal 4.5:1, dan `primary-soft` di atas `background-dark` minimal 4.5:1. Kalau validasi gagal, simpanan ditolak. Di runtime, warna dari CMS masuk sebagai CSS custom properties di `:root`, dan token ini menjadi fallback-nya.

### Override yang dicatat

- **R-01 (gradient biru ke ungu):** dipakai atas keputusan pemilik. Alasannya identitas, sesuai gambar referensi. Batasnya: cahaya hanya ada di latar, tidak pernah menjadi warna isi kartu, tombol, atau teks.

## Typography

- **Fraunces (judul, display, h1, h2):** serif variabel dengan axis `SOFT`. Bentuk hurufnya lembut, membawa kehangatan yang diminta, dan tetap serius untuk recruiter. Axis `opsz` dinaikkan di ukuran besar agar kontras goresannya tajam. Nama di hero memakai token `display`, dan inilah momen beraninya.
- **Hanken Grotesk (isi, h3, label, tombol):** grotesk yang netral dan mudah dibaca dalam paragraf panjang. Tidak memakai Inter/Geist agar tidak terlihat seperti template.
- **IBM Plex Mono (meta):** hanya untuk data kecil seperti tanggal, tahun, stack, dan versi. Selalu huruf biasa (bukan UPPERCASE) tanpa tracking lebar. Mono tidak dipakai untuk nav, judul, maupun label section.
- Ketiganya dimuat lewat `next/font/google` dengan subset `latin` dan `latin-ext`, dan mendukung bahasa Indonesia maupun Inggris.
- **Skala responsif:** `display` 5.5rem di desktop, turun ke sekitar 3rem di 360px (pakai `clamp()`). `h1` turun ke sekitar 2.25rem. Isi tidak pernah di bawah 1rem di mobile.
- **Panjang baris:** paragraf maksimal 68ch.
- **Dua bahasa:** copy bahasa Indonesia biasanya 15 sampai 30 persen lebih panjang dari bahasa Inggris. Judul dan tombol harus diuji di kedua bahasa, dan tidak boleh ada lebar tetap yang hanya pas untuk satu bahasa.

## Layout

- **Grid:** 12 kolom di desktop (max-width konten 1240px, gutter 24px), 6 kolom di tablet, 4 kolom di mobile. Margin samping 24px di mobile, 40px di tablet, 64px di desktop.
- **Hero:** teks di kolom 1 sampai 6, foto close-up grayscale di kolom 7 sampai 12. Foto boleh bleed ke tepi kanan dan atas, seperti referensi. Di mobile, foto ditaruh di atas nama dan dipotong setinggi sekitar 55 persen layar.
- **Indeks proyek:** daftar baris, bukan kartu. Tiap baris berisi judul (h3), tahun dan stack (meta), serta peran. Baris dipisahkan `divider`. Saat hover dan focus, baris bergeser ke `surface` dan judul berubah ungu. Klik membuka case study.
- **Case study:** satu kolom bacaan (68ch) yang diselingi gambar lebar penuh di dalam `case-study-figure`. Ritme ini memberi variasi tanpa bento grid.
- **Riwayat kerja:** baris kronologis dengan perusahaan, peran, dan periode (meta). Tidak memakai ikon bulat bernomor.
- **Ritme vertikal (RHYTHM 2):** jarak antar-section bervariasi sesuai bobot isi, yaitu `3xl` untuk section biasa dan `4xl` sebelum serta sesudah momen hero dan kontak. Section tidak boleh memakai komposisi yang sama berturut-turut. Mobile memakai sekitar 60 persen dari nilai ini.
- **Navigasi:** hanya memuat halaman yang punya isi di CMS (R-24). Pilihan bahasa ID/EN dan toggle tema ada di nav, dengan target sentuh minimal 44px.
- **Logo:** nama "Hafizh" ditulis dengan Fraunces sebagai wordmark teks. Tidak ada monogram atau ikon buatan sampai pemilik memberi bentuknya (R-23).

## Elevation & Depth

Kedalaman datang dari cahaya dan lapisan, bukan dari bayangan.

- **Lapisan 0:** netral `background`.
- **Lapisan 1:** cahaya biru-ungu dan grain.
- **Lapisan 2:** isi, berupa teks, foto cutout, dan `surface`.
- **Bayangan:** hanya satu, yaitu `0 24px 60px -32px` dengan warna ungu 25 persen. Bayangan ini khusus untuk `case-study-figure` saat di-pin selama scroll, supaya terlihat terangkat dari halaman. Elemen lain tanpa bayangan.
- **Glassmorphism:** hanya di nav ketika menempel (sticky) di atas cahaya, dengan `backdrop-filter: blur(12px)` dan latar `background` 72 persen. Tidak dipakai di tempat lain (R-10).

## Shapes

- `rounded.sm` 10px untuk tombol, input, dan toggle.
- `rounded.md` 12px untuk thumbnail dan elemen kecil.
- `rounded.lg` 16px untuk gambar case study dan panel.
- Foto cutout tidak diberi radius karena tepinya adalah siluet subjek.
- Tidak ada pill. Kapsul penuh (`9999px`) tidak dipakai di komponen mana pun (R-11).

## Motion

MOTION 3, sinematik di seluruh halaman, tetapi bacaan tetap tenang.

- **Cahaya ambient:** blob radial bergerak perlahan (loop 40 sampai 60 detik). Karena geraknya lebih dari 5 detik, nav wajib menyediakan tombol jeda gerak, dan pilihannya disimpan (R-39).
- **Hero:** parallax ringan pada foto (maksimal 40px) dan cahaya. Nama muncul per baris dengan durasi 600 sampai 800ms dan easing `cubic-bezier(0.2, 0.7, 0.2, 1)`.
- **Transisi section:** cahaya bergeser posisi dan hue mengikuti scroll, sehingga perpindahan antar-section terasa satu adegan.
- **Pin:** gambar case study boleh di-pin saat teks pendampingnya di-scroll.
- **Batas tegas:** paragraf panjang (case study, riwayat kerja, tulisan) tidak boleh diberi parallax, pin, atau reveal per kata. Teks bacaan cukup fade sekali 300ms saat masuk layar.
- **Mikro:** hover dan focus 150 sampai 200ms.
- **Pergantian tema:** crossfade 250ms.
- **`prefers-reduced-motion: reduce`:** semua parallax, pin, drift, dan reveal dimatikan. Cahaya tampil statis. Hanya perubahan warna hover yang tersisa.

## Imagery

- **Foto diri:** cutout tanpa latar, grayscale, dan diletakkan di atas cahaya ungu yang berfungsi sebagai halo. Crop close-up (kepala sampai dada, 4:5) untuk hero, dan crop setengah badan (4:5) untuk About. File default ada di `public/images/profile/hafizh-portrait-closeup.png` dan `hafizh-portrait-halfbody.png` (PNG transparan, warna asli, tanpa metadata EXIF). Grayscale diterapkan dengan CSS `filter: grayscale(1)` di komponen, tidak dipanggang ke file. CMS boleh menggantinya.
- **Gambar proyek:** screenshot asli produk, berwarna, di dalam `case-study-figure`. Tidak memakai skeleton atau mockup palsu sebagai gambar produk.
- **Ilustrasi dan ikon:** tidak dipakai secara default. Ikon hanya dipakai bila fungsional (tema, bahasa, tautan eksternal, menu mobile), dari satu set yang dipilih saat ikon pertama dibutuhkan.
- **Media:** semua gambar punya `width`/`height` atau `aspect-ratio`. Foto hero memakai `priority`/`fetchpriority="high"` dan tidak lazy (R-40).

## Components

- **`button-primary`:** satu per layar, untuk aksi utama (mis. menghubungi atau membuka CV). Di dark mode memakai `button-primary-dark`, yaitu latar ungu terang dengan teks charcoal. Copy-nya spesifik, tanpa "Get Started" atau "Learn More" (R-15). Tidak memakai panah dekoratif.
- **`button-secondary`:** aksi pendamping, dengan border 1px `line`/`line-dark`.
- **`link`:** ungu dengan garis bawah 1px (offset 3px). Saat hover, garis menebal menjadi 2px.
- **`project-row`:** baris indeks proyek (lihat Layout). Seluruh baris adalah satu `<a>`.
- **`meta-text`:** IBM Plex Mono untuk tanggal, tahun, dan stack, dengan warna `muted`.
- **`input`:** form kontak dengan label terlihat di atas field. Border 1px `line`, dan border berubah ungu saat focus.
- **Focus:** ring 2px `primary-ink` (light) atau `primary-soft` (dark) dengan offset 2px, di semua elemen interaktif. `outline: none` tanpa pengganti dilarang.
- **State data:** setiap daftar dari CMS (proyek, riwayat kerja, tulisan) wajib punya state kosong, loading, dan error yang ditulis dengan nada copy yang sama, tidak memakai teks generik.
- **Toggle tema:** tiga pilihan, yaitu sistem, light, dan dark. Default mengikuti setelan sistem. Kedua tema harus lolos semua cek (R-34).
- **Toggle bahasa:** ID/EN. Pilihan disimpan dan tercermin di `<html lang>`.

## Do's and Don'ts

**Do**

- Pakai satu momen berani per halaman. Di beranda, momen itu adalah nama di hero.
- Biarkan ruang kosong menjadi struktur.
- Tampilkan isi dari CMS apa adanya, termasuk state kosong yang jujur.
- Uji setiap layar di light, dark, ID, EN, dan lebar 360px.
- Tulis copy dengan suara orang pertama yang spesifik: proyek apa, masalahnya apa, apa yang dikerjakan.

**Don't**

- Memakai gradient biru-ungu sebagai isi tombol, kartu, atau teks. Gradient hanya untuk cahaya latar.
- Memakai biru untuk teks.
- Memakai label mono UPPERCASE dengan tracking lebar, termasuk eyebrow badge di atas H1.
- Membuat grid kartu fitur yang seragam, bento grid, "How it works" 3 langkah, atau logo bar "Trusted by".
- Menampilkan statistik, testimoni, atau klaim tanpa sumber nyata (R-17, R-18, R-36).
- Memakai em dash di copy UI.
- Menyalakan gerak tanpa tombol jeda, atau mengabaikan `prefers-reduced-motion`.
