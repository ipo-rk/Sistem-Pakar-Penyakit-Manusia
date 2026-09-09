# SI-PAKAR — Sistem Pakar Identifikasi Penyakit (Metode Certainty Factor)

Aplikasi web front-end (Alpine.js + Tailwind CSS + Chart.js + SweetAlert2) untuk
identifikasi penyakit berdasarkan gejala menggunakan metode **Certainty Factor (CF)**.

## Struktur Proyek

```
index.html            → Halaman login (Pengguna & Admin/Pakar) — entry point
register.html         → Registrasi akun pengguna baru
dashboard.html         → Dashboard pengguna
konsultasi.html        → Form konsultasi gejala (2 langkah)
hasil.html              → Hasil identifikasi (CF) & cetak/PDF
riwayat.html             → Riwayat konsultasi pengguna
informasi.html            → Basis pengetahuan penyakit (info publik untuk pengguna)
profil.html                → Profil akun pengguna
assets/
  css/style.css
  js/app.js          → Helper UI, tema, toast/confirm, sesi login, cetak aman
  js/data.js         → Seed data, engine CF, helper sinkronisasi Admin ⇄ Pengguna
admin/
  dashboard.html    → Dashboard admin/pakar
  penyakit.html     → CRUD data penyakit
  gejala.html       → CRUD data gejala
  rule.html         → Basis pengetahuan & bobot CF pakar
  pengguna.html     → Manajemen akun pengguna (aktif/nonaktif)
  laporan.html      → Laporan seluruh konsultasi (cetak/PDF)
  pengaturan.html   → Pengaturan identitas sistem
  profil.html       → Profil akun admin/pakar
```

Struktur di atas sudah lengkap dan sesuai dengan seluruh berkas yang diunggah —
tidak ada file lain yang perlu dilampirkan untuk meninjau atau menjalankan proyek ini.

## Alur Data & Metode Certainty Factor

- Setiap penyakit memiliki daftar gejala beserta **CF Pakar** (bobot keterkaitan,
  diatur Admin di menu *Basis Pengetahuan & CF*).
- Saat konsultasi, pengguna memberi **CF Pengguna** (tingkat keyakinan) untuk tiap
  gejala yang dipilih.
- `CF[H,E] = CF_pakar × CF_pengguna`, lalu digabung berurutan antar-gejala dengan
  rumus kombinasi CF standar (lihat `assets/js/data.js → combineCF()` &
  `runInference()`).
- Penyakit dengan CF gabungan tertinggi ditampilkan sebagai hasil utama di
  `hasil.html`, lengkap dengan ranking seluruh kemungkinan lainnya.

## Login & Sinkronisasi Data

- **Satu halaman login** (`index.html`) dengan pemilihan peran **Pengguna** atau **Admin/Pakar**.
- Login peran **Pengguna** divalidasi terhadap akun yang terdaftar di `sp_users`
  (localStorage) — akun baru dibuat otomatis lewat `register.html` dan langsung
  muncul di panel Admin → Manajemen Pengguna.
- Jika Admin menonaktifkan sebuah akun, pengguna tersebut **tidak bisa login**
  sampai diaktifkan kembali — status ini tersinkron langsung terhadap
  localStorage yang sama.
- Setiap konsultasi tersimpan dengan `userEmail` sehingga:
  - Halaman **Riwayat** & **Dashboard** pengguna hanya menampilkan riwayat miliknya sendiri.
  - Halaman **Laporan** & **Dashboard Admin** menampilkan seluruh konsultasi semua pengguna.
  - Jumlah "Konsultasi" pada Manajemen Pengguna dihitung otomatis dari data riwayat (bukan angka statis).
- Data disimpan di `localStorage` browser (demo front-end, tanpa backend/database nyata).

## Menjalankan / Deploy

Situs ini 100% statis (HTML/CSS/JS), tidak perlu proses build.

**Disarankan — jalankan lewat server statis lokal (bukan buka file langsung):**
```bash
npx serve .
```
lalu buka `http://localhost:3000` (atau port yang ditampilkan) di browser.

