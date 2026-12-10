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
- `SOURCE_UPLOAD_MAX_MB` (default `150`): batas ukuran file upload sumber PM Site, termasuk KPIData B.1-B.3. File KPIData satu tahun (60-80 MB, sekitar 500-650 ribu baris) dibaca secara streaming dan butuh sekitar 1-1,5 GB RAM serta 40-60 detik untuk dibaca, di luar waktu simpan ke MySQL. Pastikan batas body request dan timeout reverse proxy di Hostinger juga cukup besar.
- ID run hanya boleh berisi huruf, angka, `_`, dan `-`, sehingga request seperti `../../server` ditolak dengan HTTP 400.
