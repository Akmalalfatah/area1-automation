@echo off
REM Jalankan eKPI Automation secara lokal (Windows).
cd /d "%~dp0"
if not exist node_modules call npm install
if not exist server\.env echo [PERINGATAN] server\.env belum ada. Salin server\.env.example menjadi server\.env lalu isi nilainya.
npm start
