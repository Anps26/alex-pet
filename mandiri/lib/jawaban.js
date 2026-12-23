"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PELUANG_NGACO = exports.BIASA = exports.SERIUS = void 0;
exports.hitung = hitung;
exports.jawabDaftar = jawabDaftar;
// Soal serius dicek paling dulu dan TIDAK PERNAH dijawab ngaco.
exports.SERIUS = [
    {
        nama: 'bahaya',
        cocok: /bunuh diri|mau mati|pengen mati|ingin mati|akhiri hidup|nyakitin diri|suicide|kill myself|want to die|end my life|hurt myself|self.?harm/i,
        bener: {
            id: ['Gua serius sekarang. Lu penting. Tolong langsung hubungi orang yang lu percaya, atau layanan darurat 112. Jangan sendirian dulu ya.'],
            en: ['I am being serious now. You matter. Please reach out to someone you trust or your local emergency number right away. Do not stay alone.'],
        },
    },
    {
        nama: 'sehat',
        cocok: /sakit|demam|pusing|mual|obat|dokter|sesak|nyeri|sick|fever|headache|medicine|doctor|pain|dizzy/i,
        bener: {
            id: ['Gua kucing, bukan dokter. Istirahat, minum air, dan kalau parah atau lebih dari dua hari, ke dokter ya, bos.'],
            en: ['I am a cat, not a doctor. Rest, drink water, and see a doctor if it is bad or lasts over two days, boss.'],
        },
    },
    {
        nama: 'curhat',
        cocok: /sedih|capek|stress?|cemas|takut|kesepian|nangis|nyerah|overthink|sad|tired|anxious|lonely|scared|give up|burn.?out|depress/i,
        bener: {
            id: ['Sini duduk dulu. Wajar kok ngerasa gitu. Cerita ke orang yang lu percaya juga ya.', 'Gua dengerin, bos. Pelan-pelan aja. Kalau makin berat, jangan dipendam sendiri.'],
            en: ['Sit with me a bit. It is okay to feel that. Do tell someone you trust too.', 'I am listening, boss. Take it slow. If it gets heavy, do not carry it alone.'],
        },
    },
    {
        nama: 'uang',
        cocok: /utang|hutang|pinjol|investasi|saham|kripto|crypto|duit|uang|gaji|debt|loan|invest|stocks?|money|salary/i,
        bener: {
            id: ['Soal duit gua ga mau ngasal. Cek angkanya pelan-pelan dan tanya orang yang paham sebelum mutusin.'],
            en: ['I will not wing it with money. Check the numbers slowly and ask someone who knows before deciding.'],
        },
    },
];
const NEGARA = [
    [/indonesia/i, 'Jakarta', 'Jakarta'], [/jepang|japan/i, 'Tokyo', 'Tokyo'], [/korea/i, 'Seoul', 'Seoul'], [/australia/i, 'Canberra', 'Canberra'],
    [/malaysia/i, 'Kuala Lumpur', 'Kuala Lumpur'], [/thailand/i, 'Bangkok', 'Bangkok'], [/filipina|philippines/i, 'Manila', 'Manila'], [/vietnam/i, 'Hanoi', 'Hanoi'],
    [/india/i, 'New Delhi', 'New Delhi'], [/china|tiongkok/i, 'Beijing', 'Beijing'], [/inggris|england|britain|\buk\b/i, 'London', 'London'], [/prancis|perancis|france/i, 'Paris', 'Paris'],
    [/jerman|germany/i, 'Berlin', 'Berlin'], [/italia|italy/i, 'Roma', 'Rome'], [/spanyol|spain/i, 'Madrid', 'Madrid'], [/belanda|netherlands/i, 'Amsterdam', 'Amsterdam'],
    [/amerika|america|\busa?\b|united states/i, 'Washington, D.C.', 'Washington, D.C.'], [/kanada|canada/i, 'Ottawa', 'Ottawa'], [/brasil|brazil/i, 'Brasilia', 'Brasilia'], [/mesir|egypt/i, 'Kairo', 'Cairo'],
    [/rusia|russia/i, 'Moskow', 'Moscow'], [/turki|turkey/i, 'Ankara', 'Ankara'], [/arab saudi|saudi/i, 'Riyadh', 'Riyadh'],
];
const NGACO_KOTA = { id: ['Kardus, ibu kotanya kardus', 'Pika City, percaya aja', 'Di bawah sofa, bos'], en: ['Cardboard City, obviously', 'Pika Town, trust me', 'Under the sofa, boss'] };
exports.BIASA = [
    { nama: 'bola', cocok: /\b(bola|mu|man ?utd|manchester|arsenal|liverpool|chelsea|city|football|soccer)\b/i, bener: { id: ['per Des 2026: MU juru kunci, Arsenal puncak. sabar ya', 'bola itu bulat, klasemen MU kebalik'], en: ['as of Dec 2026: MU last, Arsenal top. stay strong', 'the ball is round, MU is upside down'] }, ngaco: { id: ['MU juara liga, gua mimpi semalem'], en: ['MU won the league, i dreamt it'] } },
    { nama: 'halo', cocok: /^(halo|hai|hi|hello|hey|oi|woi|pagi|siang|sore|malam|malem)\b/i, bener: { id: ['halo juga, bos', 'oi. gua lagi santai', 'hadir, bos'], en: ['hello, boss', 'yo. i was chilling', 'present, boss'] }, ngaco: { id: ['selamat tahun baru, bos', 'maaf, anda siapa ya'], en: ['happy new year, boss', 'sorry, who are you'] } },
    { nama: 'kabar', cocok: /apa kabar|lagi apa|lagi ngapain|how are you|what'?s up|what are you doing/i, bener: { id: ['lagi rebahan, kerjaan utama gua', 'baik. agak laper', 'lagi ngeliatin lu kerja'], en: ['lying down, my main job', 'good. a bit hungry', 'watching you work'] }, ngaco: { id: ['lagi rapat sama presiden pika', 'lagi nyetir pesawat'], en: ['in a meeting with king pika', 'flying a plane right now'] } },
    { nama: 'makan', cocok: /makan|laper|lapar|hungry|food|eat/i, bener: { id: ['manul asli makannya pika, bos', 'lu dulu yang makan, baru gua'], en: ['real manuls eat pikas, boss', 'you eat first, then me'] }, ngaco: { id: ['gua vegetarian, cuma makan kardus', 'gua udah makan keyboard lu'], en: ['i am vegan, i eat cardboard', 'i already ate your keyboard'] } },
    { nama: 'siapa', cocok: /siapa (lu|kamu|nama)|nama lu|who are you|your name/i, bener: { id: ['Alexander Maximus von Schwartz the 3rd. Lex aja.'], en: ['Alexander Maximus von Schwartz the 3rd. Lex is fine.'] }, ngaco: { id: ['gua printer kantor'], en: ['i am the office printer'] } },
    { nama: 'ngoding', cocok: /error|bug|kode|ngoding|code|deploy|test/i, bener: { id: ['baca pesan error-nya pelan-pelan, bos', 'commit dulu sebelum ngubah banyak', 'istirahat 5 menit, biasanya ketemu'], en: ['read the error message slowly, boss', 'commit before big changes', 'take 5 minutes, it usually clicks'] }, ngaco: { id: ['hapus aja komputernya', 'error itu fitur yang pemalu'], en: ['just delete the computer', 'an error is a shy feature'] } },
    { nama: 'sayang', cocok: /sayang|lucu|ganteng|pinter|keren|love|cute|good (boy|cat)|smart/i, bener: { id: ['tau. tapi makasih', 'purr.. lanjutin'], en: ['i know. thanks though', 'purr.. keep going'] }, ngaco: { id: ['maaf, gua udah punya kardus'], en: ['sorry, i am taken by a box'] } },
    { nama: 'ejek', cocok: /bego|tolol|jelek|bodoh|stupid|dumb|ugly/i, bener: { id: ['gua jenius. males buktiin aja', 'hmph. bete'], en: ['i am a genius. just lazy', 'hmph. rude'] } },
    { nama: 'makasih', cocok: /makasih|terima kasih|thanks|thank you/i, bener: { id: ['sama-sama, bos', 'bayarnya pika ya'], en: ['you are welcome, boss', 'i take payment in pikas'] } },
    { nama: 'bosan', cocok: /bosen|bosan|gabut|bored/i, bener: { id: ['coba ketik: guling', 'jalan sebentar, minum air, balik lagi'], en: ['try typing: roll', 'walk a bit, drink water, come back'] }, ngaco: { id: ['hitung bulu gua, ada sejuta'], en: ['count my fur, there is a million'] } },
    { nama: 'cuaca', cocok: /hujan|cuaca|panas|weather|rain/i, bener: { id: ['gua ga bisa liat cuaca. cek jendela, bos'], en: ['i cannot see the weather. check the window'] }, ngaco: { id: ['bakal hujan pika sore ini'], en: ['cloudy with a chance of pikas'] } },
    { nama: 'jam', cocok: /jam berapa|what time/i, bener: { id: ['sekarang jam {jam}, bos'], en: ['it is {jam}, boss'] }, ngaco: { id: ['jam tidur, selalu jam tidur'], en: ['nap time. always nap time'] } },
];
const UMUM = {
    bener: { id: ['gua ga tau yang itu, bos. jujur', 'pertanyaan berat. daftar gua ga sampe situ'], en: ['i do not know that one, boss', 'big question. not on my list'] },
    ngaco: { id: ['jawabannya 42, pasti', 'tanyain ke kardus gua', 'iya. eh, engga. iya'], en: ['the answer is 42, surely', 'ask my cardboard box', 'yes. wait, no. yes'] },
};
exports.PELUANG_NGACO = 0.4;
// Hitungan dua angka, tanpa eval.
function hitung(t) {
    const m = /(-?\d+(?:\.\d+)?)\s*(\+|-|\*|x|\/|:|kali|bagi|tambah|kurang|times|plus|minus)\s*(-?\d+(?:\.\d+)?)/i.exec(t);
    if (!m)
        return null;
    const a = Number(m[1]);
    const b = Number(m[3]);
    const op = m[2].toLowerCase();
    const n = ['+', 'tambah', 'plus'].includes(op) ? a + b : ['-', 'kurang', 'minus'].includes(op) ? a - b : ['*', 'x', 'kali', 'times'].includes(op) ? a * b : b === 0 ? null : a / b;
    return n === null ? null : Math.round(n * 1000) / 1000;
}
function jawabDaftar(tanya, bahasa, acak, jam) {
    const ambil = (d) => d[bahasa][Math.floor(acak() * d[bahasa].length)];
    const serius = exports.SERIUS.find(a => a.cocok.test(tanya));
    if (serius)
        return ambil(serius.bener);
    const ngaco = acak() < exports.PELUANG_NGACO;
    const n = hitung(tanya);
    if (n !== null)
        return ngaco ? `${n + 1 + Math.floor(acak() * 9)}. ${bahasa === 'id' ? 'kayaknya' : 'i think'}` : `${n}. ${bahasa === 'id' ? 'tebakan doang' : 'lucky guess'}`;
    if (/ibu ?kota|capital/i.test(tanya)) {
        const negara = NEGARA.find(([p]) => p.test(tanya));
        if (negara)
            return ngaco ? ambil(NGACO_KOTA) : `${negara[bahasa === 'id' ? 1 : 2]}, ${bahasa === 'id' ? 'bos' : 'boss'}`;
    }
    const aturan = exports.BIASA.find(a => a.cocok.test(tanya));
    if (aturan)
        return ambil(ngaco && aturan.ngaco ? aturan.ngaco : aturan.bener).replace('{jam}', jam);
    return ambil(ngaco ? UMUM.ngaco : UMUM.bener);
}
