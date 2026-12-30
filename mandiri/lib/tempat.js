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
    kamar: { selalu: ['selonjor', 'roti', 'selimutan', 'gepeng'], siang: ['liatJendela'], malam: ['meremMelek', 'meringkuk', 'phone'], hujan: ['denger', 'liatJendela'] },
    taman: { kering: ['guling', 'telentang', 'selonjor', 'ngendus', 'ngincer'], siang: ['kupu', 'jemur', 'liatBurung'], malam: ['denger', 'liatBulan', 'fireflies'], hujan: ['merinding', 'manyun', 'umbrella'] },
    kerja: { selalu: ['ngetik', 'mikir', 'dagu', 'jagaKibor', 'garuk', 'beres', 'selonjor'], malam: ['kucekMata', 'meremMelek', 'formula'], hujan: ['denger'] },
    atap: { kering: ['ngelamun', 'nyender', 'selonjor'], siang: ['jemur', 'liatBurung', 'kipas'], malam: ['liatBintang', 'liatBulan', 'telentang', 'telescope'], hujan: ['merinding', 'celingukan', 'umbrella'] },
};
// Yang aneh kalau dilakukan di sana, misalnya buka kulkas di taman atau rebahan di rumput basah.
const LANGIT = ['liatBulan', 'liatBintang', 'liatBurung', 'liatLangit', 'jemur', 'kupu', 'kupuLirik', 'kupuIncar', 'fireflies', 'telescope'];
const PERABOT = ['kulkas', 'liatJendela', 'windowDay', 'selimutan', 'lampu', 'cook', 'brushTeeth'];
const REBAH = ['swing', 'slide', 'digSand', 'selonjor', 'telentang', 'gepeng', 'meringkuk', 'guling', 'gelinding', 'breakdance', 'kipas', 'faint', 'melt', 'iceCream', 'phone', 'readBook', 'guitar', 'chess', 'formula'];
const SIANG = ['liatBurung', 'liatLangit', 'jemur', 'kupu', 'kupuLirik', 'kupuIncar'];
const MALAM = ['liatBulan', 'liatBintang', 'fireflies', 'telescope'];
function cocok(nama, d) {
    if (nama === 'umbrella')
        return (0, exports.basah)(d); // spontaneous only when he gets wet
    if (!nama || !d)
        return true;
    if (!(0, exports.diLuar)(d))
        return !LANGIT.includes(nama);
    return ![...PERABOT, ...((0, exports.basah)(d) ? [...LANGIT, ...REBAH] : d.malam ? SIANG : MALAM)].includes(nama);
}
// Nobody praises the sun while it rains.
const CERAH = /matahari|cerah|jingga|silau|awannya|\bsun(?:ny|set)?\b/i;
const cuacanya = (kata, d) => !d?.cuaca || !CERAH.test(kata);
const kataCocok = (kata, d) => cocok((0, aksi_1.lakonUntuk)(kata), d) && cuacanya(kata, d);
exports.kataCocok = kataCocok;
const momenTempat = (d) => (d ? berlaku(d).flatMap(n => MOMEN[d.tempat][n] ?? []) : []);
exports.momenTempat = momenTempat;
const kataTempat = (d) => berlaku(d).map(n => ({ bobot: n === 'hujan' || n === 'petir' ? 60 : 40, isi: ucapan_1.TEMPAT[d.tempat][n]?.filter(x => cuacanya(x, d)) }));
exports.kataTempat = kataTempat;
