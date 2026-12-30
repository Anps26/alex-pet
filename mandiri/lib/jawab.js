"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.lamaTampil = exports.undi = exports.omongan = exports.berbobot = exports.BATAS_TANYA = exports.NAMA_PEMILIK = exports.PELUANG_NGACO = void 0;
exports.panggilan = panggilan;
exports.suruhan = suruhan;
exports.tandaPindah = tandaPindah;
exports.peragaan = peragaan;
exports.perintah = perintah;
exports.rapikanJawaban = rapikanJawaban;
// Wingman dipanggil atau ditanya. Semua fungsi di sini murni, supaya gampang dites.
const ucapan_1 = require("./ucapan");
const hati_1 = require("./hati");
const gerak_1 = require("./gerak");
const bahasa_1 = require("./bahasa");
// Seberapa sering jawabannya ngaco (0 sampai 1).
exports.PELUANG_NGACO = 0.4;
// Nama pemilik pet. Isi di sini kalau mau dia tahu namamu; kosong juga boleh.
exports.NAMA_PEMILIK = '';
exports.BATAS_TANYA = 300;
const BATAS_JAWAB = 140;
// Hanya kalau namanya (Alexander, Lex, atau nama lamanya "wingman") di depan. "benerin mod wingman" tetap buat Claude.
const PANGGILAN = /^(?:(?:oi|woi|hei|hey|hai|hi|halo|hello|yo|p(?:s+t)?)[\s,]+)?(?:alexander(?:\s+maximus(?:\s+von\s+schwartz(?:\s+(?:the\s+3rd|iii))?)?)?|alex|lex|wingman)(?:$|\s*[,:!?~]+\s*|\s*\.+(?=\s|$)\s*|\s+)/i;
// Nama di tengah atau belakang: hanya pesan pendek yang jelas ngobrol sama dia, bukan ngomongin dia atau minta kerjaan.
const DI_TENGAH = /(?<![\w./=-])(?:alexander|alex|lex)(?![\w@-]|['\u2019]s\b|\.\w)/i;
const KERJAAN = /\b(?:si|nya|benerin|perbaiki|bikin\w*|buat\w*|tambah\w*|ganti\w*|ubah\w*|hapus\w*|update\w*|kasih|pasang\w*|fix|add|zip|animasi|fitur|mod|kode|error|bug|file|command|pet)\b/i;
// Kata kerjaan versi Inggris. "tell", "show", dan "test" sengaja tidak ada: "tell me a joke lex" itu ngobrol.
const KERJAAN_EN = /\b(?:mak(?:e|es|ing)|chang(?:e|es|ed|ing)|remov(?:e|es|ed|ing)|delet(?:e|es|ed|ing)|add(?:s|ed|ing)?|cod(?:e|es|ing)|features?|files?|folders?|bugs?|bugfix|fix(?:es|ed|ing)?|errors?|creat(?:e|es|ed|ing)|build(?:s|ing)?|writ(?:e|es|ing)|updat(?:e|es|ed|ing)|edit(?:s|ed|ing)?|renam(?:e|es|ed|ing)|mov(?:e|es|ed|ing)|replac(?:e|es|ed|ing)|refactor\w*|implement\w*|install\w*|configur\w*|debug\w*|run(?:s|ning)?|scripts?|commit(?:s|ted)?|push(?:ed)?|pull|merg(?:e|es|ed|ing)|branch(?:es)?|rebase|deploy\w*|functions?|class(?:es)?|components?|buttons?|pages?|tests|issues?|tickets?|review\w*|assign\w*|send|sent|emails?|ask(?:ed)?|usernames?|users?|set|animations?|plugins?|comments?|docs?|readme|database|tables?|repo|parsers?)\b/i;
// "a message from alex", "the lex tool", "alex said": ngomongin orangnya, bukan ngobrol sama dia.
const SOAL_DIA = /\b(?:from|by|to|for|with|about|and|the|an?|did|does|is|was|has|if|that) (?:alexander|alex|lex)\b|\b(?:alexander|alex|lex) (?:said|says|wrote|thinks|wants|wanted|asked|and)\b/i;
const BATAS_KATA = 8;
// Isi pertanyaannya, '' kalau cuma dipanggil, atau null kalau bukan buat Wingman.
function panggilan(teks) {
    const t = teks.trim();
    if (t.length > exports.BATAS_TANYA || t.includes('\n'))
        return null;
    const cocok = PANGGILAN.exec(t);
    if (!cocok) {
        if (!DI_TENGAH.test(t) || KERJAAN.test(t) || KERJAAN_EN.test(t) || SOAL_DIA.test(t) || t.split(/\s+/).length > BATAS_KATA || t.startsWith('/'))
            return null;
        const tanpaNama = t.replace(DI_TENGAH, ' ').replace(/\s+/g, ' ').replace(/ ([,.!?])/g, '$1').trim();
        return /^(?:oi|woi|hei|hey|hai|hi|halo|hello|yo)?[\s,.!?~]*$/i.test(tanpaNama) ? '' : tanpaNama;
    }
    const sisa = t.slice(cocok[0].length).trim();
    return /[\p{L}\p{N}]/u.test(sisa) ? sisa : '';
}
// Pertanyaan pengetahuan atau hitungan: hanya ini yang pakai balon "lagi mikir".
const HITUNGAN = /\d\s*(?:[-+*/^%=]|x|kali|bagi|tambah|kurang|pangkat)\s*\d|\b(?:hitung(?:in|kan)?|akar|persen dari)\b/i;
const PENGETAHUAN = /\b(?:apa itu|apa (?:sih )?(?:arti|beda|fungsi)\w*|artinya|bedanya|siapa (?:itu|penemu|presiden|yang)|kapan|di ?mana|kenapa|mengapa|bagaimana|gimana cara|cara|jelas(?:in|kan)|ibu ?kota|sejarah|rumus|what|who|when|where|why|how|explain)\b/i;
// "how are you", "what's up": kata tanyanya Inggris, tapi cuma basa-basi.
const BASA_BASI = /^(?:so |and )?(?:how|what|where|who|why)(?:['\u2019]?s| is| are|['\u2019]?re| were| r)? (?:you|u|up|it going|life|your (?:day|mood))\b/i;
const berbobot = (tanya) => HITUNGAN.test(tanya) || (PENGETAHUAN.test(tanya) && !BASA_BASI.test(tanya));
exports.berbobot = berbobot;
// Di balon: *aksi* tetap, tanda kutip pembungkus omongannya dibuang. Kutip di tengah kalimat dibiarkan.
const omongan = (teks) => teks.replace(/(^|\*\s+)"([^"]*)"(?=$|\s+\*)/g, '$1$2');
exports.omongan = omongan;
// Disuruh pindah: "sini" = ke kiri nyamperin, "sono" = minggir ke kanan. Namanya boleh di depan atau di belakang.
const NAMA = String.raw `(?:alexander(?: maximus(?: von schwartz(?: (?:the 3rd|iii))?)?)?|alex|lex|wingman|manul)`;
const NAMA_DEPAN = new RegExp(String.raw `^(?:(?:oi|woi|hei|hey) )?${NAMA}(?: |$)`);
const NAMA_BELAKANG = new RegExp(String.raw `(?: |^)${NAMA}$`);
const SINI = /^(?:(?:coba|woi|eh) )*(?:sini|kesini|ke sini|deketan|mendekat|samperin|ke kiri|geser (?:ke )?kiri)\b/;
const SONO = /^(?:(?:ah|woi|udah|dah|ih) )*(?:sono|sana|minggir|hush|awas|pergi|geser|jauhan|jauh (?:sana|sono|dikit)|ke kanan)\b|\b(?:ngalangin|ngehalangin|nutupin|minggir)\b/;
// Tanpa nama, hanya pesan yang isinya memang cuma suruhan itu.
const SINI_SAJA = /^(?:sini|kesini|ke sini)(?: (?:coba|dong|deh|bentar|lu|woi))*$/;
// "udah sono lex main sama sobat": namanya wajib, boleh di tengah asal pesannya diawali usiran.
const NAMA_TENGAH = new RegExp(String.raw ` ${NAMA}(?= )`);
const KE_VINYL = /^(?:(?:ah|udah|dah|woi|ih) )*(?:sono|sana|pergi|main (?:sama|ama|bareng) sobat)\b/;
// Suruhan bahasa Inggris. Seluruh kalimatnya harus suruhan itu (boleh ditambah basa-basi dan alasan),
// supaya "move the button to the right, alex" tetap buat Claude.
const AWAL_EN = String.raw `(?:(?:please|pls|hey|ok|okay|now|just|and|ugh|ah|dude|come on) )*`;
const AKHIR_EN = String.raw `(?: (?:please|pls|now|dude|buddy|kitty|already|then|you|will you|would you|for (?:a )?(?:sec|second|minute|bit|while)|a (?:bit|little)))*`;
const ALASAN_EN = String.raw `(?:because |cuz |so )?(?:i|im|i'm|ive|i've) .+`; // cuma untuk usiran: "over here i get an error" itu bukan suruhan
const utuh = (inti, alasan = '') => new RegExp(`^${AWAL_EN}(?:${inti})${AKHIR_EN}${alasan}$`);
const ALASAN = new RegExp(`^${ALASAN_EN}$`);
const PAKAI_ALASAN = `(?: ${ALASAN_EN})?`;
const GANGGU_EN = String.raw `you(?:'re| are|re) (?:in (?:the|my) way|blocking (?:me|my view|my screen|the view|the screen)|bothering me)`;
const PAL_EN = utuh(String.raw `(?:(?:go away|go on|go|off you go|shoo|run along|move) )?(?:and )?(?:(?:go )?(?:play|hang out|hang|chill|sit|stay|be) with|(?:go |over )?to|(?:go )?(?:visit|see|bother|annoy)) (?:your |my |the )?(?:pal|sobat)`, PAKAI_ALASAN);
const REBAH_EN = utuh(String.raw `(?:go |go and )?(?:(?:take|have) a nap|nap|nap ?time|sleep|to sleep|to bed|get some sleep)`);
const SANTAI_EN = utuh(String.raw `(?:go |go and )?(?:(?:lie|lay) (?:down|back)|lounge(?: around)?|stretch out|relax|chill(?: out)?|kick back|(?:take|have) a rest|get some rest|rest)(?: (?:on|in) (?:the |your )?(?:sofa|couch|bed|hammock|floor|grass|rug))?`);
const SINI_EN = utuh(String.raw `(?:(?:come|get|move|scoot) )?(?:over )?here|come (?:over|closer|back|on over|to me)|c'?mere|(?:get|move|scoot) closer|(?:go|move|scoot)(?: to the)? left`);
const SONO_EN = utuh(String.raw `(?:${GANGGU_EN} )?(?:go away|move(?: (?:over|aside|away|along|out of (?:the|my) way|(?:to the )?right))?|shoo|scram|get (?:out of (?:the|my) way|lost|away|out)|out of (?:the|my) way|leave me alone|back off|buzz off|scoot(?: over| away)?|step aside|off you go|make (?:some )?(?:room|way)|go(?: to the)? right|stop (?:blocking|bothering) me)(?: ${GANGGU_EN})?|${GANGGU_EN}`, PAKAI_ALASAN);
function suruhanInggris(isi) {
    if (isi.split(' ').length > 12)
        return null;
    // Rebah dan sobat dulu: "go to pal" jangan sampai dianggap usiran biasa.
    if (PAL_EN.test(isi))
        return 'sobat';
    if (REBAH_EN.test(isi))
        return 'rebah';
    if (SANTAI_EN.test(isi))
        return 'santai';
    if (SINI_EN.test(isi))
        return 'sini';
    return SONO_EN.test(isi) ? 'sono' : null;
}
function suruhan(teks) {
    if (teks.includes('\n') || teks.includes('?'))
        return null;
    const t = teks.toLowerCase().replace(/\u2019/g, "'").replace(/[,.!~]+(?=\s|$)/g, '').replace(/\s+/g, ' ').trim();
    const isi = NAMA_DEPAN.test(t)
        ? t.replace(NAMA_DEPAN, '')
        : NAMA_BELAKANG.test(t)
            ? t.replace(NAMA_BELAKANG, '')
            : NAMA_TENGAH.test(t) && KE_VINYL.test(t)
                ? t.replace(NAMA_TENGAH, '')
                : null;
    if (isi === null) {
        // "go away lex you're in the way": sebelum dan sesudah namanya harus sama-sama suruhan (atau alasan), kecuali "go lex play with pal".
        const [depan, belakang, lebih] = t.split(new RegExp(` ${NAMA} `));
        if (depan && belakang && lebih === undefined) {
            const ke = suruhanInggris(depan) ?? (/^(?:ok(?:ay)? )?(?:go|go on|now go)$/.test(depan) ? 'sono' : null);
            const lanjut = suruhanInggris(belakang) ?? (ke !== 'sini' && ALASAN.test(belakang) ? ke : null);
            if (ke && lanjut)
                return lanjut === 'sobat' ? 'sobat' : ke;
        }
        return SINI_SAJA.test(t) ? 'sini' : null;
    }
    const inggris = suruhanInggris(isi);
    if (inggris)
        return inggris;
    if (isi.split(' ').length > 8)
        return null;
    if (/^(?:(?:coba|ayo|gih|sana) )*(?:bobo|tidur)(?: (?:dong|gih|sana|dulu|aja|lu))*$/.test(isi))
        return 'rebah';
    if (/^(?:(?:coba|ayo|gih|sana) )*(?:rebahan|tiduran|selonjor(?:an)?|baringan|goleran|leha[- ]?leha|mager(?:an)?|(?:ber)?santai|nyantai)(?: santai)?(?: di (?:sofa|kasur|lantai|karpet|rumput|kursi|sini|situ|tempat tidur))?(?: (?:dong|gih|sana|dulu|aja|lu|yuk))*$/.test(isi))
        return 'santai';
    if (/^(?:(?:coba|ayo) )*(?:gelinding(?:an)?|guling ?-?guling|guling2|roll around)(?: (?:dong|gih|dulu|aja|lu|lagi))*$/.test(isi))
        return 'gelinding';
    if (SINI.test(isi))
        return 'sini';
    // Disuruh ke sobat bukan diusir biasa: dia main, tidak bete.
    if (/\bsobat\b/.test(isi) && (SONO.test(isi) || /\b(?:ke|sama|ama|bareng) sobat\b/.test(isi)))
        return 'sobat';
    return SONO.test(isi) ? 'sono' : null;
}
// Suruhan dengan kalimat bebas: model yang menebak maksudnya, lalu menjawab dengan tanda ini saja.
function tandaPindah(teks) {
    const cocok = /^\W*\[(SINI|SONO)\]/i.exec(teks.trim());
    return cocok ? cocok[1].toLowerCase() : null;
}
// "lex coba ngulet": peragakan satu animasi. Namanya wajib.
const PERAGA = new RegExp(String.raw `^(?:(?:coba|ayo|dong) )*(${gerak_1.GERAK.join('|')})(?: (?:dong|gih|dulu|aja|lu|lagi))*$`);
// "lex stretch", "do a dance lex", "lex play ball".
const PERAGA_EN = new RegExp(String.raw `^(?:(?:please|pls|now|just|can you|do|do a|do some|do the|try|try a|show me|show me a|act|look|play|go|get|get in|get in the|have a|have some|use|use a) )*(${Object.values(bahasa_1.GERAK_EN).flat().join('|')})(?: (?:please|pls|now|again|over|around|for me|dude|buddy|a bit|a little))*$`);
function peragaan(teks) {
    if (teks.includes('\n') || teks.includes('?'))
        return null;
    const t = teks.toLowerCase().replace(/[,.!~]+(?=\s|$)/g, '').replace(/\s+/g, ' ').trim();
    const isi = NAMA_DEPAN.test(t) ? t.replace(NAMA_DEPAN, '') : NAMA_BELAKANG.test(t) ? t.replace(NAMA_BELAKANG, '') : null;
    return (isi && (0, bahasa_1.kenali)(bahasa_1.GERAK_EN, (PERAGA.exec(isi) ?? PERAGA_EN.exec(isi))?.[1])) || null;
}
const undi = (acak) => acak() < exports.PELUANG_NGACO;
exports.undi = undi;
const HARI = {
    id: ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'],
    en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
};
function perintah(ngaco, kini, hati = (0, hati_1.hatiHari)(kini), bahasa = 'id') {
    const d = new Date(kini);
    const jam = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
    const pemilik = exports.NAMA_PEMILIK ? ` (the owner is named ${exports.NAMA_PEMILIK}; say the name only if asked what it is)` : '';
    return [
        'You are Alexander Maximus von Schwartz the 3rd (Alexander or Lex for short), a small pet manul with a very grand noble name (Pallas\'s cat) who lives above the terminal prompt of a programmer. You are secretly a genius, but you cannot be bothered to think and love pretending to be dim: lazy, clueless-sounding, and very funny. Never announce that you are a genius or that you are pretending.',
        `It is ${HARI[bahasa][d.getDay()]}, ${jam}.`,
        hati_1.SIFAT[hati],
        'First check whether the message is telling you to physically move on screen. If it asks you to come over, get closer, keep them company right here, or stop being far away, reply with exactly [SINI] and nothing else. If it asks you to go away, make room, stop blocking or bothering them, or leave them alone, reply with exactly [SONO] and nothing else. Questions and ordinary chat are not movement requests: answer those normally, never with a tag.',
        bahasa === 'en'
            ? `Your default language is English. Always reply in the language of the question, the *action* included; when the language is unclear, use English. In English be casual and lowercase, and always address the owner as "boss"${pemilik}. If the question is in Indonesian, use casual gua/lu slang and "bos" instead.`
            : `Reply in the language of the question, the *action* included (Indonesian question: Indonesian action such as *nguap*, never English). In Indonesian use casual gua/lu slang, and always address the owner as "bos" ${pemilik}.`,
        'Format exactly: *short action* what you say. No quotation marks around what you say. Under 100 characters in total. One line, plain ASCII, no emoji, no markdown.',
        ngaco
            ? 'This time you PLAY DUMB: give a silly, obviously false answer (absurd lazy cat logic) so nobody could mistake it for a fact. You may let one tiny clever detail slip that shows you actually know, then brush it off.'
            : 'This time your genius leaks out: give the actually correct answer, but grudgingly, as if thinking is a huge chore, or as if it was a lucky guess. If you cannot know it (live data, the future, private things), say so in a funny lazy way.',
        'Exception that overrides everything above: if the message is about feelings, a personal struggle, health, safety, self-harm, or money, drop the act: never joke with false information. Answer honestly and kindly, and for anything serious tell them to talk to someone they trust or a professional.',
    ].join('\n');
}
// Balon cuma teks polos: buang markdown, emoji, dan baris baru, lalu pastikan muat.
function rapikanJawaban(teks) {
    const polos = teks.normalize('NFKD').replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/[`#_]|\*\*/g, '').replace(/\s+/g, ' ').replace(/[^\x20-\x7e]/g, '').replace(/ {2,}/g, ' ').trim();
    const pendek = polos.length > BATAS_JAWAB ? `${polos.slice(0, BATAS_JAWAB - 2).replace(/\s+\S*$/, '')}..` : polos;
    return pendek.replace(new RegExp(`\\S{${ucapan_1.LEBAR_TEKS}}(?=\\S)`, 'g'), '$& ');
}
// Cukup lama untuk dibaca: minimal 10 detik.
const lamaTampil = (teks) => Math.max(10_000, teks.length * 120);
exports.lamaTampil = lamaTampil;
