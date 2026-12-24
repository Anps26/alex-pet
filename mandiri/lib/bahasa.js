"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TEKS = exports.sebut = exports.HATI_EN = exports.GERAK_EN = exports.PILIHAN = void 0;
exports.bahasaDari = bahasaDari;
exports.pilihBahasa = pilihBahasa;
exports.terjemah = terjemah;
exports.kenali = kenali;
// Bahasa pet: Indonesia atau Inggris, mengikuti perangkat atau dipilih lewat `/manul lang`. Semua fungsi di sini murni.
const en_1 = require("./en");
// Pilihan `/manul lang`; "auto" = ikut perangkat.
exports.PILIHAN = ['id', 'en', 'auto'];
// Locale seperti en_ID, id-ID, zh-Hans_CN, en_US.UTF-8, atau en_US@rg=idzzzz.
const LOCALE = /^([a-z]{2,3})(?:[-_][a-z]{4})?(?:[-_]([a-z]{2}|\d{3}))?(?=$|[-_.@])/i;
// Indonesia kalau bahasanya id (kode lamanya "in") atau wilayahnya ID. Wilayah IN itu India, bukan Indonesia.
function bahasaDari(locale) {
    const teks = locale?.trim() ?? '';
    const cocok = LOCALE.exec(teks);
    if (!cocok)
        return 'en';
    const wilayah = /[@;]rg=([a-z]{2})/i.exec(teks)?.[1] ?? cocok[2];
    return /^(?:id|in)$/i.test(cocok[1]) || /^id$/i.test(wilayah ?? '') ? 'id' : 'en';
}
// Sumber pertama yang isinya benar-benar locale yang menentukan. C dan POSIX bukan bahasa siapa-siapa.
function pilihBahasa(sumber) {
    return bahasaDari(sumber.find(s => LOCALE.test(s?.trim() ?? '')));
}
// Terjemahkan satu kalimat balon. Yang tidak ada di daftar (jawaban model, dengkuran) dibiarkan.
function terjemah(kata, bahasa) {
    if (bahasa === 'id')
        return kata;
    if (Object.hasOwn(en_1.EN, kata))
        return en_1.EN[kata];
    // Kalimat berangka: angkanya sudah diisi, jadi dicari lewat polanya.
    const angka = /\d+/.exec(kata)?.[0];
    for (const tanda of angka ? ['{n}', '{m}'] : []) {
        const pola = kata.replace(angka, tanda);
        if (Object.hasOwn(en_1.EN, pola))
            return en_1.EN[pola].replace(tanda, angka);
    }
    return kata;
}
// Nama gerakan dan mood dalam bahasa Inggris. Yang pertama dipakai untuk ditampilkan, sisanya cuma dikenali.
exports.GERAK_EN = {
    injak: ['tail'],
    kepentok: ['bonk'],
    flip: ['flip', 'backflip'],
    mikir: ['think', 'thinking'],
    loncat: ['jump', 'hop'],
    ngulet: ['stretch'],
    bola: ['ball'],
    ngetik: ['type', 'typing'],
    joget: ['dance'],
    kaget: ['surprised', 'surprise'],
    ngintip: ['peek', 'peekaboo'],
    kupu: ['butterfly'],
    kardus: ['box'],
    kopi: ['coffee'],
    selimut: ['blanket'],
    guling: ['roll'],
};
exports.HATI_EN = {
    biasa: ['normal'],
    males: ['lazy'],
    caper: ['clingy'],
    ceria: ['cheerful'],
    jutek: ['grumpy'],
};
// Nama Indonesia atau Inggris, dua-duanya diterima di bahasa mana pun.
function kenali(daftar, nama) {
    const n = nama?.toLowerCase();
    return Object.keys(daftar).find(k => k === n || daftar[k].includes(n ?? ''));
}
const sebut = (daftar, nama, bahasa) => (bahasa === 'en' ? daftar[nama][0] : nama);
exports.sebut = sebut;
const semua = (daftar, bahasa) => Object.keys(daftar).map(k => (0, exports.sebut)(daftar, k, bahasa)).join(', ');
// Tulisan di luar balon.
exports.TEKS = {
    id: {
        perintah: 'Tampilkan atau sembunyikan Alexander',
        petunjuk: '[mood | lang id|en|auto | gerak <nama> | cerita | tanggal 12-31 <nama>]',
        marah: 'Siap-siap diomelin.',
        pilihMood: `Pilih salah satu: /manul mood ${semua(exports.HATI_EN, 'id')}`,
        mood: h => `Mood Alex: ${h}.`,
        gerak: g => `Nih, ${g}.`,
        pilihGerak: `Pilih salah satu: /manul gerak ${semua(exports.GERAK_EN, 'id')}`,
        spesial: 'Alexander punya sesuatu buat lu.',
        pergi: 'Alexander Maximus von Schwartz the 3rd undur diri.',
        datang: 'Alexander Maximus von Schwartz the 3rd telah tiba.',
        nurut: 'Alexander nurut.',
        dijawab: 'Dijawab Alexander.',
        bahasa: otomatis => `Alexander ngomong bahasa Indonesia${otomatis ? ' (otomatis, ikut perangkat)' : ''}. Ganti: /manul lang id, en, auto`,
        pilihBahasa: 'Pilih salah satu: /manul lang id, en, auto',
    },
    en: {
        perintah: 'Show or hide Alexander',
        petunjuk: '[mood | lang id|en|auto | gesture <name> | story | date 12-31 <name>]',
        marah: 'Brace yourself, a scolding is coming.',
        pilihMood: `Pick one: /manul mood ${semua(exports.HATI_EN, 'en')}`,
        mood: h => `Alex's mood: ${(0, exports.sebut)(exports.HATI_EN, h, 'en')}.`,
        gerak: g => `Here you go: ${(0, exports.sebut)(exports.GERAK_EN, g, 'en')}.`,
        pilihGerak: `Pick one: /manul gesture ${semua(exports.GERAK_EN, 'en')}`,
        spesial: 'Alexander has something for you.',
        pergi: 'Alexander Maximus von Schwartz the 3rd has taken his leave.',
        datang: 'Alexander Maximus von Schwartz the 3rd has arrived.',
        nurut: 'Alexander obeys.',
        dijawab: 'Answered by Alexander.',
        bahasa: otomatis => `Alexander speaks English${otomatis ? ' (auto, follows your device)' : ''}. Change it: /manul lang id, en, auto`,
        pilihBahasa: 'Pick one: /manul lang id, en, auto',
    },
};
