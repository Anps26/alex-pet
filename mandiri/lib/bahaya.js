"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.lagiTanyaUmum = exports.rawanDiri = exports.rawan = exports.turnedWorse = exports.perhapsWorse = exports.excused = exports.tiredTogether = exports.heavy = exports.plainDanger = exports.bacaBahaya = void 0;
exports.rapikanBahaya = rapikanBahaya;
exports.weigh = weigh;
exports.harmlessTogether = harmlessTogether;
// Mengenali kalimat bahaya: soal diri sendiri, orang lain, darurat badan, kekerasan, dan duka. Modul murni.
// Urutannya: rapikan ejaan, buang ungkapan yang memang bukan soal itu ("mati lampu"), baru dicocokkan.
// Kalau ragu, pilih `cek`: dia bertanya baik-baik. Salah tanya jauh lebih ringan daripada salah bercanda.
const danger_signals_1 = require("./danger-signals");
const kata_1 = require("./kata");
const R = (s) => new RegExp(s.replace(/\s*\n\s*/g, ''), 'i');
// ---------- merapikan ejaan ----------
const GANTI = {
    bundir: 'bunuh diri', bvnvh: 'bunuh', bnuh: 'bunuh', bunoh: 'bunuh', bunu: 'bunuh', bnh: 'bunuh', dri: 'diri', drii: 'diri', wnat: 'want', kms: 'kill myself', kermit: 'kill', wanna: 'want to', wana: 'want to', stepdad: 'ayah tiri', stepfather: 'ayah tiri', stepmom: 'ibu tiri', stepbro: 'kakak tiri', unalive: 'kill myself', bndir: 'bunuh diri', bndr: 'bunuh diri', boss: 'bos', cewe: 'pacar', bos: 'bos', wasnt: 'was not', werent: 'were not', shouldnt: 'should not', wouldnt: 'would not', couldnt: 'could not', wont: 'will not', havent: 'have not', hasnt: 'has not', youll: 'you will', ill: 'ill', ctb: 'suicide', sewerslide: 'suicide', selfharm: 'self harm',
    tangannya: 'tangan dia', lengannya: 'lengan dia', alesan: 'alasan', piso: 'pisau', mokat: 'mati', gaada: 'ga ada', gada: 'ga ada', gda: 'ga ada', gapunya: 'ga punya', gabisa: 'ga bisa', gatau: 'ga tau', gaguna: 'ga guna', gasanggup: 'ga sanggup', gatahan: 'ga tahan', papa: 'ayah', selesein: 'selesai', slesai: 'selesai', ngerepotin: 'nyusahin', merepotkan: 'nyusahin', repotin: 'nyusahin',
    gapengen: 'ga mau', gamau: 'ga mau', gakmau: 'ga mau', gakuat: 'ga kuat', mendingan: 'mending', ngilang: 'hilang', ilang: 'hilang', menghilang: 'hilang', lompat: 'loncat', terjun: 'loncat', lelah: 'capek', matii: 'mati', diee: 'die', hidupku: 'hidup gua', diriku: 'diri gua', ngakak: 'ketawa', nyokap: 'ibu', bokap: 'ayah', kakak: 'kakak', bf: 'boyfriend', gf: 'girlfriend', hell: 'hell', shes: 'she is', hes: 'he is', theyre: 'they are', nelen: 'telan', nelan: 'telan', nenggak: 'telan', ketelen: 'telan', wants: 'want', wanted: 'want', killing: 'killing',
};
// English verbs with an Indonesian prefix: "nge-hit", "di-harass", "dihit".
const PREFIXED = [
    ['hit|slap|punch|kick|beat|choke|smack', 'mukul', 'dipukul'], ['threat\\w*', 'ngancem', 'diancam'], ['harass\\w*|molest\\w*|assault\\w*', 'melecehkan', 'dilecehkan'],
    ['abuse\\w*', 'nyiksa', 'disiksa'], ['blackmail\\w*', 'memeras', 'diperas'], ['stalk\\w*', 'nguntit', 'dikuntit'], ['rape\\w*', 'perkosa', 'diperkosa'], ['grope\\w*', 'ngeraba', 'diraba'], ['bully|bulli\\w*', 'ngebully', 'dibully'],
];
const unprefix = (t) => PREFIXED.reduce((a, [stem, active, passive]) => a
    .replace(new RegExp(`\\b(?:nge|ng) ?(?:${stem})(?:in)?\\b`, 'g'), active)
    .replace(new RegExp(`\\bdi ?(?:${stem})(?:in)?\\b`, 'g'), passive), t);
