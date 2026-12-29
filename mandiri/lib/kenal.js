"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mirip = exports.sapaDia = exports.bacaPemilik = exports.rapikanNama = exports.LAMA_TUNGGU = exports.BATAS_PANGGIL = exports.BELUM_TAHU = void 0;
exports.rapikanPanggilan = rapikanPanggilan;
exports.bacaBalasan = bacaBalasan;
exports.BELUM_TAHU = { nama: '', panggil: '' }; // panggil kosong = "bos"
const BATAS_NAMA = 24;
exports.BATAS_PANGGIL = 12; // supaya balonnya tetap muat
exports.LAMA_TUNGGU = 3 * 60_000; // tidak dijawab selama ini: ya sudah, tidak ditanya lagi
// Hanya huruf, angka, spasi, titik, dan tanda hubung: tanpa tanda kutip atau karakter kendali.
const bersih = (isi, batas) => typeof isi !== 'string' ? '' : isi.normalize('NFC').replace(/[^\p{L}\p{M}\p{N} .-]/gu, ' ').replace(/\s+/g, ' ').trim().split(' ').slice(0, 3).join(' ').slice(0, batas).replace(/^[ .-]+|[ .-]+$/g, '');
const rapikanNama = (isi) => bersih(isi, BATAS_NAMA);
exports.rapikanNama = rapikanNama;
function rapikanPanggilan(isi) {
    const semua = bersih(isi, BATAS_NAMA);
    const kata = semua.length > exports.BATAS_PANGGIL ? semua.split(' ')[0] : semua;
    const p = kata.slice(0, exports.BATAS_PANGGIL);
    return /^(?:boss?|default)$/i.test(p) ? '' : p;
}
const bacaPemilik = (isi) => isi && typeof isi === 'object' ? { nama: (0, exports.rapikanNama)(isi.nama), panggil: rapikanPanggilan(isi.panggil) } : null;
exports.bacaPemilik = bacaPemilik;
// Semua kalimat ditulis dengan "bos"; di sini diganti panggilan pilihannya.
const sapaDia = (teks, panggil) => (panggil ? teks.replace(/\bboss?\b/gi, () => panggil) : teks);
exports.sapaDia = sapaDia;
const KUAT = /^(?:(?:halo|hai|hi|hey|oh|ok|oke)[ ,]+)?(nama (?:gua|gue|gw|saya|aku|ku)|namaku|my name is|my name's|panggil(?: aja| saja)?(?: (?:gua|gue|gw|saya|aku))?(?: aja| saja)?|(?:just |you can )?call me)[ :]+(.+)$/i;
const LEMAH = /^(?:gua|gue|gw|saya|aku|i am|i'm|im|it's|this is)\s+(.+)$/i;
const EKOR = /(?:[ ,]+(?:aja|saja|deh|dong|ya|sih|lex|alex|please|pls|thanks|makasih))+$/i;
const LEWATI = /^(?:skip|lewat|lewati|nanti|nanti aja|later|ga usah|gak usah|nggak usah|no thanks)[.! ]*$/i;
const TERSERAH = /^(?:terserah|bebas|apa aja|whatever|anything|up to you|you choose)(?: (?:lu|aja|deh))?[.! ]*$/i;
const NAMANYA = /^(?:nama (?:gua|gue|gw|saya|aku)?\s*(?:aja|saja)?|namaku aja|(?:just )?my name|by my name|sama aja)[.! ]*$/i;
const HORMAT = /^(?:mas|mbak|mba|bang|abang|kak|kakak|pak|bapak|bu|ibu|om|tante|koh|ko|ci|cici|mang|teh|teteh|aa|neng|cak|gus|bro|sis|mr|mrs|ms|miss|sir|dr|captain|kapten)$/i;
// Kata yang jelas bukan nama: perintah kerja, jawaban singkat, kata sambung.
const BUKAN_NAMA = new Set(`ok oke okay okey sip siap ya iya yes yep yup y n no nope ga gak ngga nggak enggak tidak bukan jangan boleh bisa lanjut lanjutkan lanjutin terus terusin teruskan gas gass gaskeun mulai start stop berhenti udah sudah
  selesai beres kelar done finish finished next continue proceed resume go run jalan jalankan jalanin coba cobain cek check test tes testing tests build deploy commit push pull merge rebase revert undo redo retry ulang ulangi
  lagi again fix fixed perbaiki benerin betulin betulkan bug bugs error errors debug debugging refactor review explain jelaskan jelasin update upgrade install uninstall add tambah tambahin tambahkan hapus delete remove create
  buat bikin buatin make write tulis edit ubah ganti change rename move copy read baca buka open close tutup lint format docs readme help tolong bantu bantuin show tampilkan lihat liat list search cari find grep status diff log
  logs branch git npm node yarn pnpm bun python docker kubernetes postgres postgresql mysql sqlite mongodb redis react vue angular svelte next nextjs vite tailwind typescript javascript java kotlin swift rust golang php laravel
  api backend frontend database server client main master development production staging dev prod local localhost auth login logout token summary summarize ringkas rangkum translate terjemahkan plan rencana approve approved
  setuju reject cancel batal clear reset save simpan skip why kenapa how gimana bagaimana what apa apaan who siapa when kapan where mana dimana which yang ini itu this that these those it here there sini situ
  kalau kalo jika if while pas saat waktu setelah sebelum after before later nanti dulu back balik lupa mau want need butuh harus should can could will would lagi sedang in on at of to the a an and or atau dan di ke dari
  untuk buat dengan sama for from with not bingung stuck capek cape laper lapar ngantuk tired hungry sick sakit sad sedih happy senang bosen bored bad good great nice cool mantap keren bagus jelek
  haha hahaha wkwk wkwkwk lol hmm hm eh oh ah wow hai halo hello hi hey thanks makasih thx thank terima kasih please pls sorry maaf salah wrong true false null undefined none first second one two three satu dua tiga semua all
  color colour warna biru merah hijau blue red green dark light gelap terang left right kiri kanan atas bawah top bottom default custom option opsi pilihan file files folder code kode function component button tombol page halaman
  mobile desktop version versi release publish ship audit optimize optimise improve clean cleanup simplify generate implement migrate migration schema seed config setup init analyze analyse investigate verify validate confirm
  konfirmasi cukup enough wait tunggu sebentar bentar everything nothing something quick cepat slow lambat json yaml html css sql csv pdf markdown regex cron webhook email password user admin
  fungsi endpoint sure yess okee yoi iyaa yup yeah nah betul benar tepat correct perfect exactly absolutely definitely agree agreed setujui same both neither either nevermind silakan silahkan kerjakan kerjain lakukan hentikan batalkan eksekusi
  execute compact rerun recheck restart reload rollback sync bump squash import export stash checkout fetch rapiin rapihin beresin gaskan jalanin bereskan opus sonnet haiku
  mood energi energy elus pet lang guling gelinding joget dance roll jump sleep stretch sono`.split(/\s+/));
const mirip = (s) => /^\p{L}[\p{L}\p{M}.-]*$/u.test(s) && s.length >= 2 && s.length <= 16 && !BUKAN_NAMA.has(s.toLowerCase());
exports.mirip = mirip;
const kapital = (s) => /^\p{Lu}/u.test(s);
const polos = (s) => (0, exports.mirip)(s) && (kapital(s) || !/(?:.{3}(?:kan|nya|ing|tion|ize|ise)|.{5}in|js|db|sql)$/i.test(s));
// `ketat`: ada kemungkinan ketikannya buat Claude, jadi hanya kalimat perkenalan yang jelas yang diterima.
// null = bukan jawaban; diteruskan ke Claude apa adanya.
function bacaBalasan(teks, tahap, ketat) {
    const t = teks.trim();
    if (!t || t.length > 40 || /[\n\r?/\\`{}()[\]<>=_@#$%&*;|~]/.test(t))
        return null;
    const inti = t.replace(/[.! ]+$/, '');
    const kuat = KUAT.exec(inti);
    if (kuat) {
        if (ketat && /^panggil$/i.test(kuat[1]))
            return null; // "panggil fungsi itu" bisa jadi pekerjaan
        const isi = kuat[2].replace(EKOR, '').replace(/["']/g, '');
        const kata = isi.split(/\s+/);
        const bos = /^boss?$/i.test(isi);
        if (!bos && (kata.length > 3 || !kata.every(k => (0, exports.mirip)(k))))
            return null;
        return /nam/i.test(kuat[1]) ? { nama: isi } : { panggil: isi };
    }
    if (ketat)
        return null;
    if (LEWATI.test(t))
        return { lewat: true };
    if (tahap === 'panggil' && NAMANYA.test(t))
        return { panggil: '=nama' };
    if (tahap === 'panggil' && (TERSERAH.test(t) || /^boss?(?: aja)?$/i.test(inti)))
        return { panggil: 'bos' };
    const lemah = LEMAH.exec(inti);
    const isi = (lemah ? lemah[1] : inti).replace(EKOR, '');
    const kata = isi.split(/\s+/);
    const cocok = kata.length === 1
        ? lemah ? (0, exports.mirip)(isi) && kapital(isi) : polos(isi)
        : kata.length === 2 && ((HORMAT.test(kata[0]) && (0, exports.mirip)(kata[1])) || (tahap === 'nama' && kata.every(k => (0, exports.mirip)(k) && kapital(k))));
    if (!cocok)
        return null;
    return tahap === 'nama' ? { nama: isi } : { panggil: isi };
}
