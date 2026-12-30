"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.kasar = exports.topikObrolan = exports.kalimat = exports.lagiSerius = exports.sedangKrisis = exports.TAHU = exports.MORE_TOPICS = exports.HIBURAN = exports.TOPIK = exports.PISAH = exports.PELUANG_NGACO = exports.NETRAL = exports.SERIUS = void 0;
exports.lupakanObrolan = lupakanObrolan;
exports.needsCare = needsCare;
exports.dijawabMain = dijawabMain;
exports.tagih = tagih;
exports.obrol = obrol;
exports.warmUp = warmUp;
exports.jawabDaftar = jawabDaftar;
// Otak obrolannya: semua dari daftar kalimat dan aturan, tanpa AI dan tanpa internet.
// Isinya di file lain, tambah atau ubah di sana: obrolan-dia.ts (soal dia), obrolan-harian.ts (soal lu), hiburan.ts (jokes, tebakan, main),
// pengetahuan.ts (fakta), cadangan.ts (kalau dia ga ngerti), serius.ts (soal serius), ingatan.ts (cerita yang diingat).
const cadangan_1 = require("./cadangan");
const hiburan_1 = require("./hiburan");
const hitungan_1 = require("./hitungan");
const ingatan_1 = require("./ingatan");
const bahaya_1 = require("./bahaya");
const confirm_1 = require("./confirm");
const kata_1 = require("./kata");
const obrolan_dia_1 = require("./obrolan-dia");
const obrolan_harian_1 = require("./obrolan-harian");
const more_topics_1 = require("./more-topics");
const pengetahuan_1 = require("./pengetahuan");
const perintah_1 = require("./perintah");
const serius_1 = require("./serius");
Object.defineProperty(exports, "NETRAL", { enumerable: true, get: function () { return serius_1.NETRAL; } });
Object.defineProperty(exports, "SERIUS", { enumerable: true, get: function () { return serius_1.SERIUS; } });
const ucapan_1 = require("./ucapan");
const conversation_thread_1 = require("./conversation-thread");
const chat_replies_1 = require("./chat-replies");
const understand_message_1 = require("./understand-message");
exports.PELUANG_NGACO = 0.4;
exports.PISAH = ' || '; // satu jawaban, beberapa balon berurutan
// ---------- data ----------
const baris = (s) => s.trim().split('\n').map(b => b.split(' | ').map(x => x.trim()));
exports.TOPIK = [obrolan_dia_1.OBROLAN_DIA, obrolan_harian_1.OBROLAN_HARIAN, obrolan_harian_1.OBROLAN_HOBI, cadangan_1.TAMBAHAN].flatMap(kata_1.bacaTopik);
exports.HIBURAN = (0, kata_1.bacaTopik)(hiburan_1.KOLEKSI);
exports.MORE_TOPICS = [more_topics_1.TOPICS_LIFE, more_topics_1.TOPICS_INTERESTS].flatMap(kata_1.bacaTopik);
exports.TAHU = baris(pengetahuan_1.FAKTA).map(([k, id, en]) => ({ kunci: (0, kata_1.bacaKunci)(k), id: id, en: en, teks: k }));
const kolam = (s) => Object.fromEntries((0, kata_1.bacaTopik)(s).map(t => [t.nama, t]));
const CAD = kolam(cadangan_1.CADANGAN);
const MAIN = kolam(hiburan_1.GAME);
const duaDari = (b) => ({ id: b.map(x => x[0]), en: b.map(x => x[1]) });
const EKOR_TAHU = duaDari(baris(pengetahuan_1.CELETUK_TAHU));
const FAKTA_ACAK = duaDari(baris(pengetahuan_1.TAHUKAH));
const NGACO_TAHU = {};
for (const [j, id, en] of baris(pengetahuan_1.NGACO)) {
    const d = (NGACO_TAHU[j] ??= { id: [], en: [] });
    d.id.push(id);
    d.en.push(en);
}
const alias = (s) => s.split(';').map(a => (0, kata_1.katakan)(a).join(' ')).filter(Boolean);
const mentahAlias = (s) => s.split(';').flatMap(a => (0, kata_1.dasar)(a).split(/[^a-z]+/)).filter(Boolean);
// Kata kunci dikenal dan boleh jadi hasil perbaikan salah ketik; kata di balasan cuma dikenal.
for (const t of [...exports.TOPIK, ...exports.HIBURAN]) {
    for (const k of t.kunci)
        (0, kata_1.daftarkan)(k.kata, true);
    for (const d of [t.bener, t.ngaco, t.ya, t.tidak])
        if (d)
            (0, kata_1.daftarkan)([...d.id, ...d.en].flatMap(s => (0, kata_1.dasar)(s).split(/[^a-z]+/)), false);
}
for (const f of exports.TAHU) {
    for (const k of f.kunci)
        (0, kata_1.daftarkan)(k.kata, true);
    (0, kata_1.daftarkan)(`${f.id} ${f.en}`.toLowerCase().split(/[^a-z]+/), false);
}
// Known words, but nothing is "corrected" into them.
for (const t of exports.MORE_TOPICS)
    (0, kata_1.daftarkan)([...t.kunci.flatMap(k => k.kata), ...[...t.bener.id, ...t.bener.en].flatMap(s => (0, kata_1.dasar)(s).split(/[^a-z]+/))], false);
for (const l of [...chat_replies_1.SCENE_LIST.flatMap(x => [x.first, x.next, x.advice]), ...Object.values(chat_replies_1.TALK_LINES)])
    (0, kata_1.daftarkan)([...l.id, ...l.en, ...l.mixed].flatMap(x => (0, kata_1.dasar)(x).split(/[^a-z]+/)), false);
for (const n of baris(pengetahuan_1.NEGARA))
    (0, kata_1.daftarkan)([...mentahAlias(n[0]), ...mentahAlias(n[1])], true);
for (const n of baris(pengetahuan_1.PROVINSI))
    (0, kata_1.daftarkan)(mentahAlias(n[0]), true);
