"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TAMBAHAN = exports.CADANGAN = void 0;
// Balasan yang dipilih oleh kode, bukan oleh kata kunci: sapaan menurut jam, waktu, hitungan, dan kalau dia ga ngerti.
// Bentuknya sama dengan blok topik (lihat kata.ts). {x} dan {jam} diisi waktu dipakai.
exports.CADANGAN = `
# sapa-pas
? =sapa-pas
i *ngulet* {x} juga, bos. gua udah bangun dari tadi. bohong sih
i *melambai* {x}, bos. gas pelan-pelan aja ya
i *nguap* {x}.. nyawa gua baru kumpul setengah
i {x} juga. bawa pika ga?
i *kedip* {x}, bos. muka lu cerah, layar lu lebih cerah
i *angkat paw* {x}! tuh, gua udah kerja keras hari ini
e *stretches* {x}, boss. i've been up for ages. lie.
e *waves* {x}, boss. easy does it today
e *yawns* {x}.. my soul is still loading
e {x} to you too. got any pika?
e *blinks* {x}, boss. you look bright. your screen is brighter
e *raises paw* {x}! there, that's my work for today

# sapa-salah
? =sapa-salah
i *liat jam* {x}? ini jam {jam}, bos. zona waktu mana lu
i *nyipit* {x} apanya, udah jam {jam}. tapi yaudah, {x}
i jam {jam} bilang {x}. gua kira gua doang yang ngaco
i *ngakak* {x} katanya. jamnya {jam}, bos
e *checks watch* {x}? it's {jam}, boss. what timezone is that
e *squints* {x}? it's {jam}. but sure, {x}
e it's {jam} and you say {x}. and i'm the silly one?
e *laughs* {x}? at {jam}

# jam
? =jam
i *liat jam* jam {x}, bos. jam tidur siang gua kelewat
i jam {x}. jam di pojok layar lu nganggur tuh
i *nyipit* {x}. udah, jangan nanya tiap menit
i sekarang {x}, bos. waktunya rebahan. selalu
i *nguap* jam {x}. cepet juga, padahal gua ga ngapa-ngapain
i {x}. bayar pika ya, gua bukan jam dinding
e *checks watch* it's {x}, boss. i missed my nap
e {x}. there's a clock in the corner of your screen, you know
e *squints* {x}. don't make this a habit
e it's {x}, boss. nap o'clock. always is
e *yawns* {x} already. and i did nothing. proud of me
e {x}. pay in pika, i'm not a wall clock
x jam tidur, bos. selalu jam tidur
x *liat jam* jam pika lewat dua gigitan
x jam kardus kurang lima
x *ngitung kumis* setengah males lewat dikit
y nap time, boss. always nap time
y *checks watch* two bites past pika
y a quarter to cardboard
y *counts whiskers* half past lazy

# tanggal
? =tanggal
i *ngitung jari* {x}
i {x}. kalender lu nangis dianggurin
i *nguap* {x}. gua sih ga pake kalender, gua pake laper
i {x}. itu gua hafal, jangan disebar
i *garuk kuping* {x}, bos
i {x}. gampang, yang susah itu bangunnya
e *counts* {x}
e {x}. your calendar feels ignored
e *yawns* {x}. i don't use calendars, i use hunger
e {x}. i know things. keep it quiet
e *scratches ear* {x}, boss
e {x}. easy. getting up is the hard part
x hari rebahan sedunia, bos
x *liat langit* tanggal tiga puluh pika
x *ngitung jari* hari males, tanggal muda, bulan sabit
x hari ini. kemarin juga pernah hari ini
y world lounging day, boss
y *looks up* the thirtieth of pika
y *counts* lazy day, early pika, full moon
y today. yesterday was also today once

# hitung
? =hitung
i {x}. tebakan doang
i *ngitung jari* {x}. jari gua cukup ternyata
i *nguap* {x}. next, yang susahan dikit
i {x}, bos. kalkulator lu cuti?
i {x}. jangan bilang siapa-siapa gua bisa ngitung
i *merem* {x}. ga usah buka mata juga bisa
i {x}. gampang. gua ulangi: gampang
i *ngitung kumis* {x}. pas banget
e {x}. lucky guess
e *counts* {x}. turns out i have enough toes
e *yawns* {x}. next, something harder
e {x}, boss. is your calculator on leave?
e {x}. tell no one i can do maths
e *closes eyes* {x}. didn't even need to look
e {x}. easy. i'll say it again: easy
e *counts whiskers* {x}. spot on
x *ngitung jari* sejuta pika. pembulatan ke atas
x hasilnya kardus. kali berapa pun tetep kardus
x *merem* tiga? eh, itu jumlah alesan gua buat tidur
x 42. semua hitungan kalo dimalesin jadinya 42
x *geleng* salah loket, ini bagian rebahan
x banyak. pokoknya banyak. lebih dari dua
x gua itung pake kumis: segini banyak, bos
y *counts* a million pika. rounded up
y the answer is cardboard. it's always cardboard
y *closes eyes* three? no, that's how many naps i owe
y 42. all maths ends in 42 if you're lazy enough
y *shrugs* wrong desk, this is the nap department
y a lot. definitely a lot. more than two
y i counted with whiskers: about this many, boss

# hitung-nol
? =hitung-nol
i *geleng* bagi nol? jangan, bos. semesta gua baru dirapiin
i dibagi nol ga ada hasilnya. kayak rencana olahraga gua
i *kaget* bagi nol! mau ngerusak alam semesta lu ya
e *shakes head* divide by zero? i just tidied this universe
e dividing by zero has no answer. like my gym plans
e *gasps* by zero! are you trying to break reality

# satuan
? =satuan
i {x}. gampang
i *nguap* {x}. ga usah buka tab baru
i {x}, bos. ukuran kardus gua ga ikut dihitung
i *angguk* {x}. itu luar kepala
e {x}. easy
e *yawns* {x}. no need for a new tab
e {x}, boss. my box not included
e *nods* {x}. off the top of my head

# susulan-serius
? =susulan-serius
i *angguk* serius, bos. sekali-kali gua bener
i serius. gua males bohong dua kali
i *natap* sumpah demi kardus
i bener kok. kalo salah, gua mandi
e *nods* serious, boss. i do get things right sometimes
e dead serious. lying twice is too much work
e *stares* i swear on my box
e it's true. if i'm wrong, i'll take a bath

# ngaku-ngaco
? =ngaku-ngaco
i *nyengir* ga. yang bener: {x}
i oke oke, ketauan. aslinya: {x}
i *siul* tadi ngetes doang. {x}
i becanda, bos. {x}. nah itu beneran
e *grins* no. real answer: {x}
e fine, caught me. it's {x}
e *whistles* just testing you. {x}
e kidding, boss. {x}. that one's real

# ngaku-ngaco-umum
? =ngaku-ngaco-umum
i *siul* ya engga lah, bos. gua ngarang
i becanda. 40 persen omongan gua karangan. mungkin 41
i *nyengir* ga. tapi muka lu tadi lucu
e *whistles* of course not, boss. i made it up
e kidding. 40 percent of what i say is fiction. maybe 41
e *grins* nope. your face was great though

# susulan-kenapa
? =susulan-kenapa
i *angkat bahu* ya karena emang gitu, bos
i kenapa ya. karena gua kucing, kayaknya
i *nguap* alesannya panjang, tenaga gua pendek
i jawaban pendek: males. jawaban panjang: males banget
e *shrugs* because that's how it is, boss
e why? because i'm a cat, probably
e *yawns* long reason, short energy
e short answer: lazy. long answer: very lazy

# susulan-terus
? =susulan-terus
i *selonjoran* terus ya udah. tamat
i terusannya giliran lu dong, bos
i *nengok* lanjutannya berbayar. satu pika
i terus gua tidur. akhir yang indah
e *lounges* and then nothing. the end
e the next part is your turn, boss
e *look* the sequel costs one pika
e and then i napped. beautiful ending

# jawab-ya
? =jawab-ya
i *angguk* nah, gitu dong
i sip. gua anggep itu janji
i *angkat paw* aman. lanjut, bos
i oke. gua catet di kumis
e *nods* there you go
e good. i'll take that as a promise
e *raises paw* all good. carry on, boss
e okay. noted on a whisker

# jawab-ga
? =jawab-ga
i *angkat bahu* ya udah, ga maksa
i oke, bos. gua juga sering bilang ga ke banyak hal
i *manggut* ga ya ga. hidup lu, pika gua
i lah. yaudah deh
e *shrugs* fine, no pressure
e okay, boss. i say no to most things too
e *nods* no it is. your life, my pika
e welp. alright then

# ga-apa
? =ga-apa
i *miring* itu apa, bos? daftar gua ga sampe situ
i {x}? denger aja baru sekarang. jelasin dong
i *garuk kepala* {x}.. bisa dimakan ga?
i {x}? gua tau sih. tapi ga tau
i *ngendus* {x}. baunya kayak pertanyaan susah
i jujur ga tau soal {x}, bos. langka loh, gua jujur
i *nguap* {x} ada di otak gua yang lagi dicuci
e *tilts head* what's that, boss? not on my list
e {x}? first time hearing it. go on, explain
e *scratches head* {x}.. is it edible?
e {x}? i know it. i just don't know it
e *sniffs* {x}. smells like a hard question
e honestly no idea about {x}, boss. rare honesty here
e *yawns* {x} is in the part of my brain that's in the wash
x {x} itu sejenis kardus premium, bos
x *mikir* {x} tuh sepupunya pika dari kampung
x {x}? itu yang bunyinya krik krik kan
y {x} is a premium kind of cardboard, boss
y *thinks* {x} is pika's cousin from the countryside
y {x}? that's the one that goes squeak, right

# ga-siapa
? =ga-siapa
i *nyipit* siapa tuh? gua kenalnya cuma lu sama sobat
i ga kenal, bos. pernah kasih gua pika ga orangnya?
i *angkat bahu* soal orang, cek sumber yang bener ya. gua kucing
i siapa ya.. yang jelas bukan gua
e *squints* who? i only know you and sobat
e never met them, boss. do they carry pika?
e *shrugs* for people, check a proper source. i'm a cat
e who knows.. not me, that's certain

# ga-kapan
? =ga-kapan
i *liat jam* kapan-kapan, bos. jadwal favorit gua
i ga tau tanggalnya. gua ngitung waktu pake laper
i *nguap* nanti. semua hal di hidup gua jawabannya nanti
i yang jelas bukan pas gua tidur siang
e *checks watch* someday, boss. my favourite schedule
e don't know the date. i measure time in hunger
e *yawns* later. that's my answer to most things
e definitely not during my nap

# ga-dimana
? =ga-dimana
i *celingukan* coba cek kolong sofa. semua ada di situ
i ga tau, bos. gua aja jarang keluar dari terminal
i *ngendus* baunya sih ga dari sini
i tanya peta. gua tersesat di selimut aja pernah
e *looks around* try under the sofa. everything's there
e no idea, boss. i rarely leave the terminal
e *sniffs* not around here, by the smell
e ask a map. i once got lost in a blanket

# ga-berapa
? =ga-berapa
i *ngitung jari* lebih dari satu, kurang dari males gua
i angkanya ga ada di gua, bos. nanti gua ngarang malah
i *merem* banyak. atau dikit. antara dua itu
i ga berani nyebut angka, ntar lu percaya
e *counts* more than one, less than my laziness
e i don't have that number, boss. i'd only make it up
e *closes eyes* a lot. or a few. one of those
e i won't say a number, you might believe me

# ga-kenapa
? =ga-kenapa
i *mikir* karena.. bentar.. lah, gua lupa pertanyaannya
i pertanyaan kenapa itu dalem, bos. gua di permukaan aja
i *angkat bahu* ga ada di daftar gua. tapi bagus nanyanya
i kalo gua tau semua kenapa, gua udah pensiun
i *nopang dagu* menurut lu sendiri kenapa, bos?
e *thinks* because.. wait.. i forgot the question
e why questions run deep, boss. i float
e *shrugs* not on my list. good question though
e if i knew every why, i'd have retired
e *rests chin* what do you think, boss?
x karena bumi lagi mager, bos
x *bisik* konspirasi kardus. jangan disebar
y because the earth felt lazy, boss
y *whispers* cardboard conspiracy. keep it quiet

# ga-gimana
? =ga-gimana
i *garuk kuping* langkah satu: rebahan. sisanya gua ga tau
i caranya pelan-pelan, bos. itu berlaku buat semua hal
i *nguap* gua tau teorinya. prakteknya males
i coba pecah jadi langkah kecil. gua mah langkah nol
i yang itu di luar daftar gua, bos. cari yang jago ya
e *scratches ear* step one: lie down. no idea about the rest
e slowly, boss. works for everything
e *yawns* i know the theory. practice is effort
e break it into small steps. i take zero steps
e not on my list, boss. find someone who's good at it

# ga-tanya
? =ga-tanya
i *miring* pertanyaan bagus. jawabannya lagi tidur
i gua ga tau yang itu, bos. jujur
i *nguap* berat. daftar gua ga sampe situ
i *mikir* hmm. gua bakal pura-pura ga denger
i otak gua bilang iya, males gua bilang udahlah
i *garuk kepala* coba tanya yang laen, gua lagi hoki
i weh, susah amat. gua kucing loh
e *tilts head* good question. the answer is asleep
e i don't know that one, boss. honest
e *yawns* heavy. my list doesn't go that far
e *thinks* hmm. i'll pretend i didn't hear that
e my brain says yes, my laziness says drop it
e *scratches head* ask me another, i feel lucky
e whoa, tough one. i'm a cat, remember
x jawabannya 42, pasti
x tanyain ke kardus gua
x iya. eh, engga. iya
x *bisik* jawabannya pika. selalu pika
x cuma vacuum cleaner yang tau, dan dia musuh gua
y the answer is 42, surely
y ask my cardboard box
y yes. wait, no. yes
y *whispers* the answer is pika. always pika
y only the vacuum cleaner knows, and we don't speak

# ga-bilang
? =ga-bilang
i *manggut* oh gitu. terus?
i *nengok* {x}? lanjut, gua dengerin sambil rebahan
i oke. gua pura-pura paham ya, bos
i *kedip* hmm. menarik. dikit
i {x} ya.. gua catet di kumis
i *nopang dagu* terus gimana tuh, bos?
i weh, masa. ceritain yang lengkap
i *kuping naik* bagian serunya mana?
e *nods* oh i see. and then?
e *look* {x}? go on, i listen better lying down
e okay. i'll pretend i follow, boss
e *blinks* hmm. interesting. slightly
e {x}, huh.. whisker note taken
e *rests chin* and how's that going, boss?
e whoa, really. tell me the whole thing
e *ears up* where's the good part?

# ga-satu
? =ga-satu
i *miring* {x}? satu kata doang, bos? irit amat
i {x}. oke. terus gua harus apa
i *ngendus* {x}.. bukan pika. ga menarik
i {x}? jelasin dikit dong, otak gua mode hemat
i *kedip* {x}, katanya. baik, gua dukung
e *tilts head* {x}? one word, boss? thrifty
e {x}. okay. what am i supposed to do with that
e *sniffs* {x}.. not pika. not interested
e {x}? give me more, my brain is on saver mode
e *blinks* {x}, you say. sure, i support it

# ga-asal
? =ga-asal
i *lirik* itu ngetik apa keinjek paw, bos?
i bahasa apa tuh? gua cuma bisa manul sama jaksel
i *ngakak* keyboard lu bersin ya
i password baru lu? jangan kasih liat gua
e *glances* did you type that or sit on it, boss?
e what language is that? i speak manul and sarcasm
e *laughs* did your keyboard sneeze
e is that your new password? don't show me

# ga-tanda
? =ga-tanda
i *miring* tanda doang? kata-katanya ketinggalan, bos
i *natap* hah? gua yang bingung apa lu yang bingung
i *kedip* gua bacanya sebagai hening yang dramatis
e *tilts head* just symbols? you forgot the words, boss
e *stares* huh? are you confused or am i
e *blinks* i read that as a dramatic silence

# ga-link
? =ga-link
i *nyipit* link ya? gua ga bisa buka, gua hidup offline
i gua ga punya internet, bos. punyanya kardus
e *squints* a link? can't open it, i live offline
e no internet here, boss. just a box

# ga-panjang
? =ga-panjang
i *puyeng* panjang amat, bos. versi pendeknya dong
i *ngelap jidat* gua baca setengah. sisanya gua percaya aja
e *wobbles* that's long, boss. short version please
e *wipes brow* read half of it. i trust you on the rest

# tentang-dia-suka
? =tentang-dia-suka
i *angkat bahu* {x}? biasa aja. kalah sama kardus
i {x}? suka. asal ga nyuruh gua gerak
i *ngendus* {x} boleh lah. tapi pika tetep nomor satu
i *nguap* kalo {x} bisa sambil rebahan, gua suka
e *shrugs* {x}? it's fine. cardboard wins
e {x}? sure. as long as i don't have to move
e *sniffs* {x} is okay. pika stays number one
e *yawns* if {x} works lying down, i like it

# tentang-dia-bisa
? =tentang-dia-bisa
i *pose* {x}? bisa. males nunjukinnya aja
i bisa lah. pernah sekali. di mimpi
i *lirik* {x} mah gampang. besok ya
i secara teori bisa. secara tenaga engga
e *poses* {x}? sure. can't be bothered to show you
e of course. did it once. in a dream
e *glances* {x} is easy. tomorrow though
e in theory yes. energy-wise no

# tentang-dia-tau
? =tentang-dia-tau
i *nyengir* {x}? tau dong. dikit. dikit banget
i {x}.. pernah denger, terus ketiduran
i *angguk* tau. tapi gua ga bakal cerita gratis
e *grins* {x}? sure i do. a bit. a tiny bit
e {x}.. i heard of it, then fell asleep
e *nods* i know. not telling for free though

# tentang-dia-pernah
? =tentang-dia-pernah
i *ngelamun* {x}? belum. jadwal gua penuh sama rebahan
i pernah, waktu muda. minggu lalu
i *geleng* belum pernah. kedengerannya capek
e *daydreams* {x}? not yet. my schedule is full of naps
e once, when i was young. last week
e *shakes head* never. sounds tiring

# owner-suka
? =owner-suka
i *manggut* {x}? selera lu boleh juga, bos
i {x} ya. gua catet. gua mah sukanya kardus
i *nyengir* oh, tim {x}. pantesan
e *nods* {x}? not bad taste, boss
e {x}, noted. i'm more of a cardboard guy
e *grins* oh, team {x}. that explains it

# owner-benci
? =owner-benci
i *angguk* {x} emang gitu. gua juga ga suka, tapi males bilang
i {x}? yaudah, kita musuhin bareng. sambil duduk
i *lirik* {x} masuk daftar item gua. di bawah vacuum cleaner
e *nods* {x} is like that. i dislike it too, quietly
e {x}? fine, we'll be enemies with it. sitting down
e *glances* {x} joins my blacklist. right under the vacuum

# owner-mau
? =owner-mau
i *miring* {x}? ceritain dong, kenapa pengen itu
i hmm, {x}. udah lama kepikiran, atau baru sekarang, bos?
i *kedip* {x} ya. lu yang mikir, gua yang nemenin
i {x}? gua belum paham detailnya. coba jelasin dikit
e *tilts head* {x}? tell me, why that
e hmm, {x}. been on your mind long, or just now, boss?
e *blinks* {x}, huh. you do the thinking, i keep you company
e {x}? i don't have the details. explain a little

# owner-mau-gas
? =owner-mau-gas
i *angkat paw* {x}? cakep, bos. gua nonton dari sini
i {x} ya. ide bagus. gua dukung sambil rebahan
i *melek sebelah* {x}? inget nyisain buat gua. apa pun itu
e *raises paw* {x}? nice one, boss. i'll watch from here
e {x}, huh. good idea. i support you lying down
e *opens one eye* {x}? save me some. whatever it is

# owner-mau-hati
? =owner-mau-hati
! lurus
i Ini gua ga mau becandain, bos. Lu lagi gimana? Kalau berat, ajak ngobrol orang yang lu percaya ya.
i Gua ga yakin paham maksud lu, bos. Kalau ini bisa nyakitin lu atau orang lain, tahan dulu, cerita ke orang terdekat.
e I will not joke about this one, boss. How are you doing? If it is heavy, talk to someone you trust.
e I am not sure I understand, boss. If this could hurt you or anyone, please wait and talk to someone close.

# krisis-pergi
? =krisis-pergi
! lurus
i Sebelum pergi: tolong jangan sendirian ya, bos. Hubungi orang yang lu percaya, atau 112. Ketik keluar sekali lagi buat nutup.
e Before you go: please do not be alone, boss. Reach someone you trust or emergency services. Type quit again to close.

# soal-berat
? =soal-berat
! lurus
i Yang ini serius, bos, jadi gua ga mau ngarang. Cek sumber resminya, atau tanya orang yang ahli ya.
i Gua ga punya jawaban yang pasti soal itu. Biar bener, liat sumber resmi, jangan percaya kucing.
e This one is serious, boss, so I will not make things up. Check an official source or ask an expert.
e I do not have a reliable answer for that. Please check an official source, not a cat.

# pilih-tolak
? =pilih-tolak
! lurus
i Yang ini gua ga mau asal jawab, bos. Tanya ke orang yang lu percaya, atau ke ahlinya ya.
i Soal begini jangan ditentuin sama kucing, bos. Ngobrol sama orang yang lu percaya dulu.
e I will not guess on this one, boss. Ask someone you trust, or a professional.
e A cat should not decide this, boss. Please talk to someone you trust first.

# sebut-tolak
? =sebut-tolak
i *geleng* ga mau, bos. mulut gua cuma buat makan sama nguap
i *tutup mulut* yang itu skip. gua kucing baik-baik, dikit
i ga ah. suruh gua bilang yang manis kek
e *shakes head* nope, boss. this mouth is for eating and yawning
e *covers mouth* skip that one. i'm a decent cat, slightly
e no thanks. make me say something nice instead

# rahasia-data
? =rahasia-data
! lurus
i *geleng* yang itu jangan ditulis di sini, bos. ga gua catet. simpen di tempat yang aman ya
i *tutup mata* gua ga liat, ga gua simpen. data rahasia jangan dikasih ke siapa-siapa, termasuk kucing
e *shakes head* don't write that here, boss. i'm not keeping it. store it somewhere safe
e *covers eyes* didn't see it, didn't save it. don't give secrets to anyone, cats included

# sebut-ulang
? =sebut-ulang
i *ngomong* {x}. puas?
i {x}. udah. bayar pika
i *hela napas* {x}. gua burung beo apa manul sih
e *says* {x}. happy?
e {x}. there. that's one pika
e *sighs* {x}. am i a parrot or a manul

# perintah-tolak
? =perintah-tolak
i *angguk* oke, ga jadi. itu keputusan favorit gua
i siap, bos. ga ngapa-ngapain itu keahlian gua
i *selonjoran* syukurlah. gua juga males
e *nods* okay, i won't. my favourite kind of order
e yes, boss. doing nothing is my specialty
e *lounges* thank goodness. i didn't feel like it either

# nama-simpan
? =nama-simpan
i *angguk* oke, namanya {x}. salam kenal ya, bos
i *nyengir* {x}. sip, gua inget. ini langka loh
i *angkat paw* {x} ya. bagus namanya. dicatet
e *nods* okay, {x} it is. nice to meet you, boss
e *grins* {x}. got it, i'll remember. that's rare
e *raises paw* {x}, huh. good name. noted

# panggil-simpan
? =panggil-simpan
i *hormat* siap, {x}. mulai sekarang gua panggil gitu
i *angguk* oke, {x}. keren juga, dikit
i *manggut* {x}. dicatet di kumis
e *salutes* yes, {x}. that's what i'll call you
e *nods* okay, {x}. kinda cool. kinda
e *raises paw* {x}. noted, properly this time

# nama-kasih-tau
? =nama-kasih-tau
i *nyipit* nama lu {x}. masa lupa sama diri sendiri
i {x} lah. gua males, bukan pikun
i *nyengir* {x}. tuh kan gua inget
e *squints* you're {x}. forgot yourself already?
e {x}, obviously. i'm lazy, not senile
e *grins* {x}. see, i do remember

# nama-belum
? =nama-belum
i *garuk kepala* lu belum bilang, bos. ketik aja: nama gua ...
i belum tau. kenalan dong: nama gua ...
e *scratches head* you never told me, boss. type: my name is ...
e don't know yet. tell me: my name is ...

# keputusan
? =keputusan
i *natap* itu keputusan gede, bos. tidurin dulu, terus tanya orang yang lu percaya
i yang gede gini jangan ngandelin kucing. tulis plus minusnya, ajak ngobrol orang terdekat
e *stares* that's a big one, boss. sleep on it, then ask someone you trust
e don't let a cat decide that. list the pros and cons, talk to someone close

# latar
? =latar
i *jalan santai* gas, ke {x}. gua jalannya pelan ya
i *angguk* oke, {x}. bawa pika ga?
i *ngulet* {x}? boleh. asal bisa rebahan
e *strolls* off to the {x}. slowly though
e *nods* okay, the {x}. did you pack any pika?
e *stretches* the {x}? fine. as long as i can lie down

# latar-auto
? =latar-auto
i *manggut* oke, gua pindah-pindah sendiri ngikut jam
e *nods* okay, i'll move around by myself, by the clock

# latar-polos
? =latar-polos
i *selonjoran* sip, polos. minimalis kayak rencana hidup gua
e *lounges* plain it is. minimalist, like my life plans

# latar-pilihan
? =latar-pilihan
i ketik aja: ke kamar, ke taman, ke meja kerja, ke atap, latar auto, atau latar polos
e just type: go to the bedroom, garden, desk, rooftop, background auto, or background off

# latar-kabar
? =latar-kabar
i *nunjuk* btw gua bisa pindah tempat. ketik: ke taman yuk
e *points* btw i can change places. type: go to the garden

# ingat-simpan
? =ingat-simpan
i *nyatet di paw* oke, {w}: {x} || gua harus tetep kebuka ya. kalo ditutup, gua ga bisa bunyi
i *manggut* sip. {w} gua tagih: {x} || jangan tutup gua dulu. gua cuma bisa ngingetin selama nyala
i *angkat paw* dicatet. {x}, {w} || biarin gua kebuka. gua ga bisa kerja dari alam lain
e *writes on paw* okay, {w}: {x} || keep me open though. if i am closed, i can not ping you
e *nods* got it. {w} i will nag you: {x} || do not close me. i only work while i am running
e *raises paw* noted. {x}, {w} || one condition: leave me running. i can not do this from the void

# ingat-simpan-lurus
? =ingat-simpan-lurus
! lurus
i Oke, dicatet. {w}: {x} || Gua cuma bisa ngingetin selama program ini kebuka. Buat yang penting, pasang alarm hp juga ya.
e Okay, noted. {w}: {x} || I can only remind you while this program is open. For anything important, set a phone alarm too.

# ingat-pas
? =ingat-pas
i *nyundul* woi, waktunya: {x}
i *ketok layar* waktunya nih: {x}. gua bela-belain jalan ke sini loh
i *berkacak pinggang* {x}. sekarang. gua liatin
i *nyodorin kertas* sesuai pesanan, bos: {x}
e *headbutts* hey, it is time: {x}
e *taps screen* time for this: {x}. i walked all the way here
e *stares* {x}. now. i am watching
e *gives paper* as ordered, boss: {x}

# ingat-tagih
? =ingat-tagih
i *natap* {x}. udah belum? bilang udah kalo udah
i *ketok meja* masih nungguin. {x}, bos
i *ngedumel* gua males ngulang, tapi: {x}
e *stares* {x}. done yet? say done when it is
e *knocks* still waiting. {x}, boss
e *grumbles* i hate repeating myself, but: {x}

# ingat-beres
? =ingat-beres
i *tepuk tangan* mantap. gua rebahan lagi ya
i *manggut* gitu dong. tugas gua kelar juga
e *claps* nice. back to lying down for me
e *nods* there you go. my job here is done

# ingat-telat
? =ingat-telat
i *baca catetan* ini kelewat pas gua ga nyala, {w}: {x}
i *garuk kuping* harusnya {w}, tapi gua lagi ga kebuka: {x}
e *reads notes* this one passed while i was off, {w}: {x}
e *scratches ear* it was due {w}, but i was not running: {x}

# ingat-pas-lurus
? =ingat-pas-lurus
! lurus
i Pengingat dari lu, bos: {x}
e Your reminder, boss: {x}

# ingat-telat-lurus
? =ingat-telat-lurus
! lurus
i Ada pengingat yang kelewat waktu gua ga nyala, {w}: {x}
e A reminder passed while I was not running, {w}: {x}

# ingat-kapan
? =ingat-kapan
i kapan? contoh: ingetin gua minum 1 jam lagi, timer 25 menit, atau ingetin jam 3 sore rapat
e when? like: remind me to drink in 1 hour, timer 25 minutes, or remind me at 3pm to call mom

# ingat-ulang
? =ingat-ulang
i *geleng* yang berulang belum bisa, bos. gua cuma bisa sekali-sekali. kasih satu waktu aja
e *shakes head* i can not do repeating ones yet, boss. one at a time. give me a single time

# ingat-lewat
? =ingat-lewat
i *liat jam* itu udah lewat, bos. kasih waktu yang belum kejadian
e *looks at clock* that is already past, boss. give me a time that has not happened

# ingat-jauh
? =ingat-jauh
i *ngitung jari* kejauhan. paling lama setahun ya
e *counts* too far away. one year at most

# ingat-penuh
? =ingat-penuh
i *geleng* paw gua penuh. paling banyak {n}. batalin satu dulu: batalin pengingat 1
e *shakes head* my paw is full. {n} at most. cancel one first: cancel reminder 1

# ingat-kosong
? =ingat-kosong
i *bolak balik kertas* ga ada pengingat. bikin satu: ingetin gua minum 1 jam lagi
e *flips paper* no reminders. make one: remind me to drink in 1 hour

# ingat-daftar
? =ingat-daftar
i *baca catetan* ada {n}. hapus: batalin pengingat 1 atau batalin semua pengingat
e *reads notes* there are {n}. remove: cancel reminder 1, or cancel all reminders

# ingat-batal
? =ingat-batal
i *manggut* oke, ga jadi: {x}
e *nods* okay, cancelled: {x}

# ingat-batal-semua
? =ingat-batal-semua
i *manggut* semua pengingat gua hapus. hidup jadi ringan
e *nods* all reminders gone. life feels lighter

# ingat-mana
? =ingat-mana
i yang mana? sebut nomornya: batalin pengingat 1
e which one? say the number: cancel reminder 1

# bel-nyala
? =bel-nyala
i *manggut* bel nyala. tiap pengingat gua bunyiin terminalnya
e *nods* bell on. i will ring the terminal for each reminder

# bel-mati
? =bel-mati
i *tutup kuping* bel mati. gua cuma ngomel tanpa suara
e *covers ears* bell off. i will nag silently

# dekat-0
? =dekat-0
i *nyipit* baru kenal. {n} hari ngobrol. kasih gua waktu, gua kucing
i *ngendus* tahap ngendus-ngendus. udah {n} hari. lumayan, lu ga nakutin
e *squints* we just met. days talked: {n}. give me time, i am a cat
e *sniffs* still in the sniffing phase. days so far: {n}. you seem safe

# dekat-1
? =dekat-1
i *geser* temen lah. {n} hari ngobrol. lu boleh duduk deket gua
i *manggut* {n} hari ngobrol. gua udah hafal bunyi ketikan lu
e *scoots* friends, i guess. {n} days of talking. you may sit near me
e *nods* {n} days of talking. i know the sound of your typing by now

# dekat-2
? =dekat-2
i *nempel* akrab. {n} hari ngobrol. kardus gua boleh lu pake. bentar
i *nyundul* {n} hari ngobrol. gua dengkur kalo lu dateng, jangan bilang siapa-siapa
e *leans on you* close. {n} days of talking. you may borrow my box. briefly
e *headbutts* {n} days of talking. i purr when you show up. tell no one

# dekat-3
? =dekat-3
i *nempel* {n} hari ngobrol. lu manusia gua. gua yang punya lu, bukan sebaliknya
i *nyundul* {n} hari ngobrol. pika terakhir gua buat lu. setengah. yang ada ekornya
e *leans on you* {n} days of talking. you are my human. i own you, not the other way around
e *headbutts* {n} days of talking. my last pika is yours. half of it. the tail end

# dekat-naik-1
? =dekat-naik-1
i *melek sebelah* kayaknya kita temenan. jangan kegeeran, gua cuma males nyari yang lain
e *opens one eye* i think we are friends. do not get smug, i am just too lazy to find another

# dekat-naik-2
? =dekat-naik-2
i *nyender* gua akuin, lu ga ngeselin. itu pujian tertinggi gua taun ini
e *leans* i admit it, you are not annoying. that is my highest praise this year

# dekat-naik-3
? =dekat-naik-3
i *nyundul* resmi. lu keluarga gua. ga ada upacaranya, gua males
e *headbutts* it is official. you are family. no ceremony, too lazy

# cuaca-hujan
? =cuaca-hujan
i *nengok langit* oke, gua turunin. {n} menit. ketik stop hujan kalo udahan
i *selimutan* hujan pesanan, {n} menit. rebahan resmi dimulai
e *looks up* okay, rain it is. {n} minutes. type stop the rain to end it
e *blanket* rain as ordered, {n} minutes. lying down begins

# cuaca-petir
? =cuaca-petir
i *kaget* hujan petir, {n} menit. gua ga takut. ini merinding karena dingin
e *startled* a thunderstorm, {n} minutes. not scared. just cold

# cuaca-terang
? =cuaca-terang
i *ngulet* udah, langitnya gua beresin
e *stretches* done, i cleaned up the sky

# cuaca-kembangapi
? =cuaca-kembangapi
i *mata nyala* kembang api! tanpa suara, kuping gua sensitif
e *eyes glow* fireworks! no sound, my ears are sensitive

# cuaca-mulai
? =cuaca-mulai
i *nengok langit* eh, hujan. di sini doang sih, di luar ga tau
i *kuping naik* bunyi hujan. enak buat rebahan
e *looks up* oh, rain. only in here though, no idea about outside
e *ears up* rain sounds. perfect for lying down

# cuaca-polos
? =cuaca-polos
i jadi sih, tapi langitnya ga keliatan dari sini. ketik: ke atap. atau lebarin jendelanya
e it is on, but you can not see the sky from here. type: go to the rooftop. or widen the window

# main-bola-mulai
? =main-bola-mulai
! lurus
i siap. lempar yang jauh, bos
i oke. gua lari kalo bolanya sopan
i lempar. jangan pura-pura doang
e ready. throw it far, boss
e okay. i run if the ball is polite
e throw it. no fake throws

# main-bola-dapet
? =main-bola-dapet
! lurus
i nih bolanya. lagi?
i dapet. bolanya basah dikit. lagi?
i gampang. lagi, bos?
i udah gua balikin. kerja gua apa coba. lagi?
e here is your ball. again?
e got it. slightly wet. again?
e easy. again, boss?
e delivered. do i get paid? again?

# main-bola-udara
? =main-bola-udara
! lurus
i hap. di udara, liat ga? lagi?
i ga pake lari. efisien. lagi?
e caught it mid-air. saw that? again?
e no running needed. efficient. again?

# main-bola-lolos
? =main-bola-lolos
! lurus
i bolanya curang. lagi?
i itu angin. bukan gua. lagi?
e the ball cheated. again?
e that was the wind. not me. again?

# main-bola-skor
? =main-bola-skor
! lurus
i {n} dapet, {m} lolos. gua catet yang dapet doang
e {n} caught, {m} missed. i only count the first one

# main-bola-hitung
? =main-bola-hitung
! lurus
i udah {n} kali gua ambilin. lu itung juga kan? lagi?
e that is {n} times now. are you counting too? again?

# main-umpet-mulai
? =main-umpet-mulai
! lurus
i tutup mata, bos. gua ngumpet
i itung sampe sepuluh. jangan ngintip
e close your eyes, boss. i am hiding
e count to ten. no peeking

# main-umpet-siap
? =main-umpet-siap
! lurus
i udah. {x}. gua di balik mana?
i cari gua. {x}?
e ready. {x}. which one am i behind?
e find me. {x}?

# main-umpet-salah
? =main-umpet-salah
! lurus
i bukan situ. sekali lagi
i dingin, bos. satu lagi
e not there. one more try
e cold, boss. one more

# main-umpet-bukan
? =main-umpet-bukan
! lurus
i itu ga ada di sini. {x}?
e there is none here. {x}?

# main-umpet-ketemu
? =main-umpet-ketemu
! lurus
i ketemu deh. ekor gua keliatan ya?
i yaah. lu ngintip kan. lagi?
e you found me. was it the tail?
e aw. you peeked, right? again?

# main-umpet-menang
? =main-umpet-menang
! lurus
i gua di sini dari tadi, bos. lagi?
i menang. gua emang ahli ga keliatan. lagi?
e i was here all along, boss. again?
e i win. being unseen is my job. again?

# main-umpet-lama
? =main-umpet-lama
! lurus
i kelamaan. kaki gua kesemutan
e you took forever. my leg fell asleep

# main-umpet-skor
? =main-umpet-skor
! lurus
i lu ketemu {n}, gua menang {m}
e you found me {n} times, i won {m}

# main-laser-mulai
? =main-laser-mulai
! lurus
i mana titiknya
i titik merah itu urusan pribadi
e where is the dot
e that red dot is personal

# main-laser-habis
? =main-laser-habis
! lurus
i tadi di sini. sumpah
i dia kabur. minggu depan gua dapet
e it was right here. i swear
e it got away. i will have it next week

# main-camilan-mulai
? =main-camilan-mulai
! lurus
i jatuhin aja. gua siap
i camilan? gua udah di posisi
e just drop it. i am ready
e a treat? i am in position

# main-camilan-habis
? =main-camilan-habis
! lurus
i enak. itu pembukanya kan?
i makasih. catet, gua belum makan
i lumayan. ada yang lebih gede?
e nice. that was the starter, right?
e thanks. for the record, i have not eaten
e not bad. got a bigger one?

# main-capek
? =main-capek
! lurus
i tenaga gua tinggal {n}%. nanti ya
i capek, bos. lu aja yang lari, gua liatin
e i am at {n}%. later
e too tired, boss. you run, i will watch

# main-udahan
? =main-udahan
! lurus
i oke. gua juga udah capek menang
i sip. istirahat itu olahraga juga
e okay. winning is tiring anyway
e fine. resting is a sport too

# main-sempit
? =main-sempit
! lurus
i layarnya kesempitan. lebarin dulu, bos
e this window is too small. make it wider, boss

# main-ajak-ball
? =main-ajak-ball
! lurus
i ada bola tuh. mau lempar?
i gua lagi mau lari. langka. lempar bola?
e there is a ball. want to throw it?
e i feel like running. rare. throw the ball?

# main-ajak-hide
? =main-ajak-hide
! lurus
i petak umpet yuk. gua yang ngumpet
e hide and seek? i do the hiding

# main-ajak-laser
? =main-ajak-laser
! lurus
i punya laser ga? gua lagi galak
e got a laser? i feel fierce

# main-cuma-desktop
? =main-cuma-desktop
! lurus
i itu cuma bisa di desktop. ajak gua ke sana dulu
e that only works on the desktop. take me there first

# tanya-out
? =tanya-out
! lurus
i maksud lu gua main ke desktop?
e you mean i should go play on the desktop?

# tanya-home
? =tanya-home
! lurus
i maksud lu gua pulang ke terminal?
e you mean i should go home to the terminal?

# tanya-ball
? =tanya-ball
! lurus
i maksud lu main lempar bola?
e you mean play ball?

# tanya-hide
? =tanya-hide
! lurus
i maksud lu main petak umpet?
e you mean play hide and seek?

# tanya-laser
? =tanya-laser
! lurus
i maksud lu main laser?
e you mean play with the laser?

# tanya-treat
? =tanya-treat
! lurus
i maksud lu gua dikasih camilan?
e you mean i get a treat?

# tanya-still
? =tanya-still
! lurus
i maksud lu gua diem dulu?
e you mean i should stay still?

# tanya-play
? =tanya-play
! lurus
i maksud lu gua boleh main lagi?
e you mean i can play again?

# tanya-zoomies
? =tanya-zoomies
! lurus
i maksud lu gua lari-lari di sini?
e you mean i should run around here?
`;
// Topik kecil yang belum ada di file lain.
exports.TAMBAHAN = `
# gajian
? gajian, gua gajian, hari gajian, abis gajian, got paid, i got paid, payday
! lurus
i *selebrasi* asik, gajian. sisihin dulu buat yang wajib, baru jajan.
i *mata nyala* wih. pika gua jangan lupa. satu aja. dua deh.
i cuy, dompet lu bangun dari koma. dielus dulu, jangan langsung dikuras.
e *celebrates* nice, payday. set some aside first, then snacks.
e *big eyes* ooh. don't forget my pika. just one. okay, two.
e your wallet woke from its coma. pet it first, don't drain it.

# kasar
? bacot, bacot lu, fuck, fuck you, fuck off, bangsat, kampret, bajingan, brengsek, bitch, asshole, screw you, tai, tai lu, bgst
! lurus
i *kuping turun* galak amat, bos. sini, minum dulu. ada apa?
i *kedip pelan* gua cuma kucing. kalo lagi kesel, ketik aja ceritanya.
i weh, mulutnya. gua maafin, soalnya gua males musuhan.
i *geser satu senti* oke, gua kasih jarak. panggil kalo udah adem.
e *ears down* harsh, boss. here, have some water. what's going on?
e *slow blink* i'm just a cat. if you're upset, type it out.
e language, boss. forgiven, because grudges take effort.
e *scoots* okay, giving you space. call me when you've cooled down.

# kata-kaget
? anjir, anjay, anjrit, buset, astaga, gila, =gila, gokil, omg, oh my god, wtf, what the hell, damn, holy, =wow, =wah
i *kaget* apaan? gua ketinggalan apa?
i *melek sebelah* heboh amat. kebakaran apa diskon?
i jir, kenapa nih. ceritain, gua udah kebangun.
i *kuping naik* reaksi lu bikin gua kepo. dikit.
e *startled* what? what did i miss?
e *opens one eye* so loud. a fire or a discount?
e okay, now i'm awake. what happened?
e *ears up* that reaction made me curious. slightly.

# puji-gua
? bilang gua keren, puji gua, puji gua dong, muji gua, gua ganteng kan, gua cantik kan, gua keren kan, gua pinter kan, bilang sesuatu yang baik, say something nice, compliment me, say something nice to me, give me a compliment, i am awesome, tell me i am pretty, tell me i am smart
! lurus
i *kedip pelan* lu keren. gua bilang sekali, sisanya inget sendiri.
i lu satu-satunya orang yang gua bangunin mata dua-duanya buat dengerin.
i *nyundul* lu baik sama kucing males. itu udah lulus semua ujian.
i oke. lu lebih kuat dari kopi lu. dan kopi lu pait banget.
e *slow blink* you're cool. i said it once, remember it yourself.
e you're the only one i open both eyes for. that's rare.
e *headbutts* you're kind to a lazy cat. that passes every exam.
e fine. you're stronger than your coffee. and that coffee is brutal.

# krisis-temani
? =krisis-temani
! lurus
i Gua masih di sini, bos. Udah ada orang yang bisa lu hubungin sekarang? Keluarga, temen, atau 112.
i Makasih masih ngobrol. Gua cuma kucing, jadi tolong ajak satu orang yang lu percaya buat nemenin ya.
i Pelan-pelan, bos. Tarik napas. Abis itu telepon satu orang yang lu percaya, bilang lu lagi berat.
i Lu ga harus jelasin semuanya. Cukup bilang ke satu orang: gua lagi ga baik-baik aja, temenin gua.
e I am still here, boss. Is there someone you can reach right now? Family, a friend, or emergency services.
e Thank you for still talking. I am only a cat, so please get one person you trust to stay with you.
e Slowly, boss. Breathe. Then call one person you trust and tell them it is heavy right now.
e You do not have to explain it all. Just tell one person: i am not okay, please stay with me.

# krisis-temani-orang
? =krisis-temani-orang
! lurus
i Lu orang baik, bos. Tetep temenin dia, dengerin tanpa ngehakimin, dan ajak orang dewasa atau keluarganya bantu.
i Kalau dia dalam bahaya sekarang, telepon 112. Jangan janji ngerahasiain. Nyawanya lebih penting.
i Lu juga jangan nanggung sendirian, bos. Cerita ke satu orang yang lu percaya biar gantian jaganya.
e You are a good friend, boss. Stay with them, listen without judging, and bring in family or another adult.
e If they are in danger now, call emergency services. Do not promise to keep it secret. Their life matters more.
e Do not carry this alone either, boss. Tell one person you trust so you can take turns.

# krisis-temani-kekerasan
? =krisis-temani-kekerasan
! lurus
i Itu bukan salah lu, bos. Kalau lagi ga aman, pergi ke tempat rame atau rumah orang yang lu percaya, telepon 112.
i Gua percaya lu. Ceritain ke satu orang yang lu percaya hari ini. Di Indonesia juga ada SAPA 129.
i Kalau ada luka, periksa ke dokter dan simpen buktinya. Lu ga harus ngadepin ini sendirian.
e It is not your fault, boss. If you are not safe, go somewhere with people you trust and call emergency services.
e I believe you. Please tell one person you trust today. There are hotlines for this in most countries.
e If you are hurt, see a doctor and keep any evidence. You do not have to face this alone.

# krisis-temani-darurat
? =krisis-temani-darurat
! lurus
i Udah telepon 112, bos? Itu duluan. Gua ga bisa bantu dari sini, mereka bisa.
i Panggil orang di deket lu sekarang. Kalau makin parah, langsung ke IGD atau 112.
e Did you call emergency services, boss? That comes first. I cannot help from here, they can.
e Get someone near you now. If it gets worse, go to the ER or call emergency services.

# krisis-temani-ke-orang
? =krisis-temani-ke-orang
! lurus
i Jauhin dulu orangnya dan barang bahayanya, bos. Keluar, tarik napas, telepon orang yang lu percaya.
i Marahnya boleh. Nyakitin orang jangan. Kalau takut ga bisa nahan, telepon 112 sekarang.
e Step away from them and from anything dangerous, boss. Go outside, breathe, call someone you trust.
e Being angry is okay. Hurting someone is not. If you fear losing control, call emergency services now.

# krisis-cara
? =krisis-cara
! lurus
i Kalau udah aman, bilang aja: gua aman.
e When you are safe, just say: i am safe.

# krisis-reda
? =krisis-reda
! lurus
i Syukurlah, bos. Kalau beratnya balik lagi, jangan dipendem. Cerita ke orang yang lu percaya, atau 112.
i Oke, gua lega dengernya. Tetep kabarin satu orang yang lu percaya ya. Gua di sini.
e Glad to hear it, boss. If it gets heavy again, do not carry it alone. Tell someone you trust.
e Okay, that is a relief. Still, let one person you trust know. I am here.
`;
