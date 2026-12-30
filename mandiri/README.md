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
| `sini` / `sono` | nyamperin / minggir lalu bete; kadang ngebut lewat kejauhan |
| `lari sini` / `lari jauh` / `tancap gas` | ngebut dari kejauhan / ngebut ke kejauhan lalu balik / pergi pulang di tempat |
| `main bola`, `petak umpet`, `main laser`, `nih ikan buat lu` | main bareng: dia ambil bolanya, ngumpet di balik benda (tebak di mana), ngejar titik merah, nangkap camilan; `udahan` untuk berhenti |
| `main ayunan`, `main perosotan`, `nonton tv dong`, `muter di kursi`, `jatuhin gelas`, `duduk di pagar` | pakai barang di tempat itu; kalau barangnya di tempat lain, dia ke sana dulu. Barangnya ganti-ganti tiap kunjungan |
| `rebahan`, `guling`, `joget`, `ngulet`, `injak`, `kepentok`, `flip` | memperagakan |
| `gelinding` | guling sampai kejedot pinggir layar |
| `ke kamar`, `ke taman`, `ke meja kerja`, `ke atap` | pindah latar, dan tingkahnya ikut tempatnya: guling di rumput, pura-pura ngoding di meja kerja, lihat bintang di atap; `latar auto` ikut jam, `latar polos` tanpa latar |
| `bikin hujan`, `hujan petir`, `stop hujan`, `kembang api dong` | cuaca buatan di latarnya; sesekali hujan sendiri, tidak mengikuti cuaca sungguhan |
| `ingetin gua minum 1 jam lagi`, `ingetin jam 3 sore rapat`, `timer 25 menit` | dia datang dan menagih pada waktunya |
| `pengingat`, `batalin pengingat 1`, `matiin bel` | daftar, pembatalan, dan suara pengingat |
| `kita deket ga` | seberapa akrab kalian |
| `elus`, `bangun` | dielus, atau dibangunkan |
| `energi`, `mood` | lihat tenaga dan suasana hatinya |
| `cerita dong` | satu adegan, misalnya main bola lalu selonjoran |
| `nama gua Sam`, `panggil gua kapten`, `kenalan` | kasih tahu namamu dan mau dipanggil apa |
| `tanggal 12-31 tahun baru` | hari yang dirayakan; `tanggal` melihat daftar, `hapus tanggal 12-31` menghapus |
| `ulang tahun gua 20 mei` | latarnya dihias pada hari itu |
| `ayo main ke desktop`, `pulang` | keluar main di layar, atau dipanggil balik ke terminal; butuh Alex versi desktop |
| `bahasa inggris`, `bahasa indonesia`, `/lang auto` | ganti bahasa |
| `list` | tampilkan semua yang dia bisa |
| `keluar` | dia pamit dan berjalan keluar; Ctrl+C langsung tutup |

Dia bukan AI. Semua jawabannya dari daftar, jadi dia cuma paham topik tertentu, dan sekitar 40% jawaban pengetahuannya sengaja ngaco. Tanya `serius?` kalau ragu. Soal kesehatan, keselamatan, dan uang tidak pernah dibuat bercanda.

Daftarnya ada di `DAFTAR-KALIMAT.md`. Isinya di `lib/obrolan-dia.js`, `lib/obrolan-harian.js`, `lib/hiburan.js`, `lib/pengetahuan.js`, `lib/cadangan.js`, dan `lib/serius.js`. Balasan untuk mengikuti cerita ada di `src/chat-replies.ts`, kata gaulnya di `src/chat-vocabulary.ts`.

Ukurannya ikut jendela terminal: penuh mulai 40 kolom x 12 baris, lalu tinggal kepala, lalu satu baris muka. Latarnya muncul mulai lebar 56 kolom.

### Pengingat

Pengingat hanya berbunyi selama Alex terbuka. Kalau dia ditutup atau komputernya tidur, pengingatnya disampaikan begitu dia jalan lagi. Untuk obat atau hal penting lain, pasang alarm di HP juga. Pengingat berulang (`tiap hari`) belum bisa, dan paling banyak ada 20 sekaligus.

### Kedekatan dan perayaan

Makin banyak hari kamu mengobrol dengannya, makin nempel dia, meski tetap males dan nyinyir (empat tingkat). Tingkatnya tidak pernah turun, dan lama tidak datang tidak dihukum. Tanggal 31 Desember dan 1 Januari latarnya dihias, malamnya ada kembang api. Semua itu berhenti selama obrolannya serius.

