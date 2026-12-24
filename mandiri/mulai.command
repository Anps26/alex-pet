#!/bin/sh
# Klik dua kali untuk menjalankan Alex di Mac.
cd "$(dirname "$0")" || exit 1
if ! command -v node >/dev/null 2>&1; then
  echo "Node.js belum terpasang. Unduh di https://nodejs.org lalu jalankan lagi."
  printf "Tekan Enter untuk menutup."; read _
  exit 1
fi
node alex.js
