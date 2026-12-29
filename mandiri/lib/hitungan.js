"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.angkaDisebut = angkaDisebut;
exports.hitungLengkap = hitungLengkap;
exports.hitung = hitung;
exports.tulisAngka = tulisAngka;
exports.sifatAngka = sifatAngka;
exports.ubahSatuan = ubahSatuan;
exports.bacaHari = bacaHari;
exports.hariDisebut = hariDisebut;
exports.jawabWaktu = jawabWaktu;
// Berhitung, mengubah satuan, dan urusan tanggal. Modul murni, tanpa eval.
const kata_1 = require("./kata");
// ---------- angka ----------
const SATUAN = {
    nol: 0, satu: 1, dua: 2, tiga: 3, empat: 4, lima: 5, enam: 6, tujuh: 7, delapan: 8, sembilan: 9, sepuluh: 10, sebelas: 11, seratus: 100, seribu: 1000, sejuta: 1e6, setengah: 0.5,
    zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19,
    twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90,
};
const KALI = { belas: 0, puluh: 10, ratus: 100, hundred: 100, ribu: 1e3, rb: 1e3, k: 1e3, thousand: 1e3, juta: 1e6, jt: 1e6, million: 1e6, miliar: 1e9, milyar: 1e9, billion: 1e9, triliun: 1e12, trillion: 1e12 };
const OP = {
    '+': '+', tambah: '+', ditambah: '+', plus: '+', '-': '-', kurang: '-', dikurang: '-', dikurangi: '-', minus: '-', '*': '*', x: '*', kali: '*', dikali: '*', dikalikan: '*', times: '*',
    '/': '/', ':': '/', bagi: '/', dibagi: '/', over: '/', '^': '^', pangkat: '^', dipangkatkan: '^', mod: 'mod', modulo: 'mod', '%': '%', persen: '%', percent: '%', '(': '(', ')': ')', '!': '!', faktorial: '!', factorial: '!',
    kuadrat: 'kuadrat', squared: 'kuadrat', kubik: 'kubik', cubed: 'kubik', akar: 'akar', sqrt: 'akar', dari: 'dari', of: 'dari',
};
function bacaAngka(s, en) {
    s = s.replace(/[.,]+$/, '');
    if (/^\d{1,3}(?:\.\d{3})+(?:,\d+)?$/.test(s) && (!en || (s.match(/\./g) ?? []).length > 1))
        return Number(s.replace(/\./g, '').replace(',', '.'));
    if (/^\d{1,3}(?:,\d{3})+(?:\.\d+)?$/.test(s))
        return Number(s.replace(/,/g, ''));
    return Number(s.replace(',', '.'));
}
// Deretan kata bilangan mulai dari i. Mengembalikan nilainya dan tempat berhentinya.
function kataAngka(k, i, en) {
    let jumlah = 0; // sudah dikali ribu/juta
    let kecil = null; // di bawah seribu
    let puluhan = Infinity; // "dua puluh tiga" boleh, "satu dua tiga" tidak
    const mulai = i;
    for (; i < k.length; i++) {
        const w = k[i];
        const n = /^\d/.test(w) ? bacaAngka(w, en) : SATUAN[w];
        if (n !== undefined) {
            if (kecil !== null && (puluhan <= n || /^\d/.test(w)))
                break;
            kecil = (kecil ?? 0) + n;
            puluhan = n >= 1000 || n === 0.5 ? 0 : n >= 100 ? 100 : n >= 20 ? 10 : 0;
        }
        else if (w in KALI && kecil !== null) {
            const m = KALI[w];
            if (w === 'belas') {
                kecil += 10;
                puluhan = 0;
            }
            else if (m <= 100) {
                const akhir = kecil % 10 && kecil > 10 ? kecil % 10 : kecil; // dua ratus LIMA puluh
                kecil = kecil - akhir + akhir * m;
                puluhan = m;
            }
            else {
                jumlah += kecil * m;
                kecil = null;
                puluhan = Infinity;
            }
        }
        else if (w === 'and' && kecil !== null && kecil >= 100 && (k[i + 1] ?? '') in SATUAN)
            continue;
        else
            break;
    }
    return i === mulai ? null : [jumlah + (kecil ?? 0), i];
}
const bulat = (n) => (Math.abs(n) > 1e12 ? n : Math.round(n * 1000) / 1000);
class Salah extends Error {
}
function nilaiDari(t) {
    let i = 0;
    let persenAkhir = false;
    const atom = () => {
        const x = t[i++];
        if (x === '(') {
            const v = tambah();
            if (t[i++] !== ')')
                throw new Salah();
            return v;
        }
        if (x === '-')
            return -pangkat();
        if (x === 'akar') {
            if (t[i] === 'kuadrat')
                i++;
            if (t[i] === 'dari')
                i++;
            return Math.sqrt(pangkat());
        }
        if (typeof x !== 'number')
            throw new Salah();
        return x;
    };
    const akhiran = () => {
        let v = atom();
        for (;;) {
            if (t[i] === '!') {
                i++;
                if (v < 0 || v > 170 || v % 1)
                    throw new Salah();
                let f = 1;
                for (let n = 2; n <= v; n++)
                    f *= n;
                v = f;
            }
            else if (t[i] === 'kuadrat') {
                i++;
                v = v * v;
            }
            else if (t[i] === 'kubik') {
                i++;
                v = v ** 3;
            }
            else if (t[i] === '%' && typeof t[i + 1] === 'number') {
                i++;
                v = v % atom();
            }
            else if (t[i] === '%') {
                i++;
                v /= 100;
                persenAkhir = true;
                if (t[i] === 'dari') {
                    i++;
                    persenAkhir = false;
                    v *= akhiran();
                }
            }
            else
                return v;
        }
    };
    const pangkat = () => { const a = akhiran(); if (t[i] === '^') {
        i++;
        return a ** pangkat();
    } return a; };
    const kali = () => {
        let a = pangkat();
        while (t[i] === '*' || t[i] === '/' || t[i] === 'mod') {
            const o = t[i++];
            const b = pangkat();
            persenAkhir = false;
            if (o !== '*' && b === 0)
                throw new RangeError('nol');
            a = o === '*' ? a * b : o === '/' ? a / b : a % b;
        }
        return a;
    };
    function tambah() {
        let a = kali();
        while (t[i] === '+' || t[i] === '-') {
            const o = t[i++];
            persenAkhir = false;
            let b = kali();
            if (persenAkhir)
                b *= a; // 50000 - 20%
            a = o === '+' ? a + b : a - b;
        }
        return a;
    }
    const hasil = tambah();
    if (i !== t.length)
        throw new Salah();
    return hasil;
}
// "lima puluh" atau "50" saja, tanpa kata lain selain basa-basi.
function angkaDisebut(teks) {
    const k = ((0, kata_1.dasar)(teks).match(/\d+|[a-z]+/g) ?? []).filter(w => !['kayaknya', 'mungkin', 'angka', 'maybe', 'is', 'it', 'the', 'number', 'hmm', 'coba', 'deh', 'ya', 'lex', 'alex'].includes(w));
    const a = k.length ? kataAngka(k, 0, false) : null;
    return a && a[1] === k.length ? a[0] : null;
}
function hitungLengkap(teks, en = false) {
    const rata = /\b(?:rata[ -]?rata|average|mean)\b(?: (?:dari|of))? ((?:\d+(?:[.,]\d+)?(?:\s*(?:,|dan|and|&|\s)\s*)?){2,})/.exec((0, kata_1.dasar)(teks));
    if (rata) {
        const n = (rata[1].match(/\d+(?:[.,]\d+)?/g) ?? []).map(x => Number(x.replace(',', '.')));
        return n.length < 2 ? null : { hasil: bulat(n.reduce((a, b) => a + b, 0) / n.length) };
    }
    const t = (0, kata_1.dasar)(teks).replace(/\u00d7/g, '*').replace(/\u00f7/g, '/').replace(/\*\*/g, '^').replace(/\bto the power of\b/g, '^').replace(/\bdivided by\b/g, '/').replace(/\bmultiplied by\b/g, '*').replace(/\bsisa (?:dari )?(?:pembagian )?(\d+) (?:bagi|dibagi|\/) (\d+)/g, '$1 mod $2').replace(/\bremainder of (\d+) (?:divided by|\/) (\d+)/g, '$1 mod $2').replace(/\b(?:setengah|separo|separuh|half)(?: dari| of)? (\d)/g, '0.5 * $1').replace(/\b(?:seperempat|a quarter|quarter)(?: dari| of)? (\d)/g, '0.25 * $1').replace(/\b(?:harga )?(\d[\d.,]*) ?(rb|ribu|k|jt|juta)? (?:di|with |with a |dapet )?(?:diskon|discount|off) (\d+) ?(?:%|persen|percent)/g, '$1 $2 - $3%').replace(/\b(?:diskon|discount) (\d+) ?(?:%|persen|percent) (?:dari|of|on|off) (?:harga )?(\d[\d.,]*) ?(rb|ribu|k|jt|juta)?/g, '$2 $3 - $1%').replace(/\bsquare root\b/g, 'akar').replace(/\bdi ?bagi (?:sama|dengan)\b/g, '/');
    // Jam, tanggal, nomor telepon, dan "24/7" bukan hitungan.
    if (/\b\d{4}-\d{1,2}-\d{1,2}\b|\b\d{1,2}[/-]\d{1,2}[/-]\d{2,4}\b|(?<![\d.,])0\d{2,}\b|\b24\/7\b/.test(t))
        return null;
    if (/\b\d{1,2}:\d{2}\b/.test(t))
        return null;
    // "skor 3-0", "7-8 jam": pengurangan tanpa spasi hanya kalau pesannya memang cuma itu.
    if (/\d-\d/.test(t) && !/^(?:(?:berapa|hitung|hitungin|coba|what is|whats|lex|alex|hasil|dari)\s+)*[\d\s.,()+*x/^%-]+(?:=|\?|berapa|\s)*$/.test(t))
        return null;
    const k = t.match(/\d[\d.,]*|[a-z]+|[-+*/:^%()!]/g) ?? [];
    let terbaik = null;
    let deret = [];
    const periksa = () => {
        while (deret.length && typeof deret.at(-1) !== 'number' && !['!', '%', ')', 'kuadrat', 'kubik'].includes(deret.at(-1)))
            deret.pop();
        const angka = deret.filter(x => typeof x === 'number').length;
        const op = deret.some(x => typeof x === 'string' && !['(', ')', '-', 'dari'].includes(x) && !(x === '!' && angka === 1 && !/faktorial|factorial/.test(t) && !/^\s*\d+\s*!\s*(?:berapa|=)?\s*\??\s*$/.test(t))) || (angka >= 2 && deret.includes('-'));
        if (angka && op && !(angka === 1 && deret.at(-1) === '%') && (!terbaik || deret.length > terbaik.length))
            terbaik = deret;
        deret = [];
    };
    for (let i = 0; i < k.length;) {
        const a = kataAngka(k, i, en);
        if (a) {
            deret.push(a[0]);
            i = a[1];
            continue;
        }
        const w = k[i++];
        const o = Object.hasOwn(OP, w) ? OP[w] : undefined;
        const awalBoleh = o === 'akar' || o === '(' || o === '-';
        if (o && (deret.length || awalBoleh))
            deret.push(o);
        else
            periksa();
    }
    periksa();
    if (!terbaik)
        return null;
    try {
        const n = nilaiDari(terbaik);
        return Number.isFinite(n) ? { hasil: bulat(n) } : null;
    }
    catch (e) {
        return e instanceof RangeError ? { nol: true } : null;
    }
}
// Hasil hitungannya saja (dipertahankan untuk pemakaian lama).
function hitung(t) {
    const h = hitungLengkap(t);
    return h && 'hasil' in h ? h.hasil : null;
}
function tulisAngka(n, en) {
    if (Math.abs(n) >= 1e15)
        return n.toExponential(3).replace('e+', ' x 10^').replace('.', en ? '.' : ',');
    const [a, b] = String(Math.abs(n)).split('.');
    const utuh = a.length > 4 ? a.replace(/\B(?=(\d{3})+$)/g, en ? ',' : '.') : a;
    return `${n < 0 ? '-' : ''}${utuh}${b ? (en ? '.' : ',') + b : ''}`;
}
// ---------- sifat bilangan ----------
function sifatAngka(teks, en) {
    const t = (0, kata_1.dasar)(teks);
    const m = /\b(\d{1,9})\b/.exec(t);
    if (!m)
        return null;
    const n = Number(m[1]);
    if (/\b(?:prima|prime)\b/.test(t)) {
        let prima = n > 1;
        for (let i = 2; i * i <= n; i++)
            if (n % i === 0) {
                prima = false;
                break;
            }
        return en ? `${n} is ${prima ? '' : 'not '}a prime` : `${n} ${prima ? 'bilangan prima' : 'bukan prima'}`;
    }
    if (/\b(?:kabisat|leap)\b/.test(t)) {
        const ya = (n % 4 === 0 && n % 100 !== 0) || n % 400 === 0;
        return en ? `${n} is ${ya ? '' : 'not '}a leap year` : `${n} ${ya ? 'tahun kabisat' : 'bukan kabisat'}`;
    }
    if (/\b(?:genap|ganjil|odd|even)\b/.test(t))
        return en ? `${n} is ${n % 2 ? 'odd' : 'even'}` : `${n} ${n % 2 ? 'ganjil' : 'genap'}`;
    return null;
}
// ---------- satuan ----------
const UKURAN = [
    ['km|kilo ?meter|kilometers?', 1000, 'p'], ['m|meter|meters?', 1, 'p'], ['cm|centi ?meter|senti ?meter|centimeters?', 0.01, 'p'], ['mm|mili ?meter|millimeters?', 0.001, 'p'], ['mil|miles?', 1609.344, 'p'], ['kaki|feet|foot|ft', 0.3048, 'p'], ['inci|inch|inches', 0.0254, 'p'], ['yards?', 0.9144, 'p'],
    ['kg|kilo|kilogram|kilograms?', 1000, 'b'], ['g|gr|gram|grams?', 1, 'b'], ['mg|miligram|milligrams?', 0.001, 'b'], ['ons', 100, 'b'], ['oz|ounces?', 28.349523, 'b'], ['pon|pounds?|lbs?', 453.59237, 'b'], ['ton|tons|tonnes?', 1e6, 'b'], ['kuintal', 1e5, 'b'],
    ['detik|seconds?', 1, 'w'], ['menit|minutes?', 60, 'w'], ['jam|hours?', 3600, 'w'], ['hari|days?', 86400, 'w'], ['minggu|weeks?', 604800, 'w'],
    ['l|liter|liters?|litres?', 1, 'v'], ['ml|mililiter|milliliters?', 0.001, 'v'],
    ['celcius|celsius|c', 1, 's'], ['fahrenheit|f', 2, 's'], ['kelvin', 3, 's'],
];
const cariUkuran = (w) => UKURAN.find(([p]) => new RegExp(`^(?:${p})$`).test(w));
const NAMA_UKURAN = `(?:${UKURAN.map(u => u[0]).join('|')})`;
const ANGKA = String.raw `(-?\d[\d.,]*|se|satu|one|a|an)`;
function ubahSatuan(teks, en) {
    const t = (0, kata_1.dasar)(teks).replace(/\bderajat|degrees?\b/g, ' ').replace(/\s+/g, ' ');
    const kaki = /\b(\d) ?(?:ft|feet|foot|kaki|') ?(\d{1,2})\b/.exec(t);
    if (kaki && /\b(?:cm|centi\w*|senti\w*|m|meter)\b/.test(t))
        return `${kaki[1]} ft ${kaki[2]} = ${tulisAngka(Math.round((Number(kaki[1]) * 12 + Number(kaki[2])) * 25.4) / 10, en)} cm`;
    if (/\b(?:setengah|half(?: an?)?) (?:jam|hour)\b.*\b(?:menit|minutes?)\b|\b(?:minutes?|menit)\b.*\bhalf an hour\b/.test(t))
        return en ? 'half an hour = 30 minutes' : 'setengah jam = 30 menit';
    let m = new RegExp(`${ANGKA} ?(${NAMA_UKURAN})\\b(?: (?:itu|sama|dengan|ada|ke|to|in|jadi|adalah|berapa|is|equals|how|many|convert|dalam|setara))*(?: ?= ?)?(?: (?:berapa))? ?(?<![a-z])(${NAMA_UKURAN})\\b`).exec(t);
    let [jumlah, dari, ke] = m ? [m[1], m[2], m[3]] : ['', '', ''];
    if (!m) {
        m = new RegExp(`\\b(?:how many|berapa) (${NAMA_UKURAN}) (?:are (?:there )?)?(?:in|dalam|is|itu|sama dengan) (?:${ANGKA} ?)?(${NAMA_UKURAN})\\b`).exec(t);
        if (!m)
            return null;
        [ke, jumlah, dari] = [m[1], m[2] ?? '1', m[3]];
    }
    const a = cariUkuran(dari);
    const b = cariUkuran(ke);
    if (!a || !b || a[2] !== b[2] || a === b)
        return null;
    const n = /\d/.test(jumlah) ? bacaAngka(jumlah, en) : 1;
    if (!Number.isFinite(n))
        return null;
    let hasil = (n * a[1]) / b[1];
    if (a[2] === 's') {
        const c = a[1] === 1 ? n : a[1] === 2 ? ((n - 32) * 5) / 9 : n - 273.15;
        hasil = b[1] === 1 ? c : b[1] === 2 ? (c * 9) / 5 + 32 : c + 273.15;
    }
    return `${tulisAngka(n, en)} ${dari} = ${tulisAngka(bulat(hasil), en)} ${ke}`;
}
// ---------- waktu ----------
const HARI = { id: ['minggu', 'senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu'], en: ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'] };
const BULAN = {
    id: ['januari', 'februari', 'maret', 'april', 'mei', 'juni', 'juli', 'agustus', 'september', 'oktober', 'november', 'desember'],
    en: ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'],
};
const PERAYAAN = [
    [/\b(?:natal|christmas|xmas)\b/, 12, 25], [/\b(?:tahun baru|new ?years?)\b(?! (?:imlek|cina|china|chinese|islam|hijriah))/, 1, 1], [/\b(?:hari kemerdekaan|kemerdekaan|17an|tujuh belasan|agustusan)\b/, 8, 17], [/\bvalentine\w*\b/, 2, 14], [/\bhalloween\b/, 10, 31], [/\bhari kartini\b/, 4, 21], [/\bhari pahlawan\b/, 11, 10], [/\bhari ibu\b/, 12, 22],
];
const HARI_MS = 86_400_000;
const pada = (d, geser = 0) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + geser);
const beda = (a, b) => Math.round((pada(b).getTime() - pada(a).getTime()) / HARI_MS);
const sebut = (d, en) => en ? `${HARI.en[d.getDay()]}, ${BULAN.en[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}` : `${HARI.id[d.getDay()]}, ${d.getDate()} ${BULAN.id[d.getMonth()]} ${d.getFullYear()}`;
const cariBulan = (w) => { for (const b of [BULAN.id, BULAN.en]) {
    const i = b.findIndex(n => n === w || (w.length >= 3 && w !== 'min' && n.slice(0, 3) === w));
    if (i >= 0)
        return i;
} return -1; };
// "17 agustus 2027", "august 17", "12-31" tidak dipakai di sini.
function bacaHari(t, kini) {
    const m = /\b(\d{1,2})(?:st|nd|rd|th)? ([a-z]{3,9})(?: (\d{4}))?\b/.exec(t);
    const n = /\b([a-z]{3,9}) (\d{1,2})(?:st|nd|rd|th)?(?:,? (\d{4}))?\b/.exec(t);
    for (const [h, b, y] of [m && [m[1], m[2], m[3]], n && [n[2], n[1], n[3]]].filter(Boolean)) {
        const bulan = cariBulan(b);
        if (bulan < 0)
            continue;
        const d = new Date(y ? Number(y) : kini.getFullYear(), bulan, Number(h));
        if (d.getDate() !== Number(h))
            continue;
        if (!y && beda(kini, d) < 0)
            d.setFullYear(d.getFullYear() + 1);
        return d;
    }
    return null;
}
// Hari yang disebut: besok, lusa, 3 hari lagi, minggu depan, hari jumat. `null` = tidak ada.
function hariDisebut(t, kini) {
    const m = /\b(\d{1,3}) (?:hari|days?) (?:lagi|kemudian|later|from now)\b|\bin (\d{1,3}) days?\b/.exec(t);
    if (m)
        return pada(kini, Number(m[1] ?? m[2]));
    const l = /\b(\d{1,3}) (?:hari|days?) (?:yang )?(?:lalu|ago|kemarin)\b/.exec(t);
    if (l)
        return pada(kini, -Number(l[1]));
    if (/\b(?:kemarin lusa|day before yesterday)\b/.test(t))
        return pada(kini, -2);
    if (/\b(?:lusa|day after tomorrow)\b/.test(t))
        return pada(kini, 2);
    if (/\b(?:besok|tomorrow)\b/.test(t))
        return pada(kini, 1);
    if (/\b(?:kemarin|yesterday)\b/.test(t))
        return pada(kini, -1);
    if (/\b(?:minggu depan|next week)\b/.test(t))
        return pada(kini, 7);
    const tgl = bacaHari(t, kini);
    if (tgl)
        return tgl;
    for (const b of [HARI.id, HARI.en]) {
        const i = b.findIndex((n, x) => new RegExp(x === 0 && b === HARI.id ? `\\bhari ${n}\\b` : `\\b${n}\\b`).test(t));
        if (i >= 0)
            return pada(kini, (i - kini.getDay() + 7) % 7 || 7);
    }
    return null;
}
// `t` = ketikan yang sudah dibakukan (kata.ts), dipisah spasi.
function jawabWaktu(t, kini, en) {
    const jam = `${String(kini.getHours()).padStart(2, '0')}:${String(kini.getMinutes()).padStart(2, '0')}`;
    if (/^(?:(?:eh|lex|alex|bos|tolong|liat|cek|tau|lu|coba|do|you|know|hey|can|tell|me) )*(?:(?:sekarang |ini |udah |sih )*(?:jam|pukul) berapa|what time(?: is it)?|what is the time|the time|what time it is)(?: (?:sekarang|ini|ya|sih|udah|bos|lex|alex|dong|now|right|please|is it|di sini))*$/.test(t))
        return { jenis: 'jam', teks: jam };
    if (/\b(?:favorit|suka|favorite|like|buka|tutup|mulai)\b/.test(t))
        return null;
    const tgl = (teks) => ({ jenis: 'tanggal', teks });
    const umur = /\b(?:lahir|kelahiran|born)\b.*\b((?:19|20)\d{2})\b/.exec(t);
    if (umur && /\b(?:umur|usia|age|old)\b/.test(t)) {
        const n = kini.getFullYear() - Number(umur[1]);
        if (n >= 1 && n < 125)
            return tgl(en ? `${n}, or ${n - 1} if the birthday has not come yet` : `${n}, atau ${n - 1} kalo belum ulang tahun`);
    }
    const tujuan = () => {
        for (const [p, b, h] of PERAYAAN)
            if (p.test(t)) {
                const d = new Date(kini.getFullYear(), b - 1, h);
                if (beda(kini, d) < 0)
                    d.setFullYear(d.getFullYear() + 1);
                return d;
            }
        if (/\b(?:weekend|akhir pekan|akhir minggu)\b/.test(t))
            return pada(kini, (6 - kini.getDay() + 7) % 7);
        return hariDisebut(t, kini);
    };
    if (/\b(?:kapan|when|berapa hari|berapa lama|how many days|how long|tanggal berapa)\b/.test(t) && /\b(?:lebaran|idul|ramadan|puasa|imlek|nyepi|waisak|paskah|easter|eid|lunar)\b/.test(t))
        return tgl(en ? 'that date moves every year, check a calendar' : 'tanggalnya pindah tiap tahun, cek kalender');
    if (/\b(?:berapa hari (?:lagi|menuju|sampai|sampe)|how many days (?:until|till|to|left)|how long until|days until|berapa lama lagi)\b/.test(t) || (/\b(?:kapan|when)\b/.test(t) && !/\b(?:lu|you|gua|i|ditemukan|didirikan|invented|founded|merdeka|proklamasi)\b/.test(t) && PERAYAAN.some(([p]) => p.test(t)))) {
        const d = tujuan();
        if (!d)
            return null;
        const n = beda(kini, d);
        return tgl(n === 0 ? (en ? 'that is today' : 'hari ini tuh') : en ? `${n} day${n === 1 ? '' : 's'} to go, ${sebut(d, en)}` : `${n} hari lagi, ${sebut(d, en)}`);
    }
    if (/\b(?:hari apa|tanggal berapa|tanggal hari|what day|what date|what is the date|which day|the date today|today date)\b/.test(t) && !/\b(?:lahir|born|kejadian|perang|merdeka|proklamasi)\b/.test(t)) {
        const d = hariDisebut(t.replace(/\bhari ini\b/, ''), kini) ?? pada(kini);
        return tgl(sebut(d, en));
    }
    if (/\b(?:tahun berapa (?:sekarang|ini)|(?:sekarang|ini) tahun berapa|what year is (?:it|this))\b/.test(t))
        return tgl(String(kini.getFullYear()));
    if (/\b(?:bulan (?:apa|berapa) (?:sekarang|ini)|(?:sekarang|ini) bulan (?:apa|berapa)|what month is (?:it|this))\b/.test(t))
        return tgl((en ? BULAN.en : BULAN.id)[kini.getMonth()]);
    return null;
}
