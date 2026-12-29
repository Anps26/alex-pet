# Alexander Maximus von Schwartz the 3rd (versi mandiri)

Manul peliharaan yang hidup di terminal. Tidak butuh Claude Code atau AI. Internet cuma dipakai untuk cek versi baru (opsional).
*A pet manul for your terminal. No Claude Code or AI needed; internet is only used to check for a new version. English below.*

## Jalankan

Belum pernah pakai terminal? Ikuti [PANDUAN.txt](PANDUAN.txt). Cara cepat: klik dua kali `mulai.command` (Mac) atau `mulai.bat` (Windows).

Butuh Node.js 18 atau lebih baru (`node --version`, unduh di https://nodejs.org).

    cd alex
    node alex.js

## Pakai

Ketik lalu Enter. Semua ketikan ditujukan ke dia. Kalimat biasa cukup, tanda `/` tidak wajib (`joget dong lex` sama dengan `/joget`).

| Ketik | Dia |
| --- | --- |
| `apa kabar`, `ibu kota jepang apa`, `17 x 6`, `5 km berapa meter` | menjawab dari daftar kalimat |
| `gua mau cerita` | mendengarkan, lalu bertanya balik pelan-pelan |
| `tebak-tebakan`, `kuis`, `tebak angka`, `suit`, `kasih jokes`, `pantun dong` | main dan menghibur |
| `sini` / `sono` | nyamperin / minggir lalu bete |
| `rebahan`, `guling`, `joget`, `ngulet`, `injak`, `kepentok`, `flip` | memperagakan |
| `gelinding` | guling sampai kejedot pinggir layar |
| `ke kamar`, `ke taman`, `ke meja kerja`, `ke atap` | pindah latar; `latar auto` ikut jam, `latar polos` tanpa latar |
| `elus`, `bangun` | dielus, atau dibangunkan |
| `energi`, `mood` | lihat tenaga dan suasana hatinya |
| `cerita dong` | satu adegan, misalnya main bola lalu selonjoran |
| `nama gua Sam`, `panggil gua kapten`, `kenalan` | kasih tahu namamu dan mau dipanggil apa |
| `tanggal 12-31 tahun baru` | hari yang dirayakan; `tanggal` melihat daftar, `hapus tanggal 12-31` menghapus |
| `bahasa inggris`, `bahasa indonesia`, `/lang auto` | ganti bahasa |
| `list` | tampilkan semua yang dia bisa |
| `keluar` | dia pamit dan berjalan keluar; Ctrl+C langsung tutup |

Dia bukan AI. Semua jawabannya dari daftar, jadi dia cuma paham topik tertentu, dan sekitar 40% jawaban pengetahuannya sengaja ngaco. Tanya `serius?` kalau ragu. Soal kesehatan, keselamatan, dan uang tidak pernah dibuat bercanda.

Daftarnya ada di `DAFTAR-KALIMAT.md`. Isinya di `lib/obrolan-dia.js`, `lib/obrolan-harian.js`, `lib/hiburan.js`, `lib/pengetahuan.js`, `lib/cadangan.js`, dan `lib/serius.js`.

Ukurannya ikut jendela terminal: penuh mulai 40 kolom x 12 baris, lalu tinggal kepala, lalu satu baris muka. Latarnya muncul mulai lebar 56 kolom.

### Yang disimpan

Semuanya di `~/.alex-pet.json` di komputermu (Windows: folder pengguna), tidak dikirim ke mana-mana:

- jam pemakaian, pilihan bahasa dan latar, nama dan panggilanmu, daftar tanggal, kapan terakhir menyapa
- cerita yang kamu ketik: potongan pendek (paling panjang sekitar 60 huruf), topik, nama yang disebut, perasaan, dan harinya. Paling banyak 30 cerita, dan hilang sendiri setelah 60 hari

Kalimat yang dikenali sebagai soal bahaya diri, kekerasan, kata sandi, PIN, dan sejenisnya tidak disimpan. Pengenalannya memakai kata kunci, jadi tetap jangan ketik rahasia di sini. Alex juga bukan layanan darurat: kalau lagi bahaya, hubungi 112 atau orang yang kamu percaya. Lihat isinya dengan `apa yang lu inget`. Hapus dengan `lupain itu` atau `lupain semua`. Awali dengan `jangan diinget ya` supaya satu cerita tidak dicatat, atau ketik `jangan simpen cerita` untuk mematikannya.

## English

Run `node alex.js` (Node.js 18+). Or double-click `mulai.command` (Mac) / `mulai.bat` (Windows). Type `list` to see everything he can do. Plain sentences work, the `/` is optional: `how are you`, `capital of japan`, `17 x 6`, `i need to vent`, `riddle`, `come here`, `go away`, `roll`, `dance`, `go to the garden`, `background off`, `pet`, `tell me a story`, `my name is Sam`, `call me captain`, `date 12-31 new year`, `mood`, `speak english`, `quit`.
He asks your name the first time (`skip` is fine).
He is not an AI. Answers come from a fixed list, so he only knows some topics, and about 40% of his trivia is wrong on purpose. Ask `really?` to check. Health, safety and money are never joked about.

**What is stored:** everything stays in `~/.alex-pet.json` on your computer: usage hours, language, background, your name, your dates, and short notes of stories you tell him (about 60 characters, the topic, names, mood and day; 30 at most, gone after 60 days). Anything recognised as self-harm, violence, passwords or PINs is not stored. That works by keywords, so please do not type secrets here. Alex is not a crisis service: in danger, call your local emergency number or someone you trust. See it with `what do you remember`, erase it with `forget that` or `forget everything`, stop it with `stop remembering`.