**GitHub Pages:**
1. Push seluruh isi folder ini ke root repository (atau branch `gh-pages`).
2. Aktifkan GitHub Pages pada Settings → Pages, pilih branch & folder root.
3. `index.html` akan otomatis terbaca sebagai halaman utama.

**Membuka langsung via `file://` (klik dua kali `index.html`):** proyek tetap
berjalan, namun ada satu keterbatasan browser yang perlu diketahui — lihat
bagian *Catatan Teknis* di bawah.

## Catatan Teknis

- **Peringatan "cdn.tailwindcss.com should not be used in production"** — pesan
  informatif bawaan dari Tailwind Play CDN, bukan error. Aman untuk demo
  lokal/tugas; untuk deployment produksi sungguhan, kompilasi Tailwind lewat
  CLI/PostCSS agar CSS di-generate sekali saat build, bukan di browser pengguna.
- **Peringatan `Unsafe attempt to load URL file:///... 'file:' URLs are treated
  as unique security origins` saat menekan tombol Cetak** — ini murni batasan
  keamanan Chrome/Edge terhadap dokumen yang dibuka lewat `file://` (setiap file
  lokal dianggap origin terpisah, sehingga pratinjau cetak internal browser
  sempat gagal memuat dirinya sendiri). Bukan bug pada data atau logika CF.
  Tombol *Cetak / Simpan PDF* (`hasil.html`) dan *Cetak Laporan* (`admin/laporan.html`)
  kini memanggil `spPrint()` (di `assets/js/app.js`), yang mendeteksi kondisi ini,
  menampilkan info singkat sekali kepada pengguna, lalu tetap melanjutkan proses
  cetak. Untuk pengalaman cetak paling lancar tanpa peringatan sama sekali,
  jalankan situs lewat `npx serve .` atau GitHub Pages (protokol `http`/`https`),
  bukan `file://`.
- **`Alpine Warning: You can't use [x-collapse] without first installing the
  "Collapse" plugin`** — muncul di halaman yang memakai animasi buka/tutup
  (mis. `informasi.html` pada bagian "Lihat penyebab & solusi"). Sudah
  diperbaiki: setiap halaman kini memuat
  `<script defer src=".../@alpinejs/collapse@3.13.5/dist/cdn.min.js">` **sebelum**
  Alpine core, di seluruh 16 halaman (root & `admin/`) secara konsisten.
- Data hilang bila cache/`localStorage` browser dibersihkan — ini disengaja
  karena proyek ini demo front-end tanpa database sungguhan.
- **`Uncaught ReferenceError: spPrint is not defined` di tombol Cetak** — ini
  terjadi bila `assets/js/app.js` yang termuat di browser masih versi lama
  (belum berisi fungsi `spPrint`), biasanya karena file belum ditimpa dengan
  benar atau browser masih memakai cache lama. Tag `<script>` untuk
  `app.js`/`data.js` di `hasil.html` & `admin/laporan.html` kini memakai
  parameter versi (`?v=2`) agar browser selalu mengambil salinan terbaru, dan
  tombol Cetak sudah dilengkapi *fallback* — bila `spPrint` ternyata belum
  termuat, tombol otomatis jatuh ke `window.print()` biasa sehingga tidak
  akan pernah lagi memunculkan error ini. Bila masih terjadi: pastikan Anda
  menimpa `assets/js/app.js` dengan versi terbaru (bukan hanya `hasil.html`),
  lalu lakukan hard refresh (`Ctrl+Shift+R`).

## Akun Demo

| Peran       | Email                                | Catatan                                              |
|-------------|---------------------------------------|-------------------------------------------------------|
| Pengguna    | andi@mail.com                        | Status: Aktif — bisa login dengan kata sandi apa pun  |
| Pengguna    | bunga@mail.com                       | Status: Aktif                                         |
| Pengguna    | citra@mail.com                       | Status: **Nonaktif** — coba login untuk melihat blokir otomatis |
| Admin/Pakar | admin@sipakar.id (atau email bebas)  | Demo: kata sandi apa pun diterima                     |

> Catatan: ini adalah aplikasi demo front-end tanpa verifikasi kata sandi
> sungguhan / backend. Untuk produksi nyata, tambahkan autentikasi & database
> di sisi server.
