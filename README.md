# ngekost_yuk_backend

REST API NgekostYuk (Express.js + MySQL). Repo frontend: `ngekost_yuk`.

## Prasyarat
- Node.js versi sesuai `engines` di `package.json`
- MySQL (lokal)

## Menjalankan lokal
```bash
git clone <url-repo>
cd ngekost_yuk_backend
git checkout develop
npm install
cp .env.example .env     # lalu isi nilai DB_*
npm run dev
```
Buat database dulu: `CREATE DATABASE ngekost_yuk CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`
Cek: `curl localhost:3000/health`

## Struktur
- `src/config`: env dan koneksi MySQL
- `src/middleware`: error handler (token dan kata sandi sementara menyusul)
- `src/routes`, `controllers`, `services`: satu berkas per sumber daya, `<nama>.routes.js` dst.
  Alur: route, controller, service. Aturan bisnis dan query ada di service.
- `database/migrations`: satu berkas SQL per tabel
- `uploads/`: dibuat saat runtime oleh kode upload, tidak di-commit

## Konvensi
- Error response: `{ "error": { "code": "...", "message": "..." } }`; lempar `AppError` dari `middleware/error.js`
- Branch, commit, PR, board: lihat Panduan Kerja GitHub
- Paket baru: commit tersendiri `chore(deps)` dan umumkan di grup
- `.env` dan kunci Firebase tidak pernah di-commit

## Endpoint
| Method | Path | Keterangan |
|---|---|---|
| GET | /health | Server hidup |