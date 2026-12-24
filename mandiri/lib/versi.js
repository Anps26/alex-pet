"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.KABAR_UPDATE = exports.ALAMAT_VERSI = exports.VERSI = void 0;
exports.versiDari = versiDari;
exports.lebihBaru = lebihBaru;
// Pemberitahuan versi baru. Cuma membaca plugin.json di GitHub, tidak mengirim data apa pun.
// VERSI harus sama dengan "version" di package.json.
exports.VERSI = '1.8.0';
exports.ALAMAT_VERSI = 'https://raw.githubusercontent.com/Anps26/alex-pet/main/mandiri/package.json';
exports.KABAR_UPDATE = '"ada update baru, bos!"';
function versiDari(teks) {
    return /"version"\s*:\s*"(\d+\.\d+\.\d+)"/.exec(teks)?.[1] ?? null;
}
function lebihBaru(a, b) {
    const x = a.split('.').map(Number);
    const y = b.split('.').map(Number);
    const i = [0, 1, 2].find(n => x[n] !== y[n]);
    return i !== undefined && x[i] > y[i];
}
