# KUBA · Ruang Belajar

Ruang belajar digital Kursus Unggulan Bahasa Arab (KUBA), untuk mengenalkan
program KUBA dan membantu siswa berlatih bahasa Arab melalui materi mandiri
serta percakapan dengan teman belajar AI.

## Akses online

- Aplikasi: https://belajar.kursuskuba.com
- Masuk / daftar: https://belajar.kursuskuba.com/masuk

Domain produksi diatur di `wrangler.jsonc` dan ikut diterapkan saat deploy.

## Menjalankan lokal

Gunakan Node.js 22.12+ (Node.js 24 LTS disarankan), npm, dan Git.

```bash
npm ci
npm run dev
```

Buka http://localhost:3000. Database D1 lokal dibuat otomatis saat fitur akun
pertama kali digunakan; data lokal terpisah dari database produksi.

Teman belajar AI memakai endpoint Chat Completions di server. Atur `OPENAI_API_KEY`
sebelum menjalankan aplikasi agar percakapan AI aktif. `OPENAI_MODEL` opsional;
default-nya `gpt-4o-mini`. AI live memerlukan pengguna yang sudah masuk.
Tanpa API key atau tanpa login, percakapan tetap berjalan sebagai latihan terpandu:
pertanyaan berasal dari materi dan tidak menyesuaikan isi jawaban siswa.

## Unit & latihan percakapan

- Halaman Belajar memuat 110 unit (22 per level A1–C1) dan 550 sesi materi.
- Klik judul unit, kartu tutor, atau judul topik untuk membuka percakapan yang sesuai.
  Tutor selalu memberikan pertanyaan pertama, dengan teks Arab, transliterasi, dan arti.
- Target bertahap: A1 3 giliran, A2 4, B1 5, B2 6, C1 7. Semua level dapat dicoba.
- Contoh jalur film: kesukaan → mengajak menonton → ulasan → debat adaptasi → kritik sinema.
- Chat dan suara memakai skenario yang sama. Suara Arab dan pengenalan mikrofon
  bergantung pada dukungan browser/perangkat; jawaban teks tetap tersedia.
- Setelah menyelesaikan latihan, progres dan sesi disimpan di perangkat. Sesi juga
  dikirim ke server bila pengguna masuk. Penanda topik selesai masih bersifat lokal.
- Materi baru berada di `lib/arabic/practiceCourses.ts`; pengaturan level dan skenario
  di `lib/arabic/lessonScenarios.ts`. Skor laporan adalah estimasi dari transkrip.

## Verifikasi

```bash
npm test
npm run build
npx tsc --noEmit
```

Tes browser opsional: jalankan server lokal di port 3000, sediakan `playwright-core`
dan Chrome, lalu jalankan `node tests/learning-flow.browser.cjs`. Variabel
`PLAYWRIGHT_MODULE` dapat menunjuk instalasi Playwright yang sudah ada dan
`TEST_BASE_URL` dapat mengganti alamat server. Tes memakai profil browser sementara,
memeriksa alur unit sampai progres, dan menyimpan screenshot ke `artifacts/`.

## Role & akun
- Role: `admin`, `pengajar`, `siswa`. Pendaftaran publik selalu jadi `siswa`.
- Admin menunjuk/mencabut pengajar di `/admin`; pengajar & admin masuk `/pengajar`.
- Admin awal: `admin@kursuskuba.local`, password dari secret `ADMIN_PASSWORD`.
  Akun demo dan password bawaan hanya ada saat pengembangan lokal.
- Akun disimpan di Cloudflare D1 (`belajar-arab-db`).

## Deploy (Cloudflare Workers)

Aplikasi dibangun dengan vinext. `npm run deploy` membangun dan mengunggahnya.
Secret `SESSION_SECRET` dan `ADMIN_PASSWORD` diatur dengan `npx wrangler secret put NAMA`;
tambahkan `OPENAI_API_KEY` dengan cara yang sama untuk mengaktifkan tutor AI.

## Edit melalui Antigravity

Repositori privat: https://github.com/mahersungkar/belajar-arab-ai

Di komputer yang sudah memiliki folder proyek ini, buka Antigravity dan tambahkan
folder `belajar-arab-ai` melalui **Add Folder / Open Folder**. Folder ini sudah
terhubung ke repositori GitHub melalui remote `origin`.

Untuk komputer lain, masuk ke GitHub sebagai `mahersungkar`, lalu jalankan:

```bash
gh repo clone mahersungkar/belajar-arab-ai
cd belajar-arab-ai
npm ci
npm run dev
```

Buka folder hasil clone di Antigravity. Panduan struktur dan perintah proyek ada
di `AGENTS.md`. Pengaturan lokal opsional tersedia di `.dev.vars.example`;
salin ke `.dev.vars` jika ingin mengisi API key untuk pengembangan.

Sesudah mengedit, periksa aplikasi dengan `npm test`, `npm run build`, dan
`npx tsc --noEmit`. Simpan perubahan ke GitHub melalui Source Control di
Antigravity atau terminal:

```bash
git add .
git commit -m "Perbarui ruang belajar"
git push origin main
```

Push ke GitHub menyimpan kode; deployment otomatis belum dikonfigurasi. Untuk
menerbitkan perubahan ke https://belajar.kursuskuba.com, gunakan akun Cloudflare
yang memiliki Worker `belajar-arab-ai` dan database `belajar-arab-db`:

```bash
npx wrangler login
npm run deploy
```

Jika Wrangler sudah login ke akun tersebut, cukup jalankan `npm run deploy`.
Secret produksi tetap dikelola di Cloudflare. `.dev.vars`, `.env*`, file secret,
database lokal, dependensi, dan hasil build tidak disimpan di GitHub.

Panduan Antigravity: https://antigravity.google/docs/getting-started/
