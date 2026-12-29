"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tingkatDekat = void 0;
exports.rapikanDekat = rapikanDekat;
exports.tambahDekat = tambahDekat;
// Kedekatan: bertambah dari hari-hari dia diajak ngobrol, tidak pernah berkurang. Lama tidak datang tidak dihukum.
const kebiasaan_1 = require("./kebiasaan");
const SEHARI = 6; // paling banyak, supaya yang dihitung harinya dan bukan banyaknya ketikan
const AMBANG = [12, 45, 110]; // kira-kira 2, 8, dan 19 hari
function rapikanDekat(nilai, hariLama = 0) {
    const o = nilai;
    // Yang sudah memelihara dia sebelum ada fitur ini tidak mulai dari nol.
    if (!o || ![o.poin, o.hari, o.ke, o.kini].every(n => typeof n === 'number' && n >= 0 && Number.isFinite(n)))
        return { poin: Math.round(hariLama * 3), hari: Math.round(hariLama), ke: 0, kini: 0 };
    return { poin: o.poin, hari: o.hari, ke: o.ke, kini: o.kini };
}
function tambahDekat(d, kini) {
    const ke = (0, kebiasaan_1.hariKe)(kini);
    if (d.ke !== ke)
        return { poin: d.poin + 1, hari: d.hari + 1, ke, kini: 1 };
    return d.kini >= SEHARI ? d : { ...d, poin: d.poin + 1, kini: d.kini + 1 };
}
const tingkatDekat = (d) => AMBANG.filter(n => d.poin >= n).length;
exports.tingkatDekat = tingkatDekat;
