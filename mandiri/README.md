# Alexander Maximus von Schwartz the 3rd (versi mandiri)

Manul peliharaan yang hidup di terminal. Tidak butuh Claude Code atau AI. Internet cuma dipakai untuk cek versi baru (opsional).
*A pet manul for your terminal. No Claude Code or AI needed; internet is only used to check for a new version. English below.*

## Jalankan

Butuh Node.js 18 atau lebih baru (`node --version`, unduh di https://nodejs.org).

    cd alex
    node alex.js

## Pakai

Ketik lalu Enter. Semua ketikan ditujukan ke dia.

| Ketik | Dia |
| --- | --- |
| `apa kabar`, `ibu kota jepang apa`, `17 x 6` | menjawab dari daftar kalimat |
| `sini` / `sono` | nyamperin / minggir lalu bete |
| `rebahan`, `guling`, `joget`, `ngulet`, `injak`, `kepentok`, `flip` | memperagakan |
| `gelinding` | guling sampai kejedot pinggir layar |
| `/elus`, `/bangun` | dielus, atau dibangunkan |
| `/energi` | lihat energy bar (selalu tampil waktu tidur) |
| `/mood` | mood hari ini |
| `/lang id`, `/lang en`, `/lang auto` | ganti bahasa |
| `/keluar` atau Ctrl+C | selesai |

Jawabannya dari daftar, jadi dia cuma paham topik tertentu, dan sekitar 40% sengaja ngaco. Daftarnya ada di `DAFTAR-KALIMAT.md`; untuk mengubah, edit `lib/jawaban.js`.

Yang disimpan hanya jam pemakaian dan pilihan bahasa, di `~/.alex-pet.json`.

## English

Run `node alex.js` (Node.js 18+). Type and press Enter: `how are you`, `capital of japan`, `17 x 6`, `come here`, `go away`, `roll`, `dance`, `/pet`, `/mood`, `/lang en`, `/quit`.
Answers come from a fixed list, so he only knows some topics, and about 40% are wrong on purpose.
