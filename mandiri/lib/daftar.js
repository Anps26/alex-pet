"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MINTA_DAFTAR = void 0;
exports.halamanDaftar = halamanDaftar;
const ID = [
    ['Tanda / tidak wajib. Kalimat biasa juga dia ngerti.', ''],
    ['NGOBROL', ''], ['apa kabar', 'ajak ngobrol atau nanya apa saja'], ['17 x 6', 'berhitung, ubah satuan, tanggal'], ['gua mau cerita', 'dia dengerin'], ['apa yang lu inget', 'cerita yang dia ingat'], ['lupain itu', 'hapus cerita yang barusan'], ['lupain semua', 'hapus semua ingatannya'], ['jangan simpen cerita', 'berhenti mengingat'],
    ['MAIN', ''], ['main bola', 'lempar, dia ambilin'], ['petak umpet', 'tebak dia ngumpet di mana'], ['main laser', 'dia ngejar titik merah'], ['nih ikan buat lu', 'camilan jatuh, dia tangkap'], ['udahan', 'berhenti main'], ['tebak-tebakan', 'dia kasih tebakan'], ['kuis', 'soal pengetahuan'], ['tebak angka', 'tebak angka di kepalanya'], ['suit', 'batu, gunting, kertas'], ['kasih jokes', 'juga: pantun, gombalin, ramal gua'], ['lempar koin', 'juga: lempar dadu'],
    ['SURUH DIA', ''], ['sini', 'dia nyamperin'], ['sono', 'dia minggir'], ['rebahan', 'dia rebahan'], ['guling', 'dia guling-guling'], ['joget', 'dia joget'], ['ngulet', 'dia meregangkan badan'], ['gelinding', 'gelinding sampai nabrak tembok'], ['injak', 'ekornya keinjek'], ['kepentok', 'kejatuhan panci'], ['flip', 'salto'],
    ['PINDAH TEMPAT', ''], ['ke kamar', 'juga: ke taman, ke meja kerja'], ['ke atap', 'lihat kota dan bulan'], ['latar auto', 'ikut jam dan kegiatannya'], ['latar polos', 'tanpa latar'], ['bikin hujan', 'juga: hujan petir, stop hujan'], ['kembang api dong', 'kembang api sebentar'],
    ['PENGINGAT (selama Alex terbuka)', ''], ['ingetin gua minum 1 jam lagi', 'sekali, pada waktunya'], ['ingetin jam 3 sore rapat', 'juga: besok jam 9, senin jam 10'], ['timer 25 menit', 'hitung mundur'], ['pengingat', 'lihat daftarnya'], ['batalin pengingat 1', 'juga: batalin semua pengingat'], ['matiin bel', 'juga: nyalain bel'],
    ['URUS DIA', ''], ['elus', 'dielus'], ['bangun', 'dibangunkan'], ['energi', 'lihat tenaganya'], ['mood', 'suasana hatinya hari ini'], ['cerita dong', 'dia bikin satu adegan'], ['kita deket ga', 'seberapa akrab kalian'],
    ['TENTANG KAMU', ''], ['nama gua Sam', 'kasih tahu namamu'], ['panggil gua kapten', 'mau dipanggil apa'], ['kenalan', 'kenalan ulang'], ['tanggal 12-31 tahun baru', 'hari yang dirayakan'], ['tanggal', 'lihat daftar tanggal'], ['hapus tanggal 12-31', 'hapus tanggal'], ['ulang tahun gua 20 mei', 'dihias pada harinya'],
    ['LAINNYA', ''], ['bahasa inggris', 'atau: /lang id | en | auto'], ['list', 'daftar ini'], ['keluar', 'dia pamit, lalu program ditutup'],
];
const EN = [
    ['The / is optional. Plain sentences work too.', ''],
    ['CHAT', ''], ['how are you', 'chat or ask him things'], ['17 x 6', 'maths, unit conversion, dates'], ['i need to vent', 'he listens'], ['what do you remember', 'stories he remembers'], ['forget that', 'erase the last story'], ['forget everything', 'erase his whole memory'], ['stop remembering', 'he stops taking notes'],
    ['PLAY', ''], ['play ball', 'you throw, he brings it back'], ['hide and seek', 'guess where he hides'], ['play laser', 'he chases the red dot'], ['here is a treat', 'it falls, he catches it'], ['stop', 'end the game'], ['riddle', 'he gives you a riddle'], ['quiz', 'trivia questions'], ['guess the number', 'the number in his head'], ['rock paper scissors', 'best of nothing'], ['tell me a joke', 'also: poem, roast me, fortune'], ['flip a coin', 'also: roll a dice'],
    ['TELL HIM', ''], ['come here', 'he comes over'], ['go away', 'he moves aside'], ['lie down', 'he lies down'], ['roll', 'he rolls around'], ['dance', 'he dances'], ['stretch', 'he stretches'], ['gelinding', 'rolls into the wall'], ['injak', 'steps on his own tail'], ['kepentok', 'a pan falls on him'], ['flip', 'backflip'],
    ['PLACES', ''], ['go to the bedroom', 'also: garden, desk'], ['go to the rooftop', 'city and moon'], ['background auto', 'follows the clock and his mood'], ['background off', 'no background'], ['make it rain', 'also: thunderstorm, stop the rain'], ['fireworks please', 'a short firework show'],
    ['REMINDERS (while Alex is open)', ''], ['remind me to drink in 1 hour', 'once, at that time'], ['remind me at 3pm to call mom', 'also: tomorrow at 9, on monday'], ['timer 25 minutes', 'countdown'], ['reminders', 'list them'], ['cancel reminder 1', 'also: cancel all reminders'], ['mute the bell', 'also: turn on the bell'],
    ['CARE', ''], ['pet', 'pet him'], ['wake up', 'wake him up'], ['energy', 'see his energy'], ['mood', 'his mood today'], ['tell me a story', 'he acts out a little scene'], ['how close are we', 'how attached he is'],
    ['ABOUT YOU', ''], ['my name is Sam', 'your name'], ['call me captain', 'what he calls you'], ['introductions', 'introductions again'], ['date 12-31 new year', 'a day to celebrate'], ['date', 'list your dates'], ['remove date 12-31', 'remove a date'], ['my birthday is may 20', 'decorated on the day'],
    ['OTHER', ''], ['speak indonesian', 'or: /lang id | en | auto'], ['list', 'this list'], ['quit', 'he says bye and the app closes'],
];
// Hanya kalau aplikasi desktopnya ada di komputer ini.
const KELUAR = {
    id: [['MAIN DI LUAR', ''], ['ayo main ke desktop', 'dia keluar, main di layar'], ['pulang', 'dipanggil pulang ke sini']],
    en: [['OUTSIDE', ''], ['go play on the desktop', 'he goes out onto the screen'], ['come home', 'call him back here']],
};
exports.MINTA_DAFTAR = /^(?:\/?(?:list|help|daftar|bantuan|menu)|\?)$/i;
function halamanDaftar(bahasa, halaman, kolom, tinggi, desktop = false) {
    const isi = [...(bahasa === 'en' ? EN : ID)];
    if (desktop)
        isi.splice(isi.findIndex(b => b[0] === 'LAINNYA' || b[0] === 'OTHER'), 0, ...KELUAR[bahasa]);
    const muat = Math.max(1, tinggi - 2); // judul dan petunjuk di bawah
    const jumlah = Math.ceil(isi.length / muat);
    const potong = (t) => t.slice(0, Math.max(0, kolom - 1));
    const lebar = 31;
    const badan = isi.slice(halaman * muat, (halaman + 1) * muat).map(([a, b]) => potong(b ? `  ${a.padEnd(lebar)}${b}` : a));
    const judul = potong(bahasa === 'en' ? 'What Alex can do (type it, then press Enter)' : 'Alex bisa apa aja (ketik, lalu tekan Enter)');
    const lanjut = halaman + 1 < jumlah;
    const bawah = potong(bahasa === 'en' ? (lanjut ? `Enter: next page (${halaman + 1}/${jumlah})` : 'Enter: close') : lanjut ? `Enter: halaman berikutnya (${halaman + 1}/${jumlah})` : 'Enter: tutup');
    return { baris: [judul, ...badan, bawah], jumlah };
}
