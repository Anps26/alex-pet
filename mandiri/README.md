# Alexander Maximus von Schwartz the 3rd (versi mandiri)

Manul peliharaan yang hidup di terminal. Tidak butuh Claude Code atau AI. Internet cuma dipakai untuk cek versi baru (opsional).
*A pet manul for your terminal. No Claude Code or AI needed; internet is only used to check for a new version. English below.*

## Jalankan

Belum pernah pakai terminal? Ikuti [PANDUAN.txt](PANDUAN.txt). Cara cepat: klik dua kali `mulai.command` (Mac) atau `mulai.bat` (Windows).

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
| `/cerita` | satu rangkaian, misalnya main bola lalu selonjoran |
| `/nama Sam`, `/panggil kapten`, `/kenalan` | kasih tahu namamu dan mau dipanggil apa |
| `/tanggal 12-31 tahun baru` | hari yang dirayakan; `/tanggal` melihat daftar, `/tanggal hapus 12-31` menghapus |
| `/mood` | mood hari ini |
| `/lang id`, `/lang en`, `/lang auto` | ganti bahasa |
| `/list` | tampilkan semua yang dia bisa |
| `/keluar` | dia pamit dan berjalan keluar; Ctrl+C langsung tutup |

Jawabannya dari daftar, jadi dia cuma paham topik tertentu, dan sekitar 40% sengaja ngaco. Daftarnya ada di `DAFTAR-KALIMAT.md`; untuk mengubah, edit `lib/jawaban.js`.

Ukurannya ikut jendela terminal: penuh mulai 40 kolom x 12 baris, lalu tinggal kepala, lalu satu baris muka.

Yang disimpan hanya jam pemakaian, pilihan bahasa, nama dan panggilanmu, daftar tanggal, dan kapan terakhir menyapa. Semuanya di `~/.alex-pet.json`, tidak dikirim ke mana-mana.

## English

Run `node alex.js` (Node.js 18+). Or double-click `mulai.command` (Mac) / `mulai.bat` (Windows). Type `/list` to see everything he can do. Type and press Enter: `how are you`, `capital of japan`, `17 x 6`, `come here`, `go away`, `roll`, `dance`, `/pet`, `/story`, `/name Sam`, `/call captain`, `/date 12-31 new year`, `/mood`, `/lang en`, `/quit`.
He asks your name the first time (`skip` is fine). It stays in `~/.alex-pet.json` on your computer.
Answers come from a fixed list, so he only knows some topics, and about 40% are wrong on purpose.
