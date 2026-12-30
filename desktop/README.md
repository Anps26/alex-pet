# Alex di desktop

Terminal itu rumahnya Alex. Di sini dia lagi keluar main: jalan, lari, manjat pinggir layar, ngejar kupu-kupu, tidur di atas taskbar. Ingatannya sama dengan versi terminal (`~/.alex-pet.json`). Tidak memakai internet.
*The terminal is Alex's home; here he is out playing. Same memory, no network. English below.*

## Jalankan

Butuh Node.js 22.12+ untuk versi dari kode ini.

    cd desktop
    npm install
    npm start

`npm run package` membuat `Alex-desktop.app` (Mac) dan `Alex-Windows-desktop.zip` di `~/Documents`. `npm run check` menguji logikanya (sekitar tiga menit).

Di paket Windows, `Alex.exe` juga membuka rumahnya (versi terminal) di jendela sendiri, dan Alex mulai di sana. Tidak begitu waktu menyala otomatis, atau kalau terminalnya sudah terbuka. Belum pernah dites di Windows sungguhan.

## Pakai

| Lakukan | Dia |
| --- | --- |
| klik | panelnya terbuka: tombol makan, bola, laser, petak umpet, elus, tidur, diem, ukuran, pulang, plus energi dan kedekatan. Tab `Soal lu` menunjukkan sedekat apa kalian dan apa yang dia tau soal kamu; isiannya opsional, bisa dihapus satu-satu atau semua, dan masuk ke ingatan yang sama dengan versi terminal, hanya di komputer ini. Panah kecil di sebelah kotak ngobrol melipat tombolnya, dan pilihan itu diingat. Esc atau klik di luar menutupnya. Di bawahnya kotak ngobrol; semua perintah versi terminal berlaku, `list` menampilkan daftarnya |
| dia nanya balik (`terus?`) | kotak ngobrolnya muncul sendiri supaya bisa langsung dijawab. Keyboard tetap di aplikasi yang sedang kamu pakai; klik kotaknya untuk mengetik. Kalau dibiarkan, hilang lagi sesudah 45 detik |
| `buka chat`, tombol `Chat`, atau menu `Ruang ngobrol` | panelnya melar jadi obrolan kecil di dekat dia, lengkap dengan riwayat; gulir ke atas untuk yang lama. Tombol panah dua arah menjadikannya jendela biasa, dan sebaliknya. Pilihan terakhir diingat. `tutup chat` menutupnya |
| nonton atau main game layar penuh | dia keluar dari layar itu dan balik sesudahnya, lihat di bawah |
| tahan lalu geser | diangkat; dilepas, dia jatuh atau nempel di pinggir layar |
| klik kanan, atau ikon mukanya di menu bar / taskbar | menu |
| `manjat`, `lari`, `lompat-lompat`, `kejar kursor`, `kejar kupu-kupu` | memperagakan |
| `main bola` | bola dilempar dan dia ambilin; bolanya juga bisa ditarik dan dilempar pakai mouse |
| `petak umpet` | ngumpet di pinggir layar; klik dia waktu ngintip |
| `main laser` | titik merah ikut kursor, dia kejar sampai `udahan` (paling lama 3 menit) |
| `nih ikan buat lu` | camilan jatuh, dia tangkap |
| gerakkan kursor bolak-balik di badannya | dielus: merem, mendengkur |
| `gedein`, `kecilin`, `ukuran normal`, atau Ctrl/Cmd + scroll di badannya | ganti ukuran; paling besar mengikuti layar terkecil |
| kursor lewat ngebut atau mondar-mandir dekat dia | kadang dia kaget, melototin, atau nabok kursornya |
| lihat panelnya | energi, kenyang, dan minumnya. Turun pelan-pelan, juga waktu aplikasinya mati (paling banyak 8 jam sekaligus). `kasih makan` dan `kasih minum` mengisinya penuh; kalau lama tidak dikasih dia ambil sendiri sedikit. Tidak pernah ada akibat buruk |
| `jangan usil` / `boleh usil` / `balikin` | soal geser ikon, lihat di bawah |
| angkat, kocok, puter-puter, lempar, klik terus | dia protes, bulunya ngembang, pusing, nemplok di lantai, lalu ngambek balik badan kalau keterusan. Reda sendiri; elus, kasih makan/minum, atau bilang `maaf` biar langsung baikan |
| laper, haus, ngantuk | kalau terminalnya kebuka dia pamit, pulang makan atau tidur di rumah (paling banyak 3 kali sehari), lalu bisa balik lagi; kalau ketutup dia buka bekal. `di sini aja` bikin dia ga pulang-pulang sendiri (diingat), `boleh pulang kalau laper` membolehkan lagi |
| ketiduran | kadang dia ketiduran di tempat aneh: nemenin lu lembur di pinggir layar, di tengah kalimat, di kardus, di atas bola, atau di atas panelnya. Klik buat bangunin; katanya sih dia ga tidur |
| `lari dari jauh` / `pulang lari ke jauh` | lari ke cakrawala sampai jadi titik, lalu balik membesar / pulangnya lewat situ. Kadang dia datang atau pergi begitu sendiri |
| `diem dulu` / `main lagi` | berhenti / boleh keliaran |
| `pulang` | balik ke terminal; di terminal, `ayo main ke desktop` menyuruhnya keluar lagi |
| `nyala otomatis` / `jangan nyala otomatis` | ikut menyala waktu login (bawaannya mati, hanya versi yang sudah dipaket) |

