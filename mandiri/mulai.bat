@echo off
rem Klik dua kali untuk menjalankan Alex di Windows.
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js belum terpasang. Unduh di https://nodejs.org lalu jalankan lagi. & pause & exit /b 1)
node alex.js
if errorlevel 1 pause
