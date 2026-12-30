"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.KATA_INGATAN = exports.mintaDidengar = exports.segar = exports.balik = exports.adaRahasia = exports.mintaRahasia = exports.jenisDari = exports.KOSONG = exports.BASI = exports.BATAS_CATATAN = void 0;
exports.rasaDari = rasaDari;
exports.namaDi = namaDi;
exports.bolehDicatat = bolehDicatat;
exports.cuplik = cuplik;
exports.bacaIngatan = bacaIngatan;
exports.buatCatatan = buatCatatan;
exports.bercerita = bercerita;
exports.cariCatatan = cariCatatan;
exports.terkait = terkait;
exports.kapanItu = kapanItu;
exports.pantasDitanya = pantasDitanya;
exports.soalIngat = soalIngat;
// Ingatan kecil: siapa dan soal apa yang pernah diceritakan ke dia. Hanya aturan, tanpa AI, jadi dia tidak pernah pura-pura paham lebih dari yang cocok.
// Disimpan hanya di file data lokal, paling banyak BATAS_CATATAN, dan hilang sendiri setelah BASI hari.
// Cerita soal bahaya diri, krisis, kata sandi, dan topik NETRAL tidak pernah dicatat (lihat bolehDicatat).
const bahaya_1 = require("./bahaya");
const kata_1 = require("./kata");
const serius_1 = require("./serius");
const hitungan_1 = require("./hitungan");
exports.BATAS_CATATAN = 30;
exports.BASI = 60; // hari
const PANJANG_CUPLIK = 56;
const HARI = 86_400_000;
const KOSONG = () => ({ isi: [] });
exports.KOSONG = KOSONG;
const JENIS = [
    ['acara', /\b(?:interview|wawancara|ujian|sidang|wisuda|presentasi|lomba|konser|liburan|trip|mudik|nikahan|lamaran|pindahan|reuni|ulang tahun|audisi|tes|kencan|exam|presentation|wedding|vacation|holiday|birthday|graduation|concert|moving|flight|date night|competition|audition)\b/],
    ['hewan', /\b(?:kucing|anjing|hamster|kelinci|burung|peliharaan|cat|dog|puppy|kitten|pet|rabbit) (?:gua|kesayangan|baru gua)\b|\bmy (?:\w+ )?(?:cat|dog|puppy|kitten|pet|hamster|rabbit)\b/],
    ['hubungan', /\b(?:pacar|gebetan|mantan|suami|istri|tunangan|pdkt|jadian|putus|diputusin|ditolak|boyfriend|girlfriend|husband|wife|crush|my ex|dating|broke up|fiance)\b/],
    ['kerja', /\b(?:kerja|kerjaan|kantor|meeting|rapat|deadline|klien|client|proyek|project|lembur|atasan|bos gua|manager|manajer|resign|rekan|kolega|shift|office|work|job|coworker|colleague|my boss|promotion|promosi)\b/],
    ['belajar', /\b(?:sekolah|kuliah|skripsi|tugas|kampus|dosen|guru|pr|tesis|nilai|kelas|school|college|university|thesis|homework|class|teacher|professor|grades?)\b/],
    ['keluarga', /\b(?:ibu|ayah|kakak|adik|adek|abang|nenek|kakek|om|tante|sepupu|anak gua|orang tua|ortu|keluarga|mertua|mom|dad|brother|sister|parents?|family|grandma|grandpa|my (?:son|daughter|kid|kids|uncle|aunt|cousin))\b/],
    ['sehat', /\b(?:sakit|demam|pusing|flu|dokter|rumah sakit|operasi|sick|ill|fever|doctor|hospital|surgery|headache)\b/],
    ['uang', /\b(?:utang|cicilan|duit|uang|gaji|tagihan|bokek|debt|loan|money|salary|bills|rent)\b/],
    ['temen', /\b(?:temen|sahabat|bestie|tetangga|friends?|bff|neighbou?r|roommate)\b/],
    ['hobi', /\b(?:game|main|nonton|film|lagu|musik|gitar|buku|gym|olahraga|lari|futsal|bola|badminton|masak|gambar|foto|jalan jalan|movie|song|music|guitar|book|running|football|cooking|drawing)\b/],
];
const RASA = [
    ['marah', /\b(?:marah|ngeselin|nyebelin|kesel|sebel|jengkel|emosi|bete|dongkol|angry|mad|annoyed|pissed|furious|frustrated|frustrating|annoying|muak)\b/],
    ['cemas', /\b(?:takut|cemas|gugup|grogi|deg degan|khawatir|panik|nervous|scared|afraid|worried|anxious)\b/],
    ['sedih', /\b(?:sedih|nangis|kecewa|galau|kesepian|patah hati|sakit hati|putus|diputusin|ditolak|dimarahin|diomelin|nyesek|gagal|berantem|sad|fight|argument|cried|crying|disappointed|lonely|heartbroken|failed|argued|fought|broke up|yelled at)\b/],
    ['capek', /\b(?:capek|lemes|ngantuk|begadang|lembur|stres|pusing|tired|exhausted|stressed|drained|overwhelmed)\b/],
    ['senang', /\b(?:seneng|senang|excited|happy|bahagia|seru|lega|bangga|akhirnya|berhasil|lulus|menang|keterima|diterima|jadian|excited|happy|proud|finally|passed|won|got the job|accepted|relieved|great|awesome|amazing)\b/],
];
const jenisDari = (t) => JENIS.find(([, p]) => p.test(t))?.[0] ?? 'lain';
exports.jenisDari = jenisDari;
function rasaDari(t) {
    const bersih = t.replace(/\b(?:ga|not|do not|bukan) (?:terlalu |lagi |so |that )?\w+/g, ' '); // "ga sedih"
    return RASA.find(([, p]) => p.test(bersih))?.[0] ?? 'biasa';
}
// ---------- nama ----------
const SEBUTAN = 'temen|sahabat|pacar|gebetan|mantan|suami|istri|bos|atasan|kakak|adik|adek|abang|sepupu|dosen|guru|kucing|anjing|hamster|kelinci|tetangga|friend|boyfriend|girlfriend|husband|wife|boss|manager|brother|sister|cousin|teacher|cat|dog|puppy|kitten|crush';
const BUKAN_NAMA = /^(?:gua|lu|gue|gw|dia|yang|yg|itu|ini|nya|lagi|juga|sama|ama|di|ke|dari|mau|udah|ga|baru|lama|who|that|is|was|has|and|my|the|not|just|so|to|at|in|on|for|with|about|i|he|she|they|we|bilang|kerja|kantor|gara|soal|tentang|orang|semua|siapa|sini|situ|sendiri|terus|karena|pas|waktu|kemarin|kemaren|tadi|besok|malem|malam|pagi|siang|sore|hari|today|yesterday|tomorrow|last|this|that|them|him|her|you|your|our|their|some|everyone|people|ponakan|pemerintah|vendor|google|alcohol|alkohol|internet|kakaknya|adiknya|ibunya|ayahnya|keluarga|tetangga|teman|temen|anak|suami|istri|pacar|mantan|dokter|polisi|christmas|natal|lebaran|english|indonesia|monday|tuesday|wednesday|thursday|friday|saturday|sunday|because|when|but|really|always|never)$/i;
const kapital = (s) => /^\p{Lu}\p{Ll}+$/u.test(s);
function namaDi(asli) {
    const hasil = new Set();
    const ambil = (s) => {
        if (!s || s.length < 3 || s.length > 14 || BUKAN_NAMA.test(s) || !/^[A-Za-z]+$/.test(s))
            return;
        if (!kapital(s) && (0, kata_1.dikenal)(s.toLowerCase()))
            return; // "sama kerjaan": kata biasa, bukan nama
        if ((0, kata_1.katakan)(s).join(' ') !== s.toLowerCase() && !kapital(s))
            return; // singkatan atau salah ketik
        hasil.add(s.toLowerCase());
    };
    const t = asli.normalize('NFKD').replace(/[^\x20-\x7e]/g, '');
    for (const m of t.matchAll(new RegExp(String.raw `\b(?:si|namanya|bernama|named|called)\s+([A-Za-z]+)`, 'gi')))
        ambil(m[1]);
    for (const m of t.matchAll(new RegExp(String.raw `\b(?:${SEBUTAN})(?:\s+(?:gua|gue|gw|aku|saya))?\s+([A-Za-z]+)`, 'gi')))
        ambil(m[1]);
    for (const m of t.matchAll(/\b(?:sama|ama|bareng|ketemu|with|meet|met|told)\s+([A-Za-z]+)/gi))
        ambil(m[1]);
    const pelaku = /^(?:(?:tadi|barusan|kemarin|kemaren|eh|semalem|yesterday|today)\s+)*([A-Za-z]{3,14})\s+(?:gua|gue|gw|lagi|udah|masih|itu|mau|ga|gak|tadi|kemarin|kemaren)?\s*(?:ngajak|bilang|marah\w*|ngeselin|nyebelin|ngomong|ngambek|ninggalin|nanya|nelpon|nelfon|chat|ngechat|dateng|nikah|jahat|bohong\w*|minta|pinjem|said|told|asked|called|texted|invited|yelled|lied|apologi[sz]ed)\b/i.exec(t.trim());
    if (pelaku)
        ambil(pelaku[1]);
    // Berhuruf besar di tengah kalimat.
    for (const m of t.matchAll(/[a-z0-9,]\s+([A-Z][a-z]{2,13})\b/g))
        if (!(0, kata_1.dikenal)(m[1].toLowerCase()))
            ambil(m[1]);
    return [...hasil].slice(0, 3);
}
// ---------- mencatat ----------
const RAHASIA = /\b(?:(?:password|passwd|pass|pw|sandi|pin|otp|token|cvv|cvc|rekening|norek|nik|ktp|npwp|paspor|passport|alamat|address|passcode|hiv|aids)(?:nya|ku|s)?|kata sandi|kartu kredit|credit card|(?:secret|api|wifi|house|door) (?:key|code|pass\w*)|kode (?:atm|pintu|otp|akses|brankas|wifi|verifikasi|aktivasi|gembok|keamanan)|login|log in|username|kombinasi (?:brankas|gembok)|(?:safe|lock) combination|\w+ code (?:is|=|:)|(?:no|nomor) (?:hp|wa|telepon|telp|kartu)|phone number|social security|ssn|bank account)\b/i;
const JANGAN_SIMPAN = /\b(?:jangan|ga usah|gak usah|nggak usah) (?:di)?(?:inget|ingat|catet|catat|simpen|simpan|bilang(?: ke| sama)? (?:siapa|orang)|bilang bilang|bilang-bilang|kasih tau (?:siapa|orang)|cerita(?:in)? ke|sebar)|\b(?:don'?t|do not) (?:remember|save|store|record|write|tell (?:anyone|anybody|people))|\boff the record\b|\b(?:just )?between (?:us|you and me)\b|\b(?:ini )?rahasia (?:ya|kita|nih|banget|gua|loh)\b|^\W*(?:ini )?rahasia\b|[\s,]rahasia\W*$|\bcuma kita\b|\bkeep (?:this|it|that)(?: a)? (?:secret|private|quiet)\b|\b(?:this is|it is|it's|its) (?:a )?secret\b/i;
const mintaRahasia = (asli) => JANGAN_SIMPAN.test((0, kata_1.dasar)(asli));
exports.mintaRahasia = mintaRahasia;
function bolehDicatat(asli) {
    if (RAHASIA.test((0, kata_1.dasar)(asli)) || (0, exports.mintaRahasia)(asli) || (0, bahaya_1.rawan)(asli))
        return false;
    const s = (0, serius_1.cariSerius)(asli);
    return !(s && serius_1.KRISIS.includes(s.nama)) && !(0, serius_1.cariNetral)(asli);
}
// Kutipan pendek: tanpa alamat, email, dan deretan angka.
function cuplik(asli) {
    const t = asli.normalize('NFKD').replace(/[^\x20-\x7e]/g, '').replace(/https?:\S+|\S+@\S+/g, '..').replace(/[+\d][\d .()-]{3,}\d/g, '..').replace(/["*{}\\<>|`]/g, '').replace(/^(?:(?:halo|hai|eh|oi|lex|alex|bos)[\s,]+)+/i, '').replace(/\bbos\b/gi, 'atasan').replace(/\bboss\b/gi, 'manager').replace(/\s+/g, ' ').trim();
    if (t.length <= PANJANG_CUPLIK)
        return t.replace(/[.!, ]+$/, '');
    return `${t.slice(0, PANJANG_CUPLIK).replace(/\s+\S*$/, '').replace(/[.!, ]+$/, '')}..`;
}
// Menyebut isi rahasianya langsung ("sandi gua kucing123"): dibalas supaya jangan ditulis di sini.
const adaRahasia = (asli) => !/\?|^\W*(?:apa|cara|gimana|lupa|gua lupa|i forgot|how|what)\b/i.test(asli) && /\b(?:password|passwd|pw|kata sandi|(?:kata )?sandi(?:nya)?|pin|pinnya|otp|cvv|cvc|passcode|login|(?:door|atm|safe|verification|security) code|kode (?:pintu|atm|otp)|wifi key|secret key|api key|token)(?:nya)?(?: (?:gua|gue|gw|aku|saya|atm|wifi|email|hp|rumah|bank|laptop|akun|ig|for|of|my|to|\w+)){0,3}\s*(?:is|itu|adalah|=|:)?\s*\S*\d\S*/i.test(asli);
exports.adaRahasia = adaRahasia;
const potongKata = (s) => s.replace(/\S{20}(?=\S)/g, '$& ');
function bacaIngatan(x, kini) {
    const o = (x && typeof x === 'object' ? x : {});
    const isi = (Array.isArray(o.isi) ? o.isi : []).flatMap((c) => {
        if (!c || typeof c.t !== 'number' || typeof c.kata !== 'string' || !JENIS_SAH.has(c.topik) || !bolehDicatat(c.kata))
            return [];
        return [{
                t: c.t, topik: c.topik, kata: potongKata(cuplik(c.kata)), rasa: RASA_SAH.has(c.rasa) ? c.rasa : 'biasa',
                nama: (Array.isArray(c.nama) ? c.nama : []).filter((n) => typeof n === 'string' && /^[a-z]{2,14}$/.test(n)).slice(0, 3),
                ...(typeof c.acara === 'number' ? { acara: c.acara } : {}), ...(typeof c.tanya === 'number' ? { tanya: c.tanya } : {}),
            }];
    });
    return (0, exports.segar)({ isi, ...(o.mati === true ? { mati: true } : {}), ...(o.kabar === true ? { kabar: true } : {}) }, kini);
}
const JENIS_SAH = new Set([...JENIS.map(j => j[0]), 'catatan', 'lain']);
const RASA_SAH = new Set([...RASA.map(r => r[0]), 'biasa']);
// Ceritanya diucapkan balik dari sisi dia: "gua dimarahin rina" jadi "lu dimarahin rina".
const TUKAR = { gua: 'lu', gue: 'lu', gw: 'lu', gwe: 'lu', saya: 'lu', aku: 'lu', ane: 'lu', lu: 'gua', lo: 'gua', kamu: 'gua', elu: 'gua', i: 'you', "i'm": "you're", im: "you're", "i've": "you've", "i'll": "you'll", "i'd": "you'd", my: 'your', me: 'you', mine: 'yours', myself: 'yourself', am: 'are', you: 'me', your: 'my' };
const balik = (kata) => kata.replace(/^(?:tadi|barusan|kemarin|kemaren|kmrn|yesterday|earlier)\s+(?=\S+\s+\S)/i, '').replace(/\byou(?= (?:said|told|have|had|do|did|can|will|know|like|and i)\b)/gi, '\u0001').replace(/\b(?:you are|you're|you were)\b/gi, m => (/were/i.test(m) ? '\u0001 was' : '\u0001 am')).replace(/\bi was\b/gi, '\u0002').replace(/[a-z']+/gi, k => (Object.hasOwn(TUKAR, k.toLowerCase()) ? TUKAR[k.toLowerCase()] : k)).replace(/\u0001 are/g, 'i am').replace(/\u0001/g, 'i').replace(/\u0002/g, 'you were');
exports.balik = balik;
const segar = (i, kini) => ({ ...i, isi: i.isi.filter(c => c.t <= kini + HARI && kini - Math.max(c.t, c.acara ?? 0) < exports.BASI * HARI).slice(-exports.BATAS_CATATAN) });
exports.segar = segar;
function buatCatatan(asli, kini, topik) {
    const t = (0, kata_1.katakan)(asli).join(' ');
    const jenis = topik ?? (0, exports.jenisDari)(t);
    const hari = jenis === 'acara' || /\b(?:besok|lusa|nanti|depan|tomorrow|next|tonight)\b/.test(t) ? (0, hitungan_1.hariDisebut)(t, kini) : null;
    return { t: kini.getTime(), topik: jenis, nama: namaDi(asli), rasa: rasaDari(t), kata: potongKata(cuplik(asli)), ...(hari && hari.getTime() > kini.getTime() - HARI ? { acara: hari.getTime() } : {}) };
}
// ---------- mendengarkan ----------
const BUKA = /\b(?:(?:mau|pengen|boleh|numpang|izin) (?:gua )?(?:curhat|cerita)|curhat dong|gua (?:cerita|curhat) (?:ya|dong|nih|dikit)|dengerin (?:gua|cerita gua|curhatan)|(?:can|could|let me|need to|want to|wanna|got to) (?:i )?(?:vent|rant|tell you (?:something|about))|listen to me|hear me out)\b/;
const mintaDidengar = (t) => BUKA.test(t);
exports.mintaDidengar = mintaDidengar;
const ORANG_PERTAMA = /\b(?:gua|kita|i|my|me|we|our)\b/;
const LALU = /\b(?:tadi|barusan|kemarin|semalem|semalam|abis|habis|waktu itu|minggu lalu|akhirnya|ternyata|padahal|gara gara|yesterday|today|last (?:night|week|month)|earlier|finally|turns out|just (?:got|had|found|finished))\b/;
const NANTI = /\b(?:besok|lusa|nanti|minggu depan|bulan depan|hari (?:senin|selasa|rabu|kamis|jumat|sabtu|minggu)|tomorrow|next (?:week|month)|tonight|on (?:mon|tues|wednes|thurs|fri|satur|sun)day)\b/;
const TANYA = /\?\s*$|\b(?:ga|kan|ya ga|apa ga)\s*$|^(?:emang|apakah|bisa ga|boleh ga|should|would|am i)\b|^(?:\W*(?:eh|lex|alex|bos)\W+)*(?:apa|siapa|kapan|di mana|kenapa|gimana|berapa|what|who|when|where|why|how|which|can you|could you|do you|are you|is|does|did|will)\b/;
// Kelihatannya sedang bercerita: pernyataan tentang dirinya, dengan perasaan, kejadian, atau rencana.
function bercerita(asli, t) {
    const kata = t.split(' ').length;
    if (kata < 3 || TANYA.test((0, kata_1.dasar)(asli)) || TANYA.test(t) || /^(?:lu|you|coba|tolong|ayo|please|jangan)\b/.test(t) || !(ORANG_PERTAMA.test(t) || namaDi(asli).length || NANTI.test(t)))
        return false;
    const jenis = (0, exports.jenisDari)(t);
    if (jenis === 'acara' && NANTI.test(t))
        return true;
    if (kata >= 4 && rasaDari(t) !== 'biasa' && namaDi(asli).length)
        return true;
    if (kata < 5)
        return false;
    return (LALU.test(t) && (jenis !== 'lain' || rasaDari(t) !== 'biasa' || namaDi(asli).length > 0)) || (rasaDari(t) !== 'biasa' && jenis !== 'lain') || (kata >= 7 && jenis !== 'lain' && jenis !== 'hobi');
}
// ---------- mencari ----------
const AWAM = new Set('soal tentang cerita gua lu yang dia itu ini tadi kemarin inget masih ga kan pernah pas waktu about the that when told you remember my do did with was and ada apa sama di ke dari udah lagi mau bisa juga'.split(' '));
function cariCatatan(i, cari) {
    const kata = (0, kata_1.katakan)(cari).filter(k => k.length > 2 && !AWAM.has(k));
    const jenis = (0, exports.jenisDari)((0, kata_1.katakan)(cari).join(' '));
    let terbaik = null;
    let tinggi = 0;
    for (const c of i.isi) {
        const isi = new Set([...(0, kata_1.katakan)(c.kata), ...c.nama]);
        const n = kata.reduce((a, k) => a + (c.nama.includes(k) ? 5 : isi.has(k) ? 2 : 0), 0) + (jenis !== 'lain' && c.topik === jenis ? 1 : 0);
        if (n && n >= tinggi) {
            terbaik = c;
            tinggi = n;
        }
    }
    return terbaik;
}
// Yang pantas disinggung lagi waktu topiknya muncul: namanya disebut, atau kata pokoknya sama. Hanya cerita lama, bukan yang barusan.
function terkait(i, asli, kini, sudah) {
    const nama = new Set(namaDi(asli));
    const kata = new Set((0, kata_1.katakan)(asli).filter(k => k.length > 4 && !AWAM.has(k)));
    for (const k of (0, kata_1.dasar)(asli).split(/[^a-z]+/))
        if (i.isi.some(c => c.nama.includes(k)))
            nama.add(k);
    const jenis = (0, exports.jenisDari)([...(0, kata_1.katakan)(asli)].join(' '));
    return [...i.isi].reverse().find(c => kini - c.t > 30 * 60_000 && !sudah.has(c.t) && (c.nama.some(n => nama.has(n)) || (jenis !== 'lain' && jenis !== 'hobi' && c.topik === jenis && (0, kata_1.katakan)(c.kata).some(k => kata.has(k))))) ?? null;
}
function kapanItu(t, kini, en) {
    const awal = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
    const n = Math.round((awal(kini) - awal(new Date(t))) / HARI);
    if (n <= 0)
        return en ? 'earlier' : 'tadi';
    if (n === 1)
        return en ? 'yesterday' : 'kemaren';
    if (n < 14)
        return en ? `${n} days ago` : `${n} hari lalu`;
    return en ? `${Math.round(n / 7)} weeks ago` : `${Math.round(n / 7)} minggu lalu`;
}
// Satu cerita yang pantas ditanyakan kabarnya: acaranya sudah lewat, atau cerita kemarin. Tiap cerita paling banyak ditanya sekali.
function pantasDitanya(i, kini) {
    const awalHari = new Date(kini.getFullYear(), kini.getMonth(), kini.getDate()).getTime();
    return [...i.isi].reverse().find(c => {
        if (c.tanya || c.topik === 'catatan' || c.topik === 'hobi')
            return false;
        if (c.acara)
            return c.acara < awalHari && awalHari - c.acara <= 5 * HARI;
        return c.t < awalHari && kini.getTime() - c.t <= 4 * HARI && (c.rasa !== 'biasa' || c.topik !== 'lain');
    }) ?? null;
}
function soalIngat(asli) {
    const d = (0, kata_1.dasar)(asli).replace(/^\s*\//, '').replace(/([a-z])-([a-z])/g, '$1 $2').replace(/[?!.]+\s*$/, '').replace(/^(?:(?:eh|oi|woi|hey|lex|alex|bos|tolong|coba|please|pls)[\s,]+)+/, '').replace(/(?:[\s,]+(?:dong|deh|ya|yah|sih|lex|alex|bos|boss|please|pls|aja))+$/, '').replace(/\s+/g, ' ').trim();
    const t = d.replace(/\b(?:ingat|inget|diinget|diingat|ngingat)\b/g, 'inget').replace(/\b(?:lupakan|lupain|lupa'?in|lupaen)\b/g, 'lupain').replace(/\b(?:gue|gw|aku|saya)\b/g, 'gua').replace(/\b(?:kamu|elo|lo|loe|elu)\b/g, 'lu').replace(/\b(?:gak|nggak|ngga|enggak|engga|tidak)\b/g, 'ga').replace(/\b(?:kemarin|kemaren|kmrn)\b/g, 'kemarin').replace(/\b(?:tentang|mengenai)\b/g, 'soal').replace(/\bdont\b/g, 'do not').replace(/\b(?:apa aja|apa saja)\b/g, 'apa');
    if (/^(?:(?:lupain|hapus|apus|bersihin) (?:semua(?:nya)?|semua (?:cerita|ingatan|catatan|yang)(?: gua| lu)?(?: .{0,20})?|ingatan(?: lu)?|memori(?: lu)?)|(?:forget|delete|erase|clear|wipe) (?:everything|all|it all|all of it|(?:your|all|the) (?:your )?(?:memory|memories|notes))(?: (?:you know|about me|i said|i told you))*)$/.test(t))
        return { jenis: 'lupa-semua' };
    if (/^(?:jangan (?:pernah )?(?:inget|catet|nyatet|simpen)(?: inget)? (?:apa apa|apapun|semua|cerita(?: gua)?|omongan gua|obrolan(?: gua| kita)?)(?: lagi)?|(?:berhenti|stop|udah jangan) (?:nginget|inget|nyatet|catet)(?: .{0,16})?|stop remembering(?: .{0,16})?|do not remember anything(?: .{0,10})?)$/.test(t))
        return { jenis: 'matikan' };
    if (/^(?:(?:boleh|silakan|sekarang boleh) (?:inget|nyatet|catet)(?: lagi)?|inget lagi|nyatet lagi|mulai (?:inget|nyatet) lagi|(?:you can |start )(?:remember|remembering)(?: again| things)?)$/.test(t))
        return { jenis: 'nyalakan' };
    if (/^(?:(?:yang )?(?:itu|ini|tadi|barusan) )?(?:jangan (?:di ?)?(?:inget|catet|simpen|save|dicatet|disimpen)(?: inget)?|ga usah (?:di ?)?(?:inget|catet|simpen|dicatet|disimpen))(?: (?:itu|ini|yang (?:itu|ini|tadi|barusan)))?$|^do not (?:remember|save|store|keep) (?:that|this|it)$/.test(t))
        return { jenis: 'jangan' };
    if (/^(?:(?:lupain|hapus|apus) (?:itu|ini|yang (?:itu|ini|tadi|barusan)|cerita (?:gua )?(?:itu|ini|tadi|barusan)|tadi)|lupain|(?:yang )?(?:itu|tadi) lupain|forget (?:that|this|it|what i (?:just )?said)|forget about (?:it|that))$/.test(t))
        return { jenis: 'lupa-ini' };
    let m = /^(?:lupain|hapus|apus) (?:cerita |catatan )?(?:gua )?(?:soal|cerita) (.{2,30})$|^(?:forget|delete) (?:about |the (?:story|note) about |what i said about )(.{2,30})$/.exec(t);
    if (m)
        return { jenis: 'lupa-soal', apa: m[1] ?? m[2] };
    if (/^(?:apa (?:yang |sih yang )?lu inget(?: (?:soal|dari) gua)?|lu inget apa(?: (?:soal|dari) gua)?|(?:liat|lihat|buka|tunjukin|cek) (?:ingatan|catatan|memori)(?: lu)?|ingatan(?: lu)?(?: apa)?|(?:show|list) (?:me )?(?:your )?(?:memory|memories|notes)|what do you (?:remember|know) about me|what do you remember|your memory)$/.test(t))
        return { jenis: 'lihat' };
    if (/^(?:lu inget (?:ga )?)?(?:tadi (?:gua|kita) (?:cerita|bilang|ngomong|ngomongin|curhat)(?: soal)? apa|(?:gua|kita) tadi (?:cerita|bilang|ngomong|ngomongin|curhat)(?: soal)? apa|apa yang (?:tadi )?gua (?:bilang|ceritain|cerita)(?: tadi)?|what did i (?:just )?(?:say|tell you)(?: earlier| today)?|what were we talking about)$/.test(t))
        return { jenis: 'tadi' };
    if (/^(?:kemarin (?:gua|kita) (?:cerita|bilang|ngomongin|curhat)(?: soal)? apa|(?:gua|kita) kemarin (?:cerita|bilang|ngomongin|curhat)(?: soal)? apa|what did i (?:say|tell you) yesterday)$/.test(t))
        return { jenis: 'kemarin' };
    m = /^(?:lu )?(?:masih )?inget (?:ga |kan |gak )?(?:sih )?(?:soal |cerita )?(?:gua )?(?:soal |cerita )?(.{2,40}?)(?: (?:ga|kan))?$|^(?:gua )?pernah cerita (?:apa )?soal (.{2,30}?)(?: ga)?$|^(?:do |did )?you (?:still )?remember (?:about |when i told you about |what i said about |my |the )?(.{2,40})$|^what did i (?:say|tell you) about (.{2,30})$/.exec(t);
    if (m && /\?/.test(asli) || (m && /\b(?:ga|kan|soal)\b|^do |^did |^what /.test(t))) {
        const apa = (m[1] ?? m[2] ?? m[3] ?? m[4]).replace(/\b(?:ga|kan)\b/g, '').trim();
        return /^(?:apa|cerita apa|bilang apa)$/.test(apa) ? { jenis: 'tadi' } : /^(?:gua|me|i)?$/.test(apa) ? { jenis: 'lihat' } : { jenis: 'cari', apa };
    }
    if (/^(?:lu )?(?:masih )?inget (?:ga|kan)$/.test(t))
        return { jenis: 'tadi' };
    m = /^(?:inget|catet|catat|simpen) (?:ini |ya |ini ya )(?!ga\b|kan\b|siapa|apa)(.{4,})$/.exec(t) ?? /^(?:inget|catet|catat|simpen)(?: ini)?(?: ya)?(?:[:,]| kalo| bahwa| kalau)\s*(.{4,})$|^(?:inget|catet|catat) (?:gua|besok|lusa|kunci) (.{4,})$|^(?:remember|note)(?: that|[:,]) (.{4,})$/.exec(t);
    if (m)
        return { jenis: 'catat', apa: asli.replace(/^.*?\b(?:inget|ingat|catet|catat|simpen|remember|note)\b(?:\s+(?:ini|ya|kalo|kalau|bahwa|that))*[\s:,]*/i, '') };
    return null;
}
// ---------- kata-katanya ----------
// {c} = kutipan ceritanya, {k} = kapan, {n} = nama, {x} = jumlah.
exports.KATA_INGATAN = Object.fromEntries((0, kata_1.bacaTopik)(`
# buka
? =buka
i *kuping naik* sini, duduk. gua dengerin
i *nyodorin bantal* gas, cerita. gua ga kemana-mana
i *nempel* boleh. pelan-pelan aja, dari mana dulu?
i *duduk manis* oke, mode serius nyala. kenapa, bos?
e *ears up* come, sit. i'm listening
e *brings pillow* go on. i'm not going anywhere
e *snuggles* sure. slowly, where does it start?
e *sits nicely* okay, serious mode on. what's up, boss?

# dengar
? =dengar
i *manggut* terus, bos?
i *kuping naik* gua dengerin. lanjut
i hmm. terus lu gimana pas itu?
i *natap* oke. bagian mana yang paling nempel di kepala lu?
i *nyender* ga usah buru-buru. gua punya waktu, kerjaan gua kan rebahan
i *angguk* masuk akal kok lu mikir gitu. terus?
i *nopang dagu* terus dianya gimana?
i oke, gua masih di sini. lanjutin aja
e *nods* and then, boss?
e *ears up* i'm listening. go on
e hmm. how did you feel right then?
e *stares* okay. which part stuck with you the most?
e *leans* no rush. i've got time, my job is lying down
e *nods* makes sense you'd think that. and then?
e *rests chin* and how did they react?
e okay, still here. keep going

# dengar-berat
? =dengar-berat
i *nempel* berat ya, bos. gua temenin, lanjut aja
i makasih udah cerita. ga semua orang berani ngomong gini
i *nemenin* wajar kok kalo rasanya campur aduk
i pelan-pelan, bos. ga ada yang ngejar
i *selimut* yang bikin paling berat bagian mana?
i gua ga punya obatnya, tapi gua ga bakal ninggalin. lanjut, bos
i *nyodorin minum* minum dulu. abis itu lanjut kalo mau
i ada orang yang bisa lu ajak ngobrol soal ini juga ga, bos?
e *snuggles* that's heavy, boss. i'm here, go on
e thanks for telling me. not everyone dares to say it
e *sits by you* it's normal if it feels all mixed up
e slowly, boss. nobody's chasing you
e *blanket* which part weighs the most?
e i don't have the cure, but i'm not leaving. go on, boss
e *brings water* drink first. continue if you want to
e is there someone you can talk to about this too, boss?

# dengar-senang
? =dengar-senang
i *nyengir* anjay. ceritain lengkapnya dong
i *selebrasi* gitu dong! terus terus?
i *tepuk tangan* gua ikut bangga. dikit. oke, banyak
i *kuping naik* wih. bagian paling serunya apa?
i *goyang* hari lu cakep bener. lanjut, bos
e *grins* no way. tell me the whole thing
e *celebrates* that's what i'm talking about! and then?
e *claps* i'm proud. a little. okay, a lot
e *ears up* nice. what was the best part?
e *dances* what a day. go on, boss

# dengar-marah
? =dengar-marah
i *dengus* pantes lu kesel. terus lu bilang apa?
i lah, kok gitu. wajar lu emosi, bos
i *angguk* keluarin aja dulu di sini. gua ga bakal ngadu
i *nyipit* hmm. yang bikin paling kesel apanya?
e *huffs* no wonder you're mad. what did you say?
e wow, seriously. fair enough to be angry, boss
e *nods* let it out here first. i won't snitch
e *squints* hmm. which part annoyed you the most?

# acara
? =acara
i *angkat paw* gas, bos. kabarin hasilnya ya, gua pura-pura ga penasaran
i wih. udah siap belum? kalo belum, gua temenin panik
i *hormat* gua doain dari kardus. nanti ceritain ya
i *manggut* oke, gua catet. yang bikin lu deg-degan apanya?
e *raises paw* go get it, boss. tell me how it goes, i'll act uninterested
e ooh. are you ready? if not, we can panic together
e *salutes* cheering from my box. tell me after
e *nods* noted. what part makes you nervous?

# tanya-kerja
? =tanya-kerja
i *nyender* di kantor emang sering gitu, atau baru kali ini?
i itu bisa lu omongin ke tim lu ga, bos?
e *leans* is work always like that, or is this new?
e can you bring that up with your team, boss?

# tanya-belajar
? =tanya-belajar
i *kedip* yang paling susah bagian mana, bos?
i deadline-nya kapan? biar gua yang panik, lu yang ngerjain
e *blinks* which part is the hardest, boss?
e when is it due? i'll panic, you do the work

# tanya-hubungan
? =tanya-hubungan
i *natap* lu udah bilang ke dianya, atau baru ke kucing?
i terus maunya lu sendiri gimana, bos?
e *stares* did you tell them, or only the cat?
e and what do you want yourself, boss?

# tanya-keluarga
? =tanya-keluarga
i *nempel* keluarga emang rumit ya. lu sendiri gimana rasanya?
i udah sempet ngobrol lagi sama orangnya, bos?
e *snuggles* family is complicated. how are you feeling about it?
e have you talked to them since, boss?

# tanya-temen
? =tanya-temen
i *miring* dianya tau ga lu ngerasa gitu?
i temenan lama ya sama dia, bos?
e *tilts head* do they know you feel that way?
e have you been friends for long, boss?

# tanya-sehat
? =tanya-sehat
i *selimut* udah periksa ke dokter belum, bos?
i udah istirahat sama minum yang cukup belum?
e *blanket* have you seen a doctor yet, boss?
e did you get enough rest and water?

# tanya-uang
? =tanya-uang
i *manggut* yang paling mendesak yang mana dulu, bos?
i ada orang yang paham dan bisa lu ajak itung bareng ga?
e *nods* which one is the most urgent, boss?
e is there someone who knows this stuff to go over it with you?

# tanya-hewan
? =tanya-hewan
i *kuping naik* dia sekarang gimana? gua nanya sebagai sesama bulu
i namanya siapa, bos? gua mau kenal dari jauh
e *ears up* how are they now? asking as a fellow furball
e what's their name, boss? i'd like to meet them from afar

# tanya-acara
? =tanya-acara
i *kedip* udah siapin apa aja, bos?
i kapan tuh? biar gua bisa pura-pura lupa
e *blinks* what have you prepared so far, boss?
e when is it? so i can pretend to forget

# tanya-hobi
? =tanya-hobi
i *miring* seru tuh. sering ya lu?
i sendirian apa rame-rame, bos?
e *tilts head* sounds fun. do you do it often?
e alone or with people, boss?

# tanya-lain
? =tanya-lain
i *miring* gua belum nangkep semua. intinya soal apa, bos?
i biar gua ga sotoy: lu mau didengerin aja, atau mau dikasih ide?
e *tilts head* i didn't catch all of it. what's it mainly about, boss?
e so i don't assume: do you want ears or ideas?

# ide
? =ide
i *mikir* satu hal kecil dulu, bos: tulis yang bisa lu ubah, coret sisanya. itu aja buat hari ini
i oke, versi gua: tidur dulu, besok ngomong baik-baik sama orangnya
i *nyender* coba cerita ke satu orang yang ngerti soal ini. gua jago dengerin, bukan ahli
e *thinks* one small thing first, boss: write what you can change, cross out the rest. that's it for today
e okay, my version: sleep first, then talk it over calmly tomorrow
e *leans* tell one person who knows about this. i'm good at listening, not an expert

# pancing
? =pancing
i *nengok* masih ada lagi? gua belum ngantuk kok
i hmm. mau lanjut, apa mau ganti yang ringan?
i *kedip* gua di sini. lanjut kalo mau, diem juga boleh
e *look* is there more? i'm not sleepy yet
e hmm. keep going, or switch to something lighter?
e *blinks* i'm here. go on if you like, silence is fine too

# tutup
? =tutup
i *angguk* makasih udah cerita, bos. pintu kardus gua selalu kebuka
i sip. kalo kepikiran lagi, panggil gua aja
i *nyundul* lega dikit ga? gua sih ngantuk, tapi bangga sama lu
e *nods* thanks for telling me, boss. my box is always open
e okay. if it comes back to mind, call me
e *headbutts* a bit lighter? i'm sleepy, but proud of you

# nyambung
? =nyambung
i *kuping naik* {n}.. {k} lu cerita: {c}. masih soal itu?
i bentar, {n}? {k} lu bilang: {c}. gimana sekarang?
i *manggut* gua inget {n}. {k}: {c}. ada kabar baru?
e *ears up* {n}.. {k} you said: {c}. still about that?
e wait, {n}? {k} you told me: {c}. how is it now?
e *nods* i remember {n}. {k}: {c}. any news?

# nyambung-topik
? =nyambung-topik
i *kuping naik* ini nyambung sama yang {k} ga? lu bilang: {c}
i hmm, {k} lu cerita: {c}. ini lanjutannya, bos?
e *ears up* is this related to {k}? you said: {c}
e hmm, {k} you told me: {c}. is this the next part, boss?

# kabar-lama
? =kabar-lama
i *nengok* {k} lu cerita: {c}. gimana sekarang, bos?
i *nyender* gua kepikiran yang {k}: {c}. udah mendingan?
i eh, soal {k}, {c}. kelanjutannya gimana? ga mau bahas juga gapapa
e *look* {k} you told me: {c}. how is it now, boss?
e *leans* been thinking about {k}: {c}. any better?
e hey, about {k}, {c}. how did it go? skip it if you like

# kabar-baik
? =kabar-baik
i *selebrasi* nah gitu dong. gua ikut lega, dikit
i *nyengir* syukur deh, bos. gua bisa rebahan tenang
i *angguk* mantep. gua tau lu bisa, cuma males bilang
e *celebrates* there we go. i'm relieved, slightly
e *grins* glad to hear it, boss. i can nap in peace
e *nods* good. i knew you could, i was just too lazy to say it

# kabar-buruk
? =kabar-buruk
i *nempel* yah. berat ya. mau cerita lagi, bos?
i *nemenin* oke, belum kelar ternyata. gua masih di sini
i ga harus beres cepet, bos. yang paling ganggu sekarang apa?
e *snuggles* oh. that's tough. want to tell me more, boss?
e *sits by you* okay, not over yet. i'm still here
e no need to fix it fast, boss. what bothers you most right now?

# inget
? =inget
i *mikir* inget. {k} lu bilang: {c}
i *angguk* {k}: {c}. bener ga?
i nih, dari catetan kumis. {k}: {c}
e *thinks* i do. {k} you said: {c}
e *nods* {k}: {c}. right?
e here, from my whisker notes. {k}: {c}

# ga-inget
? =ga-inget
i *garuk kepala* ga ada di catetan gua, bos. ceritain dong
i jujur ga inget. gua ga mau sotoy, coba cerita lagi
i *geleng* yang itu kosong. lu belum cerita, atau udah gua lupain
e *scratches head* not in my notes, boss. tell me
e honestly don't remember. i won't make it up, tell me again
e *shakes head* nothing there. you didn't tell me, or i let it go

# daftar
? =daftar
i *ngitung jari* ada {x}. terakhir: {c}
e *counts* {x} things. latest: {c}

# daftar-kosong
? =daftar-kosong
i *bengong* kosong, bos. lu belum cerita apa-apa
i belum ada. otak gua masih kayak kardus baru
e *blank stare* empty, boss. you haven't told me anything
e nothing yet. my head is a brand new box

# lupa-semua
? =lupa-semua
i *angguk* beres, semua gua hapus. siapa lu? becanda, bos
i udah kosong lagi, bos. bersih dari komputer ini juga
e *nods* done, all erased. who are you? kidding, boss
e empty again, boss. gone from this computer too

# lupa-ini
? =lupa-ini
i *angguk* oke, gua hapus. ga pernah denger
i *siul* cerita apa? udah ilang
e *nods* okay, deleted. never heard it
e *whistles* what story? it's gone

# lupa-kosong
? =lupa-kosong
i *angkat bahu* emang ga gua catet, bos. aman
i ga ada yang perlu dihapus. gua belum nyatet itu
e *shrugs* i never noted it, boss. you're fine
e nothing to delete. i didn't write that down

# jangan
? =jangan
i *angguk* oke, yang ini ga gua catet. cerita aja, bos
i siap. masuk kuping kiri, keluar kuping kiri juga
e *nods* okay, this one stays off the record. go on, boss
e got it. in one ear, out the same ear

# matikan
? =matikan
i *hormat* oke, gua stop nyatet. mau nyala lagi: boleh inget lagi
e *salutes* okay, no more notes. to undo: you can remember again

# nyalakan
? =nyalakan
i *angkat paw* sip, gua inget-inget lagi mulai sekarang
e *raises paw* alright, i'll remember things again

# catat
? =catat
i *angguk* dicatet: {c}
i *nyengir* oke, gua inget: {c}. jarang-jarang nih
e *nods* noted: {c}
e *grins* okay, i'll remember: {c}. rare service

# kabar
? =kabar
i *bisik* btw cerita lu gua simpen di komputer ini doang. hapus: lupain semua
e *whispers* btw i keep your stories only on this computer. to erase: forget everything
`).map(t => [t.nama, t.bener]));