Tingkahnya berhenti selama obrolan serius, waktu dia tidur, dan waktu kotak ngobrol terbuka. Klik di luar badannya tetap sampai ke jendela di belakangnya.

Tingkah yang bisa diminta (juga ada di menu, `Tingkah`): `ngulet`, `jilat paw`, `jadi roti`, `mikir keras`, `baca buku`, `dengerin musik`, `pake kacamata item`, `pura-pura pingsan`, `bersin`, `kibasin bulu`, `ngambek`, `kagetin`, `liatin kursor`, `tepok kursor`, `terkam`, `kejar ekor`, `main benang`, `main gelembung`, `masuk kardus`, `moonwalk`, `push up`, `tidur ayam`, `mimpi`.

Yang dia pilih sendiri mengikuti jam yang sama dengan di terminal (`schedule.js`): lincah subuh dan sore, santai siang hari, mengantuk malam.

Kalimatnya tidak harus persis; kalau ragu dia tanya dulu.

## Riwayat obrolan

Obrolan di desktop disimpan di komputer ini saja, satu file per bulan, di folder `Alex/chats` (Mac: `~/Library/Application Support`, Windows: `%APPDATA%`). Dia bilang sekali sebelum mulai menyimpan. Isinya diacak ringan supaya tidak terbaca sekilas. Itu **bukan pengaman**: orang yang punya file ini dan kode Alex bisa membacanya.

Yang tidak pernah disimpan: kalimat bahaya dan obrolan sesudahnya, kata sandi dan data pribadi, yang kamu bilang rahasia, dan semuanya selama `jangan simpen cerita` berlaku.

Menghapus semuanya: tombol `Hapus riwayat` di ruang ngobrol (ditanya dulu), `Lupain semua` di tab `Soal lu`, atau bilang `lupain semua`. Dua yang terakhir juga menghapus ingatannya.

## Layar penuh

Kalau aplikasi lain mengisi satu layar (film, game, presentasi, juga jendela tanpa bingkai seukuran layar), Alex keluar dari layar itu dan balik waktu selesai. Pengingat tetap datang sebagai notifikasi tanpa suara. Di layar lain dia tidak terganggu. Kalau ragu, dia tetap di tempat. Klik `Munculkan` di menu kalau mau dia ada juga; matikan lewat `Ngumpet kalau ada yang layar penuh`.

Yang dilihat hanya nama aplikasi, letak, dan ukuran jendelanya, bukan isi atau judulnya. Di Mac tidak perlu izin apa pun. Kalau menu bar Mac disetel selalu sembunyi, jendela besar biasa tidak bisa dibedakan dari layar penuh, jadi dia tidak ngumpet. Di Windows belum pernah dites.

## Geser ikon (Mac)

Sesekali dia geser satu ikon desktop sedikit, paling sering sekali per 30 menit dan 5 kali sehari. Dia bilang dulu, lalu menunggu 10 menit. Dia memanjat ke ikonnya, lalu menyeretnya dengan gigi atau mendorongnya dengan kaki depan. Selama itu tidak ada tingkah atau balon lain; permintaanmu dikerjakan sesudahnya. Yang bisa menghentikannya hanya obrolan serius, layar terkunci, diangkat, atau aplikasinya ditutup. Yang berubah hanya letak ikon: `mischief.js` tidak punya perintah file sama sekali. Letak awalnya dicatat sebelum digeser, lalu dikembalikan waktu kamu bilang `balikin` atau `jangan usil`, dan waktu aplikasinya ditutup. Ikon yang sudah kamu pindah sendiri dibiarkan.

macOS akan bertanya sekali apakah Alex boleh mengontrol Finder. Kalau ditolak, dia diam saja. Kalau ikon desktopmu diurutkan otomatis atau pakai Stacks, dia tidak bisa menggeser apa pun. Di Windows fitur ini mati: kodenya ada di `icons-windows.js`, tapi belum pernah dites.

## English