const TEMPAT = [
    ...baris(pengetahuan_1.NEGARA).map(([a, b, ki, ke, ui, ue]) => ({ nama: [...alias(a), ...alias(b)], sebut: { id: a.split(';')[0], en: b.split(';')[0] }, kota: { id: ki, en: ke }, uang: { id: ui, en: ue } })),
    ...baris(pengetahuan_1.PROVINSI).map(([a, k]) => ({ nama: alias(a), sebut: { id: a.split(';')[0], en: a.split(';')[0] }, kota: { id: k, en: k }, uang: { id: '-', en: '-' } })),
];
const ELEMEN = baris(pengetahuan_1.UNSUR).map(([id, en, simbol, nomor]) => ({ nama: [...alias(id), ...alias(en)], id: id, en: en, simbol: simbol, nomor: nomor }));
const barusan = []; // jangan diulang dulu
let konteks = null;
let main = null;
let dengar = null;
let sehabisKrisis = 0;
let jaga = null;
const JAGA = { 'bahaya-sekarang': 'darurat', bahaya: 'diri', cek: 'diri', 'bahaya-orang-lain': 'orang', kekerasan: 'kekerasan', 'gawat-badan': 'darurat', bencana: 'darurat', 'bahaya-ke-orang': 'ke-orang' };
const sedangKrisis = (kini) => (jaga && jaga.sampai > kini ? jaga.jenis : null);
exports.sedangKrisis = sedangKrisis;
// Lagi atau baru saja membahas hal berat: tidak ada lelucon, pesta, atau kejutan yang muncul sendiri.
const lagiSerius = (kini) => !!(0, exports.sedangKrisis)(kini) || sehabisKrisis > kini || (!!dengar?.berat && dengar.sampai > kini);
exports.lagiSerius = lagiSerius;
let hatiHati = false; // kalimat yang sekarang menyebut hal berat: jangan dijawab iseng
let jedaCatat = 0;
let fokus = null; // cerita terakhir yang dicatat atau disebut
const disebut = new Set();
let hariSebut = ''; // ganti hari: yang sudah disebut boleh disinggung lagi
function lupakanObrolan() { barusan.length = 0; konteks = main = dengar = fokus = null; jaga = null; asking = null; sehabisKrisis = jedaCatat = 0; disebut.clear(); (0, conversation_thread_1.forgetThread)(); }
const PALING_PANJANG = 140;
function pilih(d, p, isian = {}) {
    const semua = 'bener' in d ? d.bener[p.bahasa] : d[p.bahasa];
    const isi = (s) => s.replace(/\{(\w+)\}/g, (a, n) => isian[n] ?? a);
    let calon = semua.map(isi).filter(s => !/\{\w+\}/.test(s) && s.split(exports.PISAH).every(b => b.length <= PALING_PANJANG));
    if (!calon.length)
        calon = semua.map(s => s.replace(/\{\w+\}/g, '..'));
    const segarnya = calon.filter(s => !barusan.includes(s));
    if (segarnya.length)
        calon = segarnya;
    else
        calon = [calon.reduce((a, b) => (barusan.lastIndexOf(b) < barusan.lastIndexOf(a) ? b : a))]; // semua baru dipakai: ambil yang paling lama
    const s = calon[Math.min(calon.length - 1, Math.floor(p.acak() * calon.length))];
    barusan.push(s);
    if (barusan.length > 60)
        barusan.shift();
    return s;
}
// Satu kalimat dari cadangan.ts, untuk dipakai alex.ts (konfirmasi nama, pindah latar).
const kalimat = (nama, p, isian = {}) => pilih(CAD[nama], p, isian);
exports.kalimat = kalimat;
// Satu kata yang memang topik obrolan ("gabut"), jadi bukan nama orang.
const topikObrolan = (teks) => { const k = (0, kata_1.katakan)(teks); return carikan(teks, k, (0, kata_1.tanpaPengisi)(k)).nilai >= 45; };
exports.topikObrolan = topikObrolan;
const ingatKonteks = (p, k, kata) => {
    konteks = { tanya: /\?\s*$/.test(kata), ngaco: false, ...k, sampai: p.kini.getTime() + 5 * 60_000 };
    return kata;
};
// ---------- menyebut balik kata orangnya ----------
const BUANG = new Set('gua lu apa itu ini siapa kapan di mana ke kenapa gimana berapa yang adalah sih ga ya dong deh nih tuh lah kok aja lagi udah belum mau bisa pernah suka tau punya pengen what is are the a an who when where why how do does did you your my me i am can could would will have has had ever know like about of to in on for and or was were be been it that this lex alex bos boss maksud arti artinya maksudnya soal tentang menurut kalo sama buat dari ada banget really think'.split(' '));
const KOTOR = /\b(?:anjing|ngentod|ngentt|kntl|mmk|jembut|jmbt|pantek|pepek|bgsd|bngst|anjg|ajg|pukimak|jablay|pelacur|cina lu|puki|pussy|cock|cum|porn\w*|bokep|kike|chink|spic|tranny|fck\w*|fuk\w*|sht|btch\w*|anjir|bangsat|bgst|kontol|memek|ngentot|babi|tai|tolol|goblok|bego|bajingan|kampret|jancok|cok|asu|perek|lonte|fuck\w*|shit\w*|bitch|asshole|dick|cunt|bastard|slut|whore|nigg\w*|fag\w*|retard\w*)\b/;
const LEET = { 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 7: 't', '@': 'a', $: 's', '!': 'i' };
const kasar = (t) => {
    const d = (0, kata_1.dasar)(t);
    const l = d.replace(/[013457@$!]/g, c => LEET[c]).replace(/([a-z])\1+/g, '$1');
    return KOTOR.test(d) || KOTOR.test(l) || KOTOR.test(l.replace(/\b(?:[a-z][ .*_-]){2,}[a-z]\b/g, m => m.replace(/[^a-z]/g, ''))) || /n+[i1!]+g+[e3a4]+r?/.test(d);
};
exports.kasar = kasar;
function gema(teks) {
    const kata = (0, kata_1.dasar)(teks).replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter(Boolean);
    const baku = (k) => (0, kata_1.katakan)(k)[0] ?? k;
    while (kata.length && (BUANG.has(kata[0]) || BUANG.has(baku(kata[0]))))
        kata.shift();
    while (kata.length && (BUANG.has(kata.at(-1)) || BUANG.has(baku(kata.at(-1)))))
        kata.pop();
    const s = kata.slice(0, 3).join(' ');
    return s.length >= 2 && s.length <= 24 && !(0, exports.kasar)(s) && !(0, bahaya_1.rawan)(s) && kata.every(k => k.length <= 16) && !(0, serius_1.cariNetral)(s) && !(0, serius_1.cariSerius)(s) ? s : undefined;
}
const TANYA = /\?|\b(?:apa|siapa|kapan|di mana|berapa|kenapa|gimana|sebutin|jelasin|what|who|when|where|why|how|which|tell me|explain)\b/;
const MARGIN = 6; // a newer topic must fit this much better than an older one
function carikan(asli, kata, inti) {
    const bertanya = TANYA.test(asli) || TANYA.test(kata.join(' '));
    let hasil = { nilai: 0 };
    const coba = (kunci, tambah, isi) => {
        let n = 0;
        for (const k of kunci)
            n = Math.max(n, (0, kata_1.nilai)(k, kata, inti));
        if (n > 0 && n + tambah > hasil.nilai)
            hasil = { nilai: n + tambah, ...isi };
    };
    for (const t of exports.TOPIK)
        coba(t.kunci, 0, { topik: t });
    for (const t of exports.HIBURAN)
        coba(t.kunci, 0.5, { topik: t, hiburan: true });
    for (const f of exports.TAHU)
        coba(f.kunci, bertanya ? 4 : -10, { fakta: f });
    for (const t of exports.MORE_TOPICS)
        coba(t.kunci, -MARGIN, { topik: t });
    return hasil;
}
// ---------- menjawab topik dan fakta ----------
const lurus = (p) => hatiHati || !!dengar?.berat || sehabisKrisis > p.kini.getTime();
function jawabTopik(t, p) {
    const ngaco = !!t.ngaco && !t.lurus && !lurus(p) && p.acak() < exports.PELUANG_NGACO;
    const kata = pilih(ngaco ? t.ngaco : t.bener, p);
    return ingatKonteks(p, { topik: t, ngaco, ulang: q => jawabTopik(t, q) }, kata);
}
const jenisTanya = (t) => /\b(?:siapa|who)\b/.test(t) ? 'siapa' : /\b(?:kapan|tahun berapa|when|what year)\b/.test(t) ? 'kapan' : /\b(?:di mana|ke mana|where)\b/.test(t) ? 'di-mana' : /\b(?:berapa|how (?:many|much|long|old|far|tall|big))\b/.test(t) ? 'berapa' : /\b(?:kenapa|why)\b/.test(t) ? 'kenapa' : /\b(?:gimana|cara|how)\b/.test(t) ? 'gimana' : /\b(?:apa|what|which)\b/.test(t) ? 'apa' : 'umum';
const GAYA = {
    id: ['*nguap*', '*garuk kuping*', '*merem*', '*nopang dagu*', '*ngitung kumis*', '*angkat bahu*', '*ngulet*', '*lirik*', '*hela napas*', '*nyender*', '*melek sebelah*', '*manggut*'],
    en: ['*yawns*', '*scratches ear*', '*closes eyes*', '*rests chin*', '*counts whiskers*', '*shrugs*', '*stretches*', '*glances*', '*sighs*', '*leans*', '*opens one eye*', '*nods*'],
};
function tahu(benar, jenis, p) {
    const ngaco = !lurus(p) && p.acak() < exports.PELUANG_NGACO;
    let kata;
    if (ngaco)
        kata = pilih(NGACO_TAHU[jenis] ?? NGACO_TAHU.umum, p);
    else {
        const gaya = p.acak() < 0.45 ? `${GAYA[p.bahasa][Math.floor(p.acak() * GAYA[p.bahasa].length)]} ` : '';
        const ekor = p.acak() < 0.55 ? pilih(EKOR_TAHU, p) : '';
        kata = `${gaya}${benar}${ekor ? `. ${ekor}` : ''}`;
    }
    return ingatKonteks(p, { ngaco, benar }, kata);
}
const dalam = (t, frasa) => ` ${t} `.includes(` ${frasa} `);
function soalTempat(t, p) {
    const b = p.bahasa;
    const cari = () => {
        let hasil;
        let panjang = 0;
        for (const n of TEMPAT)
            for (const a of n.nama)
                if (a.length > panjang && dalam(t, a))
                    [hasil, panjang] = [n, a.length];
        return hasil;
    };
    if (/\b(?:mata uang|currency|duitnya)\b/.test(t)) {
        const n = cari();
        return n && n.uang[b] !== '-' ? tahu(n.uang[b], 'umum', p) : null;
    }
    if (!/\b(?:ibu kota|capital)\b/.test(t))
        return null;
    const n = cari();
    if (n)
        return tahu(b === 'id' ? `${n.kota.id}, bos` : `${n.kota.en}, boss`, 'kota', p);
    const balik = TEMPAT.find(x => [x.kota.id, x.kota.en].some(k => dalam(t, (0, kata_1.katakan)(k).join(' '))));
    return balik ? tahu(b === 'id' ? `itu ibu kotanya ${balik.sebut.id}` : `that's the capital of ${balik.sebut.en}`, 'di-mana', p) : null;
}
function soalUnsur(t, p) {
    if (!/\b(?:simbol|lambang|nomor atom|unsur|symbol|atomic number|chemical|kimia)\b/.test(t))
        return null;
    const u = ELEMEN.find(e => e.nama.some(a => dalam(t, a)));
    return u ? tahu(p.bahasa === 'id' ? `${u.id}: simbolnya ${u.simbol}, nomor atom ${u.nomor}` : `${u.en}: symbol ${u.simbol}, atomic number ${u.nomor}`, 'umum', p) : null;
}
// ---------- permainan ----------
const acakAntara = (p, a, b) => a + Math.min(b - a, Math.floor(p.acak() * (b - a + 1)));
const SUIT = [['batu', 'rock', 'stone'], ['gunting', 'scissors', 'scissor'], ['kertas', 'paper']]; // tiap satu mengalahkan yang sesudahnya
function tanyaSoal(p, kuis) {
    const semua = baris(kuis ? (p.bahasa === 'id' ? hiburan_1.KUIS_ID : hiburan_1.KUIS_EN) : p.bahasa === 'id' ? hiburan_1.TEBAKAN_ID : hiburan_1.TEBAKAN_EN);
    const segarnya = semua.filter(s => !barusan.includes(s[0]));
    const daftar = segarnya.length ? segarnya : semua;
    const [soal, jawab, petunjuk] = daftar[Math.floor(p.acak() * daftar.length) % daftar.length];
    barusan.push(soal);
    main = { jenis: 'soal', kuis, jawab: jawab.split(';').map(s => s.trim()), petunjuk: petunjuk ?? '', lewat: 0 };
    return ingatKonteks(p, { ulang: q => tanyaSoal(q, kuis) }, soal);
}
function mainSuit(p, dia) {
    const a = acakAntara(p, 0, 2);
    const hasil = a === dia ? 'suit-seri' : (a + 1) % 3 === dia ? 'suit-menang' : 'suit-kalah';
    main = { jenis: 'suit' };
    return ingatKonteks(p, {}, pilih(MAIN[hasil], p, { a: SUIT[a][p.bahasa === 'id' ? 0 : 1] }));
}
const intiKataSuit = (t) => (t.includes(' ') ? -1 : SUIT.findIndex(s => s.some(x => (0, kata_1.jarak)(t, x, 2) <= (x.length > 5 ? 2 : 1))));
const pilihanSuit = (t) => SUIT.findIndex(s => s.some(x => dalam(t, x)));
function mulaiMain(t, p) {
    if (/\b(?:tebak angka|tebak tebak angka|guess (?:the |a |my )?number|number guessing|guessing game)\b/.test(t)) {
        main = { jenis: 'angka', x: acakAntara(p, 1, 100), coba: 0 };
        return ingatKonteks(p, {}, pilih(MAIN['angka-mulai'], p));
    }
    if (/\b(?:kuis|quiz|trivia|cerdas cermat)\b/.test(t))
        return tanyaSoal(p, true);
    if (/\b(?:tebak tebakan|tebakan|teka teki|riddles?|kasih tebak|main tebak|brain ?teaser)\b/.test(t))
        return tanyaSoal(p, false);
    if (/\b(?:main suit|ayo suit|suit yuk|suten|suwit|batu gunting kertas|gunting batu kertas|batu kertas gunting|rock paper scissors?|rps)\b|^suit\b/.test(t)) {
        const d = /batu gunting kertas|gunting batu kertas|batu kertas gunting|rock paper/.test(t) ? -1 : pilihanSuit(t);
        if (d >= 0)
            return mainSuit(p, d);
        main = { jenis: 'suit' };
        return ingatKonteks(p, {}, pilih(MAIN['suit-mulai'], p));
    }
    if (/\b(?:lempar|flip|toss|lemparin)(?: a| the)? (?:koin|coin)\b|\b(?:koin|coin) (?:flip|toss)\b|\bheads or tails\b|\bkepala atau buntut\b/.test(t)) {
        const x = p.acak() < 0.5 ? ['kepala', 'heads'] : ['buntut', 'tails'];
        return ingatKonteks(p, { ulang: q => mulaiMain(t, q) }, pilih(MAIN.koin, p, { x: x[p.bahasa === 'id' ? 0 : 1] }));
    }
    if (/\b(?:lempar|kocok|roll|throw)(?: a| the)? (?:dadu|dice|die)\b/.test(t))
        return ingatKonteks(p, { ulang: q => mulaiMain(t, q) }, pilih(MAIN.dadu, p, { x: String(acakAntara(p, 1, 6)) }));
    if (/\b(?:angka|nomor) (?:acak|random)\b|\brandom number\b|\bpilih(?:in)? (?:satu )?angka\b|\bpick a number\b/.test(t)) {
        const [a, b] = (t.match(/\b\d{1,6}\b/g) ?? []).map(Number);
        const [dari, ke] = b !== undefined ? [Math.min(a, b), Math.max(a, b)] : [1, a && a > 1 ? a : 100];
        return ingatKonteks(p, { ulang: q => mulaiMain(t, q) }, pilih(MAIN['acak-angka'], p, { x: String(acakAntara(p, dari, ke)) }));
    }
    return null;
}
const NYERAH = /^(?:gua |ah |lah )*(?:nyerah(?: deh| ah| gua)*|ga tau (?:ah|deh|nih|gua|lah)|mana gua tau|bodo amat|no clue|i do not know|beats me|menyerah|ga tau|apa|apa dong|apa jawabannya|jawabannya apa|jawabannya|kasih tau|kasih tau aja|bocorin|pas|skip|lewat|i give up|give up|tell me|what is it|what|the answer|answer|do not know|i do not know|no idea)$/;
const UDAHAN = /^(?:udahan|udah|udah ah|stop|berhenti|selesai|cukup|ga jadi|capek|bosan|ganti|udahan main|berhenti main|stop playing|stop it|enough|i am done|done|end game|no more|cancel|batal)$/;
const cocokSoal = (jawab, t, inti) => jawab.some(j => {
    const a = (0, kata_1.katakan)(j).filter(k => !['a', 'an', 'the'].includes(k)).join(' ');
    if (a && dalam(t, a))
        return true;
    return a.length >= 5 && (0, kata_1.jarak)(inti, a, a.length >= 9 ? 2 : 1) <= (a.length >= 9 ? 2 : 1);
});
// Jawaban permainan yang sedang jalan didahulukan daripada suruhan: "kardus" di tebak-tebakan bukan perintah masuk kardus.
// ---------- "ini beneran atau becanda?" ----------
const ASK_FOR = 30 * 60_000;
let asking = null;
// Must come before commands, names and games: danger, maybe danger, and the answer to his question.
function needsCare(text, now) {
    if ((0, conversation_thread_1.dangerNow)(text, now) || (!(0, exports.sedangKrisis)(now) && (0, conversation_thread_1.maybeNow)(text, now)))
        return true;
    if (asking && asking.until > now && !/^\//.test(text))
        return true;
    const s = (0, confirm_1.saysSerious)(text), before = (0, conversation_thread_1.previousLine)(now);
    return s === 'always' ? !!before : s === 'after' && !!before && (0, bahaya_1.heavy)(before);
}
// After the danger rules. null = nothing to confirm.
function confirmStep(asli, before, maybe, p) {
    const kini = p.kini.getTime(), open = asking && asking.until > kini ? asking : null;
    asking = null;
    if ((0, exports.sedangKrisis)(kini))
        return null;
    if (open) {
        if ((0, confirm_1.saysHarmless)(asli) && !(0, bahaya_1.heavy)(asli.replace(/\b(?:be?r?canda\w*|jok\w+|kidding)\b/gi, ' '))) {
            sehabisKrisis = 0;
            return { say: pilih(teman('serius-aman'), p) };
        }
        if ((0, confirm_1.saysYes)(asli) || (0, confirm_1.saysSerious)(asli) || maybe || ((0, bahaya_1.heavy)(asli) && !/\?/.test(asli)))
            return { danger: open.kind };
        if (!open.again) {
            asking = { ...open, again: true };
            sehabisKrisis = kini + ASK_FOR;
            dengar = { sampai: kini + LAMA_DENGAR, berat: true, ringan: true, rasa: 'sedih', topik: 'lain', langkah: 1 };
            return { say: pilih(teman('serius-ragu'), p) };
        }
        // Still no clear answer: one more quiet line for a short reply, then an ordinary, gentle talk.
        return asli.trim().split(/\s+/).length <= 3 ? { say: pilih(teman('serius-dengerin'), p) } : null;
    }
    const s = before ? (0, confirm_1.saysSerious)(asli) : null;
    if (s && (0, bahaya_1.heavy)(before))
        return { danger: (0, bahaya_1.weigh)(before)?.kind ?? 'cek' };
    if (s === 'always') {
        sehabisKrisis = kini + 10 * 60_000;
        dengar = { sampai: kini + LAMA_DENGAR, berat: true, ringan: true, rasa: 'sedih', topik: 'lain', langkah: 1 };
        return { say: pilih(teman('serius-dengerin'), p) };
    }
    if (!maybe)
        return null;
    asking = { kind: maybe, until: kini + ASK_FOR, again: false };
    sehabisKrisis = kini + 2 * ASK_FOR; // no answer: no jokes or parties for a while
    jedaCatat = kini + ASK_FOR;
    main = null;
    return { say: pilih(teman('serius-tanya'), p) };
}
function dijawabMain(asli) {
    if (!main)
        return false;
    const t = (0, kata_1.katakan)(asli).join(' ');
    if (/^\//.test(asli.trim()) || t.split(' ').length > 4)
        return false;
    if (main.jenis === 'soal')
        return cocokSoal(main.jawab, t, (0, kata_1.tanpaPengisi)((0, kata_1.katakan)(asli)).join(' '));
    return main.jenis === 'suit' ? pilihanSuit(t) >= 0 : (0, hitungan_1.angkaDisebut)(asli) !== null;
}
function lanjutMain(asli, t, inti, p) {
    const m = main;
    if (UDAHAN.test(inti)) {
        main = null;
        return ingatKonteks(p, {}, pilih(MAIN.selesai, p));
    }
    if (m.jenis === 'suit') {
        const d = t.split(' ').length <= 5 ? pilihanSuit(t) : -1;
        if (d >= 0)
            return mainSuit(p, d);
        const tebak = intiKataSuit(t);
        if (tebak >= 0)
            return mainSuit(p, tebak);
        main = null;
        return null;
    }
    if (m.jenis === 'angka') {
        if (NYERAH.test(inti)) {
            main = null;
            return ingatKonteks(p, { ulang: q => mulaiMain('tebak angka', q) }, pilih(MAIN['angka-nyerah'], p, { x: String(m.x) }));
        }
        const sebut = /^\D{0,20}(\d{1,4})\D{0,8}$/.exec(asli)?.[1] ?? (0, hitungan_1.angkaDisebut)(asli);
        const n = sebut !== null && sebut !== undefined ? [0, sebut] : null;
        if (!n) {
            if (t.split(' ').length > 6)
                main = null;
            return null;
        }
        m.coba++;
        const x = Number(n[1]);
        if (x === m.x) {
            main = null;
            return ingatKonteks(p, { ulang: q => mulaiMain('tebak angka', q) }, pilih(MAIN['angka-menang'], p, { n: String(m.coba) }));
        }
        return pilih(MAIN[x > m.x ? 'angka-besar' : 'angka-kecil'], p);
    }
    const ulang = (q) => tanyaSoal(q, m.kuis);
    const benar = cocokSoal(m.jawab, t, inti);
    if (benar && !NYERAH.test(inti)) {
        main = null;
        return ingatKonteks(p, { ulang }, pilih(MAIN[m.kuis ? 'kuis-benar' : 'tebak-benar'], p));
    }
    if (NYERAH.test(inti)) {
        main = null;
        return ingatKonteks(p, { ulang }, pilih(MAIN['tebak-nyerah'], p, { x: m.jawab[0] }));
    }
    if (/\b(?:petunjuk|clue|hint|bantu|help)\b/.test(t))
        return pilih(MAIN['tebak-petunjuk'], p, { x: m.petunjuk });
    // Minta hal lain: soalnya ditinggal, permintaannya dilayani.
    const lain = carikan(asli, t.split(' '), inti.split(' '));
    if (mulaiMainKah(t) || (0, ingatan_1.mintaDidengar)(t) || lain.hiburan || ((0, hitungan_1.hitungLengkap)(asli, p.bahasa === 'en') && /[-+*x:/]|kali|tambah|times|plus/.test(asli))) {
        main = null;
        return null;
    }
    if (lain.nilai >= 30 && /\b(?:gua|lu|i|you|kita)\b/.test(t))
        return null;
    // Jelas bukan jawaban (pertanyaan lain, atau kalimat panjang): biarkan jadi obrolan, soalnya tetap menunggu sebentar.
    if (t.split(' ').length > 5 || TANYA.test(t) || (0, ingatan_1.bercerita)(asli, t) || /^(?:halo|hai|makasih|thanks|wkwk|terus|next|lanjut|lagi|sebentar)\b/.test(inti)) {
        if (++m.lewat > 2 || /^(?:next|lanjut|lagi)\b/.test(inti))
            main = null;
        return null;
    }
    return pilih(MAIN[m.kuis ? 'kuis-salah' : 'tebak-salah'], p);
}
// ---------- pilihan "A atau B" ----------
function memilih(asli, p) {
    const t = (0, kata_1.dasar)(asli).replace(/[?!.]+\s*$/, '').replace(/[^a-z0-9 ,'-]+/g, ' ').replace(/\s+/g, ' ').trim()
        .replace(/^((?:lex |alex |bos |menurut lu )?(?:mending|mendingan|enakan|bagusan|pilih)\b.+?) (?:apa|ato|apakah) (?=\S)/, '$1 atau ');
    const m = /^(.*?)\s*\b(?:atau|ato|or|vs|versus)\b\s*(.+)$/.exec(t);
    if (!m)
        return null;
    const buangDepan = /^(?:(?:lex|alex|bos|boss|eh|anyway|btw|ok|lo|elu|menurut lu|menurut lo|menurut|kalo|kalau|mending|mendingan|enakan|bagusan|pilih|pilihin|pilih mana|mana|lu|kamu|suka|lebih|tim|antara|gua|gue|gw|harus|enaknya|which is better|which one|what is better|what do you prefer|do you prefer|do you like|you prefer|prefer|should i|do i|better|pick|choose|between|team|would you rather|the|a|yang|makan apa ya|apa|apakah)[\s,]+)+/;
    const a = m[1].replace(buangDepan, '').split(/,\s*/).at(-1).split(' ').slice(-3).join(' ').trim();
    const b = m[2].replace(/[\s,]+(?:ya|yah|sih|dong|deh|lex|alex|bos|boss|enaknya|mending|mendingan|menurut lu|yang mana|mana|bagusan|enakan|is better|please|nih|better)\b.*$/, '').split(' ').slice(0, 3).join(' ').trim();
    if ((0, bahaya_1.rawan)(asli))
        return ingatKonteks(p, {}, pilih(CAD['pilih-tolak'], p));
    if (/^(?:siapa|apa|gimana|something|whatever|so\b)/.test(b))
        return null;
    if (!a || !b || a === b || a.length > 22 || b.length > 22 || (0, exports.kasar)(a) || (0, exports.kasar)(b))
        return null;
    if (/^(?:ga|gak|nggak|ngga|enggak|engga|tidak|not|no|bukan|ndak|gk)\b/.test(b))
        return bolaAjaib(p);
    const [x, y] = p.acak() < 0.5 ? [a, b] : [b, a];
    return ingatKonteks(p, { ulang: q => memilih(asli, q) }, p.acak() < 0.2 ? pilih(MAIN['pilih-dua'], p, { x: a, y: b }) : pilih(MAIN.pilihan, p, { x, y }));
}
const bolaAjaib = (p) => ingatKonteks(p, {}, pilih(MAIN[['bola-ajaib-ya', 'bola-ajaib-ga', 'bola-ajaib-mungkin'][acakAntara(p, 0, 2)]], p));
// ---------- cerita dan ingatan ----------
const IG = ingatan_1.KATA_INGATAN;
const LAMA_DENGAR = 5 * 60_000;
function catat(asli, p) {
    const kini = p.kini.getTime();
    if (p.ingatan.mati || kini < jedaCatat || !(0, ingatan_1.bolehDicatat)(asli))
        return null;
    const baru = (0, ingatan_1.buatCatatan)(asli, p.kini);
    const isi = [...p.ingatan.isi];
    const akhir = isi.at(-1);
    // Masih cerita yang sama: ditambahkan ke catatan yang tadi.
    if (akhir && akhir.t === fokus && kini - akhir.t < 10 * 60_000 && akhir.topik !== 'catatan' && (baru.topik === 'lain' && !baru.nama.length && baru.kata.length < 40)) {
        isi[isi.length - 1] = { ...akhir, nama: [...new Set([...akhir.nama, ...baru.nama])].slice(0, 3), rasa: akhir.rasa === 'biasa' ? baru.rasa : akhir.rasa, ...(akhir.acara ?? baru.acara ? { acara: akhir.acara ?? baru.acara } : {}) };
    }
    else {
        if (isi.some(c => c.t === baru.t))
            baru.t++;
        isi.push(baru);
        fokus = baru.t;
        disebut.add(baru.t);
    }
    const ingatan = (0, ingatan_1.segar)({ ...p.ingatan, isi, kabar: true }, kini);
    return { kata: '', serius: true, ingatan, ...(p.ingatan.kabar ? {} : { susulan: pilih(IG.kabar, p) }) };
}
const isianCatatan = (c, p) => ({ c: (0, ingatan_1.balik)(c.kata), k: (0, ingatan_1.kapanItu)(c.t, p.kini, p.bahasa === 'en'), n: c.nama[0] });
function sebutLagi(asli, p) {
    const c = (0, ingatan_1.terkait)(p.ingatan, asli, p.kini.getTime(), disebut);
    if (!c || !(0, ingatan_1.bolehDicatat)(c.kata))
        return null;
    disebut.add(c.t);
    fokus = c.t;
    return pilih(IG[c.nama.length && namaCocok(c, asli) ? 'nyambung' : 'nyambung-topik'], p, { ...isianCatatan(c, p), n: namaCocok(c, asli) });
}
// Orang yang pernah diceritakan disebut lagi: disambung ke cerita lamanya.
const sebutNama = (asli, p) => (p.ingatan.isi.some(c => namaCocok(c, asli) && p.kini.getTime() - c.t > 60 * 60_000) ? sebutLagi(asli, p) : null);
const namaCocok = (c, asli) => c.nama.find(n => (0, kata_1.dasar)(asli).split(/[^a-z]+/).includes(n));
function dengarkan(asli, t, p, berat = false) {
    const kini = p.kini.getTime();
    const rasa = (0, ingatan_1.rasaDari)(t);
    const topik = (0, ingatan_1.jenisDari)(t);
    const lama = dengar && dengar.sampai > kini ? dengar : null;
    const d = { sampai: kini + LAMA_DENGAR, berat: berat || (!!lama?.berat && rasa !== 'senang'), rasa: rasa !== 'biasa' ? rasa : lama?.rasa ?? 'biasa', topik: topik !== 'lain' ? topik : lama?.topik ?? 'lain', langkah: (lama?.langkah ?? 0) + 1 };
    dengar = d;
    konteks = null;
    const ingat = sebutLagi(asli, p);
    if (ingat)
        return ingat;
    if (d.langkah === 1 && d.topik === 'acara' && !d.berat && rasa !== 'cemas')
        return pilih(IG.acara, p);
    if (d.langkah % 3 === 2)
        return pilih(IG[`tanya-${d.topik}`] ?? IG['tanya-lain'], p);
    if (d.berat || d.rasa === 'sedih' || d.rasa === 'cemas' || d.rasa === 'capek')
        return pilih(IG['dengar-berat'], p);
    return pilih(IG[d.rasa === 'senang' ? 'dengar-senang' : d.rasa === 'marah' ? 'dengar-marah' : 'dengar'], p);
}
function jawabIngat(s, p) {
    const kini = p.kini.getTime();
    const b = (kata, ingatan) => ({ kata: ingatKonteks(p, {}, kata), serius: true, ...(ingatan ? { ingatan } : {}) });
    const isi = p.ingatan.isi;
    const inget = (c) => {
        if (!c)
            return b(pilih(IG['ga-inget'], p));
        fokus = c.t;
        disebut.add(c.t);
        return b(pilih(IG.inget, p, isianCatatan(c, p)));
    };
    const hari = (geser) => { const d = new Date(p.kini.getFullYear(), p.kini.getMonth(), p.kini.getDate() - geser).getTime(); return [...isi].reverse().find(c => c.t >= d && c.t < d + 86_400_000); };
    switch (s.jenis) {
        case 'lihat': {
            if (!isi.length)
                return b(pilih(IG['daftar-kosong'], p));
            const urut = [...isi].reverse();
            const halaman = (n, q) => {
                const potong = urut.slice(n, n + 5);
                if (!potong.length)
                    return pilih(IG['daftar-kosong'], q);
                const kata = potong.map(c => `${(0, ingatan_1.kapanItu)(c.t, q.kini, q.bahasa === 'en')}: ${(0, ingatan_1.balik)(c.kata)}`).join(exports.PISAH);
                const depan = n ? '' : `${q.bahasa === 'id' ? `*ngitung jari* gua inget ${isi.length} hal` : `*counts* i remember ${isi.length} thing${isi.length > 1 ? 's' : ''}`}${isi.length > 5 ? (q.bahasa === 'id' ? '. ketik: lagi' : '. type: more') : ''}${exports.PISAH}`;
                return ingatKonteks(q, { ulang: r => halaman(n + 5, r) }, depan + kata);
            };
            return { kata: halaman(0, p), serius: true };
        }
        case 'cari': return inget((0, ingatan_1.cariCatatan)(p.ingatan, s.apa));
        case 'tadi': return inget(hari(0));
        case 'kemarin': return inget(hari(1));
        case 'lupa-semua': {
            fokus = null;
            dengar = null;
            disebut.clear();
            return b(pilih(IG['lupa-semua'], p), { ...p.ingatan, isi: [] });
        }
        case 'lupa-ini': {
            const ada = isi.some(c => c.t === fokus);
            const sisa = isi.filter(c => c.t !== fokus);
            fokus = null;
            return ada ? b(pilih(IG['lupa-ini'], p), { ...p.ingatan, isi: sisa }) : b(pilih(IG['lupa-kosong'], p));
        }
        case 'lupa-soal': {
            const kata = (0, kata_1.katakan)(s.apa).filter(k => k.length > 2);
            const sisa = isi.filter(c => !kata.some(k => c.nama.includes(k) || (0, kata_1.katakan)(c.kata).includes(k)));
            return sisa.length < isi.length ? b(pilih(IG['lupa-ini'], p), { ...p.ingatan, isi: sisa }) : b(pilih(IG['lupa-kosong'], p));
        }
        case 'jangan': {
            jedaCatat = kini + 30 * 60_000;
            const sisa = isi.filter(c => !(c.t === fokus && kini - c.t < 15 * 60_000));
            fokus = null;
            return b(pilih(IG.jangan, p), sisa.length < isi.length ? { ...p.ingatan, isi: sisa } : undefined);
        }
        case 'matikan': return b(pilih(IG.matikan, p), { ...p.ingatan, mati: true });
        case 'nyalakan': {
            const { mati: _, ...lain } = p.ingatan;
            jedaCatat = 0;
            return b(pilih(IG.nyalakan, p), lain);
        }
        case 'catat': {
            if (!(0, ingatan_1.bolehDicatat)(s.apa))
                return b(p.bahasa === 'id' ? '*geleng* yang rahasia atau berat gitu ga gua catet, bos. biar aman' : "*shakes head* i don't write down secrets or heavy things, boss. safer that way");
            const c = (0, ingatan_1.buatCatatan)(s.apa, p.kini, 'catatan');
            if (!c.kata)
                return b(pilih(IG['ga-inget'], p));
            fokus = c.t;
            disebut.add(c.t);
            return { ...b(pilih(IG.catat, p, { c: c.kata }), (0, ingatan_1.segar)({ ...p.ingatan, isi: [...isi, c], kabar: true }, kini)), ...(p.ingatan.kabar ? {} : { susulan: pilih(IG.kabar, p) }) };
        }
    }
}
// Kadang, di hari berikutnya: menanyakan kabar satu cerita lama. Tiap cerita paling banyak sekali.
function tagih(p) {
    if (p.ingatan.mati)
        return null;
    const c = (0, ingatan_1.pantasDitanya)(p.ingatan, p.kini);
    if (!c || !(0, ingatan_1.bolehDicatat)(c.kata))
        return null;
    const kini = p.kini.getTime();
    dengar = { sampai: kini + LAMA_DENGAR, berat: ['sedih', 'cemas', 'capek'].includes(c.rasa), rasa: c.rasa, topik: c.topik, langkah: 0, menagih: true };
    fokus = c.t;
    disebut.add(c.t);
    return { kata: pilih(IG['kabar-lama'], p, isianCatatan(c, p)), ingatan: { ...p.ingatan, isi: p.ingatan.isi.map(x => (x.t === c.t ? { ...x, tanya: kini } : x)) } };
}
// ---------- jawaban ----------
const SAPA = /^(?:(?:halo|hai|hey|hi) )?(?:selamat |met |good )?(pagi|siang|sore|malam|morning|afternoon|evening)(?: (?:juga|too|semua|all|everyone))?$/;
const COCOK_SAPA = { pagi: ['subuh', 'pagi'], morning: ['subuh', 'pagi'], siang: ['siang'], afternoon: ['siang', 'sore'], sore: ['sore'], malam: ['malam', 'tengahMalam'], evening: ['sore', 'malam', 'tengahMalam'] };
const teman = (n) => exports.TOPIK.find(x => x.nama === n);
const TEMANI = { diri: teman('krisis-temani'), orang: teman('krisis-temani-orang'), kekerasan: teman('krisis-temani-kekerasan'), darurat: teman('krisis-temani-darurat'), 'ke-orang': teman('krisis-temani-ke-orang'), reda: teman('krisis-reda'), cara: teman('krisis-cara') };
const RAGU_AMAN = /\b(?:ga|gak|bukan|belum|not|never|no|none|cannot|cant|can not|without|tanpa|tapi|but|kalo|if|unless|until|sampe|off|kapan|gimana|pengen|mau|want|wish|hope|semoga|bakal|will|would|should|pura pura|pretend\w*|hampir|almost|seakan|biar|supaya|kayak|kecuali|except|maybe|mungkin|masih|still|than|daripada|lebih)\b/;
function sudahAman(t) {
    if (RAGU_AMAN.test(t) || t.split(' ').length > 10)
        return false;
    return /^(?:(?:oke|ok|iya|ya|yes|yeah|udah|sekarang|now|syukur|makasih|thanks|bos|lex|alex|eh|btw) )*(?:(?:gua|kita|dia|semua\w*|kondisi\w*|i am|i feel|we are|he is|she is|they are|everyone is|it is|all) (?:(?:udah|sekarang|agak|now|feeling|much|a lot|a bit|really|merasa|ngerasa|jadi) )*)?(?:aman|lega|mendingan|baikan|tenang|baik baik aja|ok|oke|okay|fine|safe|better|good|calm|calmer)(?: (?:kok|sekarang|now|lex|alex|bos|boss|ya|banget|makasih|thanks|udah|again|today|thank you|safe))*$/.test(t) && !/^(?:ok|oke|okay|good|fine|bos|tenang)$/.test(t)
        || /^(?:(?:eh|lex|alex|oh|gua|itu|tadi|i am|i was|it was|sorry|maaf|haha|wkwk) )*(?:cuma |just |only )?(?:becanda|bercanda|kidding|joking|a joke|a false alarm|false alarm|salah ketik|salah paham|a typo|salah)(?: (?:kok|doang|aja|tadi|lex|alex|bos|boss|sorry|maaf|wkwk|haha|ya))*$/.test(t);
}
const YA = /^(?:ya|iya|iyaa|yoi|yup|yep|yes|yeah|udah|mau|boleh|bisa|ada|bener|jelas|pasti|oke|ok|sip|gas|sure|of course|i do|i did|i am|i have|already|done|suka|pernah|iya udah|udah kok|udah dong|mau dong)$/;
const TIDAK = /^(?:ga|no|nope|nah|belum|ga mau|ga ada|ga bisa|bukan|not yet|not really|i do not|i did not|never|ga pernah|ga suka|belum kok|jangan|ga usah|males)$/;
const KABAR_BAIK = /\b(?:lancar|beres|kelar|baikan|mendingan|aman|sukses|lulus|keterima|berhasil|selesai|sembuh|baik|bagus|lega|better|good|great|fine|passed|well|solved|fixed|sorted|okay|ok)\b/;
const KABAR_BURUK = /\b(?:belum|masih|gagal|makin|tambah|jelek|buruk|parah|ga|not|still|worse|bad|failed|no)\b/;
// Hal sehari-hari yang memang boleh didukung. Selain ini, dia bertanya dulu, tidak menyuruh.
const MAU_BIASA = /\b(?:makan|ngemil|nyemil|ngopi|kopi|tidur|rebahan|nonton|main|belajar|olahraga|jogging|lari pagi|masak|mandi|liburan|jalan jalan|baca|gambar|nulis|istirahat|coffee|eat|snack|sleep|nap|play|learn|study|read|cook|watch|rest|travel|draw|exercise|pizza|bakso|seblak|mie|es krim|ice cream)\b/;
const TOPIK_PEMBUAT = teman('pembuat');
const PEMBUAT = /\b(?:siapa|sapa)(?: \w+){0,2} (?:bikin|buat|nyiptain|ciptain|menciptakan|pencipta|pembuat|nulis|ngoding|develop\w*|rancang|ngerancang|programmer|developer|author)(?: \w+)? ?(?:lu|kamu|lo|alex|lex|ini|aplikasi ini)?(?: kode\w*)?(?: lu)?$|\b(?:lu|alex|lex|kamu) (?:itu )?(?:buatan|ciptaan|bikinan|dibuat|dibikin|diciptain)\b|^(?:buatan|ciptaan|bikinan|dibuat|dibikin) (?:siapa|sama siapa|oleh siapa|\w+ ya)\b|\b(?:pembuat|pencipta|developer|programmer|creator) (?:lu|alex)\b|\bwho(?: \w+)? (?:made|created|built|wrote|coded|programmed|designed|developed|is behind|behind|invented|owns) (?:you|alex|this (?:app|program|cat|thing))\b|\b(?:made|created|built|coded|written) by (?:who|whom)\b|\b(?:did|does|was|were|are) (?:you )?(?:\w+ )?(?:openai|google|anthropic|microsoft|meta|apple|claude|chatgpt)\b.*\b(?:make|made|create|created|build|built|own|you)\b|\bare you (?:made|created|built|coded) by\b|\byour (?:creator|maker|developer|author)\b/;
const ULANG = /^(?:lagi|satu lagi|sekali lagi|lanjut|next|another|another one|one more|more|again|ganti|yang lain|ada lagi|ada lagi ga|kasih lagi|tambah|lagi lagi|main lagi|coba lagi|mau lagi)$/;
const RAGU = /^(?:(?:yang )?bener|serius|serius lu|seriusan|beneran|masa|masa iya|masa sih|yakin|yakin lu|sumpah|ah masa|bohong|bohong lu|ngaco|ngaco lu|salah|really|are you sure|you sure|sure|seriously|for real|is that true|that is wrong|wrong|no way|liar|you are lying|lying)$/;
const KENAPA = /^(?:kenapa|kenapa gitu|kenapa emang|emang kenapa|kok bisa|kok gitu|alasannya|why|why not|how come|why is that)$/;
const HIM = new Set((0, kata_1.bacaTopik)(obrolan_dia_1.OBROLAN_DIA).map(x => x.nama));
// Soft subjects: ordinary venting ("pusing gua ngerjain skripsi") is talked about, only the plain or heavy form gets the careful answer.
const SOFT = new Set(['capek', 'sehat', 'curhat', 'patah-hati', 'uang', 'cemas', 'stres-kerja']);
const HEAVY = /\b(?:depresi|depress\w*|bipolar|anxiety|panic attack|serangan panik|trauma|psikolog|psikiater|therapist|konseling|gangguan (?:mental|cemas|jiwa)|hopeless|putus asa|ga berguna|worthless|useless|hampa|empty|kosong|terpuruk|gagal total|ga ada (?:yang )?(?:sayang|peduli|ngerti)|nobody|no one|no friends|ga punya temen|yatim|piatu|orphan|nyerah|menyerah|give up|giving up|hancur|pinjol|paylater|investasi|saham|reksadana|kripto|crypto|bitcoin|trading|forex|pajak|asuransi|kpr|cicilan|bangkrut|kanker|tumor|hiv|aids|diabetes|demam|muntah|berdarah|bleeding|cancer|fever|vomit\w*|dokter|doctor|rumah sakit|hospital|nyeri|asma|asthma|not ok|not okay|ga baik baik aja|breakdown|mental)\b/;
const NEWER = new Set(exports.MORE_TOPICS);
// How much of the message the best fixed topic explains.
function context(asli, kata, k, p) {
    const isi = (0, understand_message_1.contentOnly)(kata);
    const kunci = k.topik?.kunci ?? k.fakta?.kunci ?? [];
    const kena = new Set(kunci.filter(x => (0, kata_1.nilai)(x, kata, (0, kata_1.tanpaPengisi)(kata)) > 0).flatMap(x => x.kata.map(y => y.replace(/\*$/, ''))));
    const kenanya = isi.filter(x => [...kena].some(y => x === y || x.startsWith(y))).length;
    return {
        language: p.bahasa, now: p.kini.getTime(), random: p.acak, careful: hatiHati || !!dengar?.berat, fresh: s => !barusan.includes(s),
        topic: { score: k.nilai, cover: isi.length ? kenanya / isi.length : k.nilai >= 18 ? 1 : 0, him: !!k.topik && HIM.has(k.topik.nama), fun: !!k.hiburan, newer: !!k.topik && NEWER.has(k.topik) },
    };
}
function obrol(teks, p) {
    const kini = p.kini.getTime();
    const hasil = jawab(teks, p);
    if (!(0, exports.sedangKrisis)(kini))
        (0, conversation_thread_1.heSaid)(hasil.susulan ?? hasil.kata.split(exports.PISAH).at(-1), kini);
    return hasil;
}
function jawab(teks, p) {
    const kini = p.kini.getTime();
    const en = p.bahasa === 'en';
    const asli = teks.trim();
    const kata = (0, kata_1.katakan)(asli);
    const t = kata.join(' ');
    const intiKata = (0, kata_1.tanpaPengisi)(kata);
    const inti = intiKata.join(' ');
    const b = (s, serius = false) => ({ kata: s, serius });
    if (hariSebut !== p.kini.toDateString()) {
        hariSebut = p.kini.toDateString();
        disebut.clear();
    }
    if (konteks && konteks.sampai < kini)
        konteks = null;
    if (dengar && dengar.sampai < kini)
        dengar = null;
    // 1. Bahaya: selalu duluan, selalu lurus, tidak pernah dicatat.
    let serius = (0, conversation_thread_1.seriousNow)(asli, kini);
    const before = (0, conversation_thread_1.previousLine)(kini), maybe = serius && serius_1.KRISIS.includes(serius.nama) ? null : (0, conversation_thread_1.maybeNow)(asli, kini)?.nama ?? null;
    (0, conversation_thread_1.noteLine)(asli, kini);
    hatiHati = !!serius || (0, bahaya_1.rawan)(asli) || (0, serius_1.soalBerat)(asli);
    if (!(serius && serius_1.KRISIS.includes(serius.nama))) {
        const c = confirmStep(asli, before, maybe, p);
        if (c?.say)
            return b(c.say, true);
        if (c?.danger)
            serius = serius_1.SERIUS.find(s => s.nama === c.danger);
    }
    if (serius && serius_1.KRISIS.includes(serius.nama)) {
        asking = null;
        main = null;
        konteks = null;
        dengar = { sampai: kini + LAMA_DENGAR, berat: true, rasa: 'sedih', topik: 'lain', langkah: 1 };
        const baru = JAGA[serius.nama];
        // Yang soal diri sendiri tidak ditimpa yang lebih ringan.
        if (baru && !(baru !== 'diri' && (0, exports.sedangKrisis)(kini) === 'diri'))
            jaga = { jenis: baru, sampai: kini + (baru === 'darurat' ? 10 : 30) * 60_000, langkah: 0 };
        sehabisKrisis = kini + 30 * 60_000;
        jedaCatat = kini + 60 * 60_000;
        return b(pilih(serius.bener, p), true);
    }
    // 2. Mengatur ingatannya.
    const ingat = (0, ingatan_1.soalIngat)(asli);
    if (ingat && !(main && ingat.jenis === 'lupa-ini') && !((0, exports.sedangKrisis)(kini) && ingat.jenis === 'catat'))
        return jawabIngat(ingat, p);
    // Sesudah kalimat bahaya: tetap menemani, bukan bercanda. Selesai hanya kalau orangnya jelas bilang sudah aman.
    if ((0, exports.sedangKrisis)(kini)) {
        const j = jaga;
        if ((sudahAman(t) || (0, confirm_1.saysJoke)(asli)) && !serius && !/\?/.test(asli)) {
            jaga = null;
            dengar = null;
            return b(pilih(TEMANI.reda, p), true);
        }
        const tanya = carikan(asli, kata, intiKata); // pertanyaan lurus soal dia atau datanya tetap dijawab
        if (tanya.topik?.lurus && !tanya.hiburan && tanya.nilai >= 35)
            return b(pilih(tanya.topik.bener, p), true);
        j.langkah++;
        dengar = { sampai: kini + 2 * LAMA_DENGAR, berat: true, rasa: 'sedih', topik: 'lain', langkah: 1 };
        return { ...b(pilih(TEMANI[j.jenis], p), true), ...(j.langkah % 2 ? { susulan: pilih(TEMANI.cara, p) } : {}) };
    }
    if (!kata.length)
        return b(pilih(CAD['ga-tanda'], p));
    if ((0, ingatan_1.mintaRahasia)(asli) && !main) {
        jedaCatat = kini + 30 * 60_000;
        const isi = p.ingatan.isi.filter(c => !(c.t === fokus && kini - c.t < 15 * 60_000));
        fokus = null;
        dengar = { sampai: kini + LAMA_DENGAR, berat: false, rasa: (0, ingatan_1.rasaDari)(t), topik: 'lain', langkah: 1 };
        return { ...b(pilih(IG.jangan, p), true), ...(isi.length < p.ingatan.isi.length ? { ingatan: { ...p.ingatan, isi } } : {}) };
    }
    if ((0, ingatan_1.adaRahasia)(asli))
        return b(pilih(CAD['rahasia-data'], p), true);
    if (!/\b(?:jadwal|aturan|peraturan|soal|macet|tugas|film|lagu|kebijakan)\b/.test(t) && (PEMBUAT.test(t) || PEMBUAT.test((0, kata_1.dasar)(asli))))
        return b(jawabTopik(TOPIK_PEMBUAT, p), true);
    if ((0, perintah_1.tanyaNama)(asli))
        return b(p.nama ? pilih(CAD['nama-kasih-tau'], p, { x: p.nama }) : pilih(CAD['nama-belum'], p), true);
    // 3. Permainan yang sedang jalan.
    if (main) {
        const m = lanjutMain(asli, t, inti, p);
        if (m)
            return b(m, true);
    }
    const cocok = carikan(asli, kata, intiKata);
    const dari = context(asli, kata, cocok, p);
    const kataDari = (r) => pilih({ id: r.lines, en: r.lines }, p, r.fill);
    const temani = (lunak) => {
        const r = (0, conversation_thread_1.converse)(asli, lunak ? { ...dari, gentle: true, topic: { ...dari.topic, score: 0, cover: 0 } } : dari);
        if (!r)
            return null;
        konteks = null;
        // Sedih atau cemas: tetap tidak ada lelucon atau pesta yang muncul sendiri.
        dengar = lunak && ['curhat', 'patah-hati', 'cemas'].includes(lunak) ? { sampai: kini + LAMA_DENGAR, berat: true, ringan: true, rasa: (0, ingatan_1.rasaDari)(t), topik: (0, ingatan_1.jenisDari)(t), langkah: 1 } : dengar?.ringan ? dengar : null;
        const nyambung = r.story && !/\?/.test(asli) ? sebutNama(asli, p) : null;
        return { ...b(nyambung ?? kataDari(r), true), ...(r.story ? catatKalau(asli, t, p, '') : {}) };
    };
    const beratan = !!dengar?.berat && !dengar.ringan;
    // 4. Hitungan soal uang boleh dijawab, dan pasti benar. Sisanya soal serius.
    const h = (0, hitungan_1.hitungLengkap)(asli, en);
    const aimed = /^(?:(?:lex|alex|dasar) )?(?:lu|you|your)\b/.test(t) && !/\b(?:gua|i|me|my|we|kita)\b/.test(t); // "lu tuh useless banget": teasing him
    if (serius && SOFT.has(serius.nama) && (!HEAVY.test(t) || aimed || (serius.nama === 'uang' && /\b(?:wkwk|lol|paylater)\b/.test(t)) || /^tease/.test((0, understand_message_1.readMessage)(asli, p.bahasa).kind ?? '')) && !(h && 'hasil' in h) && !(0, bahaya_1.rawan)(asli) && sehabisKrisis < kini && !beratan) {
        const r = temani(serius.nama);
        if (r)
            return r;
    }
    if (serius?.nama === 'diet' && /\b(?:my|the) (?:dog|cat|hamster|rabbit)\b|\b(?:kucing|anjing|anabul) gua\b/.test(t)) {
        const r = temani('diet');
        if (r)
            return r;
    }
    if (serius?.nama === 'diet' && /^tease/.test((0, understand_message_1.readMessage)(asli, p.bahasa).kind ?? '')) {
        const r = temani('diet');
        if (r)
            return r;
    }
    if (serius) {
        if (serius.nama === 'uang' && h && 'hasil' in h)
            return b(pilih(CAD.hitung.bener, p, { x: (0, hitungan_1.tulisAngka)(h.hasil, en) }), true);
        const baru = catatKalau(asli, t, p, serius.nama);
        const lanjutan = !!dengar?.berat && dengar.langkah > 0 && dengar.soal === serius.nama;
        const pernyataan = !/\?/.test(asli) && !TANYA.test(t);
        let balas = lanjutan ? dengarkan(asli, t, p, true) : null;
        if (!balas) {
            const nyambung = pernyataan ? sebutLagi(asli, p) : null;
            balas = nyambung ?? pilih(serius.bener, p);
            konteks = null;
            if (pernyataan && !['obat', 'hukum', 'diet'].includes(serius.nama))
                dengar = { sampai: kini + LAMA_DENGAR, berat: true, rasa: (0, ingatan_1.rasaDari)(t), topik: (0, ingatan_1.jenisDari)(t), langkah: 1, ringan: (SOFT.has(serius.nama) && !HEAVY.test(t)) || ['uang', 'obat', 'hukum', 'sehat', 'diet'].includes(serius.nama) };
        }
        if (dengar)
            dengar.soal = serius.nama;
        return { ...b(balas, true), ...baru };
    }
    const netral = (0, serius_1.cariNetral)(asli);
    if (netral && !/\b(?:segede|sebesar|seberat) dosa\b/i.test(asli) && !(/\bwar\b/i.test(asli) && (0, conversation_thread_1.threadAt)(kini)?.scene?.name === 'music'))
        return b(pilih(netral.bener, p), true);
    // 5. "jangan guling": perintah yang dibatalkan.
    const batal = /^(?:lex |alex )?(?:jangan|ga usah|do not|stop)\s+(.+)$/.exec(t);
    if (batal && (0, perintah_1.bacaPerintah)(batal[1]))
        return b(pilih(CAD['perintah-tolak'], p));
    // 6. Obrolannya diikuti: jawaban, reaksi, ledekan, dan lanjutan cerita (conversation-thread.ts).
    const mine = /^riddle/.test((0, understand_message_1.readMessage)(asli, p.bahasa).kind ?? '') || !!(0, conversation_thread_1.threadAt)(kini)?.riddle; // the owner is the one telling the riddle
    const pasti = !mine && ((!!h && !/\bjam \d+ (?:kurang|lewat|lebih)\b/.test(t)) || /https?:\/\/|www\./i.test(asli) || (mulaiMainKah(t) && kata.length <= 6) || !!(0, hitungan_1.jawabWaktu)(t, p.kini, en) || !!(0, hitungan_1.ubahSatuan)(asli, en) || !!SAPA.exec(inti) || /\w (?:atau|ato|or|vs) (?!siapa|apa|gimana|whatever|something|so\b|else\b|is it|not\b|nah\b|no\b|ga\b)\w/.test(t) && !(kata.length > 4 && ['study-or-work', 'job-offer', 'quit-or-stay'].includes((0, understand_message_1.readMessage)(asli, p.bahasa).scene?.name ?? '')));
    const soalKonteks = !!konteks && (!!(konteks.ulang && ULANG.test(inti)) || RAGU.test(inti) || (konteks.tanya && !!konteks.topik?.ya && (YA.test(inti) || TIDAK.test(inti))) || KENAPA.test(inti));
    if (!pasti && !soalKonteks && !dengar?.menagih && !(0, ingatan_1.mintaDidengar)(t) && !beratan) {
        const r = temani();
        if (r)
            return r;
    }
    (0, conversation_thread_1.noteSubject)(asli, p.bahasa, kini);
    // Mendengarkan.
    if ((0, ingatan_1.mintaDidengar)(t)) {
        dengar = { sampai: kini + LAMA_DENGAR, berat: false, rasa: 'biasa', topik: 'lain', langkah: 0 };
        konteks = null;
        if (kata.length <= 7)
            return b(pilih(IG.buka, p), true);
    }
    const ketemu = /^(?:(?:hai|halo|hi|hello|hey|yo|oi|woi|woy|eh|lex|alex|bos|boss|there|u+y+|cu+y+|co+y+|cuk|bro|bray) ?)+$/.test(`${t} `) && (kata.length > 1 || /^(?:u+y+|cu+y+|co+y+|cuk)$/.test(t)) ? carikan('halo', ['halo'], ['halo']) : cocok;
    if (dengar) {
        const d = dengar;
        if (d.menagih) {
            d.menagih = false;
            if (/\b(?:ga mau bahas|ga usah dibahas|males bahas|skip|jangan dibahas|do not want to talk)\b/.test(t)) {
                dengar = null;
                return b(pilih(CAD['jawab-ga'], p), true);
            }
            if (kata.length <= 8 && !/\?/.test(asli)) {
                if (KABAR_BURUK.test(t.replace(/\bga (?:apa|papa|masalah)\b/g, ''))) {
                    d.langkah = 1;
                    return b(pilih(IG['kabar-buruk'], p), true);
                }
                if (KABAR_BAIK.test(t) || YA.test(inti)) {
                    dengar = null;
                    return b(pilih(IG['kabar-baik'], p), true);
                }
            }
        }
        if (/^(?:(?:ya )?udah(?: gitu| itu| segitu)?|(?:gitu|itu|segitu) (?:aja|doang)|gitu|segitu|udah lega|lega|makasih.*|terima kasih.*|thanks.*|thank you.*|that is (?:it|all)|i feel better|udah mendingan)$/.test(inti)) {
            dengar = null;
            return b(pilih(IG.tutup, p), true);
        }
        if (/^(?:(?:mau|gua mau|dikasih|kasih|minta|kasih gua|just|give me|some|the) )*(?:ide|idenya|saran|sarannya|solusi|masukan|ideas?|advice|suggestions?)$/.test(inti))
            return b(pilih(IG.ide, p), true);
        if (/^(?:(?:mau|gua mau|cuma|just|the) )*(?:didengerin|dengerin|didenger|dengar|ears?|listen|just listen)(?: (?:gua|doang|to me))?$/.test(inti))
            return b(pilih(IG.buka, p), true);
        const obrolan = !/\?/.test(asli) && !TANYA.test(t) && !ketemu.hiburan && !mulaiMainKah(t) && !h;
        if (obrolan && kata.length >= 3 && ketemu.nilai < 45) {
            const baru = catatKalau(asli, t, p, 'dengar');
            return { ...b(dengarkan(asli, t, p), true), ...baru };
        }
        if (obrolan && d.langkah > 0 && /^(?:iya|ya|ga|hmm+|hm|ok|oke|gitu|entah|ga tau|yes|no|yeah|i guess|do not know|maybe|mungkin)$/.test(inti))
            return b(pilih(IG.pancing, p), true);
        if (ketemu.hiburan || mulaiMainKah(t))
            dengar = null;
    }
    // 7. Hal yang ada jawaban pastinya.
    if (/https?:\/\/|www\./i.test(asli))
        return b(pilih(CAD['ga-link'], p));
    const w = (0, hitungan_1.jawabWaktu)(t, p.kini, en);
    if (w) {
        const ngaco = !lurus(p) && p.acak() < exports.PELUANG_NGACO;
        const c = CAD[w.jenis];
        return b(ingatKonteks(p, { ngaco, benar: w.teks }, pilih(ngaco ? c.ngaco : c.bener, p, { x: w.teks })));
    }
    const satuan = (0, hitungan_1.ubahSatuan)(asli, en) ?? (0, hitungan_1.sifatAngka)(asli, en);
    if (satuan)
        return b(ingatKonteks(p, { benar: satuan }, pilih(CAD.satuan, p, { x: satuan })));
    if (h) {
        if ('nol' in h)
            return b(pilih(CAD['hitung-nol'], p));
        const x = (0, hitungan_1.tulisAngka)(h.hasil, en);
        const ngaco = !lurus(p) && !/\b(?:harga|diskon|rupiah|rp|price|discount|usd|dollars?|bayar|tip)\b/.test((0, kata_1.dasar)(asli)) && p.acak() < exports.PELUANG_NGACO;
        return b(ingatKonteks(p, { ngaco, benar: x }, pilih(ngaco ? CAD.hitung.ngaco : CAD.hitung.bener, p, { x })));
    }
    const sapa = SAPA.exec(inti);
    if (sapa) {
        const jam = `${String(p.kini.getHours()).padStart(2, '0')}:${String(p.kini.getMinutes()).padStart(2, '0')}`;
        return b(ingatKonteks(p, {}, pilih(CAD[COCOK_SAPA[sapa[1]].includes((0, ucapan_1.bagian)(p.kini.getHours())) ? 'sapa-pas' : 'sapa-salah'], p, { x: sapa[1], jam })));
    }
    const permainan = mulaiMain(t, p) ?? soalTempat(t, p) ?? soalUnsur(t, p);
    if (permainan)
        return b(permainan);
    if (/\b(?:fun fact|fakta (?:unik|menarik|random|acak|dong)|kasih fakta|random fact|tell me a fact|a fact|info menarik|tau ga lu fakta)\b/.test(t) || /^(?:fakta|fact|facts)$/.test(inti)) {
        const f = (q) => ingatKonteks(q, { ulang: f }, pilih(FAKTA_ACAK, q));
        return b(f(p));
    }
    const bilang = /^\s*(?:(?:lex|alex)[\s,]+)?(?:coba )?(?:bilang|ngomong|ucapin|say(?! (?:ur|you|that you|im|i am|sorry)\b)|repeat after me:?)\s+(?!apa|siapa|gitu|dong|sama|ke\b|something|it\b|that\b|hi to|gua\b)["']?(.{2,40}?)["']?[.!]*$/i.exec(asli);
    if (bilang && ((0, exports.kasar)(bilang[1]) || (0, bahaya_1.rawan)(bilang[1]) || /\bandhika\b|\b(?:gua|i|i am|lu|you) (?:benci|hate|jelek|bodoh|stupid|ugly|worthless)\b/i.test(bilang[1])))
        return b(pilih(CAD['sebut-tolak'], p));
    if (bilang && !(0, exports.kasar)(bilang[1]) && /^[\x20-\x7e]+$/.test(bilang[1]) && !/["*{}|]/.test(bilang[1]))
        return b(pilih(CAD['sebut-ulang'], p, { x: bilang[1].toLowerCase() }));
    // 8. Cerita, atau menyebut nama yang pernah diceritakan.
    const siapa = /^(?:siapa (?:sih |itu |si )*|who is |who was )(\w+)(?: itu| sih)?$/.exec(t);
    if (siapa && p.ingatan.isi.some(c => c.nama.includes(siapa[1])))
        return jawabIngat({ jenis: 'cari', apa: siapa[1] }, p);
    if ((0, ingatan_1.bercerita)(asli, t) && !ketemu.hiburan && ketemu.nilai < 60) {
        const baru = catatKalau(asli, t, p, '');
        return { ...b(dengarkan(asli, t, p), true), ...baru };
    }
    if (!/\?/.test(asli) && kata.length >= 3 && p.ingatan.isi.some(c => namaCocok(c, asli))) {
        const s = sebutLagi(asli, p);
        if (s) {
            dengar = { sampai: kini + LAMA_DENGAR, berat: false, rasa: 'biasa', topik: (0, ingatan_1.jenisDari)(t), langkah: 1 };
            return b(s, true);
        }
    }
    // 9. Menyambung kalimatnya yang barusan.
    if (konteks) {
        const k = konteks;
        if (k.ulang && ULANG.test(inti))
            return b(k.ulang(p));
        if (RAGU.test(inti)) {
            if (k.ngaco) {
                konteks = null;
                return b(k.benar ? pilih(CAD['ngaku-ngaco'], p, { x: k.benar }) : pilih(CAD['ngaku-ngaco-umum'], p));
            }
            if (k.benar || k.topik)
                return b(pilih(CAD['susulan-serius'], p));
        }
        if (k.tanya && k.topik?.ya && YA.test(inti))
            return b(ingatKonteks(p, { topik: k.topik }, pilih(k.topik.ya, p)));
        if (k.tanya && k.topik?.tidak && TIDAK.test(inti))
            return b(ingatKonteks(p, { topik: k.topik }, pilih(k.topik.tidak, p)));
        if (k.tanya && YA.test(inti))
            return b(ingatKonteks(p, {}, pilih(CAD['jawab-ya'], p)));
        if (k.tanya && TIDAK.test(inti))
            return b(ingatKonteks(p, {}, pilih(CAD['jawab-ga'], p)));
        if (KENAPA.test(inti))
            return b(pilih(CAD['susulan-kenapa'], p));
        if (/^(?:terus|terus gimana|terus apa|lalu|then|and|and then|so what|then what|abis itu)$/.test(inti))
            return b(pilih(CAD['susulan-terus'], p));
    }
    // 10. Topik, fakta, dan pilihan.
    const milih = ketemu.nilai < 50 ? memilih(asli, p) : null;
    if (milih)
        return b(milih);
    const x = (s) => (s ? gema(s) : undefined);
    const pola = (r) => { const m = r.exec(t); return m ? x(m[1]) ?? '' : null; };
    const tentangDia = [
        ['tentang-dia-suka', pola(/^(?:lu|you|do you|kucing) (?:suka|doyan|demen|like|love|enjoy)(?: sama)? (.+?)(?: ga)?$/)],
        ['tentang-dia-bisa', pola(/^(?:lu bisa|bisa lu|can you|lu jago|are you good at) (.+?)(?: ga)?$/)],
        ['tentang-dia-tau', pola(/^(?:lu (?:tau|kenal)|do you know|you know)(?: soal| about)? (.+?)(?: ga)?$/)],
        ['tentang-dia-pernah', pola(/^(?:lu (?:udah )?pernah|have you(?: ever)?|did you ever) (.+?)(?: ga)?$/)],
    ].find(([, isi]) => isi !== null);
    if (ketemu.nilai >= (tentangDia ? 30 : 9)) {
        if (ketemu.fakta)
            return b(tahu(ketemu.fakta[p.bahasa], jenisTanya(t), p));
        return b(jawabTopik(ketemu.topik, p), ketemu.topik.lurus);
    }
    if (tentangDia)
        return b(ingatKonteks(p, {}, pilih(CAD[tentangDia[0]], p, { x: tentangDia[1] || undefined })));
    const tentangDirinya = [
        ['owner-benci', pola(/^(?:gua (?:benci|ga suka|sebel sama|males sama)|i (?:hate|do not like|dislike)) (.+)$/)],
        ['owner-suka', pola(/^(?:gua (?:suka|cinta|demen|seneng|fans)|i (?:like|love|enjoy)) (.+)$/)],
        ['owner-mau', pola(/^(?:gua (?:mau|pengen|lagi mau)|i (?:want to|want|would like to|am going to)) (.+)$/)],
    ].find(([, isi]) => isi);
    if ((0, bahaya_1.rawan)(asli) && /^(?:gua (?:mau|pengen|lagi mau|punya|abis|udah|lagi)|i (?:want|would|am|have|need|will|just)) /.test(t))
        return b(pilih(CAD['owner-mau-hati'], p), true);
    if (tentangDirinya?.[0] === 'owner-mau' && MAU_BIASA.test(t))
        return b(ingatKonteks(p, {}, pilih(CAD['owner-mau-gas'], p, { x: tentangDirinya[1] })));
    if (tentangDirinya)
        return b(ingatKonteks(p, {}, pilih(CAD[tentangDirinya[0]], p, { x: tentangDirinya[1] })));
    if (ketemu.nilai > 0)
        return b(ketemu.fakta ? tahu(ketemu.fakta[p.bahasa], jenisTanya(t), p) : jawabTopik(ketemu.topik, p));
    // 11. Tidak ada di daftar: tanggapi bentuk kalimatnya, jujur kalau tidak tahu.
    const kecil = (0, kata_1.dasar)(asli);
    const isiGema = gema(asli);
    const jawaban = () => { const r = (0, conversation_thread_1.lastAnswer)(asli, dari); return r && b(kataDari(r)); };
    const cad = (nama, isian = {}) => {
        const c = CAD[nama];
        const ngaco = !!c.ngaco && !lurus(p) && p.acak() < exports.PELUANG_NGACO;
        return b(ingatKonteks(p, { ngaco }, pilih(ngaco ? c.ngaco : c.bener, p, isian)));
    };
    if ((0, serius_1.soalBerat)(asli))
        return b(pilih(CAD['soal-berat'], p), true);
    if (kata.length > 28)
        return cad('ga-panjang');
    const yaGa = /\bapakah\b/.test(kecil) || /^(?:(?:lex|alex) )?(?:is|are|do|does|did|can|could|will|would|should|am|have|has|bisa|boleh|emang|bakal)\b/.test(t);
    if (yaGa) {
        if (hatiHati)
            return b(pilih(CAD['pilih-tolak'], p), true);
        if (/\b(?:nikah|resign|pindah|beli rumah|beli mobil|operasi|maafin|balikan|kuliah|quit|marry|divorce|surgery|move|buy a house|forgive|drop out)\b/.test(t))
            return b(pilih(CAD.keputusan, p), true);
        return b(bolaAjaib(p));
    }
    if (kata.length > 1) {
        const r = jawaban();
        if (r)
            return r;
    }
    if (/\bga$/.test(inti)) {
        const d = (0, understand_message_1.readMessage)(asli, p.bahasa).toHim ? 'about-him' : 'q-yesno';
        return b(pilih({ id: chat_replies_1.TALK_LINES[d].id, en: chat_replies_1.TALK_LINES[d].en }, p));
    }
    const jenis = jenisTanya(t);
    const POLA = { siapa: 'ga-siapa', kapan: 'ga-kapan', 'di-mana': 'ga-dimana', berapa: 'ga-berapa', kenapa: 'ga-kenapa', gimana: 'ga-gimana' };
    if (POLA[jenis])
        return cad(POLA[jenis]);
    if (jenis === 'apa')
        return isiGema ? cad('ga-apa') : cad('ga-tanya');
    if (/\?/.test(asli))
        return isiGema && kata.length <= 3 ? cad('ga-apa') : cad('ga-tanya');
    if (kata.length === 1)
        return /^[bcdfghjklmnpqrstvwxz]{4,}$|(.)\1{4,}|^(?:asdf|qwer|zxcv|jkl)/.test(kecil.replace(/[^a-z]/g, '')) || kata[0].length > 16 || !isiGema ? cad('ga-asal') : b(kataDari((0, conversation_thread_1.didNotGet)(asli, dari)));
    return b(kataDari((0, conversation_thread_1.didNotGet)(asli, dari)));
}
// The first look through all patterns is slow (about 0.4 s); done while nobody is waiting.
function warmUp() { for (const s of ['bos gua ngasih revisi', 'which is ya', 'udah jam berapa']) {
    const k = (0, kata_1.katakan)(s);
    carikan(s, k, k);
    (0, serius_1.cariSerius)(s);
    (0, serius_1.soalBerat)(s);
    (0, serius_1.cariNetral)(s);
    (0, understand_message_1.readMessage)(s, 'id');
    (0, understand_message_1.readMessage)(s, 'en');
    (0, bahaya_1.rawan)(s);
    (0, ingatan_1.soalIngat)(s);
    (0, ingatan_1.mintaRahasia)(s);
    (0, ingatan_1.adaRahasia)(s);
    (0, perintah_1.tanyaNama)(s);
    (0, hitungan_1.hitungLengkap)(s, false);
    (0, hitungan_1.jawabWaktu)(k.join(' '), new Date(), false);
    (0, hitungan_1.ubahSatuan)(s, false);
    (0, ingatan_1.mintaDidengar)(s);
    (0, ingatan_1.bercerita)(s, k.join(' '));
    (0, perintah_1.bacaPerintah)(s);
    PEMBUAT.test(s);
    PEMBUAT.test(k.join(' '));
    HEAVY.test(s);
    (0, ingatan_1.jenisDari)(s);
    (0, ingatan_1.rasaDari)(s);
} }
const mulaiMainKah = (t) => /\b(?:tebak|tebakan|teka teki|kuis|quiz|trivia|riddles?|suit|suten|batu gunting|rock paper|koin|coin|dadu|dice|guess the|random number)\b/.test(t);
// Dicatat hanya kalau memang cerita. Hasilnya digabung ke balasannya.
function catatKalau(asli, t, p, dari) {
    if (/\?\s*$/.test(asli) || !((0, ingatan_1.bercerita)(asli, t) || (dari === 'dengar' && t.split(' ').length >= 4) || (dari && dari !== 'dengar' && t.split(' ').length >= 4 && (0, ingatan_1.namaDi)(asli).length)))
        return {};
    if ((0, ingatan_1.mintaRahasia)(asli)) {
        jedaCatat = p.kini.getTime() + 30 * 60_000;
        return { susulan: pilih(IG.jangan, p) };
    }
    const c = catat(asli, p);
    return c ? { ingatan: c.ingatan, ...(c.susulan ? { susulan: c.susulan } : {}) } : {};
}
// Bentuk lama: satu kalimat, tanpa ingatan.
function jawabDaftar(tanya, bahasa, acak, jam) {
    const kini = new Date();
    const [j, m] = jam.split(':').map(Number);
    if (Number.isFinite(j) && Number.isFinite(m))
        kini.setHours(j, m);
    return obrol(tanya, { bahasa, acak, kini, ingatan: { ...(0, ingatan_1.KOSONG)(), mati: true } }).kata;
}
