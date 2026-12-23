"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SIFAT = exports.UCAP_HATI = exports.WATAK = exports.HATI = void 0;
exports.hatiHari = hatiHari;
// Mood harian: ditentukan dari tanggal, jadi semua sesi sepakat tanpa menyimpan apa pun.
exports.HATI = ['biasa', 'males', 'caper', 'ceria', 'jutek'];
function hatiHari(kini) {
    const d = new Date(kini);
    const nomor = d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate();
    return exports.HATI[((Math.imul(nomor, 2654435761) >>> 0) >>> 16) % exports.HATI.length];
}
// tingkah = peluang iseng, diam = pengali lama diam, bete = detik ngambek kalau diusir.
exports.WATAK = {
    biasa: { tingkah: 0.2, diam: 1, bete: 10 },
    males: { tingkah: 0.07, diam: 1.6, bete: 10 },
    caper: { tingkah: 0.45, diam: 0.5, bete: 14 },
    ceria: { tingkah: 0.3, diam: 0.8, bete: 5 },
    jutek: { tingkah: 0.12, diam: 1.2, bete: 20 },
};
exports.UCAP_HATI = {
    males: {
        sapa: ['*nguap* "males gua hari ni"', '*melek 1 mata* "oh, lu"'],
        santai: ['"mager parah"', '*gepeng* "jangan ajak gua"', '"gerak dikit capek"'],
        elus: ['*pasrah* "serah lu"', '*merem* "lanjut aja"'],
        bengong: ['*melongo* "males mikir"', '*natap* "lu aja yg kerja"'],
    },
    caper: {
        sapa: ['*lompat* "liat gua dong!"', '*nyundul* "kangen gaa?"'],
        santai: ['"bos.. bos.. bos.."', '*pose* "gua lucu kan"', '"elus gua napa"'],
        elus: ['*purr kenceng* "lagiii"', '*guling* "perut juga!"'],
        bengong: ['*natap* "notice gua"', '*kedip2* "halooo"'],
    },
    ceria: {
        sapa: ['*joget* "hari yang cerah!"', '*melambai* "haii bos!"'],
        santai: ['"mood gua bagus nih"', '*siul* "lalala~"', '"semangat, bos!"'],
        elus: ['*purr* "enak bangett"', '*nyengir* "sayang bos"'],
        bengong: ['*senyum* "bos keren"', '*natap* "gua bangga"'],
    },
    jutek: {
        sapa: ['*lirik* "oh. lu."', '*buang muka* "hm."'],
        santai: ['"jangan ganggu"', '*dengus* "apaan"', '"lagi ga mood"'],
        elus: ['*tepis* "ih, apaan"', '"ya udah, 1x aja"'],
        bengong: ['*natap sinis* "hmm"', '"gitu doang kerjaan?"'],
    },
};
// Untuk jawaban model.
exports.SIFAT = {
    biasa: '',
    males: 'Today you feel extra lazy: sleepy, unbothered, short answers.',
    caper: 'Today you crave attention: clingy, dramatic, asking to be noticed.',
    ceria: 'Today you are cheerful: upbeat and warmly encouraging.',
    jutek: 'Today you are grumpy and sassy, but never cruel or hurtful.',
};
