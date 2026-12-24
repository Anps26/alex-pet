"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MINTA_DAFTAR = void 0;
exports.halamanDaftar = halamanDaftar;
const ID = [
    ['NGOBROL', ''], ['apa kabar', 'ajak ngobrol atau nanya apa saja'], ['17 x 6', 'suruh berhitung'],
    ['SURUH DIA', ''], ['sini', 'dia nyamperin'], ['sono', 'dia minggir'], ['rebahan', 'dia rebahan'], ['guling', 'dia guling-guling'], ['joget', 'dia joget'], ['ngulet', 'dia meregangkan badan'], ['gelinding', 'gelinding sampai nabrak tembok'], ['injak', 'ekornya keinjek'], ['kepentok', 'kejatuhan panci'], ['flip', 'salto'],
    ['URUS DIA', ''], ['/elus', 'dielus'], ['/bangun', 'dibangunkan'], ['/energi', 'lihat tenaganya'], ['/mood', 'suasana hatinya hari ini'], ['/cerita', 'dia bikin satu adegan'],
    ['TENTANG KAMU', ''], ['/nama Sam', 'kasih tahu namamu'], ['/panggil kapten', 'mau dipanggil apa'], ['/kenalan', 'kenalan ulang'], ['/tanggal 12-31 tahun baru', 'hari yang dirayakan'], ['/tanggal', 'lihat daftar tanggal'], ['/tanggal hapus 12-31', 'hapus tanggal'],
    ['LAINNYA', ''], ['/lang id | en | auto', 'ganti bahasa'], ['/list', 'daftar ini'], ['/keluar', 'dia pamit, lalu program ditutup'],
];
const EN = [
    ['CHAT', ''], ['how are you', 'chat or ask him things'], ['17 x 6', 'make him do maths'],
    ['TELL HIM', ''], ['come here', 'he comes over'], ['go away', 'he moves aside'], ['lie down', 'he lies down'], ['roll', 'he rolls around'], ['dance', 'he dances'], ['stretch', 'he stretches'], ['gelinding', 'rolls into the wall'], ['injak', 'steps on his own tail'], ['kepentok', 'a pan falls on him'], ['flip', 'backflip'],
    ['CARE', ''], ['/pet', 'pet him'], ['/bangun', 'wake him up'], ['/energy', 'see his energy'], ['/mood', 'his mood today'], ['/story', 'he acts out a little scene'],
    ['ABOUT YOU', ''], ['/name Sam', 'your name'], ['/call captain', 'what he calls you'], ['/kenalan', 'introductions again'], ['/date 12-31 new year', 'a day to celebrate'], ['/date', 'list your dates'], ['/tanggal hapus 12-31', 'remove a date'],
    ['OTHER', ''], ['/lang id | en | auto', 'change language'], ['/list', 'this list'], ['/quit', 'he says bye and the app closes'],
];
exports.MINTA_DAFTAR = /^(?:\/?(?:list|help|daftar|bantuan|menu)|\?)$/i;
function halamanDaftar(bahasa, halaman, kolom, tinggi) {
    const isi = bahasa === 'en' ? EN : ID;
    const muat = Math.max(1, tinggi - 2); // judul dan petunjuk di bawah
    const jumlah = Math.ceil(isi.length / muat);
    const potong = (t) => t.slice(0, Math.max(0, kolom - 1));
    const lebar = 26;
    const badan = isi.slice(halaman * muat, (halaman + 1) * muat).map(([a, b]) => potong(b ? `  ${a.padEnd(lebar)}${b}` : a));
    const judul = potong(bahasa === 'en' ? 'What Alex can do (type it, then press Enter)' : 'Alex bisa apa aja (ketik, lalu tekan Enter)');
    const lanjut = halaman + 1 < jumlah;
    const bawah = potong(bahasa === 'en' ? (lanjut ? `Enter: next page (${halaman + 1}/${jumlah})` : 'Enter: close') : lanjut ? `Enter: halaman berikutnya (${halaman + 1}/${jumlah})` : 'Enter: tutup');
    return { baris: [judul, ...badan, bawah], jumlah };
}
