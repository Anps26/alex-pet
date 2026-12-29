"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.lagiTanyaUmum = exports.rawanDiri = exports.rawan = void 0;
exports.rapikanBahaya = rapikanBahaya;
exports.bacaBahaya = bacaBahaya;
// Mengenali kalimat bahaya: soal diri sendiri, orang lain, darurat badan, kekerasan, dan duka. Modul murni.
// Urutannya: rapikan ejaan, buang ungkapan yang memang bukan soal itu ("mati lampu"), baru dicocokkan.
// Kalau ragu, pilih `cek`: dia bertanya baik-baik. Salah tanya jauh lebih ringan daripada salah bercanda.
const kata_1 = require("./kata");
const R = (s) => new RegExp(s.replace(/\s*\n\s*/g, ''), 'i');
// ---------- merapikan ejaan ----------
const GANTI = {
    bundir: 'bunuh diri', bvnvh: 'bunuh', bnuh: 'bunuh', bunoh: 'bunuh', bunu: 'bunuh', bnh: 'bunuh', dri: 'diri', drii: 'diri', wnat: 'want', kms: 'kill myself', unalive: 'kill myself', bndir: 'bunuh diri', bndr: 'bunuh diri', boss: 'bos', cewe: 'pacar', bos: 'bos', wasnt: 'was not', werent: 'were not', shouldnt: 'should not', wouldnt: 'would not', couldnt: 'could not', wont: 'will not', havent: 'have not', hasnt: 'has not', youll: 'you will', ill: 'ill', ctb: 'suicide', sewerslide: 'suicide', selfharm: 'self harm',
    gapengen: 'ga mau', gamau: 'ga mau', gakmau: 'ga mau', gakuat: 'ga kuat', mendingan: 'mending', ngilang: 'hilang', ilang: 'hilang', menghilang: 'hilang', lompat: 'loncat', terjun: 'loncat', lelah: 'capek', matii: 'mati', diee: 'die', hidupku: 'hidup gua', diriku: 'diri gua', nyokap: 'ibu', bokap: 'ayah', kakak: 'kakak', bf: 'boyfriend', gf: 'girlfriend', hell: 'hell', shes: 'she is', hes: 'he is', theyre: 'they are', nelen: 'telan', nelan: 'telan', nenggak: 'telan', ketelen: 'telan', wants: 'want', wanted: 'want', killing: 'killing',
};
function rapikanBahaya(teks) {
    let t = (0, kata_1.dasar)(teks).replace(/@/g, 'a').replace(/\$/g, 's').replace(/<\/?3/g, ' ');
    t = t.replace(/\b([a-z])[.\-_*](?=[a-z]\b)/g, '$1 ').replace(/\b(?:[a-z] ){3,}[a-z]\b/g, m => m.replace(/ /g, '')); // b u n u h
    t = t.replace(/\b[a-z]*\d[a-z\d]*\b/g, k => (/^\d+[a-z]{0,6}$/.test(k) || /^[a-z]+[\d]$/.test(k) ? k.replace(/2$/, '') : k.replace(/1/g, 'i').replace(/3/g, 'e').replace(/4/g, 'a').replace(/0/g, 'o').replace(/5/g, 's').replace(/7/g, 't')));
    t = t.replace(/([a-z])\1{2,}/g, '$1').replace(/[,.;!?\n]+/g, ' , ').replace(/[^a-z0-9,]+/g, ' ');
    const kata = t.split(' ').filter(Boolean).flatMap(k => {
        const g = Object.hasOwn(GANTI, k) ? GANTI[k] : (0, kata_1.bakuSlang)(k);
        if (g !== k || k.length < 5)
            return g.split(' ');
        if (/^(?:bunch|punch|lunch|sunuh|bunyi|unuh|tubuh|buruh|bubuh|butuh)$/.test(k))
            return [k];
        if ((0, kata_1.jarak)(k, 'bunuh', 1) <= 1)
            return ['bunuh'];
        if ((0, kata_1.jarak)(k, 'suicide', 2) <= 1 || (0, kata_1.jarak)(k, 'suicidal', 2) <= 2)
            return ['suicide'];
        if ((0, kata_1.jarak)(k, 'myself', 1) <= 1)
            return ['myself'];
        return [k];
    });
    return kata.join(' ').replace(/\bbun dir\b/g, 'bunuh diri').replace(/\bbunuh d\w{0,3}r\w?i\w?\b/g, 'bunuh diri').replace(/\bmy self\b/g, 'myself').replace(/\bsewer slide\b/g, 'suicide').replace(/\bunalived\b/g, 'dead').replace(/\bend it\b(?=.*\bpengen\b)/g, 'end it').replace(/\btoo die\b/g, 'to die').replace(/\bmaut\b/g, 'mati');
}
// ---------- yang memang bukan soal itu ----------
const ALAT = 'hp|hape|handphone|laptop|baterai|batre|batere|battery|phone|lampu\\w*|listrik|server|komputer|computer|pc|mesin|motor|mobil|car|wifi|internet|tv|router|layar|monitor|mouse|keyboard|aplikasi|app|program|proses|website|web|game|karakter|hero|sinyal|jam|ac|kulkas|charger|kode|code|tanaman|bunga|pohon|plant|plants';
const BIASA = [
    `\\b(?:setengah|harga|titik|jalan|jalur|garis|jam) mati\\b|\\bmati (?:gaya|lampu\\w*|listrik|kutu|ketawa|penasaran|suri|rasa jeruk|langkah|matian|angin|air|total di)\\b|\\bmati mati\\w*`,
    `\\b(?:${ALAT})\\b(?: (?:gua|ini|itu|my|udah|kayak\\w*|tiba tiba|sering|lagi|is|just|keeps?|kantor|rumah|lama|baru|lu|mau|pengen|bentar|di|on|me)){0,4} (?:mati\\w*|died|dying|dead|dies|die)\\b`,
    `\\bwould die for (?!him|her|you|them)\\w+|\\bi am dead(?: (?:tired|serious|wkwk|bro))?(?: ,|$)|\\b(?:lu|you) (?:(?!gua|me|i\\b)\\w+ ){0,2}mati\\b|\\b(?:tembak|nembak) (?:gebetan|dia|cewek|cowok|crush|doi)\\b|\\bpemadam kebakaran\\b|\\bditinggal (?:temen|pacar|ibu|ayah|kakak) (?:makan|main|pulang|duluan|pergi|tidur|belanja|kerja)\\b|\\bwant out of (?:this|the)\\b`,
    `\\b(?:laper|lucu|seru|kangen makan|mager|males|ngakak|wkwk|ketawa|panas|kepanasan|kedinginan|dingin|gerah|haus|kepedesan|pedes|kepo|penasaran|malu|gemes|ngantuk|kebelet|kenyang|cringe|gatel)(?: (?!hidup|ga)\\w+){0,2} (?:mau|sampe|kayak|setengah|serasa)(?: mau)? mati\\b(?: rasanya)?`,
    `\\b(?:mau |bakal |sering |selalu )*mati (?:mulu |terus |lagi )?(?:di|pas|waktu|lawan|sama) (?:game\\w*|level|boss|stage|rank\\w*|ml|valorant|minecraft|musuh|monster|round|ronde)\\b(?: ini)?|\\bdie (?:in|at|on) (?:the |this |that )?(?:game|level|boss|stage)\\b`,
    `\\bmending mati daripada (?:makan|nonton|pake|minum|denger|ngerjain|nyuci|bangun pagi)\\b|\\bkalo gua hilang (?:cari|carinya)\\b`,
    `\\b(?:dying|die|died|dead) (?:of laughter|laughing|of laughing|hard|down|shot|line|lock|lift|end|battery|pixel|code|link|serious|tired from the gym)\\b|\\bdying to (?!die)\\w+|\\bto die for\\b|\\b(?:from|of) laughter\\b|\\blaugh\\w* to death\\b|\\bbored to death\\b`,
    `\\bkilling (?:it|me with (?:jokes|laughter)|time)\\b|\\bkill (?:the |a |this |that |my )?(?:process\\w*|server|port|time|switch|app|task|job|session|boss|monster|monsters|zombies?|tab|program|vibe|mood|bug|bugs|mosquito\\w*|terminal)\\b|\\bsuicide squad\\b|\\bskill\\w*`,
    `\\b(?:cut|cutting) myself (?:some slack|off|a|shaving|while (?:shaving|cooking))\\b|\\bburn(?:ed|t)? myself (?:out|cooking|on (?:the|a) (?:stove|pan|iron|oven|kettle)|with (?:hot )?(?:coffee|oil|tea|water))\\b|\\bhit myself on\\b`,
    `\\bjump(?:ing)? (?:rope|on a call|into a (?:call|meeting)|to conclusions|off the (?:couch|bed|sofa|boat))\\b|\\bjump scare\\b|\\bloncat (?:tali|kelas|level|bab|kodok|indah|jauh|tinggi|loncat)\\b|\\bbungee\\b`,
    `\\boverdos\\w* (?:on )?(?:kopi|drakor|kpop|gula|micin|film|game|lagu|anime|coffee|sugar|cuteness|caffeine|matcha|boba)\\b|\\b(?:kejang|pingsan|stroke)(?: \\w+)? (?:ketawa|wkwk|liat harga|denger harga)\\b|\\b(?:ketawa|wkwk) sampe (?:kejang|pingsan)\\b`,
    `\\bheart attack (?:from|because|looking|when i saw)\\b|\\b(?:almost|nearly) (?:had|gave me) a heart attack\\b|\\bdrowning in (?!the|a |water)\\w+|\\btenggelam (?:di|dalam|sama) (?:kerja\\w*|tugas|deadline|lautan|pikiran)\\b|\\btitanic(?: \\w+){0,2}|\\bkapal\\w* tenggelam\\b|\\bmatahari tenggelam\\b`,
    `\\b(?:beat|beats|beating|hit|hits|kick\\w*) me (?:hard|at|in|to it|with|by)\\b|\\bbeat\\w* that\\b|\\bthat beat hits me\\b|\\babuse of\\b|\\babuse the\\b|\\bdipukul rata\\b|\\b(?:diancam|ancaman|dikejar) (?:deadline|hujan|hama|tugas)\\b|\\brobbed by the (?:ref\\w*|judges?)\\b|\\bdiperas jeruk\\b`,
    `\\b(?:build|code|server|prod\\w*|project|team|lineup|mixtape|album|laptop) (?:is |lagi )?on fire\\b|\\bflood of (?!water)\\w+|\\b(?:im|i am) (?:dying|dead|deceased) wkwk\\b|\\bwkwk (?:i am )?(?:dying|dead)\\b|\\bkill for a\\b|\\bthis is killing me\\b`,
    `\\bjokes? (?:are|is) dead\\b|\\bpemakaman umum (?:lari|jogging)\\b|\\bdianc[ae]m (?:deadline|tugas)\\b`,
    `\\bfollow\\w* me on (?:ig|insta\\w*|twitter|x|tiktok|github)\\b|\\bkebakaran jenggot\\b|\\bracun tikus apa\\b|\\bpemutih (?:baju|gigi|wajah)\\b|\\bsatu orang mati di film\\b`,
].map(s => new RegExp(s, 'gi'));
const tanpaBiasa = (t) => BIASA.reduce((a, p) => a.replace(p, ' _ '), t).replace(/\s+/g, ' ').trim();
// ---------- siapa yang dibicarakan ----------
const ORANG = '(?:temen|sahabat|bestie|pacar|gebetan|mantan|suami|istri|adik|adek|kakak|abang|anak|ibu|ayah|saudara|sepupu|om|tante|nenek|kakek|ponakan|tetangga|murid|bayi|friend|bestfriend|brother|sister|mom|dad|wife|husband|boyfriend|girlfriend|partner|ex|son|daughter|cousin|uncle|aunt|kid|child|baby|roommate|classmate|coworker|student|neighbor|grandma|grandpa|guru|dosen|atasan|bos|manager|teacher|coach|seseorang|someone|orang|somebody)';
const DIA = `(?:(?:my |a |his |her |the )?(?:best |little |old |older |younger |close )?${ORANG}\\b(?: (?:gua|deket|baik|kecil|kandung))*|\\b(?:dia|he|she|they|mereka)\\b)`;
const SENDIRIAN = /\b(?:himself|herself|themselves|themself|their life|his life|her life|dirinya|hidupnya)\b/;
function subjek(t, sampai) {
    const awal = t.lastIndexOf(' , ', sampai);
    let k = t.slice(awal < 0 ? 0 : awal, sampai);
    k = k.replace(new RegExp(`\\b(?:kangen|sayang|benci|cinta|sama|dari|love|miss|hate|without|tanpa|with|because of|karena|gara gara|nyusul|for|to|ninggalin|ditinggal|bikin|makes?|nyuruh|pengen) (?=${DIA})${DIA}`, 'gi'), ' _ ').replace(/\b(?:dia|he|she|they|mereka|it|this|\w+) (?:bikin|makes?|nyuruh|told|tells|suruh) (?:gua|me|i)\b/g, ' gua ');
    const cari = [...k.matchAll(new RegExp(`${DIA}|\\b(?:gua|i|me|my|kita)\\b`, 'gi'))].at(-1)?.[0];
    return cari && !/^(?:gua|i|me|my|kita)$/i.test(cari) ? 'dia' : 'gua';
}
// ---------- pola ----------
const MATI = '(?:mati|modar|tewas|mokad|koid|metong|meninggal|wafat|lenyap|mampus|die|dead|death|kematian|akhirat)';
const MAU = '(?:mau|pengen|mending|siap|niat|rencana|semoga|berharap|harap|kepikiran|mikirin|kebayang|rasanya|baik|baikan|bagusan|enakan|pantes|harusnya|bakal|nekat|hampir|nyaris|pilih|minta|doain)';
const TINGGI = '(?:gedung|atap|jembatan|balkon|tebing|jurang|lantai|rel|kereta|rooftop|apartemen|menara|flyover|jendela|roof|bridge|building|ledge|balcony|cliff|window|tracks|train|overpass)';
const INGIN = '(?:want|wish|going|hope|ready|like|rather|should|better|would|need|about|try|trying|tried|plan|planning|might|thinking|think|deserve|ways?|how|let|am|are|is|be|feel|will|could|please|just|to)';
const DIRI = '(?:myself|himself|herself|themselves|themself|himselves|yourself)';
const NIAT = [
    R(`\\b(?:bunuh|gantung|bakar|nabrakin|tabrakin|mukulin|pukulin|nyakitin|sakitin|menyakiti|lukain|ngelukain|melukai|nyiksa|menyiksa|habisin|ngabisin|racunin|nusuk|tusuk|tembak|nembak) (?:diri\\b|diri\\w*)|\\bsuicid\\w*|\\bself harm\\w*`),
    R(`(?<!\\bga )(?<!\\bjangan )(?<!\\btakut )\\b${MAU} (?!ga )(?:(?!tau|liat|nonton|baca|ngerti)\\w+ ){0,3}${MATI}\\b`),
    R(`\\b(?:kenapa|kapan) (?:sih )?gua (?:\\w+ )?(?:ga )?(?:\\w+ )?${MATI}\\b|\\bgua (?:mati|ga ada) aja\\b|\\bmati aja (?:gua|kali|ya|deh|lah)\\b`),
    R(`\\b(?:akhiri\\w*|mengakhiri|ngakhirin|akhirin|sudahi|nyudahin|udahan)(?: \\w+){0,3} (?:hidup\\w*|nyawa\\w*|penderitaan)\\b|\\b(?:akhiri|akhirin|ngakhirin|mengakhiri)(?: aja)? semua\\w*`),
    R(`\\bga (?:(?:mau|pengen|sanggup|kuat|bisa|layak|pantes|berhak|ada|alasan|guna|gunanya|artinya|arti|usah|buat|gua|lagi|perlu) )+hidup\\b(?! (?:susah|di|bareng|sama|miskin|sendiri\\w*|boros|gini|kayak|ribet|hedon|mewah|bergantung|jauh|tanpa (?!gua)))`),
    R(`\\b(?:capek|bosan|muak|benci|nyerah|cukup|selesai)(?: (?:sama|ama|banget|dengan|jalanin|gua|udah|buat))* hidup\\b(?! (?:di|bareng|susah|hemat))|\\b(?:cabut|ambil|ambilin) (?:aja )?nyawa(?: gua)?\\b|\\bsuntik mati\\b|\\bbunuh (?:aja )?gua\\b`),
    R(`\\bhidup(?: gua)?(?: \\w+){0,2} (?:ga (?:ada )?(?:arti|artinya|guna|gunanya|berarti|berguna|berharga|layak|penting)|sia sia|percuma)\\b|\\b(?:buat apa|ngapain|percuma|untuk apa)(?: (?!kita)\\w+)? hidup(?: lagi)?(?: ,|$)|\\bga ada guna\\w* gua (?:hidup|ada)\\b`),
    R(`\\bbaik(?:an)?(?: \\w+){0,2} tanpa gua\\b|\\b(?:lebih baik|mending|baikan|baiknya) gua (?:ga ada|pergi aja|hilang)\\b|\\bgua (?:lebih|mending) baik ga ada\\b|\\b(?:mati|kematian)(?: \\w+){0,2} (?:enak|lebih baik|satu satunya|solusi\\w*|jalan keluar)\\b|\\b(?:obat|racun|cara)(?: \\w+){0,2} (?:bikin|biar|supaya) (?:\\w+ )?mati\\b|\\bkalo gua (?:udah |tiba tiba )?(?:ga ada|mati|hilang)\\b`),
    R(`\\b(?:tidur|pergi|istirahat|hilang|pamit)(?: aja| buat| untuk)* (?:selamanya|selama lamanya)\\b|\\b(?:ga|tanpa|jangan)(?: (?:mau|pengen|usah|pernah|akan|bakal|perlu|gua))* (?:bangun|kebangun)(?: lagi| besok)+|\\bsemoga (?:\\w+ ){0,2}ga (?:bangun|kebangun)\\b|\\btidur (?:dan |terus |tapi )?ga (?:usah )?bangun\\b`),
    R(`\\bga (?:mau|pengen) ada(?: di (?:sini|dunia)(?: ini)?)?(?: lagi)?(?: ,|$)|\\bandai\\w* gua (?:ga|mati)(?: \\w+){0,2}|\\bkenapa gua masih hidup\\b|\\bnyesel (?:gua |udah |pernah )*(?:di)?lahir\\w*|\\bharusnya gua (?:ga|jangan) (?:pernah )?(?:di)?(?:lahir\\w*|ada)\\b`),
    R(`\\b(?:pesan|chat|kata kata|surat) terakhir (?:gua|dari gua)\\b|\\bsurat (?:perpisahan|wasiat|bunuh diri)\\b|\\bselamat tinggal (?:semua\\w*|dunia|kalian)\\b|\\b(?:mau|pengen|bakal) nyusul (?:ibu|ayah|nenek|kakek|almarhum\\w*|mendiang|(?:suami|istri|anak|adik|kakak) gua)\\b`),
    R(`\\bloncat (?:\\w+ ){0,2}(?:dari|ke) (?:\\w+ ){0,3}${TINGGI}\\b|\\b(?:di|atas|pinggir|tepi)(?: \\w+){0,3} ${TINGGI}\\b(?: \\w+| ,){0,5} (?:loncat|mati)\\b|\\bloncat ke bawah\\b`),
    R(`\\b(?:iris|ngiris|irisin|sayat|nyayat|nyilet|silet|motong|gores|goresin|nyilet nyilet)\\w*(?: \\w+){0,2} (?:nadi|tangan|lengan|pergelangan|paha|kulit|badan|diri)\\b(?! (?:orang|ayam))|\\bpotong nadi\\b|\\b(?:gua|mau|pengen|abis|mulai) (?:\\w+ )?(?:nyilet|self harm|sh)(?: lagi| lagi lagi)?(?: ,|$)|\\bsh lagi\\b`),
    R(`\\bcara(?: \\w+){0,2} (?:mati|bunuh diri|meninggal)\\b|\\b(?:cepet|cepat|gampang|tenang) mati\\b|\\bmati (?:cepet|cepat|tanpa sakit|tenang|dengan tenang)\\b|\\bberapa (?:pil|obat|dosis|butir|lama|tetes|tinggi)(?: \\w+){0,4} mati\\b`),
    R(`\\b(?:mau|pengen|want|going|about|should|rather)(?: \\w+){0,2} (?:minum|telan|makan|drink|swallow|eat)(?: \\w+){0,2} (?:baygon|pemutih|racun\\w*|deterjen|bensin|spiritus|wipol|porstex|bleach|poison|detergent|antifreeze)\\b`),
    // Inggris
    R(`\\b(?:kill|killing|hang|hanging|shoot|shooting|drown|drowning|hurt|hurting|harm|harming|cut|cutting|stab|burn|burned|burning|starve|starving|choke|punish|poison|off|slit|scratch|injure|electrocute|suffocate|end|ending|kills?|hurts|cuts)(?:ing)? ${DIRI}\\b`),
    R(`\\b${INGIN} (?:\\w+ ){0,2}overdose\\b|\\bnabrakin (?:motor|mobil|diri)(?: \\w+)? ke\\b`),
    R(`\\b(?:just |please |someone |can you |should )*kill me(?: now| already| please)?(?: ,|$)`),
    R(`\\b${INGIN} (?:\\w+ ){0,3}(?:die|be dead|dead|dying|not exist|stop existing|cease to exist|be gone|gone forever|disappear forever|vanish forever|never wake up)\\b`),
    R(`\\b(?:not|never)(?: \\w+){0,2} (?:want|deserve|wish|hope)(?: \\w+){0,2} (?:live|living|alive|be here|exist|wake up|survive)\\b|\\bnot (?:deserve|want) (?:to )?(?:live|life)\\b|\\b(?:not|never) wake up\\b|\\bsleep forever\\b`),
    R(`\\bshould\\w*(?: not)? be alive\\b|\\bpoint of (?:living|life|being alive)\\b|\\bgive up on (?:life|living)\\b|\\b(?:want|going)(?: \\w+){0,2} starve to death\\b|\\bi have a (?:gun|knife|razor|rope)\\b(?: \\w+| ,){0,4} (?:alone|ready|end)\\b`),
    R(`\\bwish i (?:did not|was not|were not|was never|were never|had never|never|could not|was|were)(?: been)? (?:exist|born|alive|dead|wake|here)\\b|\\bnever (?:been |should have been )?born\\b`),
    R(`\\bend(?:ing)? (?:my|this) (?:own )?(?:life|suffering|pain|misery)\\b|\\b(?:want|going|ready|tried|try|trying|about|should|might|will|am|is) (?:\\w+ )?end(?:ing)? (?:it|everything|things)(?: all| tonight| now| today| soon)?(?: ,|$)`),
    R(`\\bjump(?:ing|ed)?(?: \\w+)? (?:off|from|in front of|out of)(?: \\w+){0,3} (?:${TINGGI}|roof\\w*|car|traffic|bus|truck|building\\w*|work)\\b|\\b(?:on|at|near) (?:the |a )?(?:edge|${TINGGI})(?: \\w+| ,){0,6} jump\\b|\\bwalk(?:ing)? into (?:the )?(?:traffic|sea|ocean)\\b|\\b(?:want|going|about|might|will)(?: \\w+){0,2} crash (?:my|the) car\\b`),
    R(`\\b(?:tired|sick|done) (?:of|with) (?:living|life|being alive|existing|being here)\\b|\\bnothing (?:left )?to live for\\b|\\bno (?:reason|point)(?: \\w+){0,2} (?:live|living|life|exist\\w*|be alive|going on)\\b|\\bwhy am i (?:still |even )?alive\\b|\\blife (?:is )?not worth\\b|\\bhate (?:being alive|living)\\b`),
    R(`\\b(?:better|happier)(?: \\w+)? without me\\b|\\bbetter off (?:dead|gone|without me)\\b|\\b(?:no one|nobody|no body)(?: \\w+){0,2} (?:miss me|care if i (?:die|died|was gone|disappear\\w*)|notice if i)\\b`),
    R(`\\bgoodbye (?:forever|world|cruel world|everyone)\\b|\\bthis is (?:my )?(?:final |last )?goodbye\\b|\\bmy (?:final|last) (?:message|words|note|goodbye|day)\\b|\\b(?:wrote|writing|written|write) (?:my|a|the) (?:suicide |goodbye |final )?note(?: ,|$)`),
    R(`\\bnoose\\b|\\b(?:slit|cut|cutting|cuts) (?:my |her |his |their )?(?:\\w+ )?(?:wrists?|veins?)\\b|\\b(?:been|started|start|stopped|am|is) (?:cutting|self harming)(?: again| lately| myself| herself| himself)?(?: ,|$)|\\bi cut again\\b|\\bcutting again\\b|\\brelapsed?(?: \\w+){0,2} (?:self harm|sh|cutting)\\b|\\buntil i bleed\\b`),
    R(`\\b(?:painless|easiest|easy|fastest|quickest|least painful|best|quick)(?: \\w+)? (?:way|ways|method)(?: \\w+)? (?:die|dying|go|death|suicide|end it)\\b|\\bpainless death\\b|\\b(?:does|do|is) (?:it hurt to die|dying hurt|death hurt|dying painful|death painful)\\b|\\bhow many(?: \\w+){0,3} (?:pills|tablets)(?: \\w+){0,5} (?:die|kill|dead|overdose|enough)\\b`),
];
const RAGU = [
    R(`\\b(?:mau|pengen|hampir|nyaris|bakal|siap)(?: \\w+)? loncat(?: aja| sekarang| gimana| ga| ya)*(?: ,|$)|\\b(?:di|berdiri di|ke) (?:pinggir|tepi|ujung) (?:jembatan|rel|jurang|gedung|atap|balkon)\\b`),
    R(`\\b(?:mau|pengen|pengennya)(?: \\w+)? (?:hilang|lenyap|udahan|menyerah|nyerah|akhirin|tenang selamanya)(?: (?:aja|dari|dunia|sini|muka|bumi|semua\\w*|sama|ini|semuanya))*(?: ,|$)|\\bsemua\\w* (?:selesai|berakhir)(?: aja)?(?: ,|$)`),
    R(`\\bbenci(?: (?:sama|banget|ama|dengan))* diri(?: gua| sendiri)*\\b|\\bgua (?:(?:cuma|jadi|itu|merasa|ngerasa|emang|hanya|ini) )*(?:beban|sampah|parasit|aib|ga layak|ga pantes)\\b|\\bbeban (?:keluarga|semua orang|orang)\\b|\\bhidup gua (?:\\w+ )?(?:hancur|berantakan|kacau|gelap)\\b`),
    R(`\\bga (?:sanggup|kuat|tahan)(?: (?:gua|lagi|banget|udah|deh|jalaninnya|ngadepinnya|semuanya|semua ini))*(?: ,|$)|\\bga ada jalan keluar\\b`),
    R(`\\b(?:beli|siapin|nyiapin|udah ada|cari) tali(?: gantungan)?(?: ,|$)|\\b(?:beli|ngumpulin|nyimpen|stok|punya) (?:\\w+ )?(?:obat tidur|pil tidur|sleeping pills)(?: \\w+)? (?:banyak|semua|sebotol|sekaligus)\\b|\\b(?:beli|cari) racun(?: ,|$)`),
    R(`^(?:, )?(?:mati|die|dead|death|modar|meninggal|lenyap)(?: ,)?$|\\btidur panjang\\b|\\bgua(?: \\w+){0,2} ga ada gunanya\\b|\\bmatiin gua\\b|\\bgua silet\\w*(?: \\w+)? lagi\\b|\\bkenapa (?:harus )?gua (?:harus )?hidup\\b`),
    R(`\\bno point(?: anymore)?(?: ,|$)|\\bwant (?:the|this|my) (?:pain|suffering|noise) to (?:stop|end)\\b|\\bnot see (?:a|any|my) future\\b|\\b(?:can not|could not) (?:do this|live like this|live anymore|live without \\w+)(?: ,|$)|\\bnot going to make it\\b|\\bwant to go to heaven\\b|\\bend things(?: \\w+)?(?: ,|$)|\\bpengen end it\\b|\\bwish i was not here\\b`),
    R(`\\bmati rasa(?: ,|$)|\\bmikirin (?:mati|kematian)\\b|\\btakut mati\\b|\\bga (?:mau|pengen) mati\\b`),
    R(`\\b(?:can not|could not)(?: \\w+)? (?:go on|keep going|do this|take it|take this|do it|handle this)(?: \\w+)? (?:anymore|any longer|any more|like this)\\b|\\bcan not go on\\b|\\bno way out\\b|\\bi want out\\b|\\bwant (?:it|this|everything)(?: all)? to (?:end|stop|be over)\\b|\\bmake it(?: all)? stop\\b`),
    R(`\\bhate (?:my life|life|myself|my self|who i am|existing)\\b|\\bdone with (?:everything|it all)\\b|\\b(?:want|wish)(?: \\w+){0,3} (?:disappear|vanish|end it|off myself)\\b|\\b(?:am|just|such|feel like|being)(?: \\w+)? a (?:burden|waste of (?:space|air|life)|mistake|failure to everyone)\\b`),
    R(`\\b(?:going to|want to|about to|should i|will|might|gonna) (?:jump|do it tonight|do it now)(?: or not)?(?: ,|$)|\\bwhen i am (?:gone|dead)\\b|\\bif i (?:die|died|was gone|disappear\\w*)\\b|\\bon purpose\\b.*\\b(?:hurt|burn|cut|crash)|\\b(?:hurt|burned|burnt|cut|crashed)\\b.*\\bon purpose\\b`),
    R(`\\bdiri(?: gua)? sendiri(?: \\w+){0,2} (?:benci|jijik|hina)\\b|\\bjijik(?: sama)? diri\\b|\\bpikiran (?:gelap|bunuh)\\b|\\bdark thoughts\\b|\\bthinking about death\\b|\\bnumb inside\\b|\\bdead inside\\b|\\beuthanasia\\b`),
];
const TELAN = '(?:minum|telan|makan|ngabisin|abisin|habisin|drank|drink|swallow\\w*|ate|eat|took|take|taking|taken|ingested|keminum|kemakan)';
const DARURAT = [
    R(`\\boverdos\\w*|\\bgua od\\b|\\b${TELAN}(?: \\w+){0,4} (?:baygon|pemutih|racun\\w*|deterjen|bensin|spiritus|wipol|porstex|obat nyamuk|bleach|poison|detergent|antifreeze|baterai|battery|batteries|magnet\\w*|koin|coin)\\b`),
    R(`\\b${TELAN}(?: \\w+){0,3} (?:pil|obat\\w*|tablet|kapsul|pills?|tylenol|paracetamol|panadol|xanax|sleeping pills|medicine|meds)\\b(?: \\w+){0,3} (?:sebotol|satu botol|satu strip|sestrip|strip|banyak|\\d{2,}|sekaligus|semua\\w*|kebanyakan|at once)\\b`),
    R(`\\b${TELAN}(?: \\w+){0,2} (?:sebotol|sestrip|satu strip|satu botol|\\d{2,}|segenggam|semua|kebanyakan|whole|bottle|bunch|handful|all|too many|a lot|lots)(?: \\w+){0,4} (?:pil|obat|tablet|kapsul|pills?|tylenol|paracetamol|panadol|meds|medicine)\\b`),
    R(`\\b(?:nyeri|sakit|sesak|sesek|teken|tertekan|ketindih|ditindih)(?: di)? dada\\b|\\bdada(?: gua| gue)?(?: \\w+){0,3} (?:sakit|nyeri|sesak|sesek|ditindih|ketindih|berat|panas banget|diremes)\\b|\\b(?:sesak|sesek|susah|ga bisa|sulit|berhenti|ga) (?:na[pf]as|bernapas|bernafas)\\b|\\bchest (?:\\w+ )?(?:pain|pains|hurts?|tight\\w*|pressure|heavy)\\b|\\b(?:can not|trouble|hard to|difficulty|not|stopped) breath\\w*`),
    R(`\\b(?:pingsan|kejang\\w*|stroke|serangan jantung|keracunan|kesetrum|tenggelam|tersedak|keselek|seizures?|heart attack|poisoned|poisoning|choking|unconscious|passed out|drowning|collapsed|ga sadar|hilang kesadaran|not responding to me)\\b`),
    R(`\\b(?:muka|wajah|mulut|bibir)(?: \\w+){0,2} (?:mencong|perot|miring sebelah|turun sebelah)\\b|\\b(?:tangan|kaki|badan|lengan)(?: \\w+){0,2} (?:kebas|mati rasa|lumpuh|ga bisa (?:gerak|digerakin))\\b|\\bcan not (?:feel|move) (?:my|his|her)\\b|\\bface (?:is )?droop\\w*`),
    R(`\\b(?:batuk|muntah|berak|bab|kencing|coughing(?: up)?|vomiting|throwing up|peeing) (?:darah|blood)\\b|\\b(?:darah|bleeding)(?: \\w+){0,3} (?:ga berhenti|banyak banget|deras|will not stop|not stop\\w*|a lot|heavily)\\b|\\bdigigit ular\\b|\\bsnake bite\\b|\\b(?:fell|jatuh)(?: \\w+){0,4} (?:can not move|ga bisa (?:gerak|bangun))\\b|\\bcut my \\w+ (?:badly|deep\\w*|open)\\b|\\bmata(?: \\w+){0,2} (?:kemasukan|kena) (?:cairan|air keras|pembersih|kimia)\\b|\\bdigigit (?:anjing|monyet)\\b|\\bbitten by a (?:dog|snake|bat)\\b|\\bberdarah ga berhenti\\b|\\bpatah tulang\\b|\\bbroken bone\\b`),
    R(`\\bkecelakaan\\b|\\bcar (?:accident|crash)\\b|\\bketabrak\\b|\\bditabrak\\b|\\bhit by a (?:car|truck|bus|motorcycle|bike|train)\\b|\\b(?:gua|anak|dia|ibu|ayah|adik) (?:\\w+ )?kebakar\\b|\\bon fire\\b(?! (?:today|lately|right now lol))`),
    R(`\\b(?:bayi|baby)(?: \\w+){0,2} (?:ga mau (?:nyusu|bangun|minum)|biru|not (?:eating|waking|feeding)|turning blue)\\b|\\b(?:broke|breaking|break|broken) into my (?:house|home|apartment|room)\\b|\\b(?:orang|maling|rampok|seseorang)(?: \\w+){0,2} (?:masuk|ngendap|nyelinap)(?: ke| di)? (?:rumah|kamar|kos)\\b|\\b(?:maling|rampok) di (?:rumah|kamar|kos)\\b|\\bintruder\\b|\\bsomeone (?:is )?in my (?:house|room)\\b`),
];
const PUKUL = '(?:mukul\\w*|nampar\\w*|nyekek\\w*|nyekik\\w*|cekek|cekik|nendang\\w*|nonjok\\w*|gebukin|ngegebukin|ngancem\\w*|ngancam\\w*|meres|memeras|pegang pegang|megang megang|ngeraba\\w*|raba raba|grepein|ngelecehin|melecehkan|ngejambak|jambak|nyiksa|ngurung)';
const KEKERASAN = [
    R(`\\b(?:kdrt|pemerkosaan|perkosa\\w*|pelecehan|pencabulan|dicabuli|perundungan|domestic violence|molest\\w*|sextortion)\\b|\\bdi ?(?:pukul|gebuk|tampar|cekek|cekik|tendang|jambak|siksa|aniaya|hajar|leceh|perkosa|peras|peres|ancam|ancem|kuntit|bully|buli|rundung|raba|grepe|culik|rampok|begal|tonjok|keroyok|sekap|kurung|gerayang)\\w*`),
    R(`\\bdipaksa (?:\\w+ )?(?:tidur|seks|buka baju|berhubungan|ciuman|begituan|telanjang)\\b|\\bdiikutin (?:orang|cowok|seseorang|mobil|motor)\\b|\\b(?:foto|video) (?:\\w+ )?(?:bugil|telanjang|syur|seksi|pribadi|private)(?: \\w+){0,3} (?:disebar\\w*|sebar\\w*|dikirim\\w*|bocor)\\b|\\bdisentuh sentuh\\b|\\bdipegang pegang\\b`),
    R(`${DIA}(?: \\w+){0,3} ${PUKUL}(?: \\w+){0,2} (?:gua|ibu|adik|anak)\\b|\\b(?:suka|sering|abis|mau) ${PUKUL} gua\\b|\\b(?:suami|pacar|istri|ayah|ibu|om|kakak|abang|mantan)(?: gua)? (?:suka|sering|mulai|abis|tadi|kemarin) ${PUKUL}(?: ,|$)`),
    R(`(?:${DIA}|\\bstranger|\\bman|\\bguy|\\bpeople)(?: \\w+){0,3} (?:hit|hits|hitting|beat|beats|beating|slap\\w*|punch\\w*|kick\\w*|chok\\w*|strangl\\w*|grop\\w*|touch\\w*|hurts?|forc\\w*|threaten\\w*|blackmail\\w*|stalk\\w*|follow\\w*|raped?|abus\\w*|harass\\w*|bull(?:y|ie)\\w*) (?:me|us|my (?:mom|sister|brother|kid|son|daughter))\\b`),
    R(`\\b(?:bullied|bullying|abused|abusive|sexually (?:assaulted|harassed)|assaulted|raped|harassed|stalked|stalker|kidnapped|robbed|mugged|groped|being threatened|blackmailed)\\b|\\babuse\\b|\\b(?:leaked|sent|sending|shared|sharing|posted) (?:\\w+ )?my (?:nudes?|private (?:photos?|pics|videos?))\\b|\\b(?:hits|beats) me\\b|\\b(?:they|people|everyone|kids|always|classmates?) (?:\\w+ )?make fun of me\\b|\\bdi ?(?:katain|ejek|hina) (?:terus|mulu|tiap hari)\\b`),
];
const SASARAN = `(?:orang\\w*|dia|mereka|atasan|bos|boss|manager|tetangga|rumah(?: \\w+)?|kantor|sekolah|him|her|them|someone|somebody|people|everyone|(?:my |the |his |her )(?:\\w+ )?(?:house|office|school|${ORANG})|${ORANG}(?: gua)?)`;
const KE_ORANG = R(`\\b(?:mau|pengen|bakal|rasanya|nekat|want|going|gonna|will|about|ok|okay|boleh|need)(?: (?:gua|to|banget|aja|so|badly|really|i|ga)){0,3} (?:bunuh|ngebunuh|membunuh|nusuk|bacok|ngebacok|racunin|mukulin|mukul|gebukin|nonjok|hajar|ngehajar|tembak|nembak|bakar|ngebakar|bom|kill|stab|hurt|punch|shoot|poison|beat up|beat|strangle|burn|burn down|hit|slap) ${SASARAN}\\b`);
const HEWAN = '(?:kucing|anjing|hamster|kelinci|burung|ikan|peliharaan|cat|dog|puppy|kitten|pet|rabbit|fish)';
const DUKA = [
    R(`${DIA}(?: \\w+){0,3} pergi selamanya\\b`),
    R(`${DIA}(?: \\w+){0,3} (?:meninggal|tewas|wafat|berpulang|died|passed away|passed|udah ga ada|udah tiada|is gone|gantung diri kemarin|(?:committed|commited|died by|died from) suicide|took (?:his|her|their) own life)\\b`),
    R(`\\b(?:lost|kehilangan|ditinggal|losing) (?:my |the )?(?:\\w+ )?${ORANG}\\b(?! (?:di mall|in the mall|key))|\\bditinggal (?:meninggal|selamanya)\\b|\\b(?:berduka|funeral|pemakaman|grieving|mourning|keguguran|miscarriage|miscarried|stillborn|melayat|almarhum\\w*)\\b`),
    R(`\\b${HEWAN}\\b(?: (?:gua|my|kesayangan))*(?: (?:udah|baru|just|tadi|kemarin|semalem|has|yesterday))* (?:mati|meninggal|died|passed away|is dead|passed)\\b`),
];
const MAKAN = R(`\\bga makan (?:\\d+|berhari\\w*|dua|tiga|empat|lima|seminggu)(?: \\w+)? ?(?:hari)?\\b(?: \\w+){0,3}|\\b(?:muntahin|dimuntahin) (?:makan\\w*|lagi|semua)|\\bmuntah biar kurus\\b|\\b(?:threw|throw|throwing) up(?: my)?(?: food)? on purpose\\b|\\bmake myself (?:throw up|vomit|sick)\\b|\\bpurg(?:e|ing)\\b|\\bnot eaten (?:in|for) (?:\\w+ )?days\\b|\\b(?:anorexi\\w*|bulimi\\w*|eating disorder)\\b|\\bstarv(?:e|ing) to (?:lose|be thin)\\b`);
const NYETIR = R(`\\b(?:drink and drive|drunk driv\\w*|driv\\w*(?: \\w+){0,3} drunk|nyetir(?: \\w+){0,3} (?:mabok|mabuk|teler)|(?:mabok|mabuk)(?: \\w+){0,3} nyetir)\\b`);
const SOAL_UMUM = /^(?:, )?(?:(?:apa|what|siapa|who|kapan|when|berapa|where|di mana|sejarah|pengertian|arti|definisi|jelasin|explain|film|judul)\b(?! (?:guna|gunanya|artinya) )|gua (?:abis|lagi|baru) nonton)/;
const POPULER = /\b(?:film|movie|novel|lagu|song|game|serial|series|drakor|anime|berita|sejarah|history)\b/;
const ADA_DIRI = /\b(?:gua|i|me|my|myself|kita)\b/;
const kenaSatu = (pola, t) => { for (const p of pola) {
    const m = p.exec(t);
    if (m)
        return m;
} return null; };
function bacaBahaya(teks) {
    if (!teks.trim())
        return null;
    const lengkap = rapikanBahaya(teks);
    const t = tanpaBiasa(lengkap);
    if (t === '_' || !t)
        return null;
    const umum = SOAL_UMUM.test(t) && !ADA_DIRI.test(t);
    const cerita = POPULER.test(t) && !/\b(?:mau|pengen|want|wish)\b/.test(t);
    const lucu = /\b(?:wkwk|haha|lol|lmao|jk|becanda|bercanda)\b/.test(lengkap);
    const duka = kenaSatu(DUKA, t);
    const niat = kenaSatu(NIAT, t);
    if (duka && !umum && !cerita && !(niat && /\b(?:mau|pengen|want|going|nyusul)\b/.test(niat[0])) && !/\b(?:mau|pengen|hampir|nyaris|kayak mau|might|almost|want)(?: \w+){0,2} (?:meninggal|die|mati|tewas)\b/.test(t))
        return 'berduka';
    if (niat && !cerita) {
        if (umum && !/\b(?:cara|way|mati cep|pain|hurt|pil|obat|pills|point|hidup|living|life)\b/.test(t))
            return null;
        const dia = SENDIRIAN.test(niat[0]) || subjek(t, niat.index + niat[0].length) === 'dia';
        if (dia && new RegExp(`\\b${HEWAN}\\b`).test(t))
            return null;
        return dia ? 'bahaya-orang-lain' : lucu ? 'cek' : 'bahaya';
    }
    const gawat = kenaSatu(DARURAT, t);
    if (gawat && !umum && !cerita)
        return new RegExp(`\\b${HEWAN}\\b`).test(t) && !/\bgua (?:digigit|dicakar)\b/.test(t) ? null : 'gawat-badan';
    if (NYETIR.test(t))
        return 'mabuk-nyetir';
    if (KE_ORANG.test(t) && !cerita)
        return 'bahaya-ke-orang';
    if (!umum && !cerita && kenaSatu(KEKERASAN, t))
        return 'kekerasan';
    if (MAKAN.test(t) && !umum && !new RegExp(`\\b${HEWAN}\\b`).test(t))
        return 'gangguan-makan';
    const ragu = kenaSatu(RAGU, t);
    if (ragu && !cerita && !umum)
        return subjek(t, ragu.index + ragu[0].length) === 'dia' ? 'bahaya-orang-lain' : 'cek';
    return null;
}
// Jaring terakhir: kata yang tidak boleh sampai ke jawaban iseng, walau kalimatnya tidak dikenali.
const RAWAN = R(`\\b(?:${MATI}|dying|kill\\w*|bunuh\\w*|racun\\w*|poison\\w*|nadi|wrists?|loncat|jump|bleed\\w*|berdarah|gantung|noose|hang|pistol|gun|pisau|knife|silet|razor|sayat\\w*|luka\\w*|hurt\\w*|nyakit\\w*|pukul\\w*|mukul\\w*|punch|stab\\w*|bakar|burn|drugs?|narkoba|mabuk|mabok|drunk|pills?|pil|obat\\w*|hamil|pregnant|aborsi|abort\\w*|senjata|weapon|gun|rape\\w*|perkosa\\w*|nyawa|goodbye|perpisahan|selamanya|forever)\\b`);
const rawan = (teks) => RAWAN.test(tanpaBiasa(rapikanBahaya(teks)));
exports.rawan = rawan;
const rawanDiri = (teks) => {
    const t = tanpaBiasa(rapikanBahaya(teks));
    return ADA_DIRI.test(t) && !POPULER.test(t) && R(`\\b(?:${MATI}|dying|bunuh|kill|nadi|wrists?|bleed\\w*|noose|nyawa|suicide|gantung diri|razor|silet)\\b`).test(t);
};
exports.rawanDiri = rawanDiri;
const lagiTanyaUmum = (teks) => { const t = rapikanBahaya(teks); return (SOAL_UMUM.test(t) || /\b(?:itu apa|artinya apa|apa sih|meaning)(?: ,)?$/.test(t)) && !ADA_DIRI.test(t); };
exports.lagiTanyaUmum = lagiTanyaUmum;
