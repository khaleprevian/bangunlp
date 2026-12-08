# BangunPOS

Landing page dan API BangunPOS dalam satu proyek:

- Frontend React berada di `frontend/`.
- Backend TypeScript Vercel Functions berada di `api/`.
- API menyediakan `GET /api/`, `POST /api/status`, dan `GET /api/status`.

## Deploy ke Vercel

Import repository ini sebagai satu proyek Vercel dengan root directory repository. Konfigurasi `vercel.json` menjalankan build frontend dan menerbitkan hasilnya dari `frontend/build`; file TypeScript dalam `api/` otomatis menjadi serverless functions.

Untuk landing page saat ini, environment variables MongoDB tidak perlu diatur: form demo hanya membuka WhatsApp dan tidak mengirim atau menyimpan data ke backend.

Backend menyediakan endpoint status yang dapat menyimpan data pemeriksaan ke MongoDB. Jika endpoint `POST /api/status` atau `GET /api/status` akan digunakan, atur environment variables berikut di pengaturan proyek Vercel:

- `MONGO_URL`: connection string MongoDB.
- `DB_NAME`: nama database MongoDB.
- `CORS_ORIGINS`: opsional, daftar origin yang dipisahkan koma; default `*`. Tidak diperlukan untuk akses dari frontend pada domain Vercel yang sama.

## Pengembangan

Jalankan `npm install`, lalu `npm run dev` untuk frontend. `npm run typecheck` memeriksa TypeScript backend. Gunakan Vercel CLI (`vercel dev`) untuk menjalankan frontend dan API bersama secara lokal.