`npm install`, then `npm start`. Click him for his panel (feed, ball, laser, hide and seek, pet, sleep, stay, size, home, his energy and your bond, and the chat box; the `About you` tab shows how close you are and what he knows about you, all optional and stored on this computer only, in the same memory the terminal uses; the small arrow folds the buttons away and that is remembered; Esc or a click elsewhere closes it), drag him to carry him, right-click for the menu. `climb`, `run`, `jump around`, `chase the cursor`, `chase the butterfly`, `play ball` (you can drag and throw it), `hide and seek` (click him), `play laser`, `here is a treat`, `bigger`, `smaller`, `normal size` (or Ctrl/Cmd + scroll on him), `stay still`, `you can play`, `go home`, `start at login`. Move the pointer back and forth over him to pet him; his energy, food and water are in the panel. Those drop slowly, also while the app is closed (8 hours at most at once); `here is a treat` and `give him water` fill them, and if nobody does he helps himself to a little. Nothing bad ever comes of it. When he is hungry, thirsty or sleepy and the terminal is open, he goes home for it (three times a day at most) and may come back; when it is closed he has a lunchbox. `stay here` stops those trips and is remembered, `you can go home when hungry` allows them again. Now and then he falls asleep in an odd place; a click wakes him, and he denies it. `run from far away` sends him to the horizon and back, `go home into the distance` home that way; now and then he comes and goes like that by himself. Lift him, shake him, spin him, throw him or keep clicking him and he objects; overdo it and he sulks with his back to you, until it wears off or you pet him, feed him or say `sorry`. Everything from the terminal version works too; type `list`.

Tricks, also in the menu: `stretch`, `groom yourself`, `be a loaf`, `think hard`, `read a book`, `listen to music`, `be cool`, `play dead`, `sneeze`, `shake it off`, `sulk`, `boo`, `watch the cursor`, `swat the cursor`, `pounce`, `chase your tail`, `play with yarn`, `blow bubbles`, `get in the box`, `do the moonwalk`, `do a push-up`, `power nap`, `dream`. What he does by himself follows the same hours as in the terminal (`schedule.js`): lively at dawn and dusk, lounging by day, sleepy at night.

**Chatting:** when his answer asks for one, the chat bar comes back by itself. It never takes the keyboard from the app you are in, and leaves after 45 seconds. `open chat` (or the `Chat` button, or the menu) stretches the panel into a small chat with the history; scroll up for older messages. The arrows button turns it into an ordinary window and back, with the same messages, place and draft; the last choice is remembered. Movements follow the system's reduced-motion setting.

**Chat history:** desktop chats are kept on this computer only, one file per month in `Alex/chats` in the app-data folder. He tells you once before he starts. The files are lightly scrambled against a casual glance; that is **not security**, anyone with the file and this source can read them. Never kept: talk about danger and what follows it, passwords and private numbers, anything you call a secret, and everything after `stop remembering`. `Delete history` in the chat room removes them; `Forget all` in the `About you` tab and saying `forget everything` do too, along with his memory.

**Fullscreen:** when another app fills a display (a film, a game, a presentation, a borderless window), he leaves that display and returns afterwards. Reminders still come, as a silent notification. When in doubt he stays. `Show` in the menu brings him out anyway, `Hide when something is fullscreen` switches it off. Only the app's name and the place and size of its windows are looked at. With a Mac menu bar that always hides, a maximised window can not be told from a fullscreen one, so there he does not hide. Untested on Windows.

**Nudging icons (Mac):** now and then he moves one desktop icon a little, after telling you first and waiting 10 minutes. He climbs up to it and drags it with his teeth or pushes it with his paws. Nothing else he does shows in between, and what you ask waits until he is done; only serious talk, a locked screen, picking him up or quitting stops him. At most once per 30 minutes and 5 times a day. Only the position changes, never a file. `no mischief` stops it and puts them back, `you can be naughty` allows it again, `put it back` restores them; quitting does too. macOS asks once whether Alex may control Finder; if you say no, he leaves it. Off on Windows, where it is untested.

**Windows package:** `Alex.exe` opens his home (the terminal version) in its own window as well, and he starts there. Not at login, and not when a terminal is already open. Untested on real Windows.

## Satu tempat dalam satu waktu / One place at a time

Claude Code is the third place: `ke claude` or `go to claude` sends him there while a session with the mod is open, and `manul/hooks/places.ts` follows the same rules with `claude.json`. When Claude Code closes, he comes back here or to the terminal by himself.

`mandiri/lib/presence.js` is used by both sides. Each app writes only its own file in `~/.alex-pet-presence/` (`home.json`, `out.json`): a heartbeat every 5 s, whether it is showing him, and its latest claim. The newest claim decides where he belongs. An app may show him when he belongs there and the other one no longer shows him. No heartbeat for 15 s, or the process is gone: he is free again.
