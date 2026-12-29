"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.jatuhTempo = exports.TELAT = exports.BATAS_PENGINGAT = void 0;
exports.rapikanPengingat = rapikanPengingat;
exports.pilihBatal = pilihBatal;
exports.sebutWaktu = sebutWaktu;
exports.bacaPengingat = bacaPengingat;
// Pengingat dan timer: membaca kalimatnya, menghitung waktunya, dan memilih yang sudah jatuh tempo. Modul murni; menyala hanya selama programnya terbuka.
const hitungan_1 = require("./hitungan");
const kata_1 = require("./kata");
const tanggal_1 = require("./tanggal");
const [DTK, MNT, JAM, HARI] = [1000, 60_000, 3_600_000, 86_400_000];
exports.BATAS_PENGINGAT = 20;
exports.TELAT = 2 * MNT; // lebih dari ini: diumumkan sebagai yang kelewat
const PANJANG_ISI = 60;
const PALING_JAUH = 366 * HARI;
function rapikanPengingat(nilai) {
    if (!Array.isArray(nilai))
        return [];
    return nilai
        .filter(x => Number.isFinite(x?.t) && typeof x?.isi === 'string')
        .map(x => ({ t: x.t, isi: (0, tanggal_1.rapikanLabel)(x.isi, PANJANG_ISI) }))
        .sort((a, b) => a.t - b.t)
        .slice(0, exports.BATAS_PENGINGAT);
}
const jatuhTempo = (semua, kini) => semua.filter(p => p.t <= kini);
exports.jatuhTempo = jatuhTempo;
// Yang dimaksud `batalin pengingat 2`, `... minum`, atau tanpa keterangan (boleh kalau cuma ada satu).
function pilihBatal(semua, apa) {
    if (apa === 'semua')
        return semua;
    if (!apa)
        return semua.length === 1 ? semua : [];
    if (/^\d+$/.test(apa))
        return semua.slice(Number(apa) - 1, Number(apa)).filter(() => Number(apa) > 0);
    return semua.filter(p => p.isi.toLowerCase().includes(apa.toLowerCase()));
}
// ---------- menyebut waktunya ----------
const dua = (n) => String(n).padStart(2, '0');
const tengahMalam = (ms, geser = 0) => { const d = new Date(ms); return new Date(d.getFullYear(), d.getMonth(), d.getDate() + geser); };
function sebutWaktu(t, kini, en) {
    const d = new Date(t);
    const jam = `${dua(d.getHours())}:${dua(d.getMinutes())}`;
    const pukul = en ? `at ${jam}` : `jam ${jam}`;
    const sisa = t - kini;
    if (sisa > 0 && sisa < 90 * DTK) {
        const n = Math.max(1, Math.round(sisa / DTK));
        return en ? `in ${n} second${n === 1 ? '' : 's'}` : `${n} detik lagi`;
    }
    if (sisa > 0 && sisa < 59.5 * MNT) {
        const n = Math.round(sisa / MNT);
        return en ? `in ${n} minutes (${jam})` : `${n} menit lagi (${jam})`;
    }
    const hari = Math.round((tengahMalam(t).getTime() - tengahMalam(kini).getTime()) / HARI);
    if (hari === 0)
        return en ? `today ${pukul}` : `hari ini ${pukul}`;
    if (hari === 1)
        return en ? `tomorrow ${pukul}` : `besok ${pukul}`;
    if (hari === -1)
        return en ? `yesterday ${pukul}` : `kemarin ${pukul}`;
    const tgl = (0, tanggal_1.sebutTanggal)(`${dua(d.getMonth() + 1)}-${dua(d.getDate())}`, en ? 'en' : 'id');
    return `${tgl}${d.getFullYear() === new Date(kini).getFullYear() ? '' : ` ${d.getFullYear()}`} ${pukul}`;
}
// ---------- membaca lamanya: "1 jam 30 menit", "sejam setengah", "25m", "half an hour" ----------
const KATA_ANGKA = 'nol|satu|dua|tiga|empat|lima|enam|tujuh|delapan|sembilan|sepuluh|sebelas|belas|puluh|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|fifteen|twenty|thirty|forty|fifty|sixty';
const N = `\\d+(?:[.,]\\d+)?|(?:${KATA_ANGKA})(?:[ -](?:${KATA_ANGKA}))*`;
const SATUAN = [[/^(?:d(?:e?t)|sec|s$)/, DTK], [/^(?:minggu|week)/, 7 * HARI], [/^m/, MNT], [/^(?:h(?:our|r|$)|j)/, JAM], [/^(?:hari|d)/, HARI]];
const lamaSatuan = (u) => SATUAN.find(([r]) => r.test(u.toLowerCase()))[1];
const BAGIAN = new RegExp(`(?:(${N})(?:( setengah| and a half))?\\s*(detik|dtk|seconds?|secs?|menit|mnt|mnit|minutes?|mins?|jam|hours?|hrs?|hari|days?|minggu|weeks?)|(\\d+(?:[.,]\\d+)?)([smhjd])|(setengah|half an?|seperempat|a quarter of an) (jam|hour)|(?:se|an? )(detik|menit|jam|hari|minggu|second|minute|hour|day|week))(?![a-z])( setengah(?! \\d)| and a half)?`, 'iy');
const angka = (s) => (/^\d/.test(s) ? Number(s.replace(',', '.')) : ((0, hitungan_1.angkaDisebut)(s) ?? 0));
function durasiDi(s, dari) {
    let [ms, akhir, i] = [0, -1, dari];
    for (;;) {
        BAGIAN.lastIndex = i;
        const m = BAGIAN.exec(s);
        if (!m)
            break;
        const satuan = lamaSatuan(m[3] ?? m[5] ?? m[7] ?? m[8]);
        const n = m[1] ? angka(m[1]) + (m[2] ? 0.5 : 0) : m[4] ? angka(m[4]) : m[6] ? (/^(?:seperempat|a q)/i.test(m[6]) ? 0.25 : 0.5) : 1;
        ms += (n + (m[9] ? 0.5 : 0)) * satuan;
        akhir = BAGIAN.lastIndex;
        i = akhir + /^(?:\s*,)?\s*(?:dan |and )?/i.exec(s.slice(akhir))[0].length;
    }
    return akhir < 0 ? null : { ms, akhir };
}
function cariLama(s) {
    let polos = null;
    for (const m of s.matchAll(/(?<![\p{L}\d.,:/-])[\p{L}\d]/gu)) {
        if (polos && m.index < polos.di[1])
            continue;
        const depan = s.slice(0, m.index);
        if (/\b(?:jam|pukul|pkl|at|tanggal|tgl)\s+$/i.test(depan))
            continue; // "jam 3 hari minggu"
        const d = durasiDi(s, m.index);
        if (!d)
            continue;
        const awal = /\b(?:dalam|dlm|in|within|after|setelah|abis|habis|for|selama)\s+$/i.exec(depan);
        const lagi = /^\s*(?:an\s+)?(?:lagi|lg|dari sekarang|kemudian|from now|later)\b/i.exec(s.slice(d.akhir));
        const sebelum = /^\s*(?:sebelum|before)\b/i.exec(s.slice(d.akhir));
        const hasil = { ms: d.ms, di: [awal?.index ?? m.index, d.akhir + (lagi ?? sebelum)?.[0].length || d.akhir], tanda: sebelum ? 'sebelum' : lagi || awal ? 'lagi' : null };
        if (hasil.tanda)
            return hasil;
        polos ??= hasil;
    }
    return polos;
}
const W = 'pagi|siang|sore|malam|malem|subuh|dini hari|morning|afternoon|evening|night';
const EKOR_W = `(?:\\s*(a\\.?m\\b\\.?|p\\.?m\\b\\.?)|\\s+(?:in the |at )?(${W})\\b(?:\\s+(?:ini|nanti)\\b)?)?`;
const waktuDari = (s) => {
    if (!s)
        return undefined;
    const t = s.toLowerCase();
    return /^a/.test(t) && t !== 'afternoon' ? 'am' : /^p\.?m/.test(t) ? 'pm' : /pagi|subuh|dini|morning/.test(t) ? 'pagi' : t === 'siang' ? 'siang' : /sore|afternoon/.test(t) ? 'sore' : 'malam';
};
const J1 = new RegExp(`\\b(?:jam|jm|pukul|pkl)\\s*(setengah )?(\\d{1,2}|(?:${KATA_ANGKA})(?: belas)?)(?:[:.](\\d{2}))?(?![\\d:])(?:\\s?-?an\\b)?(?:\\s+(lewat|lebih|kurang)\\s+(seperempat|${N})(?:\\s*(?:menit|mnt))?)?(?:\\s+(?:teng|tepat|pas)\\b)?${EKOR_W}`, 'i');
const J2 = new RegExp(`(?:\\bat\\s+|@\\s*)(\\d{1,2}|(?:${KATA_ANGKA}))(?:[:.](\\d{2}))?(?![\\d:])(?:\\s*o'?clock)?${EKOR_W}`, 'i');
const J3 = new RegExp(`\\b(?:at )?(half past|quarter past|quarter to) (\\d{1,2}|(?:${KATA_ANGKA}))\\b${EKOR_W}`, 'i');
const J4 = /(?<![\d.,:/-])(\d{1,2})(?:[:.](\d{2}))?\s*(a\.?m\b\.?|p\.?m\b\.?)/i;
const J5 = new RegExp(`(?<![\\d.,:/-])(\\d{1,2}):(\\d{2})(?![\\d:])${EKOR_W}`, 'i');
const J6 = /\b(?:at |pas |jam )?(noon|midday|tengah hari|midnight|tengah malam)\b/i;
function cariJam(s) {
    const jadi = (r, h, m, a, b) => ({ h: angka(h), m: m ? Number(m) : 0, pasti: /^0\d/.test(h) || angka(h) > 12 || angka(h) === 0, w: waktuDari(a ?? b), di: [r.index, r.index + r[0].length] });
    let r = J3.exec(s);
    if (r) {
        const j = jadi(r, r[2], undefined, r[3], r[4]);
        const ke = /to/i.test(r[1]);
        return { ...j, h: ke ? j.h - 1 || 12 : j.h, m: ke ? 45 : /^h/i.test(r[1]) ? 30 : 15 };
    }
    if ((r = J1.exec(s))) {
        const j = jadi(r, r[2], r[3], r[6], r[7]);
        if (r[1])
            return { ...j, h: j.h - 1 || 12, m: 30 };
        const geser = r[5] ? (/^sep/i.test(r[5]) ? 15 : angka(r[5])) : 0;
        if (!geser)
            return j;
        return /^k/i.test(r[4]) ? { ...j, h: j.h - 1 || 12, m: 60 - geser } : { ...j, m: geser };
    }
    if ((r = J4.exec(s)))
        return jadi(r, r[1], r[2], r[3]);
    if ((r = J2.exec(s)))
        return jadi(r, r[1], r[2], r[3], r[4]);
    if ((r = J5.exec(s)))
        return jadi(r, r[1], r[2], r[3], r[4]);
    if ((r = J6.exec(s)))
        return { h: 12, m: 0, pasti: false, w: /mid(?!d)|malam/i.test(r[1]) ? 'malam' : 'siang', di: [r.index, r.index + r[0].length] };
    return null;
}
// ---------- membaca harinya ----------
const NAMA_HARI = ['minggu|sunday', 'senin|monday', 'selasa|tuesday', 'rabu|wednesday', 'kamis|thursday', 'jumat|jum.at|friday', 'sabtu|saturday'];
const setengahHari = `(?:\\s+(${W})\\b)?`;
function cariHari(s, kini) {
    const di = (r) => [r.index, r.index + r[0].length];
    const hari = (n) => tengahMalam(kini, n);
    let r = new RegExp(`\\b(?:besok lusa|the day after tomorrow|day after tomorrow|lusa)\\b${setengahHari}`, 'i').exec(s);
    if (r)
        return { tgl: hari(2), w: waktuDari(r[1]), di: di(r) };
    if ((r = new RegExp(`\\b(?:besok|besuk|bsk|tomorrow|tmrw?)\\b${setengahHari}`, 'i').exec(s)))
        return { tgl: hari(1), w: waktuDari(r[1]), di: di(r) };
    const tanggal = (bulan, h, th, r) => {
        const y = new Date(kini).getFullYear();
        const d = new Date(th ? Number(th) : y, bulan - 1, h);
        if (d.getDate() !== h)
            return null;
        if (d < hari(0)) {
            if (th)
                return 'lewat';
            d.setFullYear(y + 1);
        }
        return { tgl: d, hariIni: d.getTime() === hari(0).getTime(), di: di(r) };
    };
    if ((r = new RegExp(`\\b(?:(?:pada |on )?(?:tanggal |tgl |the )?)(\\d{1,2})(?:st|nd|rd|th)?(?: of)? (${tanggal_1.BLN})\\b(?:,? (\\d{4})\\b)?`, 'i').exec(s)))
        return tanggal((0, tanggal_1.nomorBulan)(r[2]), Number(r[1]), r[3], r);
    if ((r = new RegExp(`\\b(?:on )?(${tanggal_1.BLN}) (\\d{1,2})(?:st|nd|rd|th)?\\b(?![:.]\\d)(?:,? (\\d{4})\\b)?`, 'i').exec(s)))
        return tanggal((0, tanggal_1.nomorBulan)(r[1]), Number(r[2]), r[3], r);
    if ((r = /\b(?:tanggal|tgl) (\d{1,2}[-/]\d{1,2})\b/i.exec(s))) {
        const t = (0, tanggal_1.bacaTanggal)(r[1]);
        return t ? tanggal(Number(t.slice(0, 2)), Number(t.slice(3)), undefined, r) : null;
    }
    if ((r = /\b(?:tanggal|tgl) (\d{1,2})\b|\bon the (\d{1,2})(?:st|nd|rd|th)\b/i.exec(s))) {
        const h = Number(r[1] ?? r[2]);
        const k = new Date(kini);
        for (let b = 0; b < 3; b++) {
            const d = new Date(k.getFullYear(), k.getMonth() + b, h);
            if (d.getDate() === h && d >= hari(0))
                return { tgl: d, hariIni: d.getTime() === hari(0).getTime(), di: di(r) };
        }
        return null;
    }
    if ((r = /\b(?:minggu depan|next week)\b/i.exec(s)))
        return { tgl: hari(7), di: di(r) };
    for (const [n, nama] of NAMA_HARI.entries()) {
        r = new RegExp(`\\b(?:(?:hari|on|this|next) )?(?:${nama})\\b(?:\\s+(depan|ini|besok)\\b)?${setengahHari}`, 'i').exec(s);
        if (!r)
            continue;
        const maju = (n - new Date(kini).getDay() + 7) % 7;
        const nanti = !maju && /depan|next/i.test(r[0]) ? 7 : maju;
        return { tgl: hari(nanti), w: waktuDari(r[2]), ...(nanti ? {} : { hariIni: true, bebas: true }), di: di(r) };
    }
    if ((r = new RegExp(`\\b(?:(?:nanti|ntar|entar|this) (${W})|(${W}) (?:ini|nanti)|(tonight))\\b`, 'i').exec(s)))
        return { tgl: hari(0), w: r[3] ? 'malam' : waktuDari(r[1] ?? r[2]), hariIni: true, di: di(r) };
    if ((r = new RegExp(`\\b(?:hari ini|today)\\b${setengahHari}`, 'i').exec(s)))
        return { tgl: hari(0), w: waktuDari(r[1]), hariIni: true, di: di(r) };
    return null;
}
const JAM_BAWAAN = { pagi: 8, am: 8, siang: 12, sore: 16, pm: 16, malam: 19 };
// Jam dari tengah malam menurut keterangannya; "jam 12 malam" dan "jam 1 malam" jatuh di hari berikutnya.
function jamPenuh(h, w) {
    if (w === 'pagi' || w === 'am')
        return h === 12 ? 0 : h;
    if (w === 'malam')
        return h === 12 ? 24 : h <= 4 ? h + 24 : h < 12 ? h + 12 : h;
    return w === 'siang' && h >= 9 ? h : h < 12 ? h + 12 : h;
}
function hitungWaktu(jam, hari, isyarat, bangun, kini) {
    if (!jam && !hari)
        return null;
    if (jam && (jam.h > 24 || jam.m > 59))
        return null;
    const w = jam?.w ?? hari?.w ?? (jam ? isyarat : undefined);
    const di = (d, h) => new Date(d.getFullYear(), d.getMonth(), d.getDate(), h, jam?.m ?? 0).getTime();
    if (!jam) {
        const t = di(hari.tgl, w ? JAM_BAWAAN[w] : bangun ? 7 : 9);
        return t > kini ? t : 'lewat';
    }
    const { h } = jam;
    const pasti = jam.pasti || !!w;
    const penuh = jam.pasti ? h : w ? jamPenuh(h, w) : h;
    const mana = (calon) => calon.filter(t => t > kini).sort((a, b) => a - b)[0];
    if (hari && !hari.hariIni)
        return di(hari.tgl, pasti || bangun || h >= 7 ? penuh : h + 12);
    const [kemarin, sini, besok] = [-1, 0, 1].map(n => tengahMalam(kini, n));
    if (hari) {
        const t = mana(pasti ? [di(kemarin, penuh), di(sini, penuh)] : [di(sini, h), di(sini, h + 12)]);
        return t ?? (hari.bebas ? di(tengahMalam(kini, 7), pasti || h >= 7 ? penuh : h + 12) : 'lewat');
    }
    if (pasti)
        return mana([kemarin, sini, besok].map(d => di(d, penuh)));
    if (bangun && h >= 3 && h <= 11)
        return mana([di(sini, h), di(besok, h)]);
    // "jam 3" saja: yang terdekat hari ini. Kalau dua-duanya lewat, besok pada jam orang melek, kecuali yang dini harinya memang sebentar lagi.
    const dekat = mana([di(sini, h), di(sini, h + 12), di(besok, h)]);
    return dekat < tengahMalam(kini, 1).getTime() || dekat - kini <= 6 * JAM ? dekat : di(besok, h >= 7 ? h : h + 12);
}
// ---------- kalimatnya ----------
const SAPAAN = String.raw `(?:(?:lex|alex|eh|oi|woi|hei|hey|halo|hai|hi|bos|boss|coba|tolong|tlg|please|pls|plz|can|could|would|will|you|bisa|bisakah|boleh|lu|lo|kamu|dong|ya|nanti|ntar|mau|minta|gua|gue|gw|aku|i|want|need|to|ok|oke|nah|terus|and|dan|jangan lupa|dont forget to|don't forget to)[\s,]+)*`;
const BENDA = 'pengingat|pengingetnya|reminders?|timers?|alarms?';
const PEMICU = new RegExp(`^${SAPAAN}(?:(ingetin|ingatin|ingetkan|ingatkan|remind(?: me)?|(?:don'?t|do not) let me forget)|(bangunin|bangunkan|wake me(?: up)?)|((?:pasang(?:in)?|set(?:el|elin|in)?|bikin(?:in)?|buat(?:in)?|nyalain|mulai|start|create|make|add|tambah(?:in)?)\\s+(?:me\\s+)?(?:an? |the )?(?:${BENDA}|countdown|hitung mundur))|(${BENDA}|countdown|hitung mundur))(?=$|[\\s,:!.?])[\\s,:]*`, 'i');
const CERITA_ALARM = /\b(?:ga|gak|nggak|ngga|bunyi|mati|rusak|error|gua|gue|gw|my|was|rang|didn'?t|kenapa|why)\b/i;
const BERULANG = /\b(?:tiap|setiap|every|each|daily|weekly|hourly)\b/i;
const SOPAN = /(?:[\s,]+(?:ya|yah|dong|deh|please|pls|plz|lex|alex|(?<!\b(?:sama|ama|dengan|ke|dari|buat|telepon|telpon|chat|wa|email|ketemu|temuin|jemput|kabarin|hubungin|with|to|from|for|call|text|meet|my|the)\s)boss?|makasih|thanks|thank you|nanti|ntar|oke|ok|(?:bisa )?(?:ga|gak|nggak|ngga|kan)))+[\s?!.]*$/i;
const bersihIsi = (s) => {
    let t = s.replace(/\s+/g, ' ').replace(/^[\s,.:;!?-]+|[\s,.:;!?-]+$/g, '');
    t = t.replace(/^(?:(?:gua|gue|gw|aku|saya|me|us|dong|ya|lagi|nanti|ntar|pada|on|at|di|in)(?:[\s,]+|$))+/i, '').replace(/^(?:buat|untuk|supaya|biar|kalo|kalau|soal|tentang|bahwa|to|about|that|for|of)(?:\s+|$)/i, '');
    t = ` ${t}`.replace(SOPAN, '').replace(/(?:\s+(?:pada|on|at|di|in|by|pas|buat|untuk|for))+$/i, '');
    return (0, tanggal_1.rapikanLabel)(t, PANJANG_ISI);
};
const LIHAT = new RegExp(`^(?:(?:apa|ada|liat|lihat|cek|tampilin|buka|daftar|list|show|see|check|view|what are|any|sisa|berapa(?: lama)?(?: lagi)?|how long(?: is)?(?: left)?(?: on)?|my|the)(?: (?:aja|semua|all|me|the|my|daftar|sisa))* )*(?:${BENDA})(?:nya)?(?: (?:gua|gue|gw|aku|saya|apa|aja|apa aja|ada apa aja|list|berapa|berapa lama|sisa berapa|lagi|left))*$`);
const BATAL = new RegExp(`^(?:batal(?:in|kan)?|hapus|apus|buang|matiin|matikan|stop|cancel|delete|remove|clear|turn off)(?: (semua|semuanya|all))?(?: (?:the|my|of my))* (?:${BENDA})(?:nya)?(?: (?:gua|gue|gw|aku|yang|soal|buat|untuk|about|for|to|nomor|nomer|no|number|#))*(?: ?(.+))?$`);
function bacaPengingat(asli, kini) {
    const teks = asli.replace(/^\s*\/+\s*/, '').replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, ' ').trim();
    const kecil = (0, kata_1.dasar)(teks).replace(/[?!.,]+/g, ' ').replace(/^(?:\s*(?:lex|alex|eh|oi|woi|tolong|coba|please|pls|can you|bisa)\s)+/, '').replace(/(?:\s+(?:dong|ya|yah|deh|lex|alex|bos|please|pls|makasih|thanks))+\s*$/, '').replace(/\s+/g, ' ').trim();
    const bel = /^(?:(matiin|matikan|mute|turn off|nonaktifin)|nyalain|nyalakan|aktifin|unmute|turn on) (?:the )?(?:bel|bell|bunyi bel|bunyi pengingat)(?:nya)?$/.exec(kecil);
    if (bel)
        return { aksi: 'bel', nyala: !bel[1] };
    if (LIHAT.test(kecil))
        return { aksi: 'lihat' };
    const b = BATAL.exec(kecil);
    if (b)
        return { aksi: 'batal', apa: b[1] || /^(?:semua|semuanya|all)$/.test(b[2] ?? '') ? 'semua' : (b[2] ?? '').trim() };
    // Waktunya dicabut dulu, jadi boleh ditaruh di depan, tengah, atau belakang.
    const lama = cariLama(teks);
    const tanpaLama = lama ? buang(teks, lama.di) : teks;
    const jam = cariJam(tanpaLama);
    const hariGeser = lama?.tanda === 'lagi' && lama.ms % HARI === 0 && !!jam; // "2 hari lagi jam 9"
    let sisa = teks;
    let t = null;
    const bangun = /\b(?:bangunin|bangunkan|wake me)\b/i.test(teks);
    if (lama?.tanda === 'lagi' && !hariGeser)
        [t, sisa] = [kini + lama.ms, tanpaLama];
    else {
        const tanpaJam = jam ? buang(tanpaLama, jam.di) : tanpaLama;
        const hari = hariGeser ? { tgl: tengahMalam(kini, lama.ms / HARI), di: [0, 0] } : cariHari(tanpaJam, kini);
        const isyarat = waktuDari(new RegExp(`\\b(?:${W})\\b`, 'i').exec(tanpaJam)?.[0]);
        t = hari === 'lewat' ? 'lewat' : hitungWaktu(jam, hari, isyarat, bangun, kini);
        if (t !== null) {
            if (lama?.tanda === 'sebelum' && t !== 'lewat')
                t = t - lama.ms > kini ? t - lama.ms : 'lewat';
            // Lama yang tidak dipakai menghitung ("lari 30 menit jam 5") tetap di isinya.
            const asal = lama?.tanda ? tanpaLama : teks;
            const j = jam ? cariJam(asal) : null;
            const tanpa = j ? buang(asal, j.di) : asal;
            const h = hari && hari !== 'lewat' && !hariGeser ? cariHari(tanpa, kini) : null;
            sisa = h && h !== 'lewat' ? buang(tanpa, h.di) : tanpa;
        }
        else if (lama && !jam && !hari)
            [t, sisa] = [kini + lama.ms, tanpaLama];
    }
    const p = PEMICU.exec(sisa.trim());
    if (!p)
        return null;
    const ekor = sisa.trim().slice(p[0].length);
    if (p[4] && (t === null || CERITA_ALARM.test(ekor)))
        return null; // "alarm gua ga bunyi": cerita
    if (BERULANG.test(teks))
        return { aksi: 'gagal', sebab: 'ulang' };
    if (t === 'lewat')
        return { aksi: 'gagal', sebab: 'lewat' };
    if (t === null || !(t > kini))
        return { aksi: 'gagal', sebab: 'kapan' };
    if (t - kini > PALING_JAUH)
        return { aksi: 'gagal', sebab: 'jauh' };
    const en = /\b(?:wake|remind|reminder|set|minutes?|hours?|seconds?|mins?)\b/i.test(teks);
    const namaTimer = /\b(?:timer|countdown|hitung mundur)\b/i.test(p[0]) && lama ? (en ? `${teks.slice(...lama.di).replace(/^(?:for|in)\s+/i, '')} timer` : `timer ${teks.slice(...lama.di).replace(/^(?:dalam|selama)\s+/i, '').replace(/\s+lagi$/i, '')}`) : '';
    return { aksi: 'pasang', t, isi: bersihIsi(ekor) || (bangun ? (en ? 'wake up' : 'bangun') : (0, tanggal_1.rapikanLabel)(namaTimer, PANJANG_ISI)) };
}
const buang = (s, [a, b]) => `${s.slice(0, a)} ${s.slice(b)}`.replace(/\s+/g, ' ').trim();