### Kalimat bebas

Di atas kotak ketik ada baris tombol dengan isi mangkuk makan, minum, dan tenaganya. Klik, atau Tab, panah, lalu Enter. Tombol paling kiri melipatnya; pilihannya diingat. Selama terbuka, kliknya milik Alex: buat nyalin tulisan tahan Shift (Mac: Option atau Fn), atau lipat dulu.

Perintah tidak harus persis. `udah malem pulang gih`, `lempar bolanya dong lex`, dan salah ketik kecil juga dia tangkap. Kalau ragu, dia tanya dulu ("maksud lu gua pulang ke terminal?") dan `iya` menjalankannya. Kalimat yang cuma bercerita, misalnya `kemarin gua main bola`, tetap dijawab sebagai obrolan. Dia lebih memilih tidak paham daripada salah jalan, jadi ada kalimat yang tidak ditangkap; `list` punya bentuk yang pasti.

### Bahasa gaul dan cerita bersambung

Dia paham bahasa gaul dan campuran Indonesia-Inggris: `literally capek bgt`, `si doi ghosting`, `which is ya nyebelin`. Cerita boleh dipotong jadi beberapa pesan pendek. Dia mengingat soal apa dan siapa selama sekitar sepuluh menit, jadi `menurut lu gua harus gmn` dijawab sesuai ceritanya. `udah` dan `belum` dicocokkan dengan pertanyaan terakhirnya. Kalau tidak nangkep, dia bilang. Versi terminal tidak menulis isi percakapannya ke disk (versi desktop menyimpannya, lihat `desktop/README.md`; `lupain semua` di sini menghapusnya juga); catatan cerita yang memang disimpan tetap seperti dijelaskan di bawah.


### Rumah dan desktop

Kalau Alex versi desktop ada di komputer yang sama, terminal jadi rumahnya dan desktop tempat dia main. Dia cuma ada di satu tempat. Selama dia di luar, terminal menampilkan tempatnya yang kosong dengan tulisan "lagi main di luar", dan pengingat disampaikan di desktop. Membuka terminal memanggil dia pulang. Sesekali dia pindah sendiri, asal dua-duanya terbuka dan dia sudah 20 menit di tempat yang sama.

Terminal mengenali versi desktop sesudah aplikasi itu pernah dibuka sekali (di paket Windows langsung dikenali). Tanpa versi desktop tidak ada yang berubah.

### Perabot, makan, dan minum

Di jendela yang cukup besar (minimal 56 kolom), Alex punya mangkuk makan, mangkuk minum, tempat tidur, sofa, bola, dan mainan. Bentuknya mengikuti latar, misalnya tempat tidur gantung di taman. Makin sempit jendelanya, makin sedikit perabotnya; kedua mangkuk hilang paling akhir. Dia berjalan dulu ke perabotnya, baru memakainya.

Isi mangkuk berkurang pelan-pelan. `kasih minum` mengisi air, `isi mangkuk` mengisi dua-duanya, dan `nih ikan buat lu` memberi makan. Kalau dibiarkan kosong, dia mengisinya sendiri. Alex tidak pernah sakit karena lapar.

### Yang disimpan

Semuanya di `~/.alex-pet.json` di komputermu (Windows: folder pengguna), tidak dikirim ke mana-mana:

- jam pemakaian, pilihan bahasa dan latar, nama dan panggilanmu, daftar tanggal, kapan terakhir menyapa
- seberapa kenyang dia (makan dan minum)
- isi dan waktu pengingat (dihapus sesudah disampaikan), serta jumlah hari mengobrol
- cerita yang kamu ketik: potongan pendek (paling panjang sekitar 60 huruf), topik, nama yang disebut, perasaan, dan harinya. Paling banyak 30 cerita, dan hilang sendiri setelah 60 hari

Kalau versi desktop atau mod Claude Code terpasang, ada juga folder `~/.alex-pet-presence`: catatan kecil tentang dia sedang di mana, tanpa isi obrolan.

### Dengan mod Claude Code

`ke claude` mengirim dia ke Claude Code yang sedang terbuka; `pulang` memanggilnya kembali. Nama, panggilan, daftar tanggal, makan, minum, dan kedekatannya sama di semua tempat. Di Claude Code, nama dan panggilanmu ikut terkirim ke Haiku bersama obrolanmu di sana.

