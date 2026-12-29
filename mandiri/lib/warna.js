"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.dari256 = void 0;
exports.ke256 = ke256;
// Terminal tanpa truecolor cuma punya 256 warna: cari yang paling dekat, dari kubus warna atau deretan abu-abu.
const TINGKAT = [0, 95, 135, 175, 215, 255];
const dari256 = (n) => {
    if (n >= 232)
        return ((8 + (n - 232) * 10) * 0x010101);
    const k = n - 16;
    return (TINGKAT[Math.floor(k / 36)] << 16) | (TINGKAT[Math.floor(k / 6) % 6] << 8) | TINGKAT[k % 6];
};
exports.dari256 = dari256;
const simpanan = new Map();
function ke256(c) {
    const ada = simpanan.get(c);
    if (ada !== undefined)
        return ada;
    let [terbaik, jauh] = [16, Infinity];
    for (let n = 16; n < 256; n++) {
        const d = (0, exports.dari256)(n);
        const [r, g, b] = [16, 8, 0].map(s => ((c >> s) & 255) - ((d >> s) & 255));
        const j = r * r * 3 + g * g * 4 + b * b * 2;
        if (j < jauh)
            [terbaik, jauh] = [n, j];
    }
    simpanan.set(c, terbaik);
    return terbaik;
}
