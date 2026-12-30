# Alexander Maximus von Schwartz the 3rd

[English](README.md)

Manul (kucing) peliharaan yang tinggal di atas kotak ketik Claude Code. Dia jalan-jalan, makan, tidur, ngingetin istirahat, dan bisa ditanya. Jawabannya kadang benar, kadang ngaco.

## Kenalan dulu

| | |
| --- | --- |
| Nama lengkap | Alexander Maximus von Schwartz the 3rd |
| Panggilan | Alex, Lex, Alexander |
| Jenis | manul (kucing Pallas), abu perak |
| Hobi | tidur, guling-guling, ngejar ekor sendiri |
| Makanan | pika (mamalia kecil, makanan asli kucing Pallas) |
| Bakat | jenius, tapi pura-pura bego |
| Benci | dibangunin pas lagi lelap |
| Motto | "sebenernya gua tau, cuma males" |

Dia bisa jawab pertanyaanmu: pengetahuan, hitungan, atau sekadar curhat. Coba `lex ibu kota Jepang apa?`.

## Pasang

1. Taruh folder `manul` ini di `~/.claude/skills/`, jadi `~/.claude/skills/manul`.
2. Buka sesi Claude Code baru di terminal.

Butuh Claude Code versi baru (dibuat di 2.1.354).

## Bahasa

Dia ikut bahasa perangkatmu. Kalau bahasa perangkatnya Indonesia atau wilayahnya Indonesia (misalnya `en_ID`), dia ngomong Indonesia. Selain itu Inggris.

- `/manul lang id` atau `/manul lang en`: pilih sendiri. Pilihannya diingat.
- `/manul lang auto`: balik ikut perangkat.
- `/manul lang`: lihat yang sedang dipakai.

Pertanyaanmu tetap dijawab dalam bahasa yang kamu pakai, dan perintah di bawah bisa diketik dalam dua bahasa.

## Pakai

### Ngobrol

Panggil `lex`, `alex`, atau `alexander`. Pesannya dijawab dia dan tidak diteruskan ke Claude.

- Di awal pesan: `lex besok hujan ga?`
- Di tengah atau belakang juga bisa, asal pesannya pendek (maksimal 8 kata): `lagi apa lu lex?`

Kalau pesanmu buat Claude, jangan sebut namanya. Pesan dengan kata seperti bikin, benerin, ganti, atau error tetap ke Claude, kecuali namanya ditaruh di depan. Jadi kalau ada temanmu yang namanya Alex, jangan mulai pesan ke Claude dengan namanya.

### Nyuruh pindah

| Kamu bilang | Dia |
| --- | --- |
| `sini lex` | nyamperin ke kiri |
| `lex sono lu` | minggir ke kanan, terus bete |
| `udah sono lex main sama sobat` | main ke ujung kanan, diam 2 menit |

`lex selonjoran` (atau `lex rebahan`, `lex santai`) bikin dia bersantai dengan mata terbuka. `lex tidur` baru bikin dia tidur, semenit. `lex coba ngulet` (atau `/manul ngulet`) memperagakan satu animasi.

Kalimat bebas juga bisa, misalnya `lex temenin gua dong` atau `lex ganggu banget sih`.

### Lainnya

