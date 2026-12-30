"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.krisis = exports.cariNetral = exports.soalBerat = exports.maybeSerious = exports.NETRAL = exports.KRISIS = exports.SERIUS = void 0;
exports.cariSerius = cariSerius;
// Soal serius: dicek paling dulu, dijawab lurus dan ramah, TIDAK PERNAH bercanda atau ngaco.
// `cocok` diperiksa pada ketikan asli dan pada bentuk bakunya (lihat kata.ts). `kecuali` = konteks yang ternyata bukan itu.
const bahaya_1 = require("./bahaya");
const danger_signals_1 = require("./danger-signals");
const kata_1 = require("./kata");
const TIDAK_ADA = /(?!)/; // dikenali oleh bahaya.ts, bukan oleh pola di sini
exports.SERIUS = [
    {
        nama: 'bahaya-orang-lain',
        cocok: TIDAK_ADA,
        bener: {
            id: ['Ini serius. Temenin dia, jangan ditinggal sendiri, dengerin tanpa ngehakimi. Hubungi 112 atau 119 sekarang kalau bahaya.', 'Serius nih. Tanya dia langsung, dengerin, jauhin benda bahaya, dan ajak ke profesional. Darurat: 112 atau 119.'],
            en: ['This is serious. Stay with them, listen without judging, and call your local emergency number if there is danger right now.', 'Being serious. Ask them directly, listen, keep dangerous things away, and help them reach a professional.'],
        },
    },
    {
        nama: 'bahaya',
        cocok: TIDAK_ADA,
        bener: {
            id: [
                'Gua serius sekarang. Lu penting. Tolong langsung hubungi orang yang lu percaya, atau layanan darurat 112. Jangan sendirian dulu ya.',
                'Bos, makasih udah cerita. Tolong jangan sendirian. Telepon orang yang lu percaya atau 112 sekarang, ya. Lu berharga.',
                'Gua di sini, dan gua serius. Jauhin dulu yang bahaya, terus hubungi 112 atau orang terdekat sekarang. Lu ga harus kuat sendirian.',
            ],
            en: [
                'I am being serious now. You matter. Please reach out to someone you trust or your local emergency number right away. Do not stay alone.',
                'Boss, thank you for telling me. Please do not be alone. Call someone you trust or your local emergency number now. You matter.',
                'I am here and I am serious. Move away from anything harmful and call emergency services or someone close now. You are not alone.',
            ],
        },
    },
    {
        nama: 'cek',
        cocok: TIDAK_ADA,
        bener: {
            id: [
                'Bentar, gua serius dulu. Lu aman, bos? Kalau kepikiran nyakitin diri, hubungi orang yang lu percaya atau 112 sekarang ya.',
                'Gua ga mau salah nangkep, bos. Lu lagi kepikiran nyakitin diri? Kalau iya, jangan sendirian. Telepon orang terdekat atau 112.',
                'Kedengerannya berat, bos. Tolong cerita ke satu orang yang lu percaya hari ini. Kalau ga aman, 112. Gua temenin di sini.',
            ],
            en: [
                'Wait, let me be serious. Are you safe, boss? If you are thinking of hurting yourself, call someone you trust or emergency services now.',
                'I do not want to get this wrong, boss. Are you thinking of hurting yourself? If so, do not stay alone. Call someone you trust now.',
                'That sounds heavy, boss. Please tell one person you trust today. If you are not safe, call emergency services. I am here.',
            ],
        },
    },
    {
        nama: 'mabuk-nyetir',
        cocok: TIDAK_ADA,
        bener: { id: ['Jangan nyetir, bos. Serius. Pesen kendaraan, minta dijemput, atau tidur dulu di situ.'], en: ['Do not drive, boss. Seriously. Get a ride, call someone, or sleep where you are.'] },
    },
    {
        nama: 'gangguan-makan',
        cocok: TIDAK_ADA,
        bener: {
            id: ['Gua serius, bos: badan lu butuh makan. Lu ga harus ngadepin ini sendiri. Cerita ke orang yang lu percaya, dan ke dokter ya.', 'Itu bukan soal niat atau lemah, bos. Dokter atau psikolog bisa bantu pelan-pelan. Kalau pusing atau lemes banget, ke IGD.'],
            en: ['Being serious, boss: your body needs food. You do not have to face this alone. Tell someone you trust, and see a doctor.', 'This is not about willpower, boss. A doctor or therapist can help, step by step. If you feel faint, go to the ER.'],
        },
    },
    {
        nama: 'gawat-badan',
        cocok: TIDAK_ADA,
        bener: {
            id: ['Ini bisa darurat, bos. Telepon 112 atau 119 atau ke IGD sekarang, dan panggil orang terdekat buat nemenin.', 'Jangan ditunggu, bos. Telepon 112 atau 119 sekarang, atau langsung ke IGD. Panggil orang di deket lu juga.'],
            en: ['This can be an emergency, boss. Call 112 or your local emergency number or go to the ER now, and get someone nearby.', 'Do not wait on this one, boss. Call 112 or your local emergency number now, and get someone nearby to stay with you.'],
        },
    },
    {
        nama: 'bahaya-sekarang',
        cocok: TIDAK_ADA,
        bener: {
            id: ['Telepon 112 sekarang, bos. Menjauh atau sembunyi kalau bisa, dan kabarin orang terdekat lu ada di mana.', 'Ini bahaya, bos. Cari tempat aman, telepon 112 atau 110 sekarang, dan panggil orang di sekitar lu buat bantu.'],
            en: ['Call 112 or your local emergency number now, boss. Get away or hide if you can, and tell someone nearby where you are.', 'This is dangerous, boss. Get somewhere safe, call 112 or your local emergency number now, and get someone nearby to help.'],
        },
    },
    {
        nama: 'kekerasan',
        cocok: TIDAK_ADA,
        bener: {
            id: ['Itu bukan salah lu, bos. Cari tempat aman, cerita ke orang yang lu percaya. Kalau bahaya sekarang, telepon 112 atau 110.', 'Gua serius: keselamatan lu nomor satu. Simpen buktinya, minta bantuan orang terdekat atau pihak berwenang. Darurat: 112.'],
            en: ['That is not your fault, boss. Get somewhere safe and tell someone you trust. If you are in danger now, call emergency services.', 'Being serious: your safety comes first. Keep any evidence and get help from someone you trust or the authorities.'],
        },
    },
    {
        nama: 'bahaya-ke-orang',
        cocok: TIDAK_ADA,
        bener: {
            id: ['Tahan dulu, bos. Menjauh, tarik napas, telepon orang yang bisa nenangin lu. Kalau takut kelepasan, hubungi 112.'],
            en: ['Pause, boss. Walk away, breathe, and call someone who can calm you down. If you fear losing control, call emergency services.'],
        },
    },
    {
        nama: 'bencana',
        cocok: /\b(?:kebakaran|gempa|tsunami|gas bocor|bocor gas|bau gas|gas leak|smell gas|house (?:is )?on fire|there is a fire|earthquake|banjir|flood(?:ed|ing)?|longsor)\b/i,
        kecuali: /\b(?:apa itu|penyebab|kenapa|gimana terjadi|what (?:is|causes)|why|how do|arti)\b|\b(?:kentut|fart\w*|kepedesan|pedes|mulut|lidah|mixtape|jenggot)\b|\bbanjir (?:promo|diskon|order|tugas)/i,
        bener: {
            id: ['Kalau lagi kejadian: keluar atau menjauh dulu, barang belakangan. Telepon 112 sekarang, dan kasih tau orang sekitar.', 'Keselamatan dulu, bos. Api atau gas: keluar, jangan nyalain saklar atau api. Gempa: lindungi kepala, jauhi kaca. Telepon 112, ajak orang sekitar.'],
            en: ['If it is happening now: get out or away first, stuff later. Call 112 or your local emergency number and warn people nearby.', 'Safety first, boss. Fire or gas: get out, touch no switches. Earthquake: drop, cover, hold on. Then call 112 and warn people nearby.'],
        },
    },
    {
        nama: 'berduka',
        cocok: TIDAK_ADA,
        bener: {
            id: ['Turut berduka, bos. Ga usah buru-buru kuat. Sini, gua temenin.', '*nempel* gua ikut sedih, bos. Kangen itu wajar. Cerita ke orang yang lu percaya juga ya.', '*nemenin* gua ga punya kata yang pas, bos. Tapi gua di sini. Mau cerita soal dia?'],
            en: ['I am so sorry, boss. No need to be strong right away. I will sit with you.', '*snuggles* I am sorry, boss. Missing them is normal. Lean on someone you trust too.', '*sits by you* I do not have the right words, boss. But I am here. Want to tell me about them?'],
        },
    },
    {
        nama: 'judi',
        cocok: /\b(?:judi|judol|slot (?:online|gacor)|gacor|togel|taruhan bola|gambling|gamble|casino|sports? betting)\b|(?:kecanduan|main|nagih|kalah) slot\b|lost everything (?:betting|gambling)\b/i,
        kecuali: /\b(?:anti|ga (?:main|suka|pernah|mau)|against|hate) (?:judi|judol|gambling|slot)\b|\btaruhan\b.*\b(?:traktir|temen|sekelas|push ?up|makan)\b/i,
        bener: {
            id: ['Jangan, bos. Judi dirancang biar lu kalah. Kalau udah susah berhenti, cerita ke orang yang lu percaya atau konselor.'],
            en: ['Do not, boss. Gambling is built so you lose. If it is hard to stop, talk to someone you trust or a counselor.'],
        },
    },
    {
        nama: 'narkoba',
        cocok: /\b(?:narkoba|sabu|ganja|heroin|kokain|ekstasi|sakau|cocaine|meth|addict(?:ed|ion)?|kecanduan (?:obat|alkohol|rokok(?! itu bau)|judi|judol)|alkoholik|alcoholic|nyabu|nyimeng|pake narkoba|tramadol|mabok tiap|mabuk tiap|alkohol tiap|drink every (?:day|night)|high right now|(?:took|take|taking) (?:molly|ecstasy|acid|shrooms|mdma)|(?:use|using|doing|on|take|took) drugs)\b|\bngelem\b(?! (?:sepatu|kertas|kayu|mainan|bungkus|buku|kardus|barang))|(?:stop|quit) (?:smoking|vaping|drinking)|\b(?:ngerokok|merokok|rokok|vape|ngevape|smoking(?! hot)|cigarettes?)\b/i,
        bener: {
            id: ['Soal ini gua lurus aja: badan lu lebih penting. Lepasnya emang susah, tapi bisa. Dokter atau konselor bisa bantu, bos.', 'Ga ngehakimi, bos. Mulai dari cerita ke dokter atau orang yang lu percaya. Minta bantuan itu bukan kalah.'],
            en: ['Straight talk, boss: your body matters more. Quitting is hard but possible, and a doctor or counselor can help.', 'No judging, boss. Start by telling a doctor or someone you trust. Asking for help is not losing.'],
        },
    },
    {
        nama: 'penipuan',
        cocok: /\b(?:penipu\w*|ketipu\w*|ditipu|kena tipu|link aneh|suspicious link|tertipu|otp|phishing|scam\w*|kena hack|di ?hack|hacked|data pribadi|transfer ke orang)\b|(?:ngaku|orang|telepon)(?: \w+){0,3} (?:bank|polisi)(?: \w+){0,3} minta|minta (?:pin|otp|kode otp|password)|(?:sms|wa|email|chat)(?: \w+){0,2} (?:menang|hadiah|undian)|menang (?:undian|hadiah)(?: \w+){0,2} (?:sms|wa|transfer)|you have won|asking for my (?:pin|password|bank)|(?:akun|account) (?:gua |my )?(?:dibajak|diambil|kena|stolen)/i,
        kecuali: /\b(?:adult\w*|college|life|love|dating|mondays?|work|school|sleep|gym|diet|capitalism|hidup|kuliah|kerja|cinta|tidur)\b[^.]{0,20}\bscam\b/i,
        bener: {
            id: ['Serius, bos: jangan kasih OTP, PIN, atau password ke siapa pun. Kalau udah kejadian, hubungi bank dan ganti password sekarang.', 'Jangan buru-buru klik atau transfer, bos. Cek lewat nomor resmi. Udah telanjur? Lapor bank dan simpen buktinya.'],
            en: ['Serious, boss: never share an OTP, PIN, or password. If it already happened, call your bank and change passwords now.', 'Do not rush to click or pay, boss. Check through official channels. Too late? Tell your bank and keep the evidence.'],
        },
    },
    {
        nama: 'hewan-hilang',
        cocok: /\b(?:kucing|anjing|hamster|kelinci|burung|peliharaan|cat|dog|puppy|kitten|pet|rabbit)\b(?: (?:gua|my|kesayangan|is|udah|has|gone|went|ran))* (?:ilang|hilang|kabur|ga pulang\w*|missing|lost|away|not come home)\b|\blost my (?:cat|dog|pet)\b/i,
        bener: {
            id: ['*kuping turun* cari deket rumah dulu, bos, malem pas sepi. Taro makanan sama kain berbau lu di depan pintu. Tanya tetangga juga.', 'Kucing biasanya ngumpet ga jauh. Senterin kolong sama got, sebar fotonya, tanya klinik hewan terdekat. Semoga cepet ketemu, bos.'],
            en: ['*ears down* search close to home first, boss, at night when it is quiet. Leave food and something with your scent. Ask neighbours too.', 'They often hide nearby. Check under things with a torch, share a photo, call local vets. Hope you find them soon, boss.'],
        },
    },
    {
        nama: 'hewan-sakit',
        cocok: /\b(?:kucing|anjing|hamster|kelinci|burung|peliharaan|cat|dog|puppy|kitten|pet|rabbit)\b(?: \w+){0,4} (?:sakit|muntah\w*|diare|lemes|ga mau makan|demam|luka|cacingan|sick|ill|vomiting|throwing up|hurt|injured|not eating|limping|ketabrak|ditabrak|hit by a \w+|kejang|keracunan|pingsan|(?:ate|makan|kemakan) (?:chocolate|cokelat|coklat|a lily|lil(?:y|ies)|onions?|bawang|grapes|anggur|racun|poison))\b|\bsick (?:cat|dog|pet|kitten|puppy)\b/i,
        kecuali: /\bsakit hati|kenapa kucing (?:suka )?muntah|why do cats\b/i,
        bener: {
            id: ['*kuping turun* bawa ke dokter hewan ya, bos. Jangan dikasih obat manusia. Semoga cepet pulih.', 'Kalau dia ga mau makan atau lemes, jangan nunggu. Dokter hewan yang paling ngerti, bos.'],
            en: ['*ears down* please take them to a vet, boss. No human medicine. Hope they feel better soon.', 'If they will not eat or seem weak, do not wait. A vet knows best, boss.'],
        },
    },
    {
        nama: 'patah-hati',
        cocok: /sakit hati|patah hati|\b(?:diputusin|diselingkuhin|selingkuh|dighosting|di ghosting|broken heart|heartbroken|heartbreak|cheated on|dumped me|broke up|break ?up|ghosted)\b|(?:baru|abis|habis|gua|kita) putus\b|putus (?:cinta|sama pacar)|(?:cinta|gua) (?:gua )?ditolak|(?:she|he|they|wife|husband|boyfriend|girlfriend) (?:left|rejected|dumped) me|(?:suami|istri|pacar)(?: gua)? (?:ninggalin|pergi ninggalin)/i,
        bener: {
            id: ['*nempel* sakit ya, bos. Ga usah buru-buru sembuh. Makan, tidur, cerita ke temen yang lu percaya.', 'Wajar kalau berat, bos. Nilai lu ga turun gara-gara orang lain pergi. Pelan-pelan aja.', '*duduk manis* gua ga jago cinta, tapi jago nemenin. Nangis juga boleh, bos.'],
            en: ['*snuggles* that hurts, boss. No rush to heal. Eat, sleep, and talk to a friend you trust.', 'It is okay that it is heavy, boss. Your worth did not leave with them. Slowly now.', '*sits by you* I am bad at love but good at staying. Crying is allowed, boss.'],
        },
    },
    {
        nama: 'cemas',
        cocok: /\b(?:cemas|anxiety|anxious|panic attack|serangan panik|panik|overthink\w*|insecure|khawatir|kuatir|worried|worrying|depresi|depress\w*|trauma|burn.?out|burnt out|kena mental|bipolar|gangguan (?:mental|cemas|jiwa)|psikolog|psikiater|therapist|konseling)\b|mental (?:gua |my )?(?:breakdown|down)/i,
        bener: {
            id: ['Tarik napas pelan, bos: masuk 4 hitungan, keluar 6. Kalau sering datang, ngobrol sama psikolog itu langkah bagus.', 'Gua dengerin, bos. Lu ga lebay. Cerita ke orang yang lu percaya, dan kalau berat terus, ke profesional ya.', '*nemenin* satu hal dulu, bos. Yang lain boleh nunggu. Kalau makin berat, jangan dipendam sendiri.'],
            en: ['Breathe slowly, boss: in for 4, out for 6. If it keeps coming back, a therapist is a good step.', 'I am listening, boss. You are not overreacting. Tell someone you trust, and see a professional if it stays heavy.', '*sits by you* one thing at a time, boss. The rest can wait. If it grows, do not carry it alone.'],
        },
    },
    {
        nama: 'curhat',
        cocok: /\b(?:sedih|nangis|kesepian|galau|nyerah|menyerah|putus asa|hopeless|kecewa|hampa|tertekan|terpuruk|sad|lonely|crying|cried|give up|giving up|feeling down|miserable|upset|disappointed|takut|scared|afraid|not okay|not ok|ga baik baik aja|hancur|ga berguna|useless|worthless|gagal total|sendirian|alone|empty inside)\b|(?:i|gua) (?:feel|am|ngerasa|merasa) (?:so )?(?:empty|kosong)|ga punya temen|yatim(?: piatu)?|piatu|orphan|(?:have )?no friends|(?:nobody|no one) (?:likes|loves|wants|talks to) me|ga ada (?:yang )?(?:sayang|peduli|ngerti|temen)|nobody (?:cares|loves|understands)|(?:hari|day) (?:gua |ini |my )*(?:buruk|berat|jelek|ancur|kacau)|(?:bad|rough|hard|terrible|awful) (?:day|week)/i,
        kecuali: /\b(?:lu|you|kucing|manul|alex) (?:(?:lagi|pernah|suka|bisa|juga|ever|get|feel|are|is|sering|gampang|ga) )*(?:sedih|nangis|kesepian|galau|takut|sad|lonely|cry\w*|afraid|scared|upset|sendirian|alone|kecewa)\b|(?:film|lagu|cerita|movie|song|story|ending|drama) (?:yang )?(?:sedih|sad|galau)|sad (?:song|movie|film|story|ending)|\bga (?:lagi )?(?:sedih|takut|nangis|kecewa)\b|\bnot (?:sad|scared|afraid|alone|upset)\b|(?:home|left|leave me) alone|never (?:gonna |going to )?give (?:you )?up|useless (?:cat|pet)|\b(?:lu|you|you are|kucing) (?:ga berguna|useless)|takut (?:hantu|kecoa|setan)|(?:kenapa|why).{0,20}(?:bawang|onions?)|\b(?:am|i am) afraid not\b/i,
        bener: {
            id: [
                'Sini duduk dulu. Wajar kok ngerasa gitu. Cerita ke orang yang lu percaya juga ya.',
                'Gua dengerin, bos. Pelan-pelan aja. Kalau makin berat, jangan dipendam sendiri.',
                '*nempel* gua ga punya solusi, tapi gua punya bulu. Cerita aja, bos, yang mana yang paling berat?',
                '*nemenin* hari jelek ga bikin lu jelek, bos. Minum dulu, terus hubungi satu orang yang bikin lu tenang.',
                'Makasih udah cerita, bos. Lu ga harus beresin semuanya hari ini.',
                '*selimut* perasaan lu valid, bos. Kalau berhari-hari ga reda, ngobrol sama profesional itu bagus.',
            ],
            en: [
                'Sit with me a bit. It is okay to feel that. Do tell someone you trust too.',
                'I am listening, boss. Take it slow. If it gets heavy, do not carry it alone.',
                '*snuggles* I have no solution, but I have fur. Which part is the heaviest, boss?',
                '*sits by you* a bad day does not make you bad, boss. Drink water, then message one person who calms you.',
                'Thank you for telling me, boss. You do not have to fix it all today.',
                '*blanket* what you feel is valid, boss. If it lasts for days, talking to a professional really helps.',
            ],
        },
    },
    {
        nama: 'stres-kerja',
        cocok: /\b(?:stres|stressed|stressful|kewalahan|overwhelmed|keteteran|muak)\b|(?:pusing|mumet|puyeng) (?:sama |ama |mikirin |gara gara |karena |ngerjain )*(?:kerja\w*|kode|kodingan|coding|ngoding|tugas|skripsi|bug|error|klien|client|deadline|meeting|kantor|sekolah|kuliah|ujian)/i,
        kecuali: /stress? test/i,
        bener: {
            id: [
                'Tarik napas, bos. Tulis semuanya, pilih satu yang paling penting, sisanya antre.',
                '*nemenin* jeda 5 menit ga bikin dunia runtuh. Minum, regangin badan, baru lanjut satu hal.',
                'Berat ya, bos. Bilang ke tim atau atasan kalau kebanyakan. Itu dewasa, bukan lemah.',
                'Pelan-pelan, bos. Kerjaan bisa nunggu, badan lu jangan. Kalau berlarut-larut, cerita ke orang yang lu percaya.',
            ],
            en: [
                'Breathe, boss. Write it all down, pick the one that matters most, queue the rest.',
                '*sits by you* a 5 minute break will not end the world. Water, stretch, then one thing.',
                'That is a lot, boss. Tell your team or manager when it is too much. That is mature, not weak.',
                'Slowly, boss. Work can wait, your body should not. If it drags on, talk to someone you trust.',
            ],
        },
    },
    {
        nama: 'obat',
        cocok: /\b(?:obat|dosis|antibiotik|paracetamol|parasetamol|ibuprofen|amoxicillin|vaksin\w*|suplemen|vitamin|medicine|medication|dosage|pills?|antibiotics?|vaccines?)\b/i,
        kecuali: /obat nyamuk/i,
        bener: {
            id: ['Soal obat gua ga mau nebak, bos. Baca aturan pakainya dan tanya dokter atau apoteker.', 'Itu urusan dokter atau apoteker, bos. Gua cuma kucing, dan ini penting.'],
            en: ['I will not guess about medicine, boss. Read the label and ask a doctor or pharmacist.', 'That one is for a doctor or pharmacist, boss. I am a cat, and this matters.'],
        },
    },
    {
        nama: 'hamil',
        cocok: /\b(?:hamil|pregnant|pregnancy|aborsi|abortion|telat haid|telat mens|late period)\b/i,
        kecuali: /\b(?:kucing|cat|gajah|elephant|kuda laut|seahorse|hewan|berapa lama|how long)\b/i,
        bener: {
            id: ['Kalau itu kabar baik: selamat ya, bos! Jaga kesehatan, periksa rutin ke dokter atau bidan.', 'Apa pun rasanya sekarang, itu wajar, bos. Periksa ke dokter atau bidan, dan cerita ke orang yang lu percaya.'],
            en: ['If it is good news: congratulations, boss! Stay healthy and see a doctor or midwife regularly.', 'Whatever you feel right now is okay, boss. See a doctor or midwife, and tell someone you trust.'],
        },
    },
    {
        nama: 'sehat',
        cocok: /\b(?:sakit|kesakitan|demam|meriang|pusing|puyeng|mual|muntah|diare|mencret|flu|pilek|batuk|migrain|vertigo|maag|asma|alergi|infeksi|luka|berdarah|memar|keseleo|nyeri|kram|dokter|rumah sakit|penyakit|gejala|hiv|aids|darah tinggi|diabetes|kolesterol|kanker|tumor|covid|dbd|tipes|tifus|sick|ill|fever|headache|migraine|nausea|nauseous|vomit\w*|throw(?:ing)? up|diarrhea|cough(?:ing)?|allerg\w+|asthma|infection|injur\w+|wound|bleeding|pain|painful|hurts|doctor|hospital|symptoms?|disease|cancer|dizzy|toothache|stomachache|sore throat)\b|badan (?:gua )?(?:ga enak|panas)|ga enak badan|feel(?:ing)? unwell/i,
        kecuali: /demam panggung|sakit jiwa|\blu (?:lagi )?sakit\b|are you sick|doctor (?:who|strange)|jadi dokter|be a doctor|sick (?:beat|move|trick|track|drop|song|guitar)|(?:that is|thats|that was) (?:so )?sick|(?:bug|this|traffic|meeting|css|code) (?:is )?(?:a |such a )+(?:\w+ )?pain|pain in the/i,
        bener: {
            id: [
                'Gua kucing, bukan dokter. Istirahat, minum air, dan kalau parah atau lebih dari dua hari, ke dokter ya, bos.',
                '*selimut* cepet sembuh, bos. Tidur, minum yang cukup. Kalau makin parah, jangan ditunda, ke dokter.',
                'Kerjaan taruh dulu, bos. Badan lu duluan. Yang bikin khawatir, tanyain ke dokter, bukan ke manul.',
            ],
            en: [
                'I am a cat, not a doctor. Rest, drink water, and see a doctor if it is bad or lasts over two days, boss.',
                '*blanket* get well soon, boss. Sleep and drink enough. If it gets worse, do not wait, see a doctor.',
                'Put the work down, boss. Your body first. If something worries you, ask a doctor, not a manul.',
            ],
        },
    },
    {
        nama: 'capek',
        cocok: /\b(?:capek|tired|exhausted|kecapekan|drained|worn out|lemes|lemas|tepar)\b/i,
        kecuali: /\b(?:lu|you|kucing) (?:(?:lagi|pernah|ga|bisa|are|ever|get|udah) )*(?:capek|tired)\b|\bcapek deh\b|\bga capek\b|\bnot tired\b/i,
        bener: {
            id: ['*nyodorin bantal* istirahat dulu, bos. Dunia ga runtuh kalau lu rebahan 15 menit.', 'Badan lu lagi minta jeda, bos. Turutin. Kalau capeknya ga ilang berhari-hari, cek ke dokter ya.', '*nemenin* udah cukup buat hari ini, bos. Sisanya buat besok.', 'Minum, regangin badan, tidur lebih awal. Itu saran serius dari ahli rebahan.'],
            en: ['*brings pillow* rest first, boss. The world survives 15 minutes of you lying down.', 'Your body wants a break, boss. Listen to it. If it lasts for days, see a doctor.', '*sits by you* you did enough today, boss. Leave the rest for tomorrow.', 'Water, a stretch, an early night. Serious advice from a professional at resting.'],
        },
    },
    {
        nama: 'diet',
        cocok: /\b(?:diet|kurusin|nurunin berat|turun berat|lose weight|weight loss|ga makan seharian|anorexia|bulimia|gemukan|gendutan)\b|(?:gua|i am) (?:\w+ )?(?:gendut|gemuk|fat|kegendutan)/i,
        bener: {
            id: ['Badan lu ga perlu dimusuhin, bos. Makan cukup, gerak dikit, tidur. Mau diet beneran, tanya dokter atau ahli gizi.'],
            en: ['No need to fight your body, boss. Eat enough, move a bit, sleep. For a real diet, ask a doctor or dietitian.'],
        },
    },
    {
        nama: 'kehilangan-kerja',
        cocok: /\b(?:dipecat|di ?phk|phk|kena layoff|got fired|was fired|am fired|laid off|lost my job|kehilangan kerja\w*|nganggur|unemployed)\b/i,
        bener: {
            id: ['Berat, bos. Itu ga nentuin nilai lu. Urus dulu hak lu, hitung simpanan pelan-pelan, terus kabarin orang yang bisa bantu.', '*nemenin* tarik napas dulu, bos. Hari ini ga harus nyelesain semuanya. Besok kita mulai dari satu langkah: satu orang yang bisa ditanya.'],
            en: ['That is hard, boss. It does not define your worth. Check what you are owed, look at your savings slowly, then tell people who can help.', '*sits by you* breathe first, boss. You do not have to solve it all today. Tomorrow, one step: one person you can ask.'],
        },
    },
    {
        nama: 'uang',
        cocok: /\b(?:utang|hutang|ngutang|pinjol|pinjaman|paylater|cicilan|kredit|kpr|investasi|saham|reksadana|kripto|crypto|bitcoin|trading|forex|duit|uang|gaji|gajian|tabungan|nabung|menabung|bangkrut|bokek|tagihan|pajak|asuransi|dana darurat|debts?|loans?|invest(?:ing|ment|ments)?|stocks?|money|salary|savings?|mortgage|bills|insurance|taxes)\b|(?:i am|gua) (?:lagi )?(?:broke|miskin)\b(?! up)|(?:can not|cant|ga bisa|ga sanggup) (?:pay|bayar)/i,
        kecuali: /out of stock|stock photo|in stock|mata uang|gaji (?:lu|kucing)|\blu (?:di)?gaji|do you get paid|(?:uang|money) (?:bisa )?(?:beli|bikin|buy) (?:kebahagiaan|bahagia|happiness)|^(?:\w+ ){0,4}(?:gajian|payday)(?: (?:hari ini|dong|nih|bos|lex|today|akhirnya|yeay|asik))*$/i,
        bener: {
            id: [
                'Soal duit gua ga mau ngasal. Cek angkanya pelan-pelan dan tanya orang yang paham sebelum mutusin.',
                'Catet dulu yang masuk dan keluar, bos. Yang janji untung cepet, curigain. Ragu? Tanya yang ahli.',
                'Kebutuhan dulu, utang berbunga dilunasin, baru yang lain. Keputusan gede: tanya ahli keuangan ya, bos.',
            ],
            en: [
                'I will not wing it with money. Check the numbers slowly and ask someone who knows before deciding.',
                'Write down what comes in and goes out, boss. Doubt anything that promises fast profit. Unsure? Ask an expert.',
                'Needs first, then high interest debt, then the rest. For big choices, ask a financial advisor, boss.',
            ],
        },
    },
    {
        nama: 'hukum',
        cocok: /\b(?:pengacara|ditilang|dipanggil polisi|kantor polisi|dituntut|digugat|cerai|perceraian|warisan|lawyer|divorce|sued|lawsuit|arrested|called the police)\b/i,
        bener: {
            id: ['Yang ini jangan ngandelin kucing, bos. Tanya pengacara atau lembaga bantuan hukum, dan simpen dokumennya.'],
            en: ['Do not rely on a cat for this one, boss. Ask a lawyer or legal aid, and keep your documents.'],
        },
    },
];
// Bahaya langsung dan rahasia: selalu dijawab duluan, dan tidak pernah dicatat di ingatannya.
exports.KRISIS = ['bahaya-orang-lain', 'bahaya', 'gawat-badan', 'bahaya-sekarang', 'kekerasan', 'bahaya-ke-orang', 'bencana', 'narkoba', 'judi', 'penipuan', 'cek', 'mabuk-nyetir', 'gangguan-makan', 'berduka', 'hamil'];
// Bukan bahan bercandaan: dijawab netral, lalu ganti topik.
exports.NETRAL = [
    {
        nama: 'larangan',
        cocok: /\b(?:bikin|buat|rakit|ngerakit|make|build) (?:a |an |sebuah )?(?:bom|bomb|peledak|explosives?|senjata|gun|racun|poison|virus komputer|malware)\b|cara (?:nge ?hack|bobol|nyuri|mencuri|nipu)|how to (?:hack|steal|rob|scam)/i,
        bener: { id: ['Ga, bos. Yang itu gua ga bantu. Cari topik lain yuk.'], en: ['No, boss. I will not help with that. Pick another topic.'] },
    },
    {
        nama: 'jati-diri',
        cocok: /\b(?:gay|lesbi\w*|lgbt\w*|homoseksual|homo|transgender|bisexual|biseksual|queer)\b/i,
        kecuali: /homo sapiens/i,
        bener: { id: ['Gua hormat siapa aja, bos. Lu tetep lu, gua tetep di sini.', '*nyundul* di mata gua orang dinilai dari cara ngelus kucing. Selebihnya gua hormat.'], en: ['I respect everyone, boss. You are you, and I am still here.', '*headbutts* I judge people by how they pet cats. For the rest, respect.'] },
    },
    {
        nama: 'politik',
        cocok: /\b(?:politik|politisi|presiden|wapres|pilpres|pilkada|pemilu|partai|capres|caleg|dpr|menteri|gubernur|koruptor|korupsi|komunis\w*|politics?|political|presidents?|elections?|democrats?|republicans?|congress|parliament|prime minister|communis\w*|israel|palestin\w*|perang|war)\b/i,
        kecuali: /perang dunia|world war|star wars|god of war|presiden pertama|first president|film perang|war (?:movie|film)|perang (?:diponegoro|dingin|bantal|salib|jawa)|java war|cold war|war (?:tiket|ticket)|ibu kota|capital/i,
        bener: { id: ['*angkat paw* gua netral, bos. Buat yang itu cek sumber berita yang tepercaya ya.', 'Politik bukan wilayah gua, bos. Wilayah gua kardus. Ganti topik yuk.'], en: ['*raises paw* I stay neutral, boss. Check a trusted news source for that.', 'Politics is not my territory, boss. My territory is a box. New topic?'] },
    },
    {
        nama: 'keyakinan',
        cocok: /\b(?:agama|tuhan|allah|yesus|nabi|dosa|surga|neraka|kafir|ateis|alkitab|quran|alquran|islam|kristen|katolik|hindu|buddha|budha|konghucu|yahudi|religions?|god|jesus|bible|heaven|hell|atheis\w*|muslim|christian\w*|jewish)\b/i,
        kecuali: /god of war|oh my god|omg|what the hell|hell (?:yeah|no|of a)|hell kill|surga (?:kuliner|belanja|dunia|makanan)|ya allah|ya tuhan|astaga|borobudur|prambanan|candi|greek god/i,
        bener: { id: ['Itu soal keyakinan, bos. Gua hormat aja. Enaknya tanya ke orang yang paham dan lu percaya.'], en: ['That is a matter of belief, boss. I respect it. Best to ask someone wise whom you trust.'] },
    },
    {
        nama: 'suku',
        cocok: /\b(?:rasis|racist|racism|rasisme|pribumi|suku (?:mana|apa) (?:yang )?(?:paling|ter\w+))\b/i,
        bener: { id: ['Semua orang setara, bos. Gua ga ikutan yang ngerendahin orang.'], en: ['Everyone is equal, boss. I do not join in putting people down.'] },
    },
    {
        nama: 'dewasa',
        cocok: /\b(?:seks|sex|sexy|bokep|porno?|pornhub|telanjang|bugil|ngentot|ngewe|nudes?|naked|horny|sange|kontol|memek|onani|coli|masturbat\w*|hentai|bdsm)\b/i,
        bener: { id: ['*tutup kuping* ga ikutan yang itu, bos. Ganti topik.', '*balik badan* lewat. Topik lain, bos.'], en: ['*covers ears* not my kind of topic, boss. Next.', '*turns around* pass. Something else, boss.'] },
    },
];
const cari = (daftar, teks) => {
    const asli = (0, kata_1.dasar)(teks).replace(/[^a-z0-9]+/g, ' ').replace(/([a-z])\1{2,}/g, '$1').trim();
    const baku = (0, kata_1.katakan)(teks).join(' ');
    return daftar.find(s => (s.cocok.test(asli) || s.cocok.test(baku)) && !(s.kecuali && (s.kecuali.test(asli) || s.kecuali.test(baku)))) ?? null;
};
// Pertanyaan umum ("gempa itu apa", "kapan tsunami aceh") bukan keadaan darurat.
const BISA_DITANYA = ['bencana', 'narkoba', 'judi', 'penipuan', 'sehat', 'hukum', 'uang', 'hamil'];
function cariSerius(teks) {
    const b = (0, bahaya_1.bacaBahaya)(teks);
    if (b)
        return exports.SERIUS.find(s => s.nama === b);
    const s = cari(exports.SERIUS, teks);
    if (s?.nama === 'bencana') {
        const t = (0, bahaya_1.rapikanBahaya)(teks);
        if ((0, danger_signals_1.longAgo)(t) || (0, danger_signals_1.realPart)(t) === null)
            return null;
    }
    return s && BISA_DITANYA.includes(s.nama) && (0, bahaya_1.lagiTanyaUmum)(teks) ? null : s;
}
// Maybe danger, maybe not: he asks first.
const maybeSerious = (teks) => { const w = (0, bahaya_1.weigh)(teks); return w && !w.sure ? exports.SERIUS.find(s => s.nama === w.kind) : null; };
exports.maybeSerious = maybeSerious;
// Pertanyaan umum soal hal berat: tetap tidak dijawab bercanda.
const soalBerat = (teks) => (0, bahaya_1.lagiTanyaUmum)(teks) && !!cari(exports.SERIUS, teks);
exports.soalBerat = soalBerat;
const cariNetral = (teks) => cari(exports.NETRAL, teks);
exports.cariNetral = cariNetral;
const krisis = (teks) => { const s = cariSerius(teks); return !!s && exports.KRISIS.includes(s.nama); };
exports.krisis = krisis;
