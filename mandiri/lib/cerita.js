"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RUTIN = exports.adaCerita = exports.CERITA = void 0;
exports.pilihMomen = pilihMomen;
exports.pilihCerita = pilihCerita;
const tempat_1 = require("./tempat");
const ucapan_1 = require("./ucapan");
const schedule_1 = require("./schedule");
const MOMEN_UMUM = ['celingukan', 'garuk', 'napas', 'ngelamun', 'nengok', 'kedip', 'kedipPelan', 'kumis', 'dagu', 'kupingNaik', 'senyum', 'geserDuduk', 'denger', 'usapMuka', 'sneeze'];
const MOMEN_HATI = {
    biasa: [],
    males: ['gepeng', 'selonjor', 'nyender', 'napas', 'merem', 'dagu', 'melt', 'readBook'],
    caper: ['pose', 'lambai', 'ketokLayar', 'nempel', 'dudukManis', 'mirror', 'crown', 'faint'],
    ceria: ['siul', 'senyum', 'nyengir', 'pamerEkor', 'pose', 'guitar'],
    jutek: ['sinis', 'dengus', 'buangMuka', 'nyipit', 'lirik', 'eyeRoll', 'slowClap'],
};
const MOMEN_KHUSUS = {
    senin: ['gepeng', 'nyender', 'meremMelek', 'napas'],
    jumatSore: ['siul', 'pose', 'nyengir', 'pamerEkor'],
    gajian: ['hitung', 'ngelamun', 'nyengir'],
};
// Fajar dan senja mengintai, siang berjemur dan rebahan, malam meringkuk di sarang.
const MOMEN_IRAMA = {
    aktif: ['ngincer', 'ngendus', 'celingukan', 'kudaKuda', 'denger', 'pemanasan', 'pamerEkor'],
    santai: ['jemur', 'selonjor', 'gepeng', 'telentang', 'meremMelek', 'merem'],
    lelap: ['meringkuk', 'roti', 'selimutan', 'meremMelek', 'merem', 'mataNyala'],
};
// Menemani yang lagi kerja: dekat-dekat, larut malam sambil nahan ngantuk.
const MOMEN_DITEMANI = {
    aktif: MOMEN_IRAMA.aktif,
    santai: ['natap', 'dudukManis', 'nyender', 'roti', 'jemur', 'denger'],
    lelap: ['meremMelek', 'kucekMata', 'natap', 'roti', 'liatJam', 'nyender'],
};
const MOMEN_DEKAT = ['nempel', 'dudukManis', 'kedipPelan', 'natap', 'senyum']; // makin dekat makin sering
const LAPAR = ['jilatBibir', 'ngendus'];
const CAPEK = ['meremMelek', 'napas', 'kucekMata'];
// Satu momen yang belum lama ini dipakai. Lamanya dari tabel di durasi.ts.
function pilihMomen(d, lalu, acak) {
    const grup = [
        { bobot: 40, isi: schedule_1.SLOTS[d.bagian].moments },
        { bobot: 45, isi: d.waktu ? (d.ditemani ? MOMEN_DITEMANI : MOMEN_IRAMA)[d.waktu] : [] },
        { bobot: 30, isi: MOMEN_HATI[d.hati ?? 'biasa'] },
        { bobot: 30, isi: MOMEN_UMUM },
        { bobot: 20, isi: (d.khusus ?? []).flatMap(k => MOMEN_KHUSUS[k]) },
        { bobot: 8 * (d.dekat ?? 0), isi: MOMEN_DEKAT },
        { bobot: 90, isi: (0, tempat_1.momenTempat)(d.di) },
        { bobot: 15, isi: d.lapar > 45 ? LAPAR : [] },
        { bobot: 20, isi: d.energi < 40 ? CAPEK : [] },
    ];
    return timbang(grup.map(g => ({ bobot: g.bobot, isi: g.isi.filter(n => !lalu.includes(n) && !d.away?.includes(n) && (0, tempat_1.cocok)(n, d.di) && (0, schedule_1.fits)(n, d.bagian)) })), acak);
}
function timbang(semua, acak) {
    const grup = semua.filter(g => g.isi.length);
    if (!grup.length)
        return null;
    let r = acak() * grup.reduce((n, g) => n + g.bobot, 0);
    const isi = (grup.find(g => (r -= g.bobot) < 0) ?? grup.at(-1)).isi;
    return isi[Math.min(isi.length - 1, Math.floor(acak() * isi.length))];
}
exports.CERITA = {
    // Main bola sampai ngos-ngosan, minum, lalu selonjoran.
    bola: { bobot: 3, energi: 45, babak: [{ pose: 'tendangBola' }, { pose: 'ngos', kata: ucapan_1.CERITA_KATA.bola }, { pose: 'minum' }, { pose: 'selonjor' }] },
    // Ngincer kupu-kupu, meleset, lalu pura-pura tidak peduli.
    kupu: { bobot: 3, energi: 35, waktu: ['pagi', 'siang', 'sore'], babak: [{ pose: 'kupuLirik' }, { pose: 'kupuIncar' }, { pose: 'hap' }, { pose: 'celingukan' }, { pose: 'buangMuka', kata: ucapan_1.CERITA_KATA.kupu }] },
    // Nyium makanan, tengok kanan kiri, buka kulkas, ngemil.
    ngemil: { bobot: 2, kenyang: 15, babak: [{ pose: 'ngendus' }, { pose: 'celingukan' }, { pose: 'kulkas' }, { pose: 'ngemil' }, { pose: 'jilatBibir' }] },
    // Kelakuan kucing: gelasnya didorong, kaget sendiri, lalu siul-siul.
    gelas: { bobot: 2, babak: [{ pose: 'lirik' }, { pose: 'geserGelas' }, { pose: 'kaget' }, { pose: 'siul', kata: ucapan_1.CERITA_KATA.gelas }] },
    kopi: { bobot: 3, waktu: ['subuh', 'pagi'], babak: [{ pose: 'meremMelek' }, { pose: 'niupKopi' }, { pose: 'kopi' }, { pose: 'mataBulet' }, { pose: 'pemanasan', kata: ucapan_1.CERITA_KATA.kopi }] },
    gaya: { bobot: 2, babak: [{ pose: 'usapMuka' }, { pose: 'kumis' }, { pose: 'pose', kata: ucapan_1.CERITA_KATA.gaya }, { pose: 'kedip' }] },
    // Ekor sendiri dikejar, digigit, lalu ditiup-tiup.
    ekor: { bobot: 2, energi: 40, babak: [{ pose: 'ngincer' }, { pose: 'kejarEkor' }, { pose: 'gigitEkor' }, { pose: 'kaget' }, { pose: 'niupEkor' }] },
    silat: { bobot: 2, energi: 50, babak: [{ pose: 'pemanasan' }, { pose: 'kudaKuda' }, { pose: 'gedebuk', kata: ucapan_1.CERITA_KATA.silat }, { pose: 'usapBenjol' }] },
    bulan: { bobot: 3, waktu: ['malam', 'tengahMalam'], babak: [{ pose: 'liatBulan' }, { pose: 'ngelamun' }, { pose: 'napas' }, { pose: 'senyum' }] },
    ngantuk: { bobot: 2, waktu: ['malam', 'tengahMalam', 'subuh'], babak: [{ pose: 'nguap' }, { pose: 'meremMelek' }, { pose: 'kucekMata' }, { pose: 'roti' }] },
    // The genius slips out, and is wiped away before anyone can ask.
    genius: { bobot: 2, waktu: ['malam', 'tengahMalam'], babak: [{ pose: 'dagu' }, { pose: 'formula' }, { pose: 'celingukan' }, { pose: 'chess', kata: ucapan_1.CERITA_KATA.genius }] },
    // Looks in the mirror, crowns himself, and faints from his own beauty.
    diva: { bobot: 2, babak: [{ pose: 'mirror' }, { pose: 'crown' }, { pose: 'faint', kata: ucapan_1.CERITA_KATA.diva }] },
    dinner: { bobot: 2, kenyang: 15, waktu: ['malam'], babak: [{ pose: 'cook' }, { pose: 'kunyah' }, { pose: 'hiccup' }] },
    bedtime: { bobot: 2, waktu: ['tengahMalam'], babak: [{ pose: 'brushTeeth' }, { pose: 'phone', kata: ucapan_1.CERITA_KATA.bedtime }, { pose: 'nguap' }, { pose: 'roti' }] },
    dusk: { bobot: 2, waktu: ['sore'], babak: [{ pose: 'readBook' }, { pose: 'eyeRoll' }, { pose: 'guitar' }] },
    // Dipicu kejadian (lihat kerja.ts dan register.tsx).
    joget: { babak: [{ pose: 'joget' }] },
    kaget: { babak: [{ pose: 'kaget' }] },
    lulus: { babak: [{ pose: 'selebrasi' }, { pose: 'tepukTangan' }] },
    commit: { babak: [{ pose: 'cap' }] },
    push: { babak: [{ pose: 'lambai' }] },
    temani: { babak: [{ pose: 'dudukManis' }, { pose: 'kedipPelan' }] },
    // Menunggu giliran yang lama.
    tunggu: { babak: [{ pose: 'nunggu' }] },
    tungguJam: { babak: [{ pose: 'liatJam' }, { pose: 'napas' }] },
    tungguNgantuk: { tidur: true, babak: [{ pose: 'nguap' }, { pose: 'meremMelek' }] },
    kelar: { babak: [{ pose: 'kupingNaik' }, { pose: 'joget' }] },
    // Hari yang didaftarkan yang punya.
    pesta: { babak: [{ pose: 'selebrasi' }, { pose: 'tepukTangan' }, { pose: 'joget' }] },
};
const adaCerita = (n) => Object.hasOwn(exports.CERITA, n);
exports.adaCerita = adaCerita;
// Yang dipilihnya sendiri.
exports.RUTIN = Object.keys(exports.CERITA).filter(n => exports.CERITA[n].bobot);
function pilihCerita(d, lalu, acak) {
    const boleh = exports.RUTIN.filter(n => {
        const c = exports.CERITA[n];
        return n !== lalu && c.babak.every(b => !d.away?.includes(b.pose) && (0, tempat_1.cocok)(b.pose, d.di) && (0, schedule_1.fits)(b.pose, d.bagian)) && (!c.waktu || c.waktu.includes(d.bagian)) && d.energi >= (c.energi ?? 0) && !(c.energi && (d.hati === 'males' || (d.waktu !== undefined && d.waktu !== 'aktif')));
    });
    return timbang(boleh.map(n => ({ bobot: exports.CERITA[n].bobot, isi: [n] })), acak);
}
