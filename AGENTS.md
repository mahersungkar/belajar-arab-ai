# Panduan proyek KUBA

Aplikasi belajar bahasa Arab berbahasa Indonesia dengan teks latihan Arab.
Produksi: https://belajar.kursuskuba.com
GitHub: https://github.com/mahersungkar/belajar-arab-ai

## Stack dan perintah

- React 19, TypeScript, konvensi Next.js App Router, vinext/Vite, Tailwind CSS 4.
- Runtime produksi Cloudflare Workers dengan database D1 binding `DB`.
- Gunakan Node.js 22.12+ atau 24 LTS dan `npm ci` sesuai `package-lock.json`.
- `npm run dev`: pengembangan lokal di port 3000 dengan runtime Cloudflare lokal.
- `npm test`: tes materi, progres, dan suara.
- `npm run build`: build produksi dan generasi tipe route.
- `npx tsc --noEmit`: pemeriksaan tipe setelah build.
- `npm run deploy`: build dan terbitkan ke Worker produksi.

Gunakan skrip Vite yang tersedia; `next dev` dan `next build` bukan alur proyek ini.

## Lokasi kode

- `app/(app)`: halaman belajar, tutor, latihan, ujian, dan profil.
- `app/masuk`, `app/actions.ts`: form masuk, pendaftaran, dan pengelolaan akun.
- `app/(panel)`: panel admin dan pengajar.
- `app/api`: endpoint tutor, analisis suara, dan sesi.
- `lib/arabic`: kurikulum, skenario, progres, dan dukungan suara.
- `lib/store.ts`, `lib/session.ts`: penyimpanan D1 dan sesi login.
- `public/avatars`: gambar tutor.
- `wrangler.jsonc`: sumber konfigurasi Worker, D1, dan domain produksi.

## Pengembangan

Pertahankan teks Arab sebagai UTF-8 dan antarmuka Bahasa Indonesia. Ikuti komponen
dan gaya yang sudah ada. Uji perubahan pada ukuran layar ponsel jika mengubah UI.
Tutor dapat berjalan sebagai latihan terpandu tanpa API key. AI live memerlukan
`OPENAI_API_KEY` dan pengguna yang sudah login.

Jangan mengedit `dist`, `.next`, `.vinext`, atau `.wrangler`; semuanya hasil generasi.
Jangan commit `.dev.vars`, `.env*`, `.secrets*`, token, password, atau data pengguna.
Pendaftaran publik selalu menghasilkan role `siswa`. Kredensial demo hanya untuk
pengembangan lokal. Pertahankan pembatasan role dan penggunaan secret produksi.

Push ke GitHub tidak otomatis melakukan deployment. Jalankan deploy ketika diminta
menerbitkan perubahan, memakai akun Cloudflare yang memiliki resource proyek ini.