- `/manul`: panggil atau suruh pergi. Tiap sesi dibuka tanpa dia, jadi tidak makan tempat sebelum dipanggil. Dia berjalan masuk dari pinggir layar, atau lari dari kejauhan lalu ngerem di depanmu; perginya juga bisa dua-duanya. `/manul jauh` dan `/manul samping` untuk memilih. Di terminal kecil selalu lewat pinggir.
- `/manul nama Sam` dan `/manul panggil kapten`: kasih tahu namamu dan mau dipanggil apa. Waktu pertama kali dipanggil dia bertanya sendiri; boleh dijawab `skip`. `/manul kenalan` mengulang dari awal.
- Alex cuma satu. Kalau versi terminal atau desktop ada di komputer yang sama, dia hanya ada di satu tempat: dipanggil ke sini, dia keluar dulu dari sana. `lex ke desktop`, `lex ke terminal` (atau `/manul desktop`, `/manul terminal`) mengirimnya ke sana, `ke claude` memanggilnya lagi. Kalau tempatnya tutup, dia bilang dan tetap di sini.
- `/manul makan` dan `/manul minum`, atau `lex kasih minum`: isi mangkuknya. Baris energinya menunjukkan seberapa kenyang dia. Kalau kosong dia protes sekali, lalu mengisi sendiri.
- `/manul tentang`: seberapa dekat kalian dan apa yang dia tahu soal kamu. Hanya tampil di layarmu, tidak dikirim ke Claude.
- `/manul tanggal 12-31 tahun baru`: hari yang mau dirayakan. `/manul tanggal` melihat daftarnya, `/manul tanggal hapus 12-31` menghapus.
- `/manul cerita`: lihat satu rangkaian sekarang, misalnya main bola, minum, lalu selonjoran.
- `lex gelinding` atau `/manul gelinding`: dia meluncur, kejedot pinggir layar, ngedumel, lalu lanjut. `/manul injak` dan `/manul kepentok` kesialan lainnya.
- Arahkan kursor ke dia (atau `/manul energi`) untuk melihat energy bar. Waktu tidur isinya bertambah.
- `/manul berita`: dia baca judul berita (Antara, BBC) dan menyindirnya, termasuk politik. Sudah nyala dari awal: tiap 3 jam selagi kamu aktif memakai satu panggilan Haiku. Topik: `campur`, `lokal`, `bola`, `teknologi`, `sains`; `/manul berita mati` untuk menghentikan.
- `/manul copy`: dia bisa meniru sedikit gayamu: slang, humor, watak, kebiasaan, minat. Mati sampai kamu ketik `/manul copy on`. `/manul copy off` menghentikan, `/manul copy` memperlihatkan yang sudah dia pelajari, `/manul copy clear` menghapusnya.
- `/manul mood`: lihat moodnya hari ini. Tiap hari beda: biasa, males, caper, ceria, jutek.
- `/manul gerak joget`: lihat satu animasi. Pilihannya: mikir, loncat, ngulet, bola, ngetik, joget, kaget, ngintip, kupu, kardus, kopi, selimut, guling, flip, injak, kepentok, meleleh, pura-pura pingsan, main catur, tulis rumus, baca buku, main hp, kejar kunang-kunang, bersin, cegukan, ngaca, pake mahkota, pake payung, sikat gigi, pake teropong, meditasi, makan es krim, main gitar, tepuk tangan pelan, putar mata, masak. Bisa juga `lex pura-pura pingsan` atau `lex sikat gigi`.
- Dia punya jadwal sendiri: meditasi waktu subuh, sikat gigi dan ngaca pagi-pagi, es krim siang hari, gitar dan buku sore hari, catur, teropong, dan masak malam hari, main hp lewat tengah malam. Moodnya juga kelihatan: caper berarti pingsan dan pakai mahkota, jutek berarti tepuk tangan pelan dan putar mata.
- Dia ikut memantau kerjaanmu: tes lulus dirayakan, tiga kali gagal ditemani, commit dicap. Kalau Claude lama, dia ngecek jam lalu ketiduran.
- Klik gambarnya: elus, atau bangunkan kalau lagi tidur.
- Setelah sekitar sejam ngoding terus, dia ngomel nyuruh istirahat, lalu mengulang tiap 15 menit. Hitungannya mulai dari nol kalau kamu jeda lebih dari 10 menit.

## Yang perlu tahu

- Alex cuma satu untuk semua sesi. Ditampilkan di dua jendela, kelakuannya sama.
- Ukurannya ikut tempat yang ada. Di terminal pendek atau sempit tinggal kepalanya, lalu satu baris muka.
- Tidurnya seperti manul asli, kebanyakan siang dan malam, tapi dia tetap melek selagi kamu kerja. Tidak ada kejadian otomatis yang membangunkannya.
- Supaya bisa menanggapi kerjaan, dia melihat perintahnya berhasil atau gagal. Perintah dan hasilnya tidak pernah disimpan.
- Nama dan panggilanmu tersimpan di komputermu, dan ikut terkirim ke Haiku bersama pesan obrolanmu. Kalau keberatan, tidak usah diisi.
- Versi terminal dan desktop memakai nama, tanggal, makan, minum, dan kedekatan yang sama, di `~/.alex-pet.json`. Jadi nama yang kamu ketik di sana ikut terkirim ke Haiku dari sini. `~/.alex-pet-presence` hanya mencatat dia sedang di mana, dan `~/.alex-pet-news.json` berisi judul berita terakhir untuk dibaca dua versi lain; `/manul berita mati` menghapusnya.
- Tiap pertanyaan dan suruhan kalimat bebas memakai satu panggilan model Haiku dari akunmu sendiri.
- Kalau `/manul copy on`, dia membaca yang kamu ketik ke dia dan ke Claude. Setelah 15 pesan atau lebih, paling sering sekali per 6 jam, pesan itu dikirim ke Haiku dari akunmu. Kode, link, path, angka, dan sebagian besar nama dibuang dulu, begitu juga pesan panjang dan pesan soal kesehatan, uang, atau perasaan yang dia kenali. Yang disimpan cuma kata dari daftar tetap, di `~/.claude/alex-character.txt`. Isi pesanmu tidak pernah disimpan. Untuk topik serius, gaya itu tidak dipakai.
- Sekitar 40% jawabannya sengaja salah. Jangan dipercaya mentah-mentah.
- Pet ini mencatat jam kamu memakai Claude Code (angka saja, tersimpan di komputermu) supaya sapaannya pas.
- Waktu sesi dibuka, dia membaca pengaturan bahasa perangkat (`AppleLocale` di macOS, `LANG` dan sejenisnya di tempat lain). Tidak dikirim ke mana-mana.
- Ubah kadar ngaco di `hooks/jawab.ts`.
