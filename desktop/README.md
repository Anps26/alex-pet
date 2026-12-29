# Alex di desktop

Terminal itu rumahnya Alex. Di sini dia lagi keluar main: jalan, lari, manjat pinggir layar, ngejar kupu-kupu, tidur di atas taskbar. Ingatannya sama dengan versi terminal (`~/.alex-pet.json`). Tidak memakai internet.
*The terminal is Alex's home; here he is out playing. Same memory, no network. English below.*

## Jalankan

Butuh Node.js 22.12+ untuk versi dari kode ini.

    cd desktop
    npm install
    npm start

`npm run package` membuat `Alex-desktop.app` (Mac) dan `Alex-Windows-desktop.zip` di `~/Documents`. `npm run check` menguji logikanya (sekitar satu menit).

Di paket Windows, `Alex.exe` juga membuka rumahnya (versi terminal) di jendela sendiri, dan Alex mulai di sana. Tidak begitu waktu menyala otomatis, atau kalau terminalnya sudah terbuka. Belum pernah dites di Windows sungguhan.

## Pakai

| Lakukan | Dia |
| --- | --- |
| klik | kotak ngobrol terbuka; semua perintah versi terminal berlaku, `list` menampilkan daftarnya |
| tahan lalu geser | diangkat; dilepas, dia jatuh atau nempel di pinggir layar |
| klik kanan, atau ikon mukanya di menu bar / taskbar | menu |
| `manjat`, `lari`, `lompat-lompat`, `kejar kursor`, `kejar kupu-kupu` | memperagakan |
| `main bola` | bola dilempar dan dia ambilin; bolanya juga bisa ditarik dan dilempar pakai mouse |
| `petak umpet` | ngumpet di pinggir layar; klik dia waktu ngintip |
| `main laser` | titik merah ikut kursor, dia kejar sampai `udahan` (paling lama 3 menit) |
| `nih ikan buat lu` | camilan jatuh, dia tangkap |
| gerakkan kursor bolak-balik di badannya | dielus: merem, mendengkur |
| `gedein`, `kecilin`, `ukuran normal`, atau Ctrl/Cmd + scroll di badannya | ganti ukuran; paling besar mengikuti layar terkecil |
| `jangan usil` / `boleh usil` / `balikin` | soal geser ikon, lihat di bawah |
| `diem dulu` / `main lagi` | berhenti / boleh keliaran |
| `pulang` | balik ke terminal; di terminal, `ayo main ke desktop` menyuruhnya keluar lagi |
| `nyala otomatis` / `jangan nyala otomatis` | ikut menyala waktu login (bawaannya mati, hanya versi yang sudah dipaket) |

Tingkahnya berhenti selama obrolan serius, waktu dia tidur, dan waktu kotak ngobrol terbuka. Klik di luar badannya tetap sampai ke jendela di belakangnya.

Kalimatnya tidak harus persis; kalau ragu dia tanya dulu.

## Geser ikon (Mac)

Sesekali dia geser satu ikon desktop sedikit, paling sering sekali per 30 menit dan 5 kali sehari. Dia bilang dulu, lalu menunggu 10 menit. Dia memanjat ke ikonnya, lalu menyeretnya dengan gigi atau mendorongnya dengan kaki depan. Selama itu tidak ada tingkah atau balon lain; permintaanmu dikerjakan sesudahnya. Yang bisa menghentikannya hanya obrolan serius, layar terkunci, diangkat, atau aplikasinya ditutup. Yang berubah hanya letak ikon: `mischief.js` tidak punya perintah file sama sekali. Letak awalnya dicatat sebelum digeser, lalu dikembalikan waktu kamu bilang `balikin` atau `jangan usil`, dan waktu aplikasinya ditutup. Ikon yang sudah kamu pindah sendiri dibiarkan.

macOS akan bertanya sekali apakah Alex boleh mengontrol Finder. Kalau ditolak, dia diam saja. Kalau ikon desktopmu diurutkan otomatis atau pakai Stacks, dia tidak bisa menggeser apa pun. Di Windows fitur ini mati: kodenya ada di `icons-windows.js`, tapi belum pernah dites.

## English

`npm install`, then `npm start`. Click him to chat, drag him to carry him, right-click for the menu. `climb`, `run`, `jump around`, `chase the cursor`, `chase the butterfly`, `play ball` (you can drag and throw it), `hide and seek` (click him), `play laser`, `here is a treat`, `bigger`, `smaller`, `normal size` (or Ctrl/Cmd + scroll on him), `stay still`, `you can play`, `go home`, `start at login`. Move the pointer back and forth over him to pet him. Everything from the terminal version works too; type `list`.

**Nudging icons (Mac):** now and then he moves one desktop icon a little, after telling you first and waiting 10 minutes. He climbs up to it and drags it with his teeth or pushes it with his paws. Nothing else he does shows in between, and what you ask waits until he is done; only serious talk, a locked screen, picking him up or quitting stops him. At most once per 30 minutes and 5 times a day. Only the position changes, never a file. `no mischief` stops it and puts them back, `you can be naughty` allows it again, `put it back` restores them; quitting does too. macOS asks once whether Alex may control Finder; if you say no, he leaves it. Off on Windows, where it is untested.

**Windows package:** `Alex.exe` opens his home (the terminal version) in its own window as well, and he starts there. Not at login, and not when a terminal is already open. Untested on real Windows.

## Satu tempat dalam satu waktu / One place at a time

`mandiri/lib/presence.js` is used by both sides. Each app writes only its own file in `~/.alex-pet-presence/` (`home.json`, `out.json`): a heartbeat every 5 s, whether it is showing him, and its latest claim. The newest claim decides where he belongs. An app may show him when he belongs there and the other one no longer shows him. No heartbeat for 15 s, or the process is gone: he is free again.
