# BangunPOS

Landing page dan API BangunPOS dalam satu proyek:

- Frontend React berada di `frontend/`.
- Backend TypeScript Vercel Functions berada di `api/`.
- API menyediakan `GET /api/`, `POST /api/status`, dan `GET /api/status`.

## Deploy ke Vercel

Import repository ini sebagai satu proyek Vercel dengan root directory repository. Konfigurasi `vercel.json` menjalankan build frontend dan menerbitkan hasilnya dari `frontend/build`; file TypeScript dalam `api/` otomatis menjadi serverless functions.

Atur environment variables berikut di pengaturan proyek Vercel:

- `MONGO_URL`: connection string MongoDB.
- `DB_NAME`: nama database MongoDB.
- `CORS_ORIGINS`: opsional, daftar origin yang dipisahkan koma; default `*`.

## Pengembangan

Jalankan `npm install`, lalu `npm run dev` untuk frontend. `npm run typecheck` memeriksa TypeScript backend. Gunakan Vercel CLI (`vercel dev`) untuk menjalankan frontend dan API bersama secara lokal.
