# KONFIGURASI HOSTINGER MYSQL DAN GEMINI

Salin `server/.env.example` menjadi `server/.env`, lalu isi nilai dari panel Hostinger.

Gunakan hostname MySQL yang diberikan Hostinger pada DB_HOST. Jangan memakai localhost kecuali aplikasi Node dan MySQL memang berada pada host yang sama. Pastikan Remote MySQL mengizinkan IP server aplikasi jika koneksi dilakukan dari server berbeda.

Untuk Gemini:
- GEMINI_API_KEY dipakai bersama GEMINI_MODEL.
- GEMINI_FALLBACK_API_KEY dipakai bersama GEMINI_FALLBACK_MODEL.
- Jika GEMINI_FALLBACK_API_KEY dikosongkan, fallback otomatis memakai GEMINI_API_KEY.
- Model default sudah disesuaikan menjadi gemini-3.5-flash-lite dan gemini-3.5-flash.

MySQL mendukung DB_* dan alias MYSQL_HOST, MYSQL_PORT, MYSQL_USER, MYSQL_PASSWORD, MYSQL_DATABASE. Koneksi memakai keep-alive, timeout, pool, utf8mb4, dan opsi SSL.

Setelah konfigurasi, jalankan `npm install` lalu `npm start`.

## Keamanan tambahan

- `TRUST_PROXY` (default `1`): jumlah proxy di depan aplikasi, supaya IP pengunjung terbaca benar. Isi `false` jika aplikasi dijalankan tanpa proxy.
- `AI_RATE_LIMIT_PER_MINUTE` (default `15`): batas request per IP per menit untuk endpoint Gemini (`/api/runs/:id/report`, `/api/punchlist/classify-others`) dan `/api/rca/sync`. Lebih dari itu, server membalas HTTP 429.
- ID run hanya boleh berisi huruf, angka, `_`, dan `-`, sehingga request seperti `../../server` ditolak dengan HTTP 400.
