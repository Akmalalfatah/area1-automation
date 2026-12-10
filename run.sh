#!/usr/bin/env sh
# Jalankan eKPI Automation secara lokal (Linux/macOS).
set -e
cd "$(dirname "$0")"
[ -d node_modules ] || npm install
[ -f server/.env ] || echo "[PERINGATAN] server/.env belum ada. Salin server/.env.example menjadi server/.env lalu isi nilainya."
npm start
