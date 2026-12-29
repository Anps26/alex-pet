"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.kataTempat = exports.momenTempat = exports.kataCocok = exports.basah = exports.diLuar = void 0;
exports.cocok = cocok;
// Tingkahnya menyesuaikan latar yang sedang tampil: kalimat, gerakan, dan yang tidak pantas di sana. Modul murni.
// Tanpa latar (polos, atau layarnya sempit) tidak ada yang dipakai dari sini. Kalimatnya di ucapan.ts.
const aksi_1 = require("./aksi");
const ucapan_1 = require("./ucapan");
const diLuar = (d) => d.tempat === 'taman' || d.tempat === 'atap';
exports.diLuar = diLuar;
const basah = (d) => !!d?.cuaca && (0, exports.diLuar)(d);
exports.basah = basah;
const berlaku = (d) => [
    'selalu',
    ...((0, exports.basah)(d) ? [] : ['kering', d.malam ? 'malam' : 'siang']),
    ...(d.cuaca ? ['hujan'] : []),
    ...(d.cuaca === 'petir' ? ['petir'] : []),
];
const MOMEN = {
    kamar: { selalu: ['selonjor', 'roti', 'selimutan', 'gepeng'], siang: ['liatJendela'], malam: ['meremMelek', 'meringkuk'], hujan: ['denger', 'liatJendela'] },
    taman: { kering: ['guling', 'telentang', 'ngendus', 'ngincer'], siang: ['kupu', 'jemur', 'liatBurung'], malam: ['denger', 'liatBulan'], hujan: ['merinding', 'manyun'] },
    kerja: { selalu: ['ngetik', 'mikir', 'dagu', 'jagaKibor', 'garuk', 'beres'], malam: ['kucekMata', 'meremMelek'], hujan: ['denger'] },
    atap: { kering: ['ngelamun', 'nyender'], siang: ['jemur', 'liatBurung', 'kipas'], malam: ['liatBintang', 'liatBulan', 'telentang'], hujan: ['merinding', 'celingukan'] },
};
// Yang aneh kalau dilakukan di sana, misalnya buka kulkas di taman atau rebahan di rumput basah.
const LANGIT = ['liatBulan', 'liatBintang', 'liatBurung', 'liatLangit', 'jemur', 'kupu', 'kupuLirik', 'kupuIncar'];
const PERABOT = ['kulkas', 'liatJendela', 'selimutan', 'lampu'];
const REBAH = ['selonjor', 'telentang', 'gepeng', 'meringkuk', 'guling', 'gelinding', 'breakdance', 'kipas'];
const SIANG = ['liatBurung', 'liatLangit', 'jemur', 'kupu', 'kupuLirik', 'kupuIncar'];
const MALAM = ['liatBulan', 'liatBintang'];
function cocok(nama, d) {
    if (!nama || !d)
        return true;
    if (!(0, exports.diLuar)(d))
        return !LANGIT.includes(nama);
    return ![...PERABOT, ...((0, exports.basah)(d) ? [...LANGIT, ...REBAH] : d.malam ? SIANG : MALAM)].includes(nama);
}
const kataCocok = (kata, d) => cocok((0, aksi_1.lakonUntuk)(kata), d);
exports.kataCocok = kataCocok;
const momenTempat = (d) => (d ? berlaku(d).flatMap(n => MOMEN[d.tempat][n] ?? []) : []);
exports.momenTempat = momenTempat;
const kataTempat = (d) => berlaku(d).map(n => ({ bobot: n === 'hujan' || n === 'petir' ? 60 : 40, isi: ucapan_1.TEMPAT[d.tempat][n] }));
exports.kataTempat = kataTempat;