`berita dong`: dia menyampaikan judul berita yang sudah diambil mod itu, lengkap dengan jamnya. Versi terminal sendiri tidak pernah online; dia hanya membaca `~/.alex-pet-news.json`, dan berita yang lebih tua dari 12 jam dilewati.

Kalimat yang dikenali sebagai soal bahaya diri, kekerasan, kata sandi, PIN, dan sejenisnya tidak disimpan. Pengenalannya memakai kata kunci, jadi tetap jangan ketik rahasia di sini. Alex juga bukan layanan darurat: kalau lagi bahaya, hubungi 112 atau orang yang kamu percaya. Lihat isinya dengan `apa yang lu inget`. Hapus dengan `lupain itu` atau `lupain semua`. Awali dengan `jangan diinget ya` supaya satu cerita tidak dicatat, atau ketik `jangan simpen cerita` untuk mematikannya.

## English

Run `node alex.js` (Node.js 18+). Or double-click `mulai.command` (Mac) / `mulai.bat` (Windows). Type `list` to see everything he can do. Plain sentences work, the `/` is optional: `how are you`, `capital of japan`, `17 x 6`, `i need to vent`, `riddle`, `come here`, `go away`, `roll`, `dance`, `go to the garden`, `background off`, `pet`, `tell me a story`, `my name is Sam`, `call me captain`, `date 12-31 new year`, `mood`, `speak english`, `quit`.

**Games:** `play ball`, `hide and seek`, `play laser`, `here is a treat`; `stop` ends one. Commands do not have to be exact, small typos are fine, and he asks once when he is not sure (`yes` runs it).

**Reminders:** `remind me to drink in 1 hour`, `remind me at 3pm to call mom`, `timer 25 minutes`, `reminders`, `cancel reminder 1`, `mute the bell`. They only go off while Alex is open; missed ones are announced the next time he starts. For medicine or anything important, set a phone alarm too. Repeating reminders are not supported.

**Places:** what he says and does follows the scene, the weather and the hour: rolling in the grass (or complaining that it is wet), pretending to code at the desk, stargazing on the rooftop.

**Home and desktop:** if the desktop version is on the same computer, the terminal is his home and the desktop is where he plays. `go play on the desktop` sends him out, `come home` calls him back, and opening the terminal calls him too. While he is out you see his empty place with "out playing", and the desktop announces the reminders. The terminal knows the desktop app once it has been opened one time (in the Windows package, right away). `~/.alex-pet-presence` holds a small note of where he is, no chat. Without the desktop version nothing changes.

**Claude Code:** with the mod installed, `go to claude` sends him to an open session and `come home` calls him back. Name, nickname, dates, food, water and closeness are the same everywhere. Over there, your name and nickname go to Haiku with what you type to him. `any news` tells the headlines the mod fetched, with their time; the terminal only reads `~/.alex-pet-news.json`, never goes online, and skips anything older than 12 hours.

**Also new:** `how close are we` (he gets more attached over the days you talk, still lazy and sassy, and never drops back), `make it rain`, `thunderstorm`, `stop the rain`, `fireworks please`, `my birthday is may 20`. The scene is decorated on that day and on Dec 31 and Jan 1. The rain is made up, not your real weather.

**Following a chat (2.5):** he reads Gen Z and mixed Indonesian-English, follows a story sent in short pieces for about ten minutes, matches `yes` or `not yet` to his own last question, and says so when he does not get it.

He asks your name the first time (`skip` is fine).
He is not an AI. Answers come from a fixed list, so he only knows some topics, and about 40% of his trivia is wrong on purpose. Ask `really?` to check. Health, safety and money are never joked about.

**What is stored:** everything stays in `~/.alex-pet.json` on your computer: usage hours, language, background, your name, your dates, pending reminders, how many days you have talked, and short notes of stories you tell him (about 60 characters, the topic, names, mood and day; 30 at most, gone after 60 days). Anything recognised as self-harm, violence, passwords or PINs is not stored. That works by keywords, so please do not type secrets here. Alex is not a crisis service: in danger, call your local emergency number or someone you trust. See it with `what do you remember`, erase it with `forget that` or `forget everything`, stop it with `stop remembering`.