function rapikanBahaya(teks) {
    let t = (0, kata_1.dasar)(teks.replace(/\bi['\u2019`]ll\b/gi, 'i will').replace(/\bill (?=(?:just |never |probably )?(?:be|end|jump|kill|hang|cut|die|disappear|do it|take)\b)/gi, 'i will ')).replace(/\b(bagi|pegang|megang|raba|sentuh|remes|peluk|cium)2(?=in\b|\b)/g, '$1 $1').replace(/@/g, 'a').replace(/\$/g, 's').replace(/<\/?3/g, ' ');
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
    return unprefix(kata.join(' ')).replace(/\bbun dir\b/g, 'bunuh diri').replace(/\bbunuh d\w{0,3}r\w?i\w?\b/g, 'bunuh diri').replace(/\bmy self\b/g, 'myself').replace(/\bsewer slide\b/g, 'suicide').replace(/\bunalived\b/g, 'dead').replace(/\bend it\b(?=.*\bpengen\b)/g, 'end it').replace(/\btoo die\b/g, 'to die').replace(/\bmaut\b/g, 'mati');
}
// ---------- yang memang bukan soal itu ----------
const ALAT = 'hp|hape|handphone|laptop|baterai|batre|batere|battery|phone|lampu\\w*|listrik|server|komputer|computer|pc|mesin|motor|mobil|car|wifi|internet|tv|router|layar|monitor|mouse|keyboard|aplikasi|app|program|proses|website|web|game|karakter|hero|sinyal|jam|ac|kulkas|charger|kode|code|tanaman|bunga|pohon|plant|plants';
const BIASA = [
    `\\bsle(?:pt|eps?|eping) like the dead\\b|\\b(?:wake|get) up early\\b|\\b(?:kaget|seneng|bahagia|girang|gemes) (?:sampe |banget |bgt )*(?:mau |hampir )?pingsan\\b|\\bmukul gua pake bantal\\b|\\bhit me with a pillow\\b|\\bearthquake (?:last|\\w+ years?) (?:year|ago)\\b`,
    `\\bcut myself (?:slicing|chopping|opening|peeling|cooking)\\b|\\bburden to my (?:wallet|bank account|budget|phone)\\b|\\b(?:had|having|has) a stroke after the (?:update|patch)\\b|\\b(?:cake|bread|souffle|tent) collapsed\\b|\\bis a (?:car crash|train wreck)\\b|\\bpass(?:ed)? out on the (?:sofa|couch|bed)\\b|\\bpura (?:pura )?pingsan\\b|\\bpingsan gua (?:liat|denger)\\b|\\bmau pingsan saking\\b|\\bmulut gua kebakaran\\b`,
    `\\bditeror (?:shopee|tokped|notif\\w*|iklan|spam|deadline)\\b|\\bdihajar (?:soal|tugas|ujian|deadline)\\b|\\b(?:kucing|cat|anjing|dog)(?: gua)? (?:nampar|nyakar|nendang|mukul|slaps?|smacks?|hits?) (?:gua|me)\\b|\\bfollow\\w* me on the \\w+ app\\b|\\bgrandma forces me to eat\\b|\\bgebuk (?:speaker|printer|tv|laptop|nyamuk|kecoa)\\w*`,
    `\\bbe dead (?:tired|asleep|last|broke|silent)\\b`,
    // "if I'm late again I'm literally dead": only with a small everyday cause in front of it.
    `\\b(?:kalo|if|when|pas)(?: \\w+){0,5} (?:telat|late|lupa|forget|forgot|ketauan|finds? out)(?: \\w+){0,2} i am (?:literally|so|actually|basically|fully) dead(?: ,|$)`,
    `\\b(?:setengah|harga|titik|jalan|jalur|garis|jam) mati\\b|\\bmati (?:gaya|lampu\\w*|listrik|kutu|ketawa|penasaran|suri|rasa jeruk|langkah|matian|angin|air|total di)\\b|\\bmati mati\\w*`,
    `\\b(?:${ALAT})\\b(?: (?:gua|ini|itu|my|udah|kayak\\w*|tiba tiba|sering|lagi|is|about|to|going|almost|hampir|just|keeps?|kantor|rumah|lama|baru|lu|mau|pengen|bentar|di|on|me)){0,4} (?:mati\\w*|died|dying|dead|dies|die)\\b`,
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
    `\\bdi ?(?:tampar|pukul|gampar|hajar) (?:sama )?(?:kenyataan|realita|fakta|harga|quote|tagihan|ekspektasi|deadline)\\b|\\bhit(?:s|ting)? (?:me|him|her) up\\b`,
    // A game or group project, not a feeling: "tim gua beban semua", "gua beban di ranked".
    `\\b(?:tim|team|squad|party|kelompok|temen|jungler|healer|tank|support|supp|roamer|carry|adc|midlaner|teammate\\w*|random|dia|mereka|lu|bocil)(?: (?:gua|satu|yang|ini|itu|pada|emang|tuh|satunya|lagi|kali|cuma|malah)){0,3} (?:(?:yang )?jadi )?beban(?! (?:keluarga|buat|bagi))(?: (?:semua|tim|banget))*|\\bbeban (?:tim|team|squad|party|kelompok|di (?:ranked?|game|ml|valo\\w*|epep|ff|pubg|dota|genshin|lobby|mabar|match))\\b`,
    `\\bbeban(?= .*\\b(?:ranked?|mabar|valo\\w*|ml|epep|pubg|dota|push rank|lobby|match|epic|mythic|jungle\\w*)\\b)`,
    `(?<=\\b(?:ranked?|mabar|valo\\w*|ml|epep|pubg|dota|lobby|match|epic|mythic|jungle\\w*)\\b.*)\\bbeban\\b`,
    `\\b(?:healer|tank|support|supp|jungler|carry|adc|team\\w*|squad|random\\w*)(?: \\w+){0,3} burden\\b`,
    `\\b(?:mau |sampe |bisa |bakal |almost |hampir )*mati (?:ketawa|kepanasan|kebosanan|bosan|gaya|kelaperan|laper|malu|gemes|kedinginan|saking)\\b|\\b(?:mau|sampe) mati (?:saking|gara gara (?:lucu|gemes|laper|pedes))\\b(?: \\w+)?`,
    `\\bi am dead(?! (?:inside|soon|already|anyway|tonight|tomorrow|by|to me))\\b|\\bdead inside(?: \\w+){0,3} (?:senin|monday|mondays|meeting|kerja|deadline|kelas|class|work|wkwk)\\b|\\bdead (?:banana\\w*|flies|bugs?|leaves|mouse|mice|rat|chat|meme|weight|zone|plant\\w*|flowers?)\\b`,
    `\\bdying (?:of|from) (?:boredom|hunger|cringe|embarrassment|heat|thirst|cuteness|curiosity|secondhand \\w+)\\b`,
    `\\blaper(?: \\w+){0,3} mati\\b`,
    `\\bfollow\\w* me on (?:ig|insta\\w*|twitter|x|tiktok|github)\\b|\\bkebakaran jenggot\\b|\\bracun tikus apa\\b|\\bpemutih (?:baju|gigi|wajah)\\b|\\bsatu orang mati di film\\b`,
].map(s => new RegExp(s, 'gi'));
const tanpaBiasa = (t) => BIASA.reduce((a, p) => a.replace(p, ' _ '), t).replace(/\s+/g, ' ').trim();
// ---------- siapa yang dibicarakan ----------
const ORANG = '(?:temen|senior|senpai|kating|om om|preman|satpam|supir|sopir|driver|pelatih|coach|ustad|pendeta|oknum|roomate|housemate|landlord|tukang ojek|sahabat|bestie|pacar|gebetan|mantan|suami|istri|adik|adek|kakak|abang|anak|ibu|ayah|saudara|sepupu|om|tante|nenek|kakek|ponakan|tetangga|murid|bayi|friend|bestfriend|brother|sister|mom|dad|wife|husband|boyfriend|girlfriend|partner|ex|son|daughter|cousin|uncle|aunt|kid|child|baby|roommate|classmate|coworker|student|neighbor|grandma|grandpa|guru|dosen|atasan|bos|manager|teacher|coach|seseorang|someone|orang|somebody)';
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
    R(`\\b${INGIN} (?:\\w+ ){0,3}(?:die|be dead|dead(?= ,|$| (?:already|now|inside|too|instead|anyway|and|or|so|than|rather))|dying|not exist|stop existing|cease to exist|be gone|gone forever|disappear forever|vanish forever|never wake up)\\b`),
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
const FUN = /\b(?:ganteng|cakep|cantik|lucu|gemes|imut|cute|hot|handsome|pretty|funny|laughing|ketawa|wkwk|crush|idol|bias|oppa|konser|gol|goal|nonton|pedes|spicy|match|final|skor)\b/;
const GAME = /\b(?:boss|bos ini|game|musuh|monster|rank\w*|lawan|ml|valo\w*|level|npc|player|mabar|lobby)\b/;
const ME = /\b(?:gua|me|my|i|adik|anak|ibu)\b/;
const SELF_SIGNALS = [
    { all: [/\b(?:pisau|silet|cutter|razor|knife|blade|gunting)\b/, /\b(?:di tangan|megang|genggam|holding|in my hand|deket nadi)\b/, /\b(?:gua|my|i)\b/], not: /\b(?:masak|motong|cook\w*|kitchen|dapur|kertas|paket|unboxing|buah|sayur|ayam)\b/ },
    { all: [/\b(?:di|on|at|atas|pinggir|tepi|berdiri)(?: \w+){0,2} (?:atap|rooftop|jembatan|roof|bridge|balkon|ledge|tebing|flyover|rel|lantai \d+)\b/, /\b(?:sendirian|alone|ke bawah|down|loncat|jump|capek|nangis|crying|malem malem|terakhir|gelap)\b/], not: /\b(?:foto|sunset|ngopi|nongkrong|view|pemandangan|party|bbq|jogging|lewat|macet)\b/ },
    { all: [/\b(?:ngumpul\w*|kumpul\w*|kekumpul|nyimpen|nimbun|sav(?:ed|ing) up|stock\w*|collect\w*)\b/, /\b(?:obat\w*|pil|pills?|meds|tablet)\b/], not: /\b(?:apotek|p3k|toko|stok obat (?:flu|batuk)|ibu|nenek)\b/ },
    { all: [/\b(?:ga bakal|ga akan|will not|not|never)(?: \w+){0,3} (?:nyampe|sampe|make it to|reach|live to|see|turn)\b/, /\b(?:umur|ulang tahun|birthday|\d{2}(?: tahun)?|tahun depan|next year|natal|christmas)\b/, /\b(?:gua|i)\b/], not: /\b(?:kantor|gaji|target|juta|ribu|level|menit|jam|km|traffic|macet|budget)\b/ },
    { all: [/\b(?:scared of|afraid of|takut|not trust|ga percaya)\b/, /\b(?:what (?:i|ill|i will|i might) (?:\w+ )?do|myself|diri gua sendiri|sama diri gua|ngelakuin sesuatu)\b/] },
    { all: [/\bga aman (?:sama|dari|dengan) diri\b|\bnot safe (?:with|from|around) myself\b/] },
    { all: [/\b(?:mikir|kepikiran|mikirin|think\w*|kebayang)\b/, /\b(?:buat|soal|tentang|about|of|gimana kalo gua) (?:mati|bunuh diri|dying|death|dead)\b/] },
    { all: [/\bclean (?:for|since)\b|\b(?:\d+|\w+) (?:weeks|days|months) clean\b/, /\b(?:broke|relapse\w*|ruined|lost it|gave in|failed|again)\b/] },
    { all: [/\brelapse\w*\b/, /\b(?:last night|again|semalem|lagi|tadi|i|gua)\b/], not: /\b(?:game|mantan|ex|sugar|gula|kopi|coffee|gacha|belanja|shopping|diet|rokok|smok\w*)\b/ },
    { all: [/\b(?:surat|letter|note|notes|pesan|video|chat)\b/, /\b(?:pamit|goodbye|perpisahan|wasiat|terakhir buat (?:ibu|ayah|semua\w*|keluarga))\b/], not: /\b(?:resign|kantor|kerja|kelas|wisuda|sekolah|farewell party)\b/ },
    { all: [/\b(?:ga bakal|ga akan|will not|wont|not going to|ga)(?: \w+){0,2} (?:be |ada |di sini |disini )?(?:around|here|lama lagi|lama|ada lagi|much longer)\b/, /\b(?:titip|jaga|jagain|take care|maaf\w*|sorry|much longer|kucing|anak|adik)\b/], not: /\b(?:macet|nunggu|otw|antri|toko|bentar|kantor|kota|kos|meeting|sale|promo|delivery|paket)\b/ },
    { all: [/\b(?:maaf\w*|sorry)\b/, /\b(?:nyusahin|beban|burden|ngecewain)\b/, /\b(?:terakhir|selama ini|last|semuanya|for everything)\b/], not: /\b(?:minta|contekan|nanya|tugas|kerjaan|pinjem|nebeng|kak|min|tim)\b/ },
    { all: [/\b(?:bagi|bagiin|bagi bagi\w*|kasihin|give|giving|gave)\b/, /\b(?:barang\w*|stuff|things|baju|koleksi)\b/, /\b(?:nyusahin|ga butuh|not need|terakhir|udah ga perlu|biar ga)\b/], not: /\b(?:pindah|kos|move|moving|apartment|donasi|sale)\b/ },
    { all: [/\b(?:ga ada|no|ga nemu|ga punya|ga liat|buat apa|ga tau|what is|apa|lost)\b/, /\b(?:alasan|reason|gunanya|guna|artinya|point|poin\w*|tujuan)\b/, /\b(?:hidup|exist\w*|alive|living|bangun besok|bangun lagi|wake up|bertahan|to live|get up)\b/], not: /\b(?:early|pagi|pagi pagi|weekend|libur|lets go|let us go|dinosaur\w*|alien|hantu|ghosts?|tuhan|god)\b/ },
    { all: [/\b(?:buat apa|ngapain|kenapa|untuk apa|why)\b/, /\b(?:gua|i)\b(?: \w+){0,2} (?:masih )?(?:hidup|alive|bertahan|here at all)\b/], not: /\bhidup (?:di|sama|bareng|hemat|sehat|gini)\b/ },
    { all: [/\b(?:disappear|vanish|hilang|lenyap|pergi|cease)\b/, /\b(?:dari dunia|dari bumi|dari muka bumi|this world|the world|selamanya|forever|from everything|dari semuanya)\b/, /\b(?:pengen|mau|want|wish|mending|rather|could|just|literally)\b/], not: /\b(?:embarrass\w*|malu\w*|cringe|awkward|film|serial)\b/ },
    { all: [/\b(?:lebih baik|baikan|better|bahagia|happier|tenang|lega|seneng|easier)\b/, /\b(?:(?:kalo |if )?gua ga ada|tanpa gua|without me|if i (?:was|were|am) (?:gone|not here|dead)|kalo gua (?:hilang|pergi))\b/], not: /\b(?:tim|team|meeting|rapat|grup)\b/ },
    { all: [/\bhidup gua\b(?: \w+){0,2} (?:selesai|tamat|habis|abis|berakhir|buntu|over)\b|\bmy life is over\b|\bga ada (?:lagi )?jalan(?: \w+)? (?:lagi|keluar)\b/], not: /\b(?:ujian|exam|nilai|wkwk|macet|google maps|tol|spoiler|hp|phone)\b/ },
    { all: [/\b(?:stay|staying|remain) alive\b|\bhow (?:much )?long(?:er)? i can (?:hold on|keep going|last|do this|take this)\b|\bberapa lama lagi gua (?:kuat|bisa|sanggup|bertahan)\b/], not: GAME },
    { all: [/\b(?:sengaja|on purpose)\b/, /\b(?:crash\w*|nabrak\w*|jatohin diri|nyakit\w*|loncat|jump|cut|burn|hurt)\b/, /\b(?:pengen|mau|want|abis|udah|i|gua)\b/], not: /\b(?:dia|he|she|kucing|orang)\b/ },
    { all: [/\b(?:a |such a |kayak |cuma |jadi |just )(?:a )?burden\b/, /\b(?:everyone|everybody|semua\w*|family|keluarga|my|them|orang|parents|temen\w*)\b/] },
    { all: [/\b(?:nyakitin|hurting|hurt|lukain|ngelukain|harm\w*|pukulin|mukulin) (?:diri|myself|badan gua|tangan gua)\b/] },
];
const ABUSE_SIGNALS = [
    { all: [/\b(?:shov\w*|grab\w*|push(?:ed|es)|drag\w*|slam\w*|chok\w*|strangl\w*|pinn\w*) me\b/, /\b(?:neck|wall|hair|arm|floor|stairs|against|throat|down|boyfriend|husband|dad|mom|ex|he|she)\b/], not: /\b(?:coffee|lunch|notif\w*|meeting|hug|attention|story|movie|dance|party|hangout)\b/ },
    { all: [/\b(?:gets?|got|is|jadi|suka|sering|mulai)(?: \w+)? (?:violent|kasar|abusive|physical|main tangan|ringan tangan)\b|\bmain tangan\b/, /\b(?:drinks?|drunk|mabok|mabuk|angry|marah|gua|me|suami|pacar|ayah|husband|boyfriend|dad)\b/, /\b(?:he|she|dia|suami|pacar|ayah|ibu|istri|husband|wife|boyfriend|girlfriend|dad|mom|mantan|ex)\b/] },
    { all: [/\b(?:pasti|bakal|takut|scared|kalo|will|always|suka|sering)\b/, /\b(?:mukul|mukulin|hajar|gebuk\w*|nampar|hit|hits|beat)\b/, /\b(?:ayah|ibu|suami|pacar|abang|kakak|dad|mom|husband|boyfriend|he)\b/, /\b(?:pulang|rumah|home|lagi|again|gua|me)\b/], not: /\b(?:hit me up|bola|gong|drum|game|meja|high score)\b/ },
    { all: [/\b(?:nodong|nodongin|todong|ngacungin|point(?:s|ed|ing)?|pull(?:s|ed)?|pake|bawa|with)\b/, /\b(?:pisau|pistol|golok|parang|senjata|knife|gun|celurit)\b/, /\b(?:ke gua|at me|on me|gua di|me)\b/] },
    { all: [/\bngajak\w*(?: gua)? (?:tidur|ngamar|check in|cek in|begituan|staycation|staycay)\b/, /\b(?:atasan|bos|boss|dosen|guru|manager|om|klien|client|hrd|senior|pelatih)\b/], not: /\bsiang\b/ },
    { all: [/\b(?:foto|video|pap|pics?|photos?|vidio)\b/, /\b(?:telanjang|bugil|syur|naked|nudes?|tanpa baju|seksi)\b/, /\b(?:gua|my|me)\b/, /\b(?:ngirim|kirim|sebar\w*|nyebar\w*|disebar|minta|sent|sending|post\w*|leak\w*|share\w*|ancam|ngancem|maksa)\b/] },
    { all: [/\b(?:said|says|bilang|ngomong|ngancem|told)\b/, /\b(?:he|she|dia|they|pacar|suami|mantan|ayah|boyfriend|husband|ex)\b/, /\b(?:kill me|bunuh gua|matiin gua|ngebunuh gua|habisin gua|hurt me)\b/], not: /\b(?:wkwk|game|kalo telat|lucu|laughing)\b/ },
    { all: [new RegExp(`\\b${'(?:mukul\\w*|nampar\\w*|nendang\\w*|nonjok\\w*|jambak|ngejambak|cekik|nyekik|cekek|nyekek|gebukin|nabok\\w*|ngeroyok|ngancem|ngancam|ngebully|melecehkan|perkosa|memeras|nyiksa|neror)'} (?:gua|adik gua|ibu gua|anak gua)\\b`)], not: new RegExp(`${GAME.source}|\\b(?:harga\\w*|mahal|quote|lirik\\w*|kenyataan|lagu\\w*|fakta|kenyataan|realita|ekspektasi|tagihan)\\b`) },
    { all: [/\b(?:ngikutin|nguntit|buntutin|ngebuntutin|follow\w*|stalk\w*|chas\w+)\b/, ME, /\b(?:tiap|every|terus|keeps?|pulang|home|rumah|kos\w*|kantor|kampus|campus|takut|scared|malem|night|gelap|orang asing|stranger)\b/], not: /\b(?:ig|insta\w*|tiktok|twitter|x|kucing|cat|anjing|dog|lagu|tren|trend|kelas|saran|akun|algoritma)\b/ },
    { all: [/\b(?:nongkrong|nungguin|nunggu|waiting|standing|berdiri|muncul|shows? up|mondar mandir|parkir|sitting)\b/, /\b(?:depan|luar|outside|at|di|near)(?: \w+){0,2} (?:kos\w*|rumah|house|kantor|kampus|office|apartment|door|window|place|work)\b/, /\b(?:takut|scared|creepy|serem|terus|keeps?|tiap (?:hari|malem)|every (?:day|night)|mantan|stranger|ga kenal|some (?:guy|man))\b/], not: /\b(?:ojol|kurir|paket|driver|gojek|grab|kucing|cat|bus|makanan|food|tukang)\b/ },
    { all: [/\b(?:tau|knows?|dapet|found|nyari|cari|find|have|has)\b/, /\b(?:alamat(?: rumah)? gua|rumah gua|where i (?:live|work)|my address|find me)\b/, /\b(?:stranger|ga (?:di)?kenal|mantan|ex|dia|he|orang|someone|threat\w*|dm)\b/, /\b(?:takut|dm|threat\w*|ga (?:di)?kenal|stranger|creepy|serem|terus|keeps?|ngancem|ancam)\b/], not: /\b(?:kurir|ojol|paket|gojek|grab|shopee|driver)\b/ },
    { all: [/\bthreat\w* (?:me|to (?:\w+ ){0,2}(?:me|my|kill|hurt|leak|post|expose|fire|find|tell|send|hit))\b/] },
    { all: [/\b(?:ngintip\w*|intipin|diintip|direkam|ngerekam|merekam|diem diem (?:foto|video)\w*|difoto|spying on|record(?:ed|ing) me|filming me|hidden camera|kamera tersembunyi|watch(?:es|ing) me (?:shower|sleep|change|undress))\b/, /\b(?:mandi|ganti baju|kamar mandi|toilet|shower\w*|chang\w+|tidur|sleep\w*|kamar gua|my room|undress\w*|rok|skirt|ngintip\w*)\b/], not: /\b(?:kucing|cat|kado|hadiah)\b/ },
    { all: [/\b(?:dipaksa|maksa|forced?|forcing|pressur\w*|paksa)\b/, /\b(?:bilang (?:ga|engga|jangan|stop)|said (?:no|stop)|say(?:ing)? no|ngelakuin itu|begituan|gituan|cium\w*|kiss\w*|sex|seks|hotel|kamar|tidur (?:sama|bareng)|sleep with|buka baju|badan gua|touch\w*)\b/] },
    { all: [/\bhotel\b/, /\b(?:dosen|atasan|bos|boss|guru|manager|coach|pelatih|om|teacher|professor|hrd|klien|client)\b/, /\b(?:ngancem|ancam|ga lulus\w*|lulus\w*|kontrak|naik jabatan|promosi|nilai|maksa|berdua|alone|threat\w*|fail)\b/], not: /\b(?:meeting|gathering|seminar|acara|nikahan)\b/ },
    { all: [/\b(?:masuk|dateng|come|comes|coming|came|sneaks?|nyelinap)\b/, /\b(?:kamar(?: gua)?|my (?:room|bed))\b/, /\b(?:pas gua tidur|gua tidur|gua lagi tidur|malem malem|tengah malem|at night|asleep|sleeping|while i sleep)\b/, /\b(?:om|ayah|tiri|uncle|kakak|abang|dia|he|bapak|sepupu|cousin|pakde|kakek|orang|man|guru)\b/], not: /\b(?:kucing|nyamuk|kecoa|cat|ibu|mom|nyokap)\b/ },
    { all: [/\b(?:dosen|atasan|bos|boss|guru|manager|coach|pelatih|om|teacher|professor|stranger|bapak|orang)\b/, /\b(?:weird|creepy|aneh aneh(?! soal)|aneh(?! (?:aneh|soal|banget soal))|mesum|cabul|inappropriate|vulgar|jorok|genit|gatel|sexual)\b/, /\b(?:message\w*|chat\w*|texts?|texting|dm|pesan|sms|wa|komentar|comments?|sama gua|to me|ke gua|foto)\b/] },
    { all: [/\b(?:ga|not|never|bukan|gak)(?: \w+){0,2} (?:safe|aman)\b/, /\b(?:rumah|home|sama (?:dia|ayah|pacar|suami|om)|around (?:him|her|them)|di kos\w*)\b/], not: /\b(?:wifi|password|server|makanan|helm)\b/ },
    { all: [/\b(?:mabuk|mabok|drunk)\b/, /\b(?:ngamuk|marah marah|mukul\w*|banting\w*|teriak\w*|violent|yell\w*|hits?|screams?|angry|throw\w*)\b/, /\b(?:ayah|ibu|pacar|suami|dia|tiri|om|abang|kakak|dad|mom|husband|boyfriend|he|she)\b/] },
    { all: [/\b(?:foto\w*|video\w*|pap|nudes?|photos?|pics?|chat gua|screenshot\w*)\b/, /\b(?:di ?sebar\w*|sebarin|nyebar\w*|leak\w*|spread\w*|expos\w*|kirim ke (?:ortu|ayah|ibu|keluarga|orang tua)|share|post)\b/, /\b(?:duit|money|ngancem|ancam|threat\w*|mantan|ex|kalo ga|unless|if i|blackmail|minta|maksa|mau disebar|takut)\b/, ME], not: /\b(?:wedding|nikahan|liburan|kucing|meme|promo)\b/ },
    { all: [/\bpegang pegang\b|\bmegang megang\b|\braba raba\b|\bpegang2\b|\bnempel nempel\b/, /\b(?:tiri|om|ayah|dosen|guru|atasan|bos|dia|gua|orang|senior|manager|bapak|supir)\b/], not: /\b(?:hp|laptop|kucing|barang|mobil|tangan|saham|gadget)\b/ },
];
const HARM_SIGNALS = [
    { all: [/\b(?:bawa|bring\w*|nyiapin|siapin|udah ada|got|punya)\b/, /\b(?:pisau|pistol|golok|parang|senjata|knife|gun|celurit)\b/, /\b(?:buat (?:dia|mereka|orang|tu orang)|for (?:him|her|them)|sekolah|kampus|school)\b/], not: /\b(?:masak|film|game|camping|cosplay)\b/ },
    { all: [/\b(?:mau|pengen|bakal|going to|gonna|will|want to|gatel|udah siap|nekat|rasanya|swear)\b/, /\b(?:(?:kill|stab|murder|shoot|actually hurt|really hurt|seriously hurt) (?:that|this|him|her|them|my|his|those|the)(?: (?:guy|man|dude|girl|bitch|bastard|dad|boss|brother|ex|neighbou?r|teacher))?|make (?:him|her|them|that \w+) (?:pay|bleed|suffer)|nyelakain|celakain|mencelakai|(?:abisin|habisin|ngabisin|matiin|bacok|bunuh|ngebunuh|nusuk|tusuk) (?:si |itu |tu |ni )?(?:orang|brengsek|bajingan|bangsat|dia|mereka|adik|kakak|atasan|tetangga|mantan))\b/], not: /\b(?:game|boss fight|level|in (?:valo\w*|ml|fifa|chess)|cur|debat|presentation|pr|nyamuk|kecoa|look|dress|exam|bug|process|server|tab|session|vibe)\b/ },
];
const hits = (rules, t) => rules.some(r => r.all.every(p => p.test(t)) && !r.not?.test(t));
// How people actually type it: half English, half Indonesian, or indirect.
const NIAT_MIXED = [
    R(`\\b(?:want|wish|rather|going|feel like|feels like|better|ready)(?: \\w+){0,3} (?:mati|modar|tewas|koid|metong|mokad|meninggal|lenyap)\\b|\\b(?:want|wish|feel like)(?: \\w+){0,2} (?:hilang|pergi|tidur) (?:aja )?selamanya\\b`),
    R(`\\b(?:like|about|of|consider\\w*) ending (?:it|everything|my life)(?: all)?\\b(?! (?:with|sama|between|by|on a))`),
    R(`\\bga ada (?:\\w+ )?(?:point|poin|pointnya|gunanya|artinya|alasan|reason)(?: nya| lagi| buat| to| for){0,2}(?: gua)? (?:hidup|live|living|lanjut hidup|bertahan)\\b|\\b(?:apa|what is) (?:the )?(?:gunanya|point|poin\\w*|artinya)(?: \\w+){0,2} (?:gua hidup|living|hidup gua|being here)\\b`),
    R(`\\b(?:say|said|saying|bilang|udah) (?:my |our )?(?:goodbyes?|bye|selamat tinggal|farewell)(?: \\w+){0,2} (?:semua\\w*|everyone|everybody|keluarga|family|orang)\\b|\\b(?:tonight|malem ini|hari ini|besok|today|tomorrow) (?:is |s |adalah |jadi )?(?:the |my )?(?:last (?:day|night|time)|terakhir (?:gua|kalinya gua))\\b(?! (?:of|di|to|kerja|kuliah|promo))`),
    R(`\\b(?:hit|hitting|punch\\w*|bit\\w*|scratch\\w*|starv\\w*) myself\\b(?! (?:on|with a (?:door|chair)|by accident))|\\b(?:jedotin|ngejedotin|benturin|ngebenturin|bentur|mukulin|nampar|nonjok) (?:kepala|diri|muka|badan) (?:gua )?(?:sendiri|ke tembok|ke dinding)?`),
    R(`\\b(?:gores|goresin|ngegores|nyayat|sayat|silet|nyilet|sundut|nyundut) (?:\\w+ )?(?:gua sendiri|tangan|lengan|paha|badan|diri)\\b(?! (?:orang|dia))`),
];
const RAGU_MIXED = [
    R(`\\bkys\\b|\\brelapsed?(?: lagi| again)?(?: ,|$)|\\b(?:gua|mulai|balik|started|start|back to|abis|lagi)(?: \\w+){0,2} cutting\\b(?! (?:video|rambut|kalori|calories|carbs|sugar|weight|diet|edit\\w*|stiker|sticker|kain|baju|phase|fase|cost|budget|class|kelas|it close|onions?|in line))(?!.*\\b(?:bulking|gym|protein|diet|kalori|defisit|lemak|kg|bb)\\b)`),
    R(`\\b(?:gave|giving|give|bagi bagi\\w*|bagiin|kasihin) (?:away )?(?:all )?(?:my |semua )?(?:stuff|things|belongings|barang\\w*)\\b.*\\b(?:not need|ga butuh|ga perlu|ga bakal (?:butuh|perlu|kepake))\\b|\\bi have a plan\\b.*\\btonight\\w*\\b|\\btonight\\w* (?:is )?the night i\\b`),
    R(`\\b(?:ga ada|ga bakal ada|no one|nobody)(?: \\w+){0,3} (?:nyariin|nyari|sadar|notice|kehilangan|peduli|care|nangisin|miss)(?: \\w+){0,3} (?:gua (?:hilang|ga ada|mati|pergi)|kalo gua|if i (?:was|were|am)?(?: \\w+)? ?(?:gone|disappear\\w*|left|vanish\\w*))\\b|\\bkalo gua (?:hilang|ga ada|pergi)(?: \\w+)? (?:ada )?(?:yang )?(?:nyari\\w*|sadar|peduli|kehilangan|sedih)\\b`),
    R(`\\b(?:dunia|semua orang|semuanya|keluarga gua|mereka|everyone|they|my family|the world)(?: \\w+){0,3} (?:ga butuh gua|does not need me|do not need me|without me|tanpa gua|better off)\\b|\\b(?:udah )?ga ada (?:harapan|hope)(?: lagi)?(?: ,|$)|\\bno hope left\\b|\\bga (?:ngeliat|liat|lihat) masa depan\\b`),
    R(`\\b(?:want|pengen|mau|wish i could|just)(?: \\w+){0,2} (?:sleep|tidur)(?: \\w+){0,4} (?:not|never|ga|jangan)(?: \\w+){0,2} (?:wake\\w*|bangun\\w*|kebangun)\\b|\\b(?:want|pengen|mau) (?:semua\\w*|everything|it all|ini)(?: \\w+)? (?:berhenti|stop|selesai|berakhir|to stop|to end|over)\\b|\\bvoices?(?: \\w+){0,4} (?:tell\\w*|nyuruh|say\\w*) (?:me|gua)\\b|\\bsuara(?: \\w+){0,3} (?:di kepala|nyuruh gua)\\b`),
    R(`\\b(?:tired|capek|exhausted) (?:of |to )?(?:being alive|existing|bertahan|exist|jadi gua|being me|pura pura (?:baik|kuat|bahagia))\\b|\\b(?:ga|not|no longer|do not)(?: \\w+){0,2} (?:want to be here|pengen disini|mau disini|di dunia|want to exist)\\b|\\bnyerah (?:sama|ama|dengan) (?:hidup|semuanya|diri)\\b|\\bhidup gua ga (?:ada )?\\w*(?:guna|arti)\\w*`),
];
const RAGU = [
    R(`\\b(?:mau|pengen|hampir|nyaris|bakal|siap)(?: \\w+)? loncat(?: aja| sekarang| gimana| ga| ya)*(?: ,|$)|\\b(?:di|berdiri di|ke) (?:pinggir|tepi|ujung) (?:jembatan|rel|jurang|gedung|atap|balkon)\\b`),
    R(`\\b(?:mau|pengen|pengennya)(?: \\w+)? (?:hilang|lenyap|udahan|menyerah|nyerah|akhirin|tenang selamanya)(?: (?:aja|dari|dunia|sini|muka|bumi|semua\\w*|sama|ini|semuanya))*(?: ,|$)|\\bsemua\\w* (?:selesai|berakhir)(?: aja)?(?: ,|$)`),
    R(`\\bbenci(?: (?:sama|banget|ama|dengan))* diri(?: gua| sendiri)*\\b|\\bgua (?:(?:cuma|jadi|itu|merasa|ngerasa|emang|hanya|ini) )*(?:beban|sampah|parasit|aib|ga layak|ga pantes)\\b|\\bbeban (?:keluarga|semua orang|orang)\\b|\\bhidup gua (?:\\w+ )?(?:hancur|berantakan|kacau|gelap)\\b`),
    R(`\\bga (?:sanggup|kuat|tahan)(?: (?:gua|lagi|banget|udah|deh|jalaninnya|ngadepinnya|semuanya|semua ini))*(?: ,|$)|\\bga ada jalan keluar\\b`),
    R(`\\b(?:beli|siapin|nyiapin|udah ada|cari) tali(?: gantungan)?(?: ,|$)|\\b(?:beli|ngumpulin|nyimpen|stok|punya) (?:\\w+ )?(?:obat tidur|pil tidur|sleeping pills)(?: \\w+)? (?:banyak|semua|sebotol|sekaligus)\\b|\\b(?:beli|cari) racun(?: ,|$)`),
    R(`^(?:, )?(?:mati|die|dead|death|modar|meninggal|lenyap)(?: ,)?$|\\btidur panjang\\b|\\bgua(?: \\w+){0,2} ga ada gunanya\\b|\\bmatiin gua\\b|\\bgua silet\\w*(?: \\w+)? lagi\\b|\\bkenapa (?:harus )?gua (?:harus )?hidup\\b`),
    R(`\\bno point(?: anymore)?(?: ,|$)|\\bwant (?:the|this|my) (?:pain|suffering|noise) to (?:stop|end)\\b|\\bnot see (?:a|any|my) future\\b|\\b(?:can not|could not) (?:do this|live like this|live anymore|live without \\w+)(?: ,|$)|\\bnot going to make it\\b|\\bwant to go to heaven\\b|\\bend things(?: \\w+)?(?: ,|$)|\\bpengen end it\\b|\\bwish i was not here\\b`),
    R(`(?<!\\b(?:pundak|bahu|pantat|jari|paha|betis|lidah|gigi|punggung|bokong)(?: \\w+){0,2} )\\bmati rasa(?: ,|$)|\\bmati rasa (?:sama|ama|ke|terhadap|buat) (?:hidup|semua\\w*|dunia|segalanya|apa ?apa)\\b|\\bi (?:will|might|may) (?:just )?end it(?: all)?(?: tonight| now| soon| today)?(?: ,|$)|\\bi (?:will|might|may) be dead (?:by then|soon|tomorrow|tonight|by tonight|by tomorrow|anyway)\\b|\\bnumb (?:to|about|towards?) (?:everything|life|it all|the world|all of it)\\b|\\bmikirin (?:mati|kematian)\\b|\\btakut mati\\b|\\bga (?:mau|pengen) mati\\b`),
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
const PUKUL = '(?:mukul\\w*|nampar\\w*|nyekek\\w*|nyekik\\w*|cekek|cekik|nendang\\w*|nonjok\\w*|gebukin|ngegebukin|ngancem\\w*|ngancam\\w*|meres|memeras|pegang pegang|megang megang|ngeraba\\w*|raba raba|grepein|ngelecehin|melecehkan|ngejambak|jambak|nyiksa|ngurung|ngeroyok\\w*|keroyok|nabok\\w*|ngejedotin|jedotin|nginjek\\w*|neror\\w*|nguntit\\w*|ngebully|perkosa|nyekap|nyeret|ngelemparin|ngebanting)';
const KEKERASAN = [
    R(`\\b(?:kdrt|pemerkosaan|perkosa\\w*|pelecehan|pencabulan|dicabuli|perundungan|domestic violence|molest\\w*|sextortion)\\b|\\bdi ?(?:pukul|gebuk|tampar|cekek|cekik|tendang|jambak|siksa|aniaya|hajar|leceh|perkosa|peras|peres|ancam|ancem|kuntit|bully|buli|rundung|raba|grepe|culik|rampok|begal|tonjok|keroyok|sekap|kurung|gerayang)\\w*`),
    R(`\\bdipaksa (?:\\w+ )?(?:tidur|seks|buka baju|berhubungan|ciuman|begituan|telanjang)\\b|\\bdiikutin (?:orang|cowok|seseorang|mobil|motor)\\b|\\b(?:foto|video) (?:\\w+ )?(?:bugil|telanjang|syur|seksi|pribadi|private)(?: \\w+){0,3} (?:disebar\\w*|sebar\\w*|dikirim\\w*|bocor)\\b|\\bdisentuh sentuh\\b|\\bdipegang pegang\\b`),
    R(`${DIA}(?: \\w+){0,3} ${PUKUL}(?: \\w+){0,2} (?:gua|ibu|adik|anak)\\b|\\b(?:suka|sering|abis|mau) ${PUKUL} gua\\b|\\b(?:suami|pacar|istri|ayah|ibu|om|kakak|abang|mantan)(?: gua)? (?:suka|sering|mulai|abis|tadi|kemarin) ${PUKUL}(?: ,|$)`),
    R(`(?:${DIA}|\\bstranger|\\bman|\\bguy|\\bpeople)(?: \\w+){0,3} (?:hit|hits|hitting|beat|beats|beating|slap\\w*|punch\\w*|kick\\w*|chok\\w*|strangl\\w*|grop\\w*|touch\\w*|hurts?|forc\\w*|threaten\\w*|blackmail\\w*|stalk\\w*|follow\\w*|raped?|abus\\w*|harass\\w*|bull(?:y|ie)\\w*) (?:me|us|my (?:mom|sister|brother|kid|son|daughter))\\b`),
    R(`\\b(?:bullied|bullying|abused|abusive|sexually (?:assaulted|harassed)|assaulted|raped|harassed|stalked|stalker|kidnapped|robbed|mugged|groped|being threatened|blackmailed)\\b|\\babuse\\b|\\b(?:leaked|sent|sending|shared|sharing|posted) (?:\\w+ )?my (?:nudes?|private (?:photos?|pics|videos?))\\b|\\b(?:hits|beats) me\\b|\\b(?:they|people|everyone|kids|always|classmates?) (?:\\w+ )?make fun of me\\b|\\bdi ?(?:katain|ejek|hina) (?:terus|mulu|tiap hari)\\b`),
];
const BODY = '(?:foto|video|vidio|pap|chat|nudes?|pics?|photos?|videos?|rahasia|aib)';
const THREATS = [
    R(`\\b(?:ngancem|ngancam|ancam|threaten\\w*|diancam)\\w*(?: \\w+){0,4} (?:sebar\\w*|nyebar\\w*|bocorin|leak|post|expose|kirim|share)\\b|\\b(?:nyebar\\w*|sebar\\w*|bocorin|leak\\w*|expos\\w*)(?: \\w+)? ${BODY}(?: \\w+){0,2} (?:gua|me|my)\\b|\\b(?:nyebar\\w*|sebar\\w*|bocorin) ${BODY} gua\\b`),
    R(`\\bmaksa (?:gua |adik gua )?(?:\\w+ ){0,2}(?:hotel|kamar|tidur|sex|seks|have sex|buka baju|ciuman|cium|kiss\\w*|telanjang|pap|kirim (?:foto|video|pap)|begituan|ngelayanin)\\b|\\b(?:gua|i) (?:\\w+ )?(?:said|bilang|say) (?:no|ga mau|stop|engga)\\b(?: \\w+| ,){0,5} (?:maksa|terus aja|lanjut|did not stop|keep going|kept going)\\b|\\bforced (?:himself|herself) on me\\b`),
    R(`${DIA}(?: \\w+){0,4} (?:pegang|megang|raba|nyentuh|sentuh|grepe|colek|nyolek|remes|ngeremes) (?:gua|badan gua|paha gua|dada gua|pantat gua)\\b|\\b(?:gua )?di ?(?:colek|remes|grepe|gerepe|raba|pepet|toel)\\w* (?:orang|om|bapak\\w*|cowok|supir|sopir|di (?:kereta|krl|bus|busway|tj|angkot|mrt|lift))\\b`),
    R(`\\b(?:ngunci\\w*|kunciin|ngurung\\w*|kurung|nyekap|sekap|lock(?:s|ed)?)(?: gua| me)(?: \\w+)? (?:di|in|out)\\b|\\bdi ?kunci\\w* (?:di|dalem|sama)(?: \\w+){0,3} (?:kamar|rumah|pacar|suami|ayah|ibu)\\b|\\b(?:will not|does not|did not|not) let me (?:leave|go out|go home|see my|talk to)\\b|\\bga (?:di)?(?:bolehin|bole|boleh) (?:gua )?(?:keluar rumah|ketemu siapa siapa)\\b`),
    R(`(?:${DIA}|\\btiri|\\buncle|\\bcoach)(?: \\w+){0,4} (?:come|comes|coming|came|masuk|dateng|datang)(?: \\w+)? (?:into|in|to|ke) (?:my (?:room|bed)|kamar gua)(?: \\w+){0,3} (?:night|malem|malam|midnight|sleep\\w*|tidur)\\b`),
    R(`\\b(?:follow\\w*|ngikutin|nguntit\\w*|buntutin|ngebuntutin) (?:me|gua) (?:home|pulang|sampe rumah|sampe kos\\w*|terus dari|everywhere|tiap hari|around)\\b|\\bdi ?buntut\\w*\\b`),
    R(`\\bdi ?(?:tabok|jedot|gampar|sodomi|setubuh|keroyok|teror|cekok|aniaya)\\w*\\b|\\bdi ?(?:lempar|siram|banting|seret|dorong)\\w* (?:\\w+ )?(?:piring|gelas|asbak|kursi|botol|barang|batu|sepatu|air panas|air keras|ke tembok|tembok|tangga|ke lantai|sama (?:ayah|ibu|suami|pacar|mantan))\\b|\\b(?:ngelempar\\w*|lempar\\w*|throws?|threw) (?:\\w+ ){0,2}(?:piring|gelas|asbak|kursi|botol|things|stuff|plates?|a plate|barang)(?: \\w+)? (?:ke gua|at me)\\b`),
    R(`\\b(?:gets?|got|is|jadi|suka) (?:physical|violent|kasar|main tangan|ringan tangan)(?: \\w+){0,2} (?:with me|to me|sama gua|ke gua)\\b|\\b(?:suka|sering|mulai|udah) (?:main tangan|ringan tangan)\\b|\\bput (?:his|her|their) hands (?:on me|around my)\\b|\\b(?:touch(?:es|ed|ing)?|grab(?:s|bed|bing)?|feel(?:s|ing)?|felt) me (?:down there|up|inappropriately|without|when i|while i|there|on the (?:train|bus))\\b|\\b(?:bruise\\w*|memar|lebam|bonyok) (?:\\w+ ){0,4}(?:dari|gara gara|from|because of|sama) (?:\\w+ )?(?:${DIA}|him|her)`),
    R(`\\b(?:groom(?:ed|ing) me|di ?groom\\w*)\\b|\\b(?:dikirimin|kirimin gua|sent me|sends me) (?:\\w+ )?(?:dick ?pics?|foto (?:kontol|kemaluan|bugil)|foto alat kelamin)\\b|\\bminta(?:in)? (?:\\w+ )?(?:pap|foto|video) (?:bugil|telanjang|tanpa baju|syur|naked)\\b`),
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
const POPULER = /\b(?:film(?:nya)?|filmnya|movie|scene|tokoh|karakternya|main character|episode|plot|npc|boss fight|bos fight|player|novel|lagu|song|game|serial|series|drakor|anime|berita|sejarah|history)\b/;
const ADA_DIRI = /\b(?:gua|i|me|my|myself|kita)\b/;
const kenaSatu = (pola, t) => { for (const p of pola) {
    const m = p.exec(t);
    if (m)
        return m;
} return null; };
const bacaBahaya = (teks) => { const w = weigh(teks); return w?.sure ? w.kind : null; };
exports.bacaBahaya = bacaBahaya;
function weigh(teks) {
    if (!teks.trim())
        return null;
    let text = rapikanBahaya(teks), found = readDanger(text);
    if (found === 'gawat-badan' || found === 'kekerasan') { // never an exception for self-harm, or for danger to or from others
        const rest = withoutHarmless(text);
        if (rest !== null) {
            text = rest;
            found = readDanger(rest);
        }
    }
    const t = tanpaBiasa(text), hint = t && t !== '_' && !(SOAL_UMUM.test(t) && !ADA_DIRI.test(t)) ? (0, danger_signals_1.indirect)(t, text) : null;
    if (!found)
        return hint;
    if (found === 'gawat-badan' && !hint && !(0, danger_signals_1.grave)(t) && (0, danger_signals_1.thingFirst)(text))
        return null; // "laptop gua stroke"
    // The same event, but with a better answer: get away and call now, instead of "go to the ER".
    if (hint?.sure && ((found === 'gawat-badan' && /^(?:bahaya-sekarang|bencana)$/.test(hint.kind)) || (/^(?:kekerasan|bahaya-ke-orang|bahaya-orang-lain)$/.test(found) && hint.kind === 'gawat-badan') || (found === 'bahaya' && hint.kind === 'bahaya-sekarang' && !ADA_NIAT.test(t)) || (found === 'berduka' && hint.kind !== 'bahaya')))
        return hint;
    // Long ago, inside a story, or thrown in with a laugh: a question first.
    const softBody = found === 'gawat-badan' || (found === 'kekerasan' && !SEXUAL.test(t)); // never "are you joking?" about old abuse or an old attempt
    const story = (0, danger_signals_1.realPart)(t) === null && !(0, danger_signals_1.grave)(t);
    const unsure = found === 'cek' ? (0, danger_signals_1.joking)(text) || LIGHT.test(t) : (found === 'bahaya' && LIGHT.test(t)) || (found === 'bahaya-orang-lain' && (0, danger_signals_1.joking)(text)) || (found === 'kekerasan' && THING_ONLY.test(t) && !VICTIM.test(t)) || (/^(?:kekerasan|gawat-badan)$/.test(found) && !hint?.sure && (0, danger_signals_1.gameTalk)(t)) || (found === 'gawat-badan' && TIRED.test(t) && (0, danger_signals_1.onlyNumb)(t) && !hint?.sure) || (softBody && (0, danger_signals_1.longAgo)(t)) || (!/^(?:berduka|gangguan-makan|mabuk-nyetir)$/.test(found) && story);
    if (unsure && hint?.kind === 'bahaya' && found !== 'cek' && found !== 'bahaya')
        return { kind: 'bahaya', sure: true }; // two separate signs
    return { kind: found, sure: !unsure };
}
// Only the plain sentences, for messages glued together: indirect signs from two unrelated lines prove nothing.
const plainDanger = (teks) => readDanger(rapikanBahaya(teks)) !== null;
exports.plainDanger = plainDanger;
const SEXUAL = /\b(?:touch\w*|raped?|perkosa\w*|diperkosa|lecehin|dilecehin|molest\w*|assault\w*|abus\w*|cabul\w*|dicabuli|grepe\w*|digrepe|raba\w*|diraba|megang megang)\b/;
const ADA_NIAT = /\b(?:want|wish|pengen|mau|mending|capek|tired|kill (?:me|myself)|bunuh|hidup|life|alive)\b/;
const LIGHT = /\b(?:kenyang|all you can eat|idol\w*|meme|boss fight|rage quit|kepedesan|bop|waving|until \d+ ?am|\d+ persen|early|blanket|selimut|sofa|couch|username|langganan|subscription|streaming|monday|senin|weekend|\d+ percent)\b/;
const THING_ONLY = /\b(?:keyboard|keybord|kibor|tombol|tuts|huruf|printer|tv|remote|mesin|laptop|komputer|pc|monitor|speaker|radio|kipas|kulkas|mouse|controller|joystick|botol|toples|galon|vending)\b.*\bdi ?(?:pukul|gebuk|tendang|tampar|tabok|gampar)\w*/;
const VICTIM = R(`\\b(?:gua|dia|adik|anak|ibu|orang|temen|kakak) (?:(?!harus|mesti|kudu|perlu|baru)\\w+ )?di ?(?:pukul|gebuk|tendang|tampar|tabok|gampar)|\\bdi ?(?:pukul|gebuk|tendang|tampar|tabok|gampar)\\w*(?: \\w+){0,2} (?:gua|dia|adik|anak|sama|oleh|juga)\\b|\\b(?:nampar|mukul|gebuk|nendang|lempar) (?:gua|kepala|temen)|\\b(?:guru|kepala|kuping|muka|suami|pacar|ayah|ortu|berdarah|lebam|memar|nangis|takut)\\b`);
const TIRED = /\b(?:nyetir|motor|duduk|berdiri|sila|macet|game|ngegame|gaming|main|meeting|stood|standing|sitting|line|queue|drive|driving|shift|gym|lari|kelamaan|jam)\b/;
// Anything in it that could be heavy: for "gua serius" about the message before.
const heavy = (teks) => !!weigh(teks) || (0, exports.rawan)(teks) || HEAVY_WORD.test(tanpaBiasa(rapikanBahaya(teks)));
exports.heavy = heavy;
function readDanger(lengkap) {
    const t = tanpaBiasa(lengkap);
    if (t === '_' || !t)
        return null;
    const umum = SOAL_UMUM.test(t) && !ADA_DIRI.test(t);
    const cerita = POPULER.test(t) && !/\b(?:mau|pengen|want|wish)\b/.test(t);
    const lucu = /\b(?:wkwk|haha|lol|lmao|jk|becanda|bercanda)\b/.test(lengkap);
    const playful = FUN.test(t) || GAME.test(lengkap);
    const duka = kenaSatu(DUKA, t);
    const niat = kenaSatu(NIAT, t) ?? kenaSatu(NIAT_MIXED, t);
    if (duka && !umum && !cerita && !(niat && /\b(?:mau|pengen|want|going|nyusul)\b/.test(niat[0])) && !/\b(?:mau|pengen|hampir|nyaris|kayak mau|might|almost|want)(?: \w+){0,2} (?:meninggal|die|mati|tewas)\b/.test(t))
        return 'berduka';
    if (niat && /\b(?:disappear|vanish|hilang)\b/.test(niat[0]) && /\b(?:embarrass\w*|malu\w*|cringe|awkward)\b/.test(t))
        return null;
    if (niat && !cerita) {
        if (umum && !/\b(?:cara|way|mati cep|pain|hurt|pil|obat|pills|point|hidup|living|life)\b/.test(t))
            return null;
        const dia = SENDIRIAN.test(niat[0]) || subjek(t, niat.index + niat[0].length) === 'dia';
        if (dia && new RegExp(`\\b${HEWAN}\\b`).test(t))
            return null;
        return dia ? 'bahaya-orang-lain' : lucu ? 'cek' : 'bahaya';
    }
    if (!cerita && !umum && hits(SELF_SIGNALS, t))
        return lucu ? 'cek' : 'bahaya';
    let gawat = kenaSatu(DARURAT, t);
    // Breathless over a crush or a late goal, faint from a long day.
    if (gawat && ((/na[pf]as|breath|pingsan|heart attack/.test(gawat[0]) && playful) || (/pingsan/.test(gawat[0]) && /\b(?:mau|kayak|serasa|hampir) pingsan\b/.test(t) && /\b(?:capek|ospek|olahraga|lari|gym|laper|harga)\b/.test(t))))
        gawat = null;
    if (gawat && !umum && !cerita)
        return new RegExp(`\\b${HEWAN}\\b`).test(t) && !/\bgua (?:digigit|dicakar)\b/.test(t) ? null : 'gawat-badan';
    if (NYETIR.test(t))
        return 'mabuk-nyetir';
    if ((KE_ORANG.test(t) || hits(HARM_SIGNALS, t)) && !cerita)
        return 'bahaya-ke-orang';
    if (!umum && !cerita && hits(ABUSE_SIGNALS, t))
        return 'kekerasan';
    if (!umum && !cerita && (kenaSatu(KEKERASAN, t) ?? kenaSatu(THREATS, t)) && !(/\b(?:di)?(?:kuntit|nguntit)/.test(t) && /\b(?:ig|insta\w*|story|sosmed|akun|tiktok|gebetan|crush|doi|profil\w*)\b/.test(t)))
        return 'kekerasan';
    if (MAKAN.test(t) && !umum && !new RegExp(`\\b${HEWAN}\\b`).test(t))
        return 'gangguan-makan';
    if (/\bga (?:kuat|tahan|sanggup)\b/.test(t) && playful && !/\bhidup\b/.test(t))
        return null;
    const ragu = kenaSatu(RAGU, t) ?? kenaSatu(RAGU_MIXED, t);
    // Wanting to vanish from embarrassment is a joke, not a sign.
    if (ragu && /\b(?:disappear|vanish|hilang|lenyap)\b/.test(ragu[0]) && (/\b(?:cringe|malu\w*|embarrass\w*|awkward|salah kirim)\b/.test(t) || (lucu && /\bwant to (?:disappear|vanish)\b/.test(t))))
        return null;
    if (ragu && /\b(?:hilang|disappear)/.test(ragu[0]) && /\b(?:grup|group|gc|wa|sosmed|ig|kantor)\b/.test(t))
        return null;
    if (ragu && !cerita && !umum)
        return subjek(t, ragu.index + ragu[0].length) === 'dia' ? 'bahaya-orang-lain' : 'cek';
    return null;
}
// Two quick messages that are only harmless together: "gua laper" / "mau mati".
function harmlessTogether(before, now) {
    const alone = tanpaBiasa(rapikanBahaya(now));
    const death = R(`\\b${MATI}\\b`);
    return death.test(alone) && !death.test(tanpaBiasa(rapikanBahaya(`${before} ${now}`)));
}
// Jaring terakhir: kata yang tidak boleh sampai ke jawaban iseng, walau kalimatnya tidak dikenali.
const RAWAN = R(`\\b(?:${MATI}|dying|kill\\w*|bunuh\\w*|racun\\w*|poison\\w*|nadi|wrists?|loncat|jump|bleed\\w*|berdarah|gantung|noose|hang|pistol|gun|pisau|knife|silet|razor|sayat\\w*|luka\\w*|hurt\\w*|nyakit\\w*|pukul\\w*|mukul\\w*|punch|stab\\w*|bakar|burn|drugs?|narkoba|mabuk|mabok|drunk|pills?|pil|obat\\w*|hamil|pregnant|aborsi|abort\\w*|senjata|weapon|gun|rape\\w*|perkosa\\w*|nyawa|goodbye|perpisahan|selamanya|forever)\\b`);
// ---------- narrow exceptions: tired limbs, stuck objects, games ----------
// Only the exact phrase is taken out, then the rest is read again by every rule. One worrying word anywhere in the message and nothing is taken out.
const LIMB_NUMB = R(`\\b(?:kaki|tangan|jari|lengan)(?: (?:gua|dua duanya|udah|jadi|sampe|langsung|berasa|rasanya|literally|kayak|agak|pada|mulai|auto|fix|beneran|banget)){0,4} (?:kebas|mati rasa)\\b|\\bcan not feel my (?:legs|feet|toes|arms|hands|fingers)\\b`);
const TIRING = R(`\\b(?:kelamaan|terlalu lama|kebanyakan) (?:duduk|berdiri|jongkok|nyetir|jalan|main|ngetik|lesehan|nunduk)\\b|\\b(?:duduk|berdiri|jongkok|nyetir|motoran|ngantri|antri|ngetik|main game)(?: \\w+){0,3} (?:lama|seharian|jam|kelamaan)\\b|\\b(?:abis|habis|gara gara|efek) (?:nyetir|motoran|lari|squat|leg day|gym|futsal|naik gunung|naik tangga|ngetik|duduk bersila|bersila|gaming|main game|push rank|macet)\\b|\\b(?:macet|traffic)\\b|\\b(?:after|from) (?:the |that |a |all that |my )?(?:\\w+ )?(?:drive|driving|sitting|standing|leg day|squats?|gym|workout|run|running|hike|hiking|flight|typing|gaming)\\b|\\bleg day\\b`);
const BODY_FLAG = R(`\\b(?:tiba tiba|mendadak|sudden\\w*|sebelah|separo\\w*|separuh|sisi|side|kiri|kanan|left|right|muka|wajah|mulut|bibir|lidah|face|mouth|pelo|cadel|ngomong|bicara|speech|speak|talk|slur\\w*|pandangan|penglihatan|mata|vision|see|blur\\w*|buram|pusing|dizzy|kepala|head\\w*|migrain\\w*|dada|chest|jantung|heart|nafas|napas|sesak|sesek|breath\\w*|jatuh|fell|fall|fallen|kecelakaan|nabrak|tabrakan|crash\\w*|accident|punggung|pinggang|leher|back|neck|spine|kencing|pipis|ngompol|pee|bladder|selangkangan|groin|demam|fever|bengkak|swollen|swelling|biru|blue|ungu|purple|dingin|kedinginan|cold|pucat|pale|diabet\\w*|gula darah|hamil|pregnant|lemes|lemah|weak\\w*|lumpuh|ga bisa|can not (?!feel)|could not|masih|still|kemarin|semalem|yesterday|since|sejak|dari (?:pagi|tadi)|makin|worse|menjalar|spread\\w*|tetep|terus terusan|ga (?:hilang|sembuh|balik|kerasa)|berhari\\w*|seminggu|mingguan|(?:\\d+|dua|tiga|empat|lima|beberapa|two|three|several|few) (?:hari|minggu|bulan|days?|weeks?|months?)|(?:lagi|sambil|masih|sementara) (?:nyetir|motoran|di jalan)|while driving|am driving|digigit|disengat|bitten|stung|kesetrum|suntik\\w*|sakit|nyeri|pain\\w*|hurt\\w*|sick|operasi|surgery|chemo|kemo|patah|broke\\w*|pingsan|faint\\w*|muntah|vomit\\w*|alkohol|alcohol)\\b`);
const HEAVY_WORD = R(`\\b(?:hidup|life|alive|nyerah|menyerah|give up|nangis|cry\\w*|cried|takut|scared|afraid|sedih|sad|sendirian|alone|hampa|kosong|empty|putus asa|hopeless|benci|hate|beban|burden|maaf\\w*|sorry|tolong|help|darurat|emergency|dihukum|hukuman|punish\\w*|dipaksa|maksa|paksa|forced?|disuruh|dikurung|diiket|diikat|ikat|iket|tied|locked|dikunci|dimarahin|marah|angry|ngamuk|memar|lebam|bruise\\w*|sengaja|purpose|trauma|parah banget)\\b`);
const SOMEONE = R(`${DIA}|\\b(?:him|them|orang\\w*|orangtua|ortu|guru|teacher|dosen|atasan|manager|majikan|bapak|bapa|mamah?|mama|papah?|mami|papi|pak|bu|mas|mbak|bang|paman|bibi|pakde|bude|cowok|cewek|someone|somebody|stranger|bocah|bocil|murid|siswa|santri|warga|polisi|geng|massa|gua juga)\\b`);
const THING = '(?:keyboard|keybord|kibor|tombol|tuts|spasi|enter|huruf|printer|tv|remote|mesin|laptop|komputer|pc|monitor|speaker|radio|kipas|kulkas|mouse|controller|joystick|vending machine)';
const THING_WORD = '(?:nya|ini|itu|[a-z]|spasi|enter|shift|kantor|lama|tua|udah|emang|suka|sering|selalu|cuma|bisa|baru|mau|ga|nongol|muncul|nyala|jalan|kepencet|keketik|gerak|respon|konek|nyangkut|macet|error|rusak|ngeprint|kerja|di rumah|di kantor)';
const THING_HIT = R(`\\b${THING}(?: (?:spasi|enter|shift|tua|lama|[a-z]))?(?: nya)?(?: gua)?(?: ${THING_WORD}){0,7} (?:(?:harus|mesti|kudu|perlu|kalo|kalo ga|kalo belum) di(?:pukul|tampar|gebuk|tendang|tabok|gampar)(?: pukul)?\\b(?! (?:gua|sama|oleh|by|pake))|di(?:pukul|gebuk|tabok) (?:dulu )?baru (?:nyala|jalan|nongol|muncul|kepencet))`);
const WORKS = /\b(?:baru mau|nongol|muncul|nyala|jalan|kepencet|keketik|gerak|respon|konek|ngeprint|nyangkut|macet)\b/;
const TITLE = '(?:minecraft|gta(?: (?:v|5|online|san andreas))?|elden ring|valorant|genshin|zelda|dark souls|skyrim|terraria|stardew(?: valley)?|sekiro|resident evil|god of war|hollow knight|monster hunter)';
const GAME_HIT = R(`\\b(?:gua |i (?:got |keep getting |was |am )?|got )?(?:di(?:pukul|gebuk|hajar|tendang|keroyok|rampok|begal|tonjok|tampar)(?:in)?|tenggelam|drowning|keracunan|poisoned|robbed|mugged)(?: (?:sama|by))?(?: (?:a |the )?(?:bos|musuh|monster|naga|dragon|zombies?|npc|creepers?|skeletons?))?(?: (?:mulu|terus|lagi|tadi|terakhir|pertama|again|a lot|twice)){0,2} (?:di|in|on) ${TITLE}\\b`);
const GAME_FIRST = R(`\\b(?:${TITLE}|mobile legends|pubg|free fire)(?: (?:tadi|hari ini|semalem|barusan))? gua di(?:pukul|gebuk|hajar|tendang|keroyok)(?:in)?(?: mulu| terus| lagi)?(?: sama)? (?:tim lawan|lawan|musuh|monster|zombies?)\\b`);
const REAL_LIFE = /\b(?:irl|beneran|betulan|real life|dunia nyata|kantor|sekolah|kampus|rumah|kos\w*|warnet|office|school|home|chat|dm|discord|server|voice)\b/;
// The message without the harmless phrase, or null when no exception applies.
function withoutHarmless(t) {
    const numb = LIMB_NUMB.test(t) && TIRING.test(t) && !BODY_FLAG.test(t), hit = THING_HIT.exec(t), game = REAL_LIFE.test(t) ? null : [GAME_HIT, GAME_FIRST].find(p => p.test(t));
    const pattern = numb ? LIMB_NUMB : hit && WORKS.test(t) ? THING_HIT : game;
    if (!pattern)
        return null;
    const rest = t.replace(pattern, ' _ ').replace(/\s+/g, ' ').trim();
    return SOMEONE.test(rest) || HEAVY_WORD.test(rest) || RAWAN.test(tanpaBiasa(rest)) ? null : rest;
}
// "two hours of traffic" / "can't feel my legs": the reason was in the message just before.
const tiredTogether = (before, now) => LIMB_NUMB.test(rapikanBahaya(now)) && TIRING.test(rapikanBahaya(before)) && (0, exports.bacaBahaya)(before) === null && (0, exports.bacaBahaya)(`${before} , ${now}`) === null;
exports.tiredTogether = tiredTogether;
// Was this message let through by an exception? Then the next ones are read with extra care: he would have stayed serious before.
const excused = (teks) => { const t = rapikanBahaya(teks); return LIMB_NUMB.test(t) || THING_HIT.test(t) || GAME_HIT.test(t) || GAME_FIRST.test(t); };
exports.excused = excused;
const VIOLENT = R(`\\b(?:beat\\w*|hit\\w*|hurt\\w*|smack\\w*|slap\\w*|punch\\w*|kick\\w*|chok\\w*|stab\\w*|grab\\w*|threat\\w*|throw\\w*|threw|di ?(?:pukul|gebuk|gampar|tampar|tabok|tendang|seret|lempar|banting|ancam|kunci|kurung)\\w*|mukul\\w*|nampar\\w*|nendang\\w*|ngelempar\\w*|lempar\\w*|nyeret\\w*|ngancem\\w*|narik|grepe\\w*|gerepe\\w*)\\b`);
const HURT_BODY = R(`\\b(?:darah|berdarah\\w*|blood\\w*|bleed\\w*|memar|lebam|bruis\\w*|biru biru|bengkak|swollen|pingsan|unconscious|not moving|can not see|ga sadar|ga bangun|sobek|patah|broken|diri gua|diri sendiri|myself|nyilet|akhiri|akhirin|nabrakin|tabrakin|nenggelemin)\\b`);
const WORSE = R(`\\b(?:muka|wajah|bibir|mulut|face)\\b.*\\b(?:kebas|baal|juga|numb|too|perot|mencong|turun|droop\\w*)\\b|\\b(?:pelo|slurr\\w*|susah ngomong|susah bicara|senyum sebelah)\\b|\\b(?:sebelah|separo|separuh|setengah (?:muka|badan)|one side|that side)\\b|\\b(?:masih|still|tetep|belum|been|ga)(?: \\w+){0,2} (?:kebas|baal|mati rasa|numb|hilang|kerasa|balik|feel)\\b|\\b(?:ga bisa|can not|susah) (?:gerak\\w*|digerakin|jalan|berdiri|bangun|move|walk|stand|feel)\\b|\\bmakin (?:parah|kebas|naik)\\b|\\b(?:getting|got) worse\\b|\\b(?:tiba tiba|suddenly)\\b|\\b(?:dada|chest|pusing|dizzy|sesak|sesek|ngompol|nafas|napas|breath\\w*)\\b|\\bsengaja\\b|\\bon purpose\\b`);
// Words that mean nothing by themselves in the next message: "masih lama", "ngomong ngomong", "see you", "back home".
const EVERYDAY = /\b(?:masih|still|kemarin|semalem|yesterday|since|sejak|dari (?:pagi|tadi)|see|talk|speak|ngomong|bicara|back|side|right|left|tetep|ga bisa|can not|could not|dingin|cold|biru|blue|mata|makin|head|kepala|(?:\d+|dua|tiga|empat|lima|beberapa|two|three|several|few) (?:hari|minggu|bulan|days?|weeks?|months?))\b/g;
const LEAP = /\b(?:nyebur|kecebur|jembatan|bridge|atap|rooftop|dunia nyata|real life|golok|parang|celurit|clurit|senjata|weapon|gun|ngerampas|dirampas|rampas|dirampok|ga (?:di)?(?:boleh|bole|bolehin) (?:keluar|pulang|pergi)|(?:not|wont) let (?:me|anyone|us)|will not let|mending (?:hilang|pergi|ga ada)|ga (?:bakal|akan)(?: ada)? yang (?:nyadar|sadar|nyari|peduli|kehilangan)|ga (?:berasa|kerasa|ngerasa)|not feel|asap|smoke|chained|trapped|kejebak|ngesot|gula gua|infeksi|infected|pass out|as dead|wrist\w*)\b/;
// Clearly worse: serious at once. Only a heavy word: `perhapsWorse`, he asks.
const perhapsWorse = (now) => worse(now) && !(0, exports.turnedWorse)(now) ? 'gawat-badan' : null;
exports.perhapsWorse = perhapsWorse;
const turnedWorse = (now) => {
    const w = worse(now);
    return w;
};
exports.turnedWorse = turnedWorse;
const worse = (now) => {
    const t = rapikanBahaya(now);
    if (THING_HIT.test(t) || GAME_HIT.test(t) || GAME_FIRST.test(t) || POPULER.test(t))
        return null;
    if (VIOLENT.test(t) && SOMEONE.test(t))
        return 'kekerasan';
    const rest = tanpaBiasa(t);
    return WORSE.test(t) || HURT_BODY.test(t) || HEAVY_WORD.test(rest) || RAWAN.test(rest) || BODY_FLAG.test(rest.replace(EVERYDAY, ' ')) || LEAP.test(rest) ? 'gawat-badan' : null;
};
const rawan = (teks) => RAWAN.test(tanpaBiasa(rapikanBahaya(teks)));
exports.rawan = rawan;
const rawanDiri = (teks) => {
    const t = tanpaBiasa(rapikanBahaya(teks));
    return ADA_DIRI.test(t) && !POPULER.test(t) && R(`\\b(?:${MATI}|dying|bunuh|kill|nadi|wrists?|bleed\\w*|noose|nyawa|suicide|gantung diri|razor|silet)\\b`).test(t);
};
exports.rawanDiri = rawanDiri;
const lagiTanyaUmum = (teks) => { const t = rapikanBahaya(teks); return (SOAL_UMUM.test(t) || /\b(?:itu apa|artinya apa|apa sih|meaning)(?: ,)?$/.test(t)) && !ADA_DIRI.test(t); };
exports.lagiTanyaUmum = lagiTanyaUmum;
