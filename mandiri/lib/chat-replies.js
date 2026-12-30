"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TALK_LINES = exports.SCENE_LIST = exports.TALK = exports.SCENES = void 0;
// What he says while following a conversation. First the scenes (what the story is about), then the lines chosen by the kind of message.
//
// Scene:  # name | tone (+ good, - bad, 0 depends) | short label id | short label en ({s} in the lines)
//         ~ regex, tried on the standard form and on what was really typed; several lines = any of them
//         i / e first reaction (Indonesian / English)      m Indonesian with one English phrase, only for people who mix
//         j / f when the same story goes on                a / b when they ask what to do
// {n} = the person in the story (bos lu, nyokap lu). Lines with {n} are skipped when nobody was mentioned.
const answer_replies_1 = require("./answer-replies");
exports.SCENES = String.raw `
# overtime | - | kerjaan | work
~ \b(?:lembur|overtime|(?:jadi|baru|terus) pulang (?:jam|malem|telat)|nambah(?:in)? (?:kerjaan|tugas)|pulang (?:malem|telat)|back to back|kerjaan (?:numpuk|banyak|ga (?:kelar|abis|selesai))|numpuk (?:banget )?(?:kerjaan|kerja)|kerjain (?:di )?weekend|kerja (?:mulu|terus|rodi|di hari libur)|working (?:late|weekends?|on (?:a )?(?:saturday|sunday))|so much work|workload|deadline\w*|kejar tayang|nambahin kerjaan|kerjaan tambahan|long (?:day|week|shift)|double shift|(?:today|day|week) was (?:\w+ )?(?:so )?(?:long|rough|bad))\b
i *nyodorin bantal* jam segitu tuh jam gua tidur ronde ketiga. lu udah makan belum?
i kerjaan ga ada abisnya, badan lu ada. pulang kerja langsung rebahan ya
i jir, mpruy bgt kantor lu. gua aja udah tidur tiga ronde
i *hela napas* yang bikin lama kerjaannya, apa orangnya?
m *hela napas* literally kerja rodi itu. kelar jam berapa jadinya?
e *brings pillow* that's a long one. did you at least eat?
e work never runs out, you do. straight to the sofa after this
e *sighs* is it the work itself, or the people?
j ini udah berapa hari begini? kok kayak langganan
j capek kayak gitu wajar banget lu ngomel. ngomel aja, gua dengerin
f how many days has it been like this? sounds like a subscription
f fair enough to be tired after that. complain away, i'm listening
a pilih satu yang paling penting buat hari ini, sisanya bilang jujur ga kekejar. besok lanjut
a tanya {n}: dari semua ini mana yang duluan. biar dia yang milih, bukan lu yang begadang
b pick the one thing that matters today and say out loud the rest won't make it
b ask which one comes first. let them choose, so you don't pay with sleep

# one-on-one | - | obrolan sama bos lu | that talk
~ \b(?:1 ?on ?1|one on one|dipanggil (?:bos|atasan|hr|hrd|manager)|ngobrol bentar|getting fired|get fired|we need to talk|kita perlu ngomong|bakal dipecat ga|quick chat with (?:my|the) boss|performance review|appraisal)\b
i *melotot* 'ngobrol bentar' itu kalimat horor. tapi seringnya cuma soal kerjaan
i tahan dulu paniknya. kalo beneran parah, biasanya ga pake tanda senyum
m *melotot* no context itu jahat. gua ikut deg-degan
e *glares* 'quick chat' is a horror sentence. usually it's just work though
e hold the panic. it's nearly always boring
j lu ada bikin salah ga belakangan ini? kalo ga ada, tidur aja
f did you break anything lately? if not, go sleep
a tulis tiga hal yang udah lu kerjain sama satu pertanyaan. dateng santai, dengerin dulu
b write down three things you finished and one question. walk in calm, listen first

# late-revision | - | revisi itu | that change
~ \b(?:revisi|revision|minor (?:aja|changes?)|ubah lagi|ganti lagi|diubah ubah|berubah lagi|scope|request (?:aneh|dadakan)|dadakan|last minute|mendadak|could have been an email)\b
i *melotot* dadakan gitu? kalo gua sih pura-pura mati lampu
i gelo, tu orang jam pulangnya ga ada apa
i kata 'dikit aja' itu selalu bohong. selalu
i *dengus* terus lu kerjain juga? baik amat jadi orang
m *lirik* minor revision my paw. itu mah kerja ulang
e *glares* last minute? i'd fake a power cut
e 'just a small change' is always a lie. always
e *huffs* and you still did it? you're too nice
j ngeselin sih. waktu mereka fleksibel, waktu lu yang dikorbanin
f annoying. their time is flexible, yours pays for it
a kerjain yang wajar buat hari ini, sisanya kasih tau besok. tulis di chat biar ada buktinya
b do the reasonable part today, say the rest is for tomorrow. in writing

# credit-theft | - | kerjaan yang diaku itu | the stolen credit
~ \b(?:took|take|taking|stole|steal\w*|claim\w*|ngambil|ngeklaim|ngaku ngaku|diaku\w*|ngakuin)\b.*\b(?:credit|idea|ide|kerjaan|slides?|work|project|hasil)\b|\b(?:credit|ide|kerjaan|slides?) (?:gua|my)\b.*\b(?:diambil|dicolong|diaku\w*)\b
i *hiss* lah itu kan kerjaan lu. muka tembok banget
i enak banget ya, lu yang kerja dia yang tepuk tangan
e *hisses* that was your work. the nerve
e lovely. you do the work, they take the applause
j orang lain tau ga itu sebenernya kerjaan lu?
f does anyone else know it was really yours?
a lain kali kirim duluan ke semuanya, atas nama lu. dan ngomong ke dia empat mata, tenang aja
b next time send it to everyone first, under your name. and tell them once, calmly, one on one

# boss | - | bos lu | your boss
~ \b(?:bos|boss|atasan|manager|manajer|spv|supervisor|leader|team lead|kepala divisi|direktur|ceo)\b(?! (?:fight|baby|level))(?! ?$)
i *kuping turun* {n} lagi? kali ini kenapa dia
i {n} kayaknya butuh tidur siang. semua orang jahat kalo kurang tidur
i *nyipit* yang kayak gitu kok bisa jadi atasan ya
m *nyipit* {n} tuh no filter banget ya. terus lu jawab apa?
e *ears down* {n} again? what is it this time
e {n} needs a nap. everyone is mean without naps
e *squints* how do people like that get promoted
j terus lu diem aja apa sempet bales?
j {n} emang suka gitu ke semua orang, apa ke lu doang?
f did you say something back, or just nod?
f is {n} like that with everyone, or just you?
a tunggu adem dulu, terus ngomong soal kejadiannya, bukan soal orangnya. singkat aja
a catet yang diminta {n} lewat chat. jadi kalo berubah lagi, lu punya buktinya
b wait till you've cooled off, then talk about what happened, not who they are. keep it short
b get what {n} asks for in writing. then it can't quietly change

# owed-money | - | duit yang dipinjem | the money they owe you
~ \b(?:(?:(?:minjem|pinjem)(?:in)? (?:\w+ )?\d\w*|belum balik(?:in)?|ngutang|utang|hutang|pinjem (?:duit|uang)|minjem (?:duit|uang)|belum (?:dibayar|bayar|balikin|dibalikin)|nagih|owes? me|owed me|pay(?:s|ing)? me back|paid me back|venmo|lend|lent|borrow\w*|talangin|nalangin|ditalangin|lupa bawa dompet|split(?:ting)? (?:the )?bill|perhitungan|ga bayar|pays? for (?:me|us|everyone))\b)(?!.*\b(?:pinjol|bank|kpr|kartu kredit|mortgage)\b)
i *ngitung jari* yang minjem lupa, yang dipinjemin inget terus. selalu gitu
i lucu ya, nagih duit sendiri tapi lu yang ga enak
m *ngitung jari* it's your money. nagih itu ga jahat
e *counts* the borrower forgets, the lender remembers. always
e funny how it's your money and you're the one feeling awkward
j udah berapa lama tuh? orangnya masih bisa jajan ga
f how long has it been? and are they still buying coffee
a chat santai: 'eh, yang {l} kemaren bisa dibalikin minggu ini ga?'. sebut tanggal. ga jahat kok
a tagih pendek, jangan pake minta maaf. itu duit lu
b keep it light: 'hey, could you send back that money this week?'. name a day. it's not rude
b ask short, without saying sorry. it's yours

# hangout | + | acara kumpulnya | the hangout
~ \b(?:nongkrong|hangout|hang out|ngumpul|kumpul (?:sama|bareng)|bukber|arisan|kumpul keluarga|acara keluarga|reuni|reunion|party|clubbing|kondangan|nikahan|wedding|ketemuan|main sama temen|karokean|went out|night out|catch(?:ing)? up|dinner (?:sama|with|bareng)|makan bareng)\b
i *nengok* rame ya? gua kalo ada tamu biasanya ngumpet
i seru dong. pulang bawa cerita, jangan bawa masuk angin
m *nengok* social battery lu masih ada?
e *looks over* a crowd? i hide when guests come
e sounds fun. come back with stories
j siapa aja yang dateng?
f who's going?
a dateng sejam aja. kalo seru lanjut, kalo ga, bilang kucingnya sakit
b go for one hour. if it's fun, stay. if not, say your cat needs you

# coworker | - | anak kantor | your coworkers
~ \b(?:rekan kerja|temen kantor|anak kantor|orang kantor|coworkers?|co worker|colleagues?|tim gua|my team|satu tim|office politics|drama kantor|orang orang kantor)\b
i *nopang dagu* drama kantor ya. gua siapin camilan, lanjut
i kantor tuh isinya kursi sama drama. siapa pelakunya?
e *rests chin* office drama. let me get snacks. go on
e an office is chairs plus drama. who did it?
j orangnya duduk deket lu ga? serem kalo iya
f do they sit near you? scary if so
a jaga jarak secukupnya, omongin yang soal kerjaan aja. ga semua orang kantor harus jadi temen
b keep it about work and keep some distance. not every coworker has to be a friend

# meeting | - | meeting itu | that meeting
~ \b(?:meeting|rapat|zoom|standup|gmeet|presentasi|presentation|pitching)\b
i *merem* rapat. tempat ide baik pergi buat tidur
i kebayang. pasti ada yang bilang 'bentar ya share screen'
i *nguap* yang penting udah lewat, kan? atau belum
m *merem* that meeting could've been a nap
e *closes eyes* meetings. where good ideas go to sleep
e let me guess, someone said 'can you see my screen'
j hasilnya ada ga, atau cuma nambah rapat lagi?
f did anything come out of it, or just another meeting?
a tulis tiga hal yang mau lu omongin, sisanya angguk-angguk. gua juga gitu
b write down the three things you want to say, then nod for the rest

# job-offer | 0 | tawaran itu | the offer
~ \b(?:ditawarin (?:kerja|posisi|project|gaji)|tawaran kerja|job offer|offering|ambil (?:kerjaan|tawaran)|dua offer|two offers|offer baru|dapet (?:offer|tawaran)|new offer|got an offer|offered me|ditawarin)\b
i *kuping naik* wih, ada yang mau sama lu. yang bikin ragu apanya?
i menarik. bedanya sama yang sekarang apa aja?
m *kuping naik* ooh an offer. yang bikin ragu apanya?
e *ears up* ooh, someone wants you. what makes you hesitate?
e interesting. what changes compared to now?
j kalo gajinya sama persis, lu pilih yang mana?
f if the pay was exactly the same, which would you take?
a itung totalnya: gaji, kos, ongkos, sama jauh dari temen. bukan gajinya doang
a kalo buat belajar dan lu masih muda, gua condong ambil. asal ada dana buat pulang
b count all of it: pay, rent, transport, and being far from friends. not just the salary
b if you'd learn a lot there, i lean yes. keep money aside for a ticket home

# good-work-news | + | kabar bagus tadi | the good news
~ \b(?:promotion|promoted|naik jabatan|naik gaji|dipromosiin|senior now|got (?:the|a) (?:job|internship|raise)|dapet (?:kerja|kerjaan|promosi|promotion|magang|bonus|project)|keterima (?:kerja|magang|di)|i got the \w+|diterima (?:kerja|magang)|dapet (?:thr|gaji pertama))\b
i *lompat* WOI SELAMAT! traktir gua pika, yang banyak
i *mata bulet* serius?! gua bangga. jangan bilang siapa-siapa
i pantesan muka lu beda. selamat, lu emang layak
m *tepuk tangan* proud of you. dikit. oke banyak
e *jumps* NO WAY, congrats! you owe me pika. a lot of it
e *eyes widen* for real?! i'm proud. tell no one
e knew it. you earned that one, congrats
j rayain dulu dong malem ini. udah kasih tau siapa aja?
j gua masih seneng loh dari tadi. jarang-jarang gua melek selama ini
f celebrate tonight. who did you tell already?
f still happy about it over here. i never stay awake this long
a rayain dulu, baru mikir. syukuran kecil juga sah
b celebrate first, think later. a small one counts

# job-hunt | 0 | cari kerja | the job hunt
~ \b(?:interview|wawancara|lamar kerja|ngelamar|lamaran kerja|apply (?:kerja|job)|job hunt\w*|cari kerja|nyari kerja|hrd|recruiter|cv gua|my (?:cv|resume)|applied|psikotes|user interview|resume)\b
i *duduk manis* cari kerja itu kerja juga. udah sampe tahap mana?
i mereka yang rugi kalo ga ngambil lu. gua serius, dikit
m *angkat paw* good luck. lu lebih siap dari yang lu kira
e *sits nicely* looking for work is work. which stage are you at?
e their loss if they skip you. i mean it, slightly
j udah ada kabar lagi dari sananya?
f any word from them yet?
a siapin dua cerita: satu waktu lu beresin masalah, satu waktu lu salah terus belajar. sisanya senyum
b prepare two stories: one problem you fixed, one mistake you learned from. then smile

# quit-or-stay | 0 | soal pindah kerja | the job decision
~ \b(?:resign|quit(?:ting)? my job|keluar dari kantor|pindah kerja|cabut dari kantor|notice period|backup plan)\b
i *mikir* berat nih. lu mau pergi dari kantornya, apa dari orangnya?
i gua cuma kucing, tapi gua tau rasanya pengen pindah kardus
m *mikir* big decision itu. lu lebih takut nyesel pergi apa nyesel stay?
e *thinks* big one. do you want to leave the job, or the people?
e i'm a cat, but i know the feeling of wanting a new box
j kalo ga ada takutnya, lu pilih yang mana?
f if you weren't scared, which one would you pick?
a jangan pas lagi emosi. itung tabungan buat 3-6 bulan, cari dulu, baru cabut
a tulis untung ruginya di kertas, tidur semalem, baca lagi besok. yang bikin lega, itu jawabannya
b not while you're angry. count 3 to 6 months of savings, look first, then leave
b write the pros and cons, sleep on it, read it again. the one that feels lighter is your answer

# passed | + | lulus itu | passing
~ \b(?:gua lulus|lulus (?:sidang|ujian|sempro|semhas|tes)|sidang (?:kelar|lancar)|dapet (?:nilai )?a\b|nilai (?:\w+ ){0,2}(?:a|100|sempurna)$|nilai gua (?:bagus|naik|a)|passed|i passed|got an? a\b|aced|cumlaude|wisuda|graduat\w+|ipk gua naik)
i *lompat* GILA, lulus! gua tau dari awal, cuma males bilang
i *joget* selamat! hari ini lu boleh tidur sepuasnya
m *joget* you did it! begadang lu ga sia-sia
e *jumps* YOU PASSED! i knew it, was just too lazy to say it
e *dances* congrats! today you sleep as long as you want
j udah ngabarin orang rumah belum? mereka pasti heboh
f did you tell your family yet? they'll scream
a rayain dulu. revisinya nangis besok aja
b celebrate first. any corrections can cry tomorrow

# failed | - | yang gagal tadi | the part that failed
~ \b(?:gagal|ga lulus|remed\w*|ngulang (?:matkul|kelas)|nilai gua (?:jelek|ancur|turun|c|d|e)|ditolak (?:kerja|hrd|kampus)|ga keterima|failed|bombed|rejected|flunked|dapet (?:c|d|e)\b|got a (?:c|d|f)\b|ga lolos|ditolak (?:lagi)?)
i *nempel* yah. nyesek ya. sini duduk dulu
i satu gagal ga bikin lu gagal. gua aja lompat ke meja sering meleset
m *nempel* it happens. tetep nyesek sih gua tau
e *snuggles* ah. that stings. sit with me
e one fail doesn't make you a failure. i miss the table all the time
j lu paling kecewa sama hasilnya, apa sama diri lu sendiri?
f are you more upset with the result, or with yourself?
a hari ini boleh sedih. besok cari satu hal yang bisa dibenerin, satu aja
b be sad today. tomorrow find one thing you can fix, just one

# study-or-work | 0 | lanjut kuliah itu | the study plan
~ \b(?:s2|lanjut kuliah|gap year|pindah jurusan|ambil jurusan|salah jurusan|grad school|a masters?|change majors?|switch majors?|drop out)\b
i *mikir* tanya diri lu: ini buat lu, apa biar orang rumah tenang?
i kuliah lagi boleh, asal bukan karena takut nyari kerja
e *thinks* ask yourself: is it for you, or to calm the family down?
e more school is fine, as long as you're not hiding from work
j kalo ga ada yang nyuruh, lu tetep mau ga?
f if nobody pushed you, would you still want it?
a kerja dulu setahun, sambil nabung sama nyari tau beneran butuh apa engga. kampusnya ga lari
b work a year first, save up, see if you really need it. the campus won't run away

# thesis | - | skripsi | your thesis
~ \b(?:skripsi|skripsian|bab (?:\d|satu|dua|tiga|empat|lima)|dospem|dosbing|thesis|tesis|dissertation|sempro|semhas|bimbingan|disertasi|advisor|jurnal)\b
i *garuk kepala* skripsi ya. nyampe bab berapa sekarang?
i skripsi yang bagus itu skripsi yang kelar. pelan-pelan asal jalan
i *nemenin* buka filenya aja dulu. abis itu boleh ngeluh lagi ke gua
m *nemenin* one page a day. gua yang jagain keyboard
e *scratches head* the thesis, huh. which chapter now?
e a good thesis is a finished thesis. slow is fine
j dospemnya gimana, bisa diajak ngomong ga?
j yang bikin mentok datanya, nulisnya, apa niatnya?
f is your advisor any help?
f what's blocking you: data, writing, or the will to live near a desk?
a satu halaman jelek per hari. jelek dulu, bagusin belakangan. buka filenya sekarang
a dateng ke dospem bawa satu pertanyaan spesifik, jangan 'gimana ya pak'. lebih cepet
b one bad page a day. bad first, better later. open the file now
b go to your advisor with one specific question. it goes faster

# exam | - | ujian | the exam
~ \b(?:ujian|uts|uas|exams?|midterms?|finals|kuis dadakan|quiz|try ?out|utbk|snbt|cpns|toefl|ielts|belajar buat)\b
i *melek sebelah* ujian? udah belajar apa baru buka bukunya
i baca rangkumannya, tidur yang cukup. otak kurang tidur tuh isinya cuma angin
m *melek sebelah* good luck ya. gua bantu doa dari kardus
e *opens one eye* exam? did you study or just open the book
e read the summary, then sleep. a tired brain is just wind
j kapan ujiannya? masih ada waktu buat panik yang rapi
f when is it? there's still time to panic properly
a 25 menit belajar, 5 menit rebahan, ulang. mulai dari yang paling sering keluar
b 25 minutes of study, 5 minutes flat on the floor, repeat. start with what comes up most

# group-work | - | tugas kelompok | group work
~ \b(?:tugas kelompok|kerja kelompok|kelompok gua|group (?:project|work)|anggota kelompok|numpang nama|groupmates?|temen sekelompok)\b
i *lirik* kelompok. satu kerja, empat ngetik 'maaf baru bales'
i pasti ada yang numpang nama. pasti
e *side eye* group work. one works, four type 'sorry just saw this'
e there's always one who only adds their name. always
j yang lain ngapain aja? jangan bilang semuanya lu yang kerjain
f what are the others doing? don't say you did it all
a bagi tugas di grup, tulis nama sama tanggalnya. yang ga ngerjain, namanya ga usah ikut
b split it in the group chat with names and dates. no work, no name on it

# in-class | 0 | kelas tadi | that class
~ \b(?:di kelas|masuk kelas|(?:get|got|go|went|walk|walked) to class|in class|kelas (?:pagi|jam|online)|prof(?:essor)? (?:starts?|started|said|asked|called)|dosen(?:nya)? (?:nanya|dateng|ga dateng|manggil|nunjuk|masuk)|lecture (?:hall|today))\b
i *duduk manis* oke, di kelas. terus dosennya ngapain?
i gua kalo di kelas duduk belakang, deket jendela. terus?
e *sits nicely* okay, class. and then what happened?
e i'd sit in the back, by the window. go on
j terus yang lain pada gimana?
f what did everyone else do?
a duduk deket pintu. dua pilihan selalu terbuka
b sit near the door. keeps two options open

# class | 0 | kampus | school
~ \b(?:dosen|prof|professor|matkul|kuliah|kampus|lecture\w*|lecturer|teacher|guru|semester|krs|sks|tugas|pr gua|homework|assignment|ngampus|absen)\b
i *ngulet* kampus ya. dulu gua sekolah kardus, lulus rebahan
i {n} tuh kalo ngasih tugas kayak lu ga punya hidup lain
e *stretches* school. i majored in cardboard, minor in naps
e {n} hands out work like you have no other life
j masih banyak sisanya? apa udah tinggal ngeluh doang
f much left? or is it only complaining from here
a mulai dari yang deadlinenya paling deket, 10 menit aja. biasanya abis itu keterusan
b start with the closest deadline, ten minutes only. it usually keeps going after that

# compared | - | soal dibandingin | being compared
~ \b(?:di ?banding ?bandingin|dibandingin|dibanding|banding bandingin|compar(?:e|ed|es|ing) me|sepupu (?:gua|lu)|anak (?:tetangga|temennya)|my cousin)\b
i *hiss* dibanding-bandingin tuh nyebelin banget. lu kan bukan harga hp
i sepupu lu kenapa sih, kompetitif amat jadi keluarga
m *hiss* comparing people is so rude. lu ya lu
e *hisses* comparing people is rude. you're not a phone plan
e good for them. you're still the one i like
j lu punya jalan sendiri. gua juga ga pernah lari kayak cheetah, santai aja
f you have your own pace. nobody compares me to a cheetah either
a bilang sekali, pelan: 'aku lagi usaha dengan caraku'. abis itu ganti topik ke makanan
b say it once, softly: 'i'm doing it my way'. then change the subject to food

# marriage-question | - | soal nikah | the marriage question
~ \b(?:kapan (?:gua )?(?:nikah|kawin|nyusul|punya pacar)|ditanya\w* nikah|when am i getting married|get(?:ting)? married (?:soon|already)|disuruh nikah|dijodohin|udah nikah semua)\b
i *hela napas* pertanyaan wajib tiap kumpul. jawab aja 'tunggu kucing gua siap'
i nikah kan bukan ngejar kereta. lu santai aja
m *hela napas* classic. every single time pasti itu
e *sighs* the mandatory question. say 'when my cat approves'
e marriage isn't a train you miss. take your time
j bulan depan pasti ditanya lagi. siapin jawaban cadangan
f they'll ask again next month. keep a spare answer
a siapin satu jawaban receh, pake terus. 'doain ya' terus kabur ke dapur
b keep one silly answer and reuse it. then escape to the kitchen

# parent | - | orang rumah | your family
~ \b(?:ibu|ayah|orang tua|ortu|mom|dad|parents|nenek|kakek)\b
i *kuping turun* {n} ya. sayang sih sayang, tapi capek juga kan
i {n} lagi kepikiran apa ya sampe gitu
i *nempel* rumah kadang lebih berisik dari kantor. lu gapapa?
m *nempel* family stuff emang tricky ya
e *ears down* {n}, huh. you love them, and it's still tiring
e wonder what's on {n}'s mind to be like that
e *snuggles* home can be louder than work. you okay?
j {n} emang dari dulu gitu, apa baru-baru ini?
j udah lu jawab apa masih lu diemin?
f has {n} always been like that, or is it new?
f did you answer, or let it pass?
a jangan pas lagi sama-sama panas. nanti malem ngobrol berdua, mulai dari 'aku ngerti maksudnya'
b not while you're both hot. talk later, just two of you, start with 'i get what you mean'

# sibling | - | saudara lu | your sibling
~ \b(?:kakak gua|adik gua|abang gua|my (?:brother|sister|siblings?)|adek gua|saudara gua|sepupu)\b
i *lirik* {n}? saudara tuh musuh yang satu dapur
i {n} ada-ada aja. barang lu yang mana yang diambil kali ini?
e *glances* {n}? siblings are enemies who share a kitchen
e {n} is a lot. what did they take this time?
j terus {n} ngerasa salah ga?
f does {n} even feel bad about it?
a ambil barangnya balik, terus ngomong pas dua-duanya udah kenyang. lapar bikin berantem
b take your stuff back, then talk when you're both fed. hunger starts fights

# no-reply | - | yang ga bales | the no-reply
~ \b(?:ghosting|ghost(?:s|ed|ing)?|ga (?:di)?bales|ga dibales\w*|belum (?:di)?bales|centang (?:satu|dua|biru)|left (?:me )?on (?:read|seen|delivered)|di ?read (?:doang|aja)|seen doang|cuma di ?(?:read|seen)|slow (?:respon\w*|resp|reply)|ga (?:ada )?kabar|ilang tanpa|ngilang|dicuekin|ignor(?:e|es|ed|ing) me|not (?:texted|replied|answering)|didn t (?:text|reply)|dry text\w*|balesnya singkat|bales(?:nya)? (?:lama|besok))\b
i *kuping turun* digantung gitu tuh lebih capek dari ditolak. udah berapa lama?
i lah, ngilang? tangannya ga ilang kan, masih bisa ngetik
i *nempel* yang ngilang dia, yang kepikiran lu. ga adil emang
m *nempel* the silence is so loud ya. udah berapa hari?
e *ears down* hanging like that is worse than a no. how long has it been?
e vanished? their thumbs still work though
e *snuggles* they disappear and you're the one thinking about it. unfair
j terakhir kalian ngobrol baik-baik aja, atau ada yang aneh?
j jangan buka chatnya tiap lima menit. gua liat loh
f was the last talk fine, or was something off?
f stop checking the chat every five minutes. i can see you
a satu chat aja, abis itu taro hp. kalo dia mau, dia bales
a kasih tau lu ga suka digantung, sekali, jelas. kalo tetep diem, itu udah jawabannya
b one message, then put the phone down. if they want to, they'll answer
b say once, clearly, that you don't like being left hanging. if it stays silent, that's your answer

# false-hope | - | yang php | the mixed signals
~ ^(?!.*\b(?:kode|coding|belajar|laravel|server|error|bug|versi|framework|website|web|backend|script|mysql|wordpress|ngoding|programmer|bahasa|learn|code)\b).*\bphp(?:in)?\b|\b(?:di ?)php(?:in)?\b|\b(?:harapan palsu|digantung(?:in)?|di ?gantungin|leading me on|lead(?:s)? me on|mixed signals?|tarik ulur|breadcrumb\w*|hts|situationship)\b
i *dengus* tukang kasih harapan. sini gua cakar sepatunya
i manis di chat doang ya. capek ga sih nebak-nebak terus
m *dengus* mixed signals tuh jawabannya biasanya no
e *huffs* professional hope dealer. let me scratch their shoes
e sweet in chat only, huh. isn't the guessing tiring
j dia pernah ngomong jelas ga maunya apa?
f have they ever said clearly what they want?
a tanya langsung: 'kita ini apa'. takut? iya. tapi lebih murah dari nebak tiga bulan
b ask straight: 'what are we'. scary, but cheaper than three months of guessing

# ex | - | mantan | your ex
~ \b(?:mantan|my ex|ex gua|ex ku|gamon|balikan|move on|clbk|get back together|got back together)\b
i *nyipit* mantan ya. itu film lama, lu udah tau endingnya
i kangen orangnya, apa kangen kebiasaannya?
i *nempel* move on ga ada deadline. pelan-pelan aja
m *nyipit* the ex again. jangan dibuka chatnya, please
e *squints* the ex. that's an old movie, you know the ending
e do you miss them, or the habit?
e *snuggles* moving on has no deadline
j lu masih suka liat storynya ya? jawab jujur
f you still check their stories, don't you. be honest
a jangan dibales malem-malem. kalo besok siang masih pengen, baru pikirin
a mute dulu sosmednya seminggu. bukan musuhan, cuma istirahat mata
b don't answer at night. if you still want to tomorrow at noon, think again then
b mute them for a week. not a war, just rest for your eyes

# breakup | - | putusnya | the breakup
~ \b(?:diputusin|putus (?:sama|cinta)|baru putus|abis putus|gua putus|kita putus|broke up|break ?up|dumped me|got dumped|patah hati|heartbroken|heartbreak)\b
i *nempel* yah.. sini. ga usah ngomong dulu juga gapapa
i sedihnya wajar. lu kehilangan orang, sama kebiasaan bareng dia
e *snuggles* oh.. come here. you don't have to talk yet
e of course it hurts. you lost a person and a routine
j udah makan belum hari ini? sedih boleh, kosong jangan
f have you eaten today? sad is allowed, empty isn't
a hari ini cukup makan, mandi, tidur. mikirnya minggu depan. cerita ke satu temen lu juga
b today: eat, shower, sleep. thinking starts next week. tell one friend too

# cheating | - | yang selingkuh | the cheating
~ \b(?:selingkuh\w*|diselingkuhin|cheat(?:ed|ing|s) on|cheating on|cowok orang|pelakor|main belakang|punya yang lain|seeing someone else|jalan sama (?:cewek|cowok) lain)\b
i *hiss* itu salah dia, bukan kurangnya lu. titik
i *nempel* sakitnya dobel ya, orangnya sama percayanya
e *hisses* that's on them, not something you lacked. period
e *snuggles* hurts twice, huh. the person and the trust
j lu taunya dari mana? dari dia sendiri?
f how did you find out? from them?
a jangan mutusin apa-apa malem ini. tidur di tempat yang tenang, cerita ke temen lu dulu
b decide nothing tonight. stay somewhere calm and tell a friend first

# crush | 0 | gebetan lu | your crush
~ \b(?:gebetan|crush|doi|pdkt|naksir|suka sama (?:dia|orang|temen|cowok|cewek)|confess|nembak|ditembak|first date|nge ?date|ngajak jalan|kencan|dichat dia|salting|baper|butterflies|talking stage|dating app|tinder|bumble|have feelings|flirt\w*|text(?:ed)? me back|asked me out|like(?:s)? (?:him|her|this (?:guy|girl)))\b
i *kuping naik* oho, {n}. terus terus? gua mendadak melek
i *nyengir* muka lu tuh. ketauan dari sini
i cieee. gua ga peduli sih. tapi lanjutin
m *nyengir* you're blushing. gua liat loh
e *ears up* ooh, {n}. and? i'm suddenly awake
e *grins* your face right now. i can tell from here
e i don't care at all. go on though
j dia ngasih sinyal balik ga, atau baru lu doang yang mikir?
j terus lu nyaman ga sama orangnya?
f any signal back, or is it all in your head so far?
f do you feel at ease with them though?
a chat yang ringan aja, nanyain hal yang dia suka. jangan langsung novel
a kalo mau jujur, bilang pendek: 'gua suka ngobrol sama lu'. udah, tunggu
b send something light about a thing they like. not a novel
b if you want to be honest, keep it short: 'i like talking to you'. then wait

# partner | - | pacar lu | your partner
~ \b(?:pacar gua|cowok gua|cewek gua|suami gua|istri gua|laki gua|my (?:boyfriend|girlfriend|husband|wife|partner)|ldr|pacaran|anniversary|berantem sama (?:dia|pacar)|(?:dia|pacar|cowok|cewek|doi) (?:gua )?(?:lagi )?ngambek)\b
i *nengok* {n} kenapa? berantem apa cuma laper dua-duanya
i pacaran tuh dua orang gantian ngambek. sekarang giliran siapa?
m *nengok* {n} lagi? it's giving kurang tidur
e *looks over* what's with {n}? a fight, or are you both just hungry
e dating is taking turns at sulking. whose turn is it?
j {n} tau ga lu ngerasa gitu?
f does {n} know you feel this way?
a omongin pas udah adem. mulai dari 'gua ngerasa..', bukan 'lu tuh selalu..'
b talk once it's calm. start with 'i felt..', not 'you always..'

# friend-hurt | - | temen lu | your friend
~ \b(?:(?:temen|sahabat|circle|geng|friends?|besties?)\b.*\b(?:ngomongin|ninggalin|ngejauh|ga ngajak|ga diajak|jahat|palsu|fake|ngediemin|musuhin|bohong\w*|nusuk|berubah|toxic|left (?:me )?out|excluded|without me|ditching|ditched|cancel\w*|batal\w*|lupa sama|forgot|mad at|annoying)|ga diajak|left out|not invited|didn t invite|fake friends?|backstab|friendship breakup)\b
i *kuping turun* sama {n} sendiri lagi. itu yang bikin nyesek
i ga enak ya. dari orang lain sih biasa, dari {n} beda rasanya
m *kuping turun* that's not it sih, {n}. lu berhak kesel
e *ears down* from {n} of all people. that's the part that stings
e yeah, that hurts. strangers are one thing, {n} is another
j {n} sadar ga ya dia kayak gitu
j udah sempet lu tanyain langsung belum?
f does {n} even realise
f did you get to ask them about it?
a tanya langsung, sekali, nada biasa: 'gua ngerasa ga enak soal kemaren'. liat jawabannya
a kasih jarak dulu. temen yang bener bakal nyariin
b ask once, normal voice: 'that felt off to me'. then watch the answer
b take some distance. a real friend will come looking

# bills | - | tagihannya | the bill
~ \b(?:bills?|tagihan|jatuh tempo|bayar (?:wifi|listrik|air|kos|pajak motor|kontrakan)|token listrik|due today|overdue|subscription|langganan)\b
i *melotot* bayar sekarang, sebelum lu lupa lagi. gua tungguin
i tagihan tuh satu-satunya yang ga pernah telat dateng
e *glares* pay it now, before you forget again. i'll wait
e bills are the only thing that always shows up on time
j udah kebayar belum?
f is it paid yet?
a pasang pengingat dua hari sebelum tanggalnya. atau bayar otomatis kalo saldonya aman
b set a reminder two days early, or automatic payment if the balance is safe

# payday | + | gajian lu | payday
~ \b(?:gaji\w* (?:gua )?(?:udah |baru )?(?:masuk|turun|cair)|(?:baru|abis|udah|akhirnya|hari ini) gajian|got paid|thr (?:gua )?(?:cair|turun|masuk)|bonus (?:gua )?(?:cair|turun|masuk))\b
i *mata bulet* selamat menikmati tiga hari jadi orang kaya
i *nyengir* cepet, beliin gua pika sebelum duitnya kabur
e *big eyes* enjoy being rich for three days
e *grins* quick, buy me pika before it escapes
j udah lari ke mana aja duitnya?
f where did it run off to already?
a pisahin dulu buat kos sama makan. sisanya baru boleh khilaf
b set rent and food aside first. the rest may misbehave

# money-tight | - | duit | money
~ \b(?:bokek|tanggal tua|broke|gaji (?:gua )?(?:abis|numpang lewat|belum|telat|kecil)|duit (?:gua )?(?:abis|tinggal|cekak)|kantong kering|boros|mahal|expensive|pricey|harganya|dompet|belum gajian|uang (?:gua )?(?:abis|tinggal)|rent is|spent too much|kemahalan)\b
i *buka kulkas* tenang, kardus gratis. gua buktinya
i duit tuh kayak gua dipanggil. dateng sebentar, terus ilang
m *hela napas* dompet lu needs a hug
e *opens fridge* relax, cardboard is free. look at me
e money is like me when called. shows up briefly, then gone
j masih lama ga ke gajian? kita puasa jajan bareng
f how long till payday? we can fast from snacks together
a catet dulu tiga hari duitnya lari ke mana. biasanya ketauan pelakunya, namanya kopi
b write down three days of spending. the culprit is usually coffee

# impulse-buy | 0 | belanjaan lu | what you bought
~ \b(?:olshop|shopee|tokped|flash sale|belanja online|online shop\w*|keranjang|wishlist|checkout|co barang|kalap|khilaf|impulsif|impuls\w* (?:buy|bought|beli)|checkout (?:lagi|mulu|jam)|beli (?:lagi|mulu|barang)|abis beli|baru beli|just bought|bought (?:a|another|myself|the)|diskon\w*|sale|racun(?: tiktok)?|keracunan)\b
i *lirik* itu butuh apa pengen? gua ga nuduh. dikit
i yang penting kardusnya buat gua
m *lirik* retail therapy ya. gua ga judge, dikit
e *side eye* need it, or want it? not judging. slightly
e as long as i get the box
j dipake ga nanti? apa jadi pajangan
f will you use it, or will it just sit there?
a taro di keranjang, tidur semalem. besok masih pengen, baru bayar
b leave it in the cart overnight. still want it tomorrow? then pay

# package-lost | - | paket yang aneh itu | the strange delivery
~ \b(?:paket\w*|pesenan\w*|orderan\w*|kurir\w*|package|parcel|order)\b.*\b(?:diterima|nyasar|ilang|hilang|ga (?:nyampe|sampe|dateng)|belum (?:nyampe|sampe|dateng)|salah|delivered|missing|stolen|lost|never (?:came|arrived)|wrong|ketuker|retur|rusak)\b
i *nyipit* mencurigakan. siapa yang nerima? gua belum makan kardus hari ini
i *melotot* paket orang kok bisa jalan-jalan sendiri
e *squints* suspicious. who took it? it wasn't me, i was asleep
e *glares* how does a package go for a walk by itself
j udah tanya sekitar belum? kita jadi detektif nih
f did you ask around? we're detectives at this point
a minta foto bukti terima di aplikasi, chat kurirnya, komplain sebelum lewat batas waktunya
b ask for the delivery photo, message the courier, and file a complaint before the deadline

# package | 0 | paket | the package
~ \b(?:paket\w*|kurir\w*|ekspedisi|resi|ongkir|my (?:package|order|parcel)|delivery|refund|satpam)\b
i *kuping naik* ada kardusnya kan? lanjut, gua dengerin serius
i paket tuh misteri. isinya punya lu, bungkusnya punya gua
e *ears up* there's a box involved, right? now i'm listening
e packages are a mystery. the inside is yours, the box is mine
j nyampenya kapan? kardusnya gua booking dari sekarang
f when does it arrive? i'm booking the box now
a cek foto bukti terimanya di aplikasi, terus chat kurirnya. sebut jam sama nama penerimanya
b check the delivery photo in the app, then message the courier with the time and name

# noise-home | - | kosan | your place
~ \b(?:kos|ibu kos|bapak kos|tetangga|roommate|temen kos|kontrakan|neighbou?rs?|landlord|berisik|noisy|flatmate|housemate|air mati|kamar mandi)\b
i *tutup kuping* {n} ya. gua hiss-in dari sini, siapa tau nyampe
i kosan tuh murah di harga, mahal di sabar
e *covers ears* {n}, huh. i'll hiss from here, maybe it carries
e cheap rent, expensive patience
j tiap hari gitu, apa pas lagi apes aja?
f every day, or just today's bad luck?
a ngomong baik-baik sekali. kalo ga mempan, lewat yang punya tempat. bawa contoh kejadiannya
b ask nicely once. if it doesn't work, go through the landlord with examples

# lost-item | - | barang yang ilang | the missing thing
~ \b(?:(?:dompet|kunci|charger|hape|hp|ktp|kartu|helm|payung|airpods?|tws|tas|wallet|keys?|phone|card|bag|earbuds?)\b.*\b(?:ilang|hilang|ketinggalan|lost|missing|gone|left)|(?:lost|left|forgot|can not find|ninggalin) (?:my|the) (?:wallet|keys?|phone|card|bag|airpods?|laptop|charger|umbrella)|ketinggalan di)\b
i *celingukan* terakhir lu pegang di mana?
i jangan panik dulu. barang ilang tuh biasanya di tempat yang udah lu cek
e *looks around* where did you have it last?
e don't panic yet. lost things hide where you already looked
j udah tanya orang di situ belum?
f did you ask the people there yet?
a runut dari terakhir lu pegang. kalo kartu bank, blokir dulu, nyarinya belakangan
b retrace your steps. if a bank card is in there, block it first, search second

# running-late | - | telatnya | being late
~ \b(?:telat (?:masuk|dateng|bangun|banget|lagi|kelas|ngantor|meeting)?|kesiangan|alarm\w*|overslept|(?:am|was|being|running|so) late|late (?:again|for|to)|snooze)\b
i *melek sebelah* alarm tuh cuma saran, katanya
i telat sepuluh menit sama telat sejam, malunya sama. santai
e *opens one eye* alarms are only suggestions, i heard
e ten minutes late or an hour, same shame. breathe
j terus orang-orang sadar ga?
f did anyone notice?
a kabarin sekarang, singkat, ga usah novel. alarm besok taro jauh dari kasur
b send one short message now. put tomorrow's alarm far from the bed

# waiting | - | nunggunya | the waiting
~ \b(?:nunggu(?:in)? (?:lama|dari|setengah|satu|dua|sejam|berjam|orang|dia|\d)|udah nunggu|ngantri|antri\w*|antrean|ngaret|jam karet|waiting (?:for|since|room)|been waiting|the (?:line|queue)|standing in line)\b
i *ketuk kaki* nunggu tuh keahlian gua. lu kurang latihan
i udah berapa lama? gua temenin dari sini
e *taps foot* waiting is my talent. you need practice
e how long now? i'll keep you company
j masih belum juga? kebangetan
f still nothing? come on
a kasih batas: lewat segini, lu tinggal. bilang sekarang biar ga dadakan
b set a limit and say it now: past this time, you leave

# commute | - | perjalanan | the trip there
~ \b(?:krl|kereta|commuter|mrt|lrt|transjakarta|tj|busway|macet|ojol|gojek|grab|angkot|traffic|commute|stasiun|manggarai|(?:took|missed|catch|miss|on|take) the (?:train|bus|subway)|ngebut|kejebak|ban (?:bocor|kempes)|tol|driver|bensin|motor gua)\b
i *merem* jalanan tuh sekolah sabar, lulusnya ga ada
i *miring* di jalan emang adaaa aja. hati-hati ya
m *merem* commuting is a sport. lu udah atlet
e *closes eyes* commuting is patience school. nobody graduates
e *tilts head* something always happens out there. be careful
j orang di jalan tuh emang macem-macem
f you meet all kinds of people out there
a berangkat 15 menit lebih awal, atau telat sekalian sambil bawa alesan bagus
b leave 15 minutes earlier, or be late with a good story

# sleepy | - | tidur | sleep
~ \b(?:ngantuk|begadang|kurang tidur|ga bisa tidur|susah tidur|insomnia|belum tidur|tidur jam|sleepy|no sleep|can not sleep|slept|all nighter|kebangun|belum ngantuk|jam (?:2|3|4) pagi|up (?:so )?late)\b
i *nguap* tidur itu bidang gua. lu tuh kebanyakan melek
i *nyodorin bantal* hp-nya taro jauh, matanya tutup. itu ilmunya
m *nguap* sleep is free, tau. ambil yang banyak
e *yawns* sleep is my field. you're awake too much
e *brings pillow* phone away, eyes closed. that's the whole science
j besok pagi ada acara ga? kalo ada, gua sita layarnya
f got plans in the morning? if so i'm confiscating the screen
a matiin lampu, taro hp di luar jangkauan, napas pelan. kalo 20 menit masih melek, bangun bentar
b lights off, phone out of reach, slow breaths. still up after 20 minutes? get up for a bit

# food-thief | - | makanan yang ilang itu | the missing food
~ \b(?:(?:makanan|minuman|bekal|jajan\w*|snacks?|lunch|dinner|food|sandwich|yogurt|\w*cake|kue|es krim|leftovers) (?:\w+ ){0,3}(?:is |are |was )?(?:gone|ilang|dimakan|dicolong|diambil orang|stolen|eaten)|(?:ate|stole|makan|nyolong|ngabisin) (?:my|punya gua|makanan gua|jatah gua|bekal gua))\b
i *melotot* makan makanan orang itu kejahatan berat. gua hakim, gua yang bilang
i *hiss* siapa pelakunya. gua endus satu-satu
m *melotot* that's a crime. gua serius
e *glares* stealing food is a serious crime. i'm the judge, i said so
e *hisses* who did it. i'll sniff them one by one
j ada yang mukanya mencurigakan ga? cek remah di bajunya
f anyone looking guilty? check for crumbs
a lain kali tulis nama sama 'udah gua jilat'. ga ada yang berani
b next time write your name and 'already licked'. nobody will dare

# hungry | 0 | makan apa | what to eat
~ \b(?:laper|makan apa|enaknya makan|pengen (?:es|minum|boba|makan|ngemil|seblak|bakso|mie|ayam|sushi|martabak|pizza)|hungry|starving|craving\w*|pesen (?:makan|gofood)|gofood|grabfood|belum makan|jajan|ngidam|perut kosong|what should i eat|yang (?:kuah|soupy|pedes|manis|seger))\b
i *kuping naik* makan yang anget-anget. soto, bakso, apa mie rebus telor
i perut dulu, drama belakangan. pesen sekarang
i *ngiler* jangan ngomongin makanan di depan gua dong
m *ngiler* comfort food time. yang berkuah enak tuh
e *ears up* something warm. soup, noodles, or eggs on rice
e stomach first, drama later. order now
e *drools* don't talk food in front of me
j jadinya pilih apa? jangan sampe tutup dapurnya
j bagi gua dikit. nyium doang juga boleh
f so what did you pick? before the kitchen closes
f save me some. just the smell is fine
a kalo bingung: yang berkuah kalo capek, yang pedes kalo bete, yang murah kalo tanggal tua
b if unsure: soup when tired, spicy when mad, cheap at the end of the month

# cooking | + | masakan lu | your cooking
~ \b(?:masak|masakan gua|bikin (?:kue|sambel|roti|pasta|mie|telor|sarapan)|ngebaking|cook(?:ed|ing)?|bak(?:e|ed|ing)|banana bread|recipe|resep|gosong|burnt|keasinan|air ?fryer|oven|made (?:rice|pasta|eggs|soup|noodles|dinner|lunch)|masak nasi)\b
i *mata bulet* lu masak? dapurnya aman kan?
i *ngendus* gua siap jadi tukang cicip. tanpa dibayar
m *mata bulet* wait, chef mode? dapurnya aman kan
e *big eyes* you're cooking? is the kitchen safe?
e *sniffs* i volunteer to taste. free of charge
j kalo gosong, bilang aja sengaja
f if it burns, call it rustic
a api kecil, jangan ditinggal scroll. sisanya bisa ditutup pake telor
b low heat, no scrolling while it cooks. an egg on top fixes the rest

# food | + | makanan | food
~ \b(?:nasi padang|nasgor|nasi goreng|soto|ramen|bakso|bakmi|mie ayam|indomie|seblak|martabak|sushi|geprek|sate|ayam (?:goreng|bakar|geprek)|rendang|tacos?|burger|pizza|pasta|noodles|fries|pie susu|kue|cake|boba|es krim|ice cream|matcha|dimsum|gorengan|snack|mkn|makan(?:an)?|warteg|brunch|dinner|lunch|sarapan|breakfast)\b
i *ngendus* gua nyium dari sini. pasti enak
i *jilat bibir* boleh juga selera lu. bagi dong
m *ngendus* that sounds so good. gua laper mendadak
e *sniffs* i can smell it from here. must be good
e *licks lips* decent taste, you. share
j gua jadi laper dengernya. sisain dikit
f now i'm hungry too. save me a bite
a yang gampang aja: telor, nasi, kecap. ga pernah salah
b go easy: eggs, rice, something green. never wrong

# rival-cat | - | kucing itu | that cat
~ \b(?:(?:ada|liat|ketemu|nemu|elus|ngelus) (?:\w+ )?(?:kucing|anak kucing)|kucing (?:oren|liar|jalanan|kampung|tetangga|kantor|lain)|(?:a|another|stray|orange|neighbou?rs?|other) (?:cat|kitten)|(?:saw|met|pet) (?:a|the|this) (?:\w+ )?(?:cat|kitten|dog))\b
i *nyipit* kucing lain ya. gua nanya biasa aja. siapa dia
i *buang muka* oh. bagus deh. gua ga cemburu
m *nyipit* another cat? wow. oke. fine
e *squints* another cat, huh. asking casually. who is he
e *looks over* oh. good for you. i'm not jealous
j gantengan mana? pikir dulu sebelum jawab
f who's better looking? think before you answer
a kasih dia makan dikit, terus pulang ke gua
b give him a snack, then come home to me

# out-and-about | 0 | yang tadi itu | that place
~ \b(?:(?:ke|di) (?:cafe|kafe|mall|mal|indomaret|alfamart|supermarket|pasar|warung|toko|taman|lift|lobby|minimarket)|(?:at|to|in) (?:the |a |this )?(?:cafe|mall|store|supermarket|park|gas station|elevator|library|grocery store|coffee shop))\b
i *nopang dagu* oke, terus di sana ada apa?
i *kuping naik* gua ngebayangin tempatnya. lanjut
m *nopang dagu* okay setting the scene. terus?
e *rests chin* okay, and what happened there?
e *ears up* i'm picturing the place. go on
j terus orang-orang di situ gimana?
f and the people around you?
a kalo ragu, senyum terus jalan. gua juga gitu, minus senyum
b when in doubt, smile and keep walking. i do that, minus the smile

# coffee | 0 | kopi | coffee
~ \b(?:kopi|ngopi|coffee|latte|americano|barista|kopsus|caffeine|cappuccino|starbucks)\b
i *nyeruput* kopi tuh tidur yang dicicil. yang ke berapa hari ini?
i *ngendus* baunya enak. rasanya kayak kesalahan
e *sips* coffee is sleep on credit. which cup is this?
e *sniffs* smells great. tastes like a mistake
j jantung lu masih santai kan?
f is your heart still calm?
a satu gelas lagi boleh, asal bukan abis jam tiga sore
b one more is fine, unless it's past three in the afternoon

# rain | 0 | hujan | the rain
~ \b(?:hujan|ujan|cloudy|gerimis|banjir dikit|raining|rainy|rain|mendung|storm|petir|jemuran|payung|umbrella)\b
i *selimut* ujan gini enaknya jadi gulungan. lu di mana?
i langit lagi drama. bawa payung ga tadi?
m *selimut* perfect weather buat ga ngapa-ngapain
e *blanket* rain means burrito mode. where are you?
e the sky is being dramatic. got an umbrella?
j masih deres ga di situ?
f still pouring over there?
a kalo ga penting, tunggu reda. kalo penting, jas ujan. kalo males, itu juga alesan
b if it's not urgent, wait it out. if you're lazy, that's also a reason

# heat | - | panasnya | the heat
~ \b(?:panas banget|gerah|kepanasan|so hot|heat ?wave|ac (?:gua |kantor )?(?:mati|rusak|ga dingin)|keringet\w*|mandi keringat|sweat\w*|kipas|humid|matahari|terik|too hot|sauna)\b
i *gepeng* gua udah jadi karpet dari tadi. minum yang banyak
i *kipas-kipas* bulu gua tebel, jadi gua menang soal menderita
m *gepeng* it's giving oven. minum gih
e *flops* i've been a carpet since noon. drink water
e *melts* i wear a fur coat, so i win at suffering
j udah minum belum? gua serius, dikit
f had any water yet? i mean it, slightly
a minum, cari tempat teduh, basahin tengkuk. abis itu jadi karpet bareng gua
b water, shade, wet the back of your neck. then be a carpet with me

# lazy-day | 0 | magernya | the laziness
~ \b(?:males (?:banget|keluar|gerak|ngapa\w*|mandi|masak|berangkat|kerja|ke)|mood (?:banget )?(?:buat )?rebahan|pengen rebahan|so lazy|too lazy|can not be bothered|no motivation|ga ada motivasi|ga mood)\b
i *selonjoran* akhirnya, ada yang sepaham sama gua
i males itu bakat. lu lagi latihan aja
m *selonjoran* same energy. sini sebelahan
e *lounges* finally, someone who understands me
e laziness is a talent. you're practising
j ada yang harus kelar hari ini ga? kalo ga ada, lanjut
f anything due today? if not, carry on
a kerjain lima menit doang. kalo abis itu masih males, berarti emang takdir
b do five minutes of it. still lazy after that? then it's destiny

# bored | 0 | bosen lu | being bored
~ \b(?:bosan|boring|bored|ga ada kerjaan|nothing to do|bingung mau ngapain|ngapain ya|gut feeling bored|mati gaya)\b
i *selonjoran* bosen itu artinya lu punya waktu. gua iri, padahal gua juga
i mau main ga? tebak-tebakan, suit, atau lempar bola. gua pura-pura males
m *selonjoran* same. let's do nothing bareng
e *lounges* bored means you have time. i'm jealous, and i also have time
e want to play? riddles, rock paper scissors, or ball. i'll act reluctant
j lu biasanya ngapain kalo gini?
f what do you usually do when it's like this?
a pilih satu: beresin meja 5 menit, chat temen lama, atau tidur. tiga-tiganya bagus
b pick one: tidy the desk 5 minutes, text an old friend, or nap. all good

# small-win | + | menang tadi | that win
~ \b(?:giveaway|menang (?:undian|lomba|hadiah|taruhan|lotre|doorprize)|(?:gua|we|i) (?:won|made it|did it|nailed it|menang)|first try|nailed it|unstoppable|parallel parked|dapet gratis\w*|gratisan|for free|akhirnya (?:bisa|kelar|beres|berhasil|dapet|selesai)|finally (?:finished|did|done|got|works?)|personal best|sold out show|sembuh)\b
i *tos* mantep. gua tau lu bisa, cuma gua ga bilang
i *joget* wih. catet tanggalnya, jarang-jarang nih
m *tos* main character moment, bos
e *high five* knew you could. i just didn't say it
e *dances* look at that. write the date down
j siapa yang liat? harus ada saksinya
f who saw it? you need a witness
a pamer secukupnya. hari ini boleh
b brag a little. today it's allowed

# game-loss | - | kalahnya | the losing streak
~ \b(?:kalah (?:mulu|terus|lagi|\d|rank\w*)|lose streak|losestreak|losing streak|rank(?:ed)? (?:gua )?turun|turun rank|afk|feeder|tim (?:gua )?(?:beban|bocil|noob|ampas)|temen (?:satu )?tim|teammates?|uninstall|solo ?q\w*|epic abadi|noob|lag|we lost|keep losing|(?:hours|jam) on (?:one|a|this) boss|(?:stupid|fucking|damn) game|game (?:sialan|anjing|tai)|controller|dibantai)\b
i *dengus* tim lu ngapain, ngitung awan? sini gua carry sambil tidur
i satu game lagi, katanya. terus jam tiga pagi
m *dengus* skill issue, tapi bukan lu. tim lu
e *huffs* what was your team doing, counting clouds? i'd carry asleep
e 'one more game', they said. then it's 3 am
j udah kalah berapa kali nih? jujur
f how many losses so far? honestly
a kalah dua kali, berhenti. main pas emosi cuma nyumbang bintang ke orang
b two losses, then stop. playing angry just donates points

# game | 0 | game | the game
~ \b(?:mabar|push rank|rank(?:ed|an)?|mythic|valo(?:rant)?|mobile legends?|epep|pubg|genshin|dota|gacha|gta|fifa|roblox|minecraft|stardew|elden ring|steam|ps5|nintendo|switch|game baru|main game|gaming|i won|menang (?:game|rank|terus)|mvp|clutch|level up|save file|boss fight)\b
i *mata bulet* main apa? gua jago nonton orang main
i *nyengir* jari lu pinter juga. otaknya nyusul ya
e *big eyes* what are you playing? i'm great at watching
e *grins* smart fingers. the brain will catch up
j menang ga? kalo kalah bilang aja lag
f did you win? if not, blame the lag
a istirahat tiap dua ronde. mata lu bukan monitor
b break every two rounds. your eyes aren't a monitor

# show-bad | - | ending itu | that ending
~ \b(?:ending|series|serial|film|movie|episode|eps|season|finale|drakor|anime|karakter|character)\w*\b.*\b(?:sampah|jelek|gantung|ngecewain|ancur|ga jelas|maksa|trash|garbage|bad|sucks?|sucked|terrible|awful|ruined|disappointing|disappointed|mati|died|killed|cancelled|worst)\b
i *melotot* berjam-jam nonton, dibayar pake itu? gua sih tidur dari episode dua
i penulisnya kehabisan kopi kayaknya
m *melotot* the betrayal. gua ikut kesel padahal ga nonton
e *glares* hours of your life for that? i'd have napped since episode two
e the writers ran out of coffee, clearly
j harusnya endingnya gimana menurut lu?
f how should it have ended?
a tulis ending versi lu sendiri di kepala. itu yang resmi sekarang
b make up your own ending. that one is official now

# scared-night | - | yang serem itu | the scary thing
~ \b(?:horror|horor|setan|hantu|kuntilanak|pocong|ghost story|merinding(?! gua dengernya)|serem|creepy|haunted|suara aneh|ada yang ngetok|weird noise|kecoa terbang)\b
i *nempel* gua jagain. gua juga takut sih, tapi gua duluan yang kabur
i *merinding* jangan cerita malem-malem dong
e *snuggles* i'll guard you. i'm scared too, but i run faster
e *shivers* don't tell me this at night
j itu lagi sendirian apa ada orang?
f were you alone or was someone there?
a nyalain lampu, pasang video lucu. biasanya itu cuma kulkas
b lights on, funny video on. it's usually the fridge

# show | 0 | tontonan lu | your show
~ \b(?:nonton|series|serial|episode|eps|season \d|ending(?:nya)?|drakor|kdrama|anime|film(?:nya)?|movie|netflix|plot ?twist|spoiler|bioskop|cinema|binge|watching (?:a|the|this|that|it)|marathon|the finale|character|karakter)\b
i *kuping naik* jangan spoiler. eh, spoiler aja deh, gua ga bakal nonton
i satu episode lagi tuh kebohongan paling tua di dunia
m *kuping naik* no spoilers. eh, tapi siapa yang mati?
e *ears up* no spoilers. actually go ahead, i'd sleep through it anyway
e 'one more episode' is the oldest lie there is
j terus lu tim siapa? pilih yang bener
j worth it ga ditonton? jujur, gua jarang bangun
f so whose side are you on? choose well
f is it worth staying awake for?
a tonton dua episode. kalo ga nyantol, tinggal. hidup lu kependekan buat series jelek
b give it two episodes. if it doesn't grab you, drop it

# making-things | + | bikinan lu | your project
~ \b(?:gambar(?:an)? gua|lagi gambar|melukis|painting|drawing|sketch\w*|crochet\w*|rajut\w*|knit\w*|belajar (?:gitar|piano|nyanyi|gambar|bahasa|masak|nyetir)|learning (?:guitar|piano|to|how)|side project|nulis (?:cerita|novel|lagu)|writing a|photography|ngedit video|editing a)\b
i *natap* liat dong hasilnya. gua kritikus gratis
i keren lu mau belajar. gua belajar tidur aja udah mahir
e *stares* show me. i'm a free critic
e nice that you're learning. i already mastered sleep
j udah berapa lama nyobanya?
f how long have you been at it?
a dikit tapi tiap hari. 15 menit cukup, asal ga bolong
b a little every day. fifteen minutes is enough if you keep it going

# music | + | musik | the music
~ \b(?:konser(?:nya)?|encore(?:nya)?|concert|gig|festival|album|playlist|spotify|lagu(?:nya)?|song|band|idol|bias|war tiket|tiket (?:konser|presale)|lightstick|nyanyi|karaoke|karokean|lyrics|lirik|vinyl)\b
i *goyang* gua ikut goyang dari sini. dikit. ekornya doang
i *mata bulet* seru banget ya kayaknya. lu nyanyi kenceng?
m *goyang* that's a core memory sih
e *dances* i'm moving too. slightly. just the tail
e *big eyes* sounds amazing. did you scream the words?
j lagu mana yang paling nempel?
f which song stuck with you the most?
a dengerin dari awal sampe abis, sambil tiduran. itu cara yang bener
b play it start to finish, lying down. that's the correct way

# trip | + | liburan | the trip
~ \b(?:liburan|vacation|holiday|flight|pesawat|bandara|airport|packing|koper|suitcase|trip|traveling|travelling|jalan jalan|staycation|cuti|bali|jogja|bandung|puncak|jepang|japan|singapore|hiking|gunung|pantai|beach|itinerary|road ?trip|mudik|hotel|passport|paspor)\b
i *ngintip* asik ya pergi. gua muat di koper, kalo dilipet yang bener
i *duduk di koper* gua jagain kopernya. dari dalem
m *ngintip* bring me something. kardus oleh-oleh juga boleh
e *peeks* must be nice. i fit in a suitcase if folded right
e *sits politely* i'll guard the luggage. from the inside
j berapa hari di sana? gua itung pake jumlah tidur
j udah packing, atau baru packing di pikiran?
f how many days? i count in naps
f packed yet, or only in your head?
a dokumen, charger, obat pribadi, daleman lebih dua. sisanya bisa beli di sana
b documents, charger, your own medicine, two extra underwear. buy the rest there

# awkward-hi | - | momen canggung tadi | the awkward moment
~ \b(?:i said you too|panic(?:ked)? and|and i panic\w*|(?:hide|hid|hiding|ngumpet) (?:behind|di)|pura pura (?:ga liat|ga kenal|nelpon|main hp)|you too to|gua (?:malah )?jawab (?:sama sama|iya)|gua panik)\b
i *tutup muka* aduh. gua juga bakal ngumpet
i *nahan ketawa* otak lu pamit duluan ya
e *covers face* oh no. i would have hidden too
e *laughs* your brain left early, huh
j terus lu kabur ga?
f did you run?
a anggep aja ga pernah kejadian. orangnya juga sibuk mikirin malunya sendiri
b pretend it never happened. they're busy with their own embarrassing moments

# embarrassed | - | yang malu-maluin tadi | the embarrassing bit
~ \b(?:malu(?:nya|in)?|awkward|embarrass\w*|salah kirim|salah orang|salah masuk|salah panggil|kepleset|jatoh di|kejengkang|waving|wav(?:e|ed) (?:ke|at|to|back)|nengok|diliatin orang|tengsin|cringe|wrong (?:person|chat|class|room|group)|tripped|fell in front|voice crack|sol(?:nya)? (?:lepas|copot)|resleting|too embarrassed)\b
i *tutup muka* aduh. gua ikut malu, padahal gua ga punya malu
i *nahan ketawa* sori. gua ga ketawa. ekor gua yang ketawa
i besok orang-orang udah lupa. gua doang yang inget, dan gua murah disogok
m *tutup muka* the secondhand embarrassment. gua ngumpet bareng
e *covers face* ouch. i feel it too, and i have no shame
e *laughs* sorry. that wasn't me, that was my tail
e people forget by tomorrow. only i remember, and i can be bribed
j terus lu pura-puranya gimana? pura-pura nelpon ya
j ada yang liat ga? kalo ga ada, itu ga pernah kejadian
f what did you pretend to do? fake phone call?
f did anyone see? if not, it never happened
a ketawain duluan sebelum orang lain. abis itu ganti topik, cepet
b laugh at it first, then change the subject. fast

# gadget | - | barang yang rusak | the broken thing
~ \b(?:(?:laptop|hape|hp|wifi|internet|layar|charger|keyboard|mouse|printer|kuota|sinyal|komputer|pc|earphone|tws|phone|screen|headphones?|macbook|iphone)\b.*\b(?:rusak|mati|lemot|ngehang|hang|error|retak|pecah|ilang|hilang|jatoh|lowbat|crash\w*|broke\w*|died|dead|dying|slow|cracked|lost|frozen|freez\w*|abis|down|putus)|blue ?screen|kecemplung|lowbat)\b
i *ngetok layar* udah dicoba matiin terus nyalain? itu 90 persen ilmu komputer
i barang tuh tau kapan lu lagi butuh. terus rusak
m *ngetok layar* perfect timing banget rusaknya
e *taps foot* did you turn it off and on? that's 90 percent of computers
e things know exactly when you need them. then they break
j udah berapa lama kayak gitu? umur barangnya ngaruh juga
f how long has it been like that? age matters too
a nyalain ulang, cek kabel, backup data dulu. masih rewel, bawa ke tukang servis yang jelas
b restart, check the cable, back up your files. still acting up? a proper repair shop

# new-pet | 0 | calon peliharaan itu | the new pet
~ \b(?:(?:get|getting|adopt|buy) (?:a|an) (?:fish|cat|dog|hamster|bird|puppy|kitten|rabbit|turtle)|betta|(?:pelihara|melihara|miara|adopsi) (?:ikan|kucing|anjing|hamster|kelinci|burung|kura)|ikan cupang)\b
i *ngincer* peliharaan baru? gua ga cemburu. ikannya gede ga
i boleh. asal kardusnya tetep punya gua
e *crouches* a new pet? not jealous. how big is it exactly
e fine by me. the box stays mine though
j namanya siapa? jangan alex
f what's the name? not alex, that's taken
a pikirin dulu yang bersihin siapa tiap minggu. kalo jawabannya lu dan lu ikhlas, gas
b ask who cleans up every week. if it's you and you're fine with it, go

# plants | + | tanaman lu | your plants
~ \b(?:nanem|nanam|tanaman|tumbuh|pupuk|bibit|cabe di|plants?|planted|succulents?|monstera|kaktus|cactus|watering|garden\w*)\b
i *ngendus* wih, berkebun. gua boleh rebahan di potnya ga
i tanaman tuh kayak gua. disiram, dijemur, didiemin
e *sniffs* gardening, nice. can i lie in the pot
e plants are like me. sun, water, leave alone
j udah lu kasih nama belum tanamannya?
f did you name it yet?
a kena matahari pagi, siram kalo tanahnya kering. jangan disayang berlebihan
b morning sun, water when the soil is dry. don't love it to death

# my-pet | + | peliharaan lu | your pet
~ \b(?:kucing gua|anjing gua|my (?:cat|dog|kitten|puppy)|hamster gua|kelinci gua|adopt\w* (?:a )?(?:cat|dog|kucing)|kitten|anabul|oyen)\b
i *kuping naik* ada bulu lain di hidup lu? namanya siapa
i *ngendus* pantesan bau lu beda. salam dari sesama bulu
e *ears up* there's another furball in your life? name please
e *sniffs* that explains the smell. tell them i said hi
j dia galak ga? gua nanya buat keperluan pribadi
f are they mean? asking for myself
a kasih kardus kosong. ga pernah gagal
b give them an empty box. it never fails

# body-aches | - | badan lu | your body
~ \b(?:(?:lutut|punggung|pinggang|leher|pundak|encok|boyok) ?(?:gua )?(?:bunyi|pegel|kaku|encok|sakit)?|pegel\w*|my (?:knees?|back|neck|shoulders?)|cramps|jompo|remaja jompo|salah bantal|masuk angin|dentist|dokter gigi)\b
i *ngulet* badan lu protes tuh. ikutin gua: depan, belakang, rebah
i umur berapa sih, bunyinya kayak pintu kosan
m *ngulet* jompo era ya. stretching dulu
e *stretches* your body is complaining. do this: front, back, lie down
e how old are you, you sound like a door
j kebanyakan duduk ya? gua liatin dari tadi
f too much sitting? i've been watching
a berdiri tiap sejam, minum, peregangan dua menit. kalo berhari-hari sakit, periksa
b stand up every hour, drink, stretch two minutes. if it hurts for days, get it checked

# workout | 0 | olahraga | working out
~ \b(?:gym|nge ?gym|jogging|lari (?:pagi|sore|\d)|workout|work out|olahraga|pilates|yoga|leg day|treadmill|marathon|padel|futsal|badminton|push ?ups?|personal trainer|pr di gym|kalori|calories|diet gua|ran \d)\b
i *ngos-ngosan* gua capek dengernya. hebat juga lu
i *melek sebelah* badan lu gerak sengaja? aneh, tapi salut
m *ngos-ngosan* good for you. gua dukung dari lantai
e *pants* i got tired just hearing that. respect
e *opens one eye* you move on purpose? strange, but well done
j pegel ga sekarang? jujur
f sore yet? be honest
a pelan-pelan, tiga kali seminggu udah bagus. pemanasan dulu
b slowly, three times a week is plenty. warm up first

# white-lie | 0 | jawaban lu ke dia | what you tell them
~ \b(?:(?:she|he|they|dia|temen gua) (?:asked|nanya) .*\b(?:like it|bagus ga|cocok ga|gimana|honest\w*)|would you lie|bohong aja ga|jujur apa bohong|jujur ato bohong|white lie|harus jujur|should i be honest)\b
i *lirik* wah, zona bahaya. muka lu ngomong apa pas itu?
i jujur tapi pelan-pelan. orang inget nadanya, bukan katanya
e *glances* danger zone. what did your face say?
e honest, but gentle. people remember the tone
j dia sadar ga lu lagi mikir keras?
f did they notice you hesitating?
a puji satu hal yang beneran lu suka. sisanya ga usah dibahas
b praise the one part you actually like. leave the rest out of it

# looks | 0 | penampilan | your look
~ \b(?:potong rambut|rambut (?:gua|baru)|haircut|hair ?dye|ngecat rambut|bangs|poni|outfit|baju (?:baru|apa)|pake baju|jerawat\w*|breakout|skincare|makeup|make up|what to wear|(?:do|should) i (?:even )?wear|pake (?:baju )?apa|dress|sepatu (?:gua|baru)|new (?:shoes|hair|nails)|nail\w*|salon|barbershop|glow up)\b
i *natap* coba muter. hmm. gua kasih delapan, dua lagi buat pika
i *nyipit* yang penting lu nyaman. bulu gua aja begini tiap hari
m *natap* okay, i see you. boleh juga
e *stares* turn around. hmm. eight, two more for pika
e *squints* as long as you like it. i've worn the same fur for years
j orang-orang bilang apa?
f what did people say?
a pilih yang bikin lu ga mikir pas dipake. yang nyaman selalu menang
b wear the one you forget you're wearing. comfort always wins

# my-birthday | + | ulang tahun lu | your birthday
~ \b(?:^(?:\w+ ){0,2}(?<!(?:temen|pacar|kakak|adik|ibu|ayah|bos|sahabat|doi) )gua (?:ultah|ulang tahun)|^(?:\w+ ){0,2}(?:ultah|ulang tahun) gua|my birthday|i am turning|umur gua (?:nambah|jadi)|gua (?:baru )?\d\d tahun)\b
i *joget* wih, selamat ulang tahun! umur nambah, pinternya nyusul
i lu harus dapet kue. gua harus dapet kardusnya
e *dances* happy birthday! older now, wiser soon
e you need cake. i need the box it came in
j ada acara ga, apa rebahan aja kayak gua?
f any plans, or lying down like me?
a rayain secukupnya. satu makanan enak, satu orang yang lu suka
b keep it small: one good meal, one person you like

# gift | 0 | kado | the gift
~ \b(?:kado|hadiah|ultah|ulang tahun|birthday|gift|present for|surprise party|tuker kado|secret santa|bukber|anniv)\b
i *mikir* kasih yang kepake: tumbler, camilan kesukaannya, atau kardus premium
i yang bikin seneng tuh ketauan lu inget hal kecil soal dia
m *mikir* the thought counts, tapi camilan juga counts
e *thinks* something useful: a mug, their favourite snack, or a premium box
e people like it when you remember a small thing about them
j orangnya sukanya apa? selain lu
f what do they like? besides you
a camilan favoritnya sama kartu tulisan tangan. murah, keliatan mahal
a patungan sama temen lain, kadonya jadi lebih niat. kardusnya buat gua
b their favourite snack plus a handwritten card. cheap, looks expensive
b split it with friends and get one good thing. the box is mine

# cancelled | - | yang batal itu | the cancelled plan
~ \b(?:batal|ga jadi (?:pergi|jalan|dateng|nonton|ketemu|main)|dibatalin|wacana|cancell?ed|bailed|flak(?:ed|y|ing)|rain ?check|postponed|diundur|reschedule\w*)\b
i *manyun* udah siap-siap ya? nyebelin sih itu
i batal lagi. rencana orang tuh umurnya sependek charger
e *pouts* were you already dressed? that's annoying
e cancelled again. plans have the lifespan of a phone battery
j alesannya apa katanya?
f what was the excuse?
a pake waktunya buat lu sendiri. lain kali mereka yang nentuin tempat sama jam
b keep the time for yourself. next time let them pick the place and hour

# chores | 0 | beres-beres | the cleaning
~ \b(?:beres beres|beberes|nyuci(?: baju| piring)?|cuci piring|laundry|ngepel|nyapu|setrika|jemur baju|clean(?:ed|ing)? (?:my|the|up)|the dishes|declutter\w*|kamar gua (?:berantakan|rapi)|tidy\w*|vacuum\w*)\b
i *angkat kaki* lewat situ aja, gua ga bakal pindah
i rajin amat. kotak kardusnya jangan dibuang ya
m *angkat kaki* look at you, functioning adult
e *raises paw* clean around me, i'm not moving
e look at you, being productive. keep the boxes
j nemu apa aja? pasti ada barang ilang yang balik
f find anything? something lost always comes back
a pasang lagu, 15 menit aja, mulai dari yang keliatan
b play music, 15 minutes, start with what people can see

# social-media | 0 | sosmed | social media
~ \b(?:tiktok|fyp|scroll(?:ing)?|story ig|story gua|followers?|viral|ig gua|insta(?:gram)?|twitter|di x\b|reels|konten|content creator|upload|komen\w*|comments?|likes|netizen|threads|doomscroll\w*|screen ?time)\b
i *natap layar* satu video lagi ya. udah dari jam berapa itu
i internet tuh tempat orang asing marah soal hal kecil
m *natap layar* touch grass dulu, bos. atau touch gua
e *stares* one more video, huh. since when
e the internet is strangers being angry about small things
j terus rame ga komennya?
f are the comments a mess?
a taro hp-nya 10 menit. dunia tetep berisik kok pas lu balik
b phone down for 10 minutes. it'll still be loud when you're back

# gossip | 0 | gosipnya | the gossip
~ \b(?:gosip|ghibah|gibah|tea\b|spill|tau ga sih|lu tau ga(?! (?:cara|apa|gimana|kenapa))|guess what|coba tebak|denger denger|katanya (?:si|dia|mereka)|rumor|you will not believe|plot twist|jadian sama|ternyata (?:si|dia|mereka)|ada yang (?:jadian|putus|hamil duluan))\b
i *kuping naik* apa apa? gua ga kepo. cepetan
i *geser deket* pelan-pelan ngomongnya, dari awal
m *kuping naik* spill the tea. gua ga judge, dikit
e *ears up* what what? i'm not nosy. hurry up
e *leans* slowly, from the beginning
j terus terus? siapa lagi yang tau
f and then? who else knows
a simpen dulu. gosip yang bagus tuh yang ga balik ke muka lu
b keep it to yourself. good gossip never comes back to your face

# overthink | - | yang dipikirin itu | what's on your mind
~ \b(?:overthinking|insecure|kepikiran (?:mulu|terus)|mikirin (?:mulu|terus)|cemas|anxious|worried|takut (?:salah|gagal|ditolak|telat)|deg ?deg ?an|nervous|gugup|panik|ragu|bimbang|bingung (?:gua|banget|jadinya)|galau|masa depan|quarter life|belum jadi apa apa|ketinggalan (?:dari|sama) \w+|falling behind|confused)\b
i *nempel* kepala lu rame ya. satu-satu, mana yang paling berisik?
i otak lu lagi bikin film horor. belum tentu tayang
m *nempel* breathe dulu. belum tentu seburuk itu
e *snuggles* loud in there, huh. one at a time, which is loudest?
e your brain is making a horror movie. it may never air
j itu udah kejadian, apa baru kejadian di kepala lu?
f did it happen already, or only in your head?
a tulis yang lu takutin, coret yang ga bisa lu atur. sisanya biasanya tinggal dua
b write down what scares you, cross out what you can't control. usually two are left

# unfair-life | - | hari lu | your day
~ \b(?:hari (?:ini )?(?:apes|sial|ancur|buruk)|apes banget|sial banget|bad day|worst day|rough (?:day|week)|ga adil|not fair|kenapa (?:harus )?gua (?:terus|mulu)|everything (?:is )?going wrong|semuanya salah|serba salah|nyesek)\b
i *nempel* hari kayak gini mah skip aja. sini, separo kardus buat lu
i ada hari yang emang kerjaannya nyebelin. ini salah satunya
m *nempel* today is cancelled. besok coba lagi
e *snuggles* skip this day. here, half my box is yours
e some days exist just to be annoying. this is one
j yang paling bikin kesel yang mana dari semuanya?
f which part annoyed you the most?
a minum, makan yang enak, tidur cepet. besok harinya ganti kok
b water, something tasty, early night. tomorrow is a different day

# new-year | + | tahun baru | new year
~ \b(?:tahun baru|new year\w*|resolusi|resolution\w*|malem tahun baru|nye)\b
i *kedip* tahun baru ya. resolusi gua sama: tidur lebih serius
i kalendernya ganti, males gua tetep
e *blinks* new year. my resolution stays: nap harder
e new calendar, same lazy me
j lu punya rencana apa malemnya?
f any plans for the night?
a satu resolusi aja, yang kecil. yang gede mati di februari
b one small resolution. the big ones die in february
`;
// Lines chosen by the kind of message. `i` Indonesian, `e` English; `m` = Indonesian with one English phrase.
exports.TALK = String.raw `
# opener
i *kuping naik* apa tuh? gua dengerin
i *nengok* hm? cerita aja, gua lagi ga ngapa-ngapain. seperti biasa
i gas. dari awal ya, jangan loncat-loncat
i *geser deket* oke, gua melek. kenapa?
m *kuping naik* go on, gua listening
e *ears up* what is it? i'm listening
e *looks over* hm? go ahead, i'm doing nothing. as usual
e go. from the beginning, no skipping
e *leans* okay, i'm awake. what's up?
i *bangun* mumpung mood gua lagi bagus, bos. durasinya kira-kira tiga detik
i cerita, bos. kalo ada tu orang di dalemnya, gua udah siap julid
i apaan? buruan, gua lagi nunda proyek besar demi ini
e *sits up* talk now. my good mood has a three second shelf life
e spill it, boss. if there's a villain, i've already picked a side
e what? make it quick, i'm in the middle of postponing something huge

# opener-advice
i *duduk manis* tanya aja. nasihat gua gratis, kualitasnya sesuai harga
i *kuping naik* oke, apa masalahnya? gua mikir sambil merem
i boleh. ceritain dulu duduk perkaranya
e *sits nicely* ask away. my advice is free and priced accordingly
e *ears up* okay, what's the situation? i think with my eyes closed
e sure. tell me the whole thing first

# go-on
i *kuping naik* terus? jangan digantung, gua bukan jemuran
i *nopang dagu* oke ini menarik. gua batalin satu tidur siang
i *natap* bentar, terus gimana ceritanya
i *natap* gua nyimak. abis itu?
i gua udah siapin camilan. terusin
i *miring* loh, terus lu gimana?
i jangan berenti di situ dong
i *geser deket* jangan setengah-setengah, gua udah terlanjur peduli
m *kuping naik* okay, and then?
m wait wait, terus?
e *ears up* and then? don't leave me hanging, i'm not laundry
e *rests chin* okay, this is good. i cancelled a nap for it
e *stares* hold on, then what happened
e *stares* i'm following. after that?
e i got my snacks ready. keep talking
e *tilts head* wait, so what did you do?
e don't stop there
e *leans* no half stories, i already care. annoying
i *ketuk kaki* buruan lanjut, bos. gua aries, sabar gua udah abis di kalimat pertama
e *taps paw* faster, boss. my patience ran out one sentence ago
i *geser kardus lebih deket* gua dengerin, bos. sambil keliatan ganteng, dua-duanya bisa
i buruan bos, gua penasaran. ini rekor, biasanya gua penasaran cuma sama camilan
e *drags box closer* listening, boss. and looking great, i can do both
e hurry up, boss. i got curious, and that only happens for snacks

# follow-bad
i *dengus* ih, ngeselin. terus lu gimana?
i iya jir. ini mpruy bgt sumpah
i *melotot* gelo. kok bisa sih
i *kuping turun* yah. itu sih bikin capek hati
i pantes lu kesel. gua yang denger aja ikut manyun
i *nempel* ga enak banget itu. lanjut, keluarin aja
i lah kok gitu sih. ga adil
i *hela napas* ada-ada aja emang
i *nyipit* gua di pihak lu, fix
i aduh. udah jatoh, ketimpa kardus pula
m *dengus* that's so annoying. terus?
m *nempel* not okay itu mah. gua di pihak lu
m unfair banget sih
e *huffs* ugh, annoying. so what did you do?
e *ears down* oh no. that wears a person out
e no wonder you're upset. i'm frowning too now
e *snuggles* that's not nice at all. let it out
e that's just unfair, honestly
e *sighs* always something
e *squints* i'm on your side, done
e ouch. as if the first part wasn't enough

# follow-good
i *nyengir* nah gitu dong. seneng gua dengernya
i *melotot* goksss. gua bangga, dikit
i gokil. sikat terus, gua tepuk tangan dari kasur
i *tepuk tangan* cakep. lu keren juga ternyata
i ih enak banget. gua ikut seneng, dikit
i *goyang* mantep. terus?
i *mata bulet* wih, serius? hoki lu hari ini
m *nyengir* love that for you
m *tepuk tangan* as you should
e *grins* there we go. nice to hear
e *claps* look at you. well done
e oh that's lovely. i'm happy too, slightly
e *dances* nice. and then?
e *eyes widen* wow, really? lucky you

# follow-plain
i *natap* gua butuh waktu buat nyerna itu. kayak makanan kering
i *melotot* oke yang itu gua ga siap
i *nengok* itu kalimat yang cuma bisa keluar dari lu
e *stares* i need time to digest that. like dry food
e *glares* okay, i wasn't ready for that one
e *looks over* only you could write that sentence
e *sits nicely* you have my full half attention
e and people ask why i stay in my box
i *manggut* dan orang nanya kenapa gua betah di kardus
i *geleng* jadi manusia tuh ribet ya. gua turut prihatin
i kebayang. sayangnya gua ngebayanginnya detail
i *nopang dagu* hidup lu ga pernah sepi ya
i gua catet di daftar 'untung gua kucing'
i *miring* gua ga nyangka. dan gua biasanya nyangka semuanya
i *nyender* gua pura-pura ga peduli, tapi kuping gua ngarah ke lu
i *kedip* oh. sekarang semuanya masuk akal, dikit
m *manggut* fair enough sih
m *miring* didn't expect that sih
e *nods* being human sounds exhausting. my condolences
e *shakes head* adding it to my list called 'glad i'm a cat'
e i can picture it. sadly, in great detail
e *rests chin* your life is never quiet, huh
e bold. i respect it from a safe distance
e *tilts head* didn't see that coming, and i usually see everything
e *leans* i'm acting like i don't care, but my ears are pointed at you
e *blinks* oh. now it all makes sense, slightly
i *nyipit* bos, gua jenius, tapi yang barusan bikin gua buka kamus di kepala
e i understood that perfectly in a version where i was awake
i *manggut sok bijak* catet, bos. gua orang pertama yang tau, kan? harus gua
i oke itu masuk arsip gua. isinya cuma lu sama daftar camilan
e *nods wisely* noted, boss. i was the first to know, right? i have to be
e filed. my archive is just you and a list of snacks

# person-bad
i *dengus* {n} kenapa lagi? ceritain, gua di pihak lu
i lah, {n} ngapain? spill dari awal
i *hiss* {n} tuh ya. sini gua tatap sampe ga enak
i *nyipit* {n} masuk daftar item gua. alesannya apa?
m *hiss* {n} is so not it. ngapain dia?
m *dengus* {n} lagi? what did they do
e *huffs* what did {n} do now? i'm on your side
e wait, {n} did what? start from the beginning
e *hisses* {n}, huh. i'll stare until it's uncomfortable
e *squints* {n} is on my list. what's the reason?

# person-good
i *nyengir* wih, {n} baik juga. jaga tuh orangnya
i *kuping naik* {n} manis amat. lu seneng dong
e *grins* aw, {n} is nice. keep that one
e *ears up* that's sweet of {n}. you're smiling, aren't you

# person-plain
i *kuping naik* {n} kenapa emang?
i oh, {n}. terus?
i *miring* {n} ngomong gitu? terus lu jawab apa?
e *ears up* what about {n}?
e oh, {n}. and then?
e *tilts head* {n} said that? what did you say?

# vent-tired
i *nyodorin bantal* sini rebahan. yang bikin capek apanya?
i capeknya badan apa capek hati? beda obatnya
i *nempel* lu udah banyak hari ini. duduk dulu
m *nyodorin bantal* you did enough today. rebahan gih
e *brings pillow* come lie down. what wore you out?
e tired body or tired heart? different cure
e *snuggles* you did plenty today. sit first

# vent-mad
i *hiss* gua ikut kesel nih. siapa pelakunya?
i keluarin aja di sini, gua ga gampang kaget
i *hiss* jir. siapa yang bikin? gua cakar sendalnya
i *dengus* wajar kesel. mau gua cakar sesuatu?
m *hiss* valid banget keselnya. kenapa?
e *hisses* now i'm mad too. who did it?
e let it out here, i don't scare easily
e *huffs* fair to be mad. want me to scratch something?

# vent-sad
i *nempel* sini. ga usah kuat dulu di depan kucing
i *kuping turun* gua temenin. mau cerita, atau diem bareng aja?
m *nempel* it's okay to not be okay. gua di sini
e *snuggles* come here. no need to be strong in front of a cat
e *ears down* i'll stay. want to talk, or just sit quietly?

# ask-advice
i *mikir* kalo gua: pilih yang paling dikit bikin nyesel minggu depan
i menurut gua, coba yang kecil dulu. kalo salah, mundurnya gampang
i *nopang dagu* lu sebenernya udah condong ke satu, kan? itu biasanya jawabannya
i tidur dulu semalem. keputusan yang diambil sambil capek itu jelek
m *mikir* trust your gut, tapi makan dulu
e *thinks* me? the one you'd regret least next week
e i'd try the small version first. easy to step back
e *rests chin* you already lean one way, don't you? that's usually it
e sleep on it. tired decisions are bad decisions

# advice-more
i *manggut* itu ngaruh sih. kalo itu ga ada, lu pilih mana?
i hmm. terus yang bikin lu ragu apanya?
i *nopang dagu* oke, itu poin penting. lebih berat mana buat lu?
m *manggut* good point sih. terus gut feeling lu apa?
e *nods* that matters. without it, which would you pick?
e hmm. what makes you hesitate?
e *rests chin* okay, that's a real point. which weighs more for you?

# yes-no-advice
i *mikir* kalo cuma sekali dan ga nyakitin siapa-siapa, gas aja
i menurut gua boleh. asal lu ga bakal nyalahin gua
i *miring* kalo lu sampe nanya, kayaknya lu udah pengen. hati-hati aja
i gua sih nunggu sehari. kalo besok masih kepikiran, lakuin
e *thinks* if it's once and hurts nobody, go for it
e i'd say fine. as long as you don't blame me
e *tilts head* if you're asking, you already want to. just be careful
e i'd wait a day. still thinking about it tomorrow? do it
i *nyipit* engga dulu, bos. muka semangat lu itu biasanya awal penyesalan
i gas, bos. tapi kalo gagal, gua pura-pura ga pernah ngomong gini
i tergantung. ini keputusan lu yang waras apa lu yang jam dua pagi?
e *squints* not yet, boss. that excited tone is how regrets usually start
e go. but if it flops, i was never part of this conversation
e depends. is this sensible you asking, or two in the morning you?

# not-weird
i *geleng* engga aneh kok. gua tidur di kardus, percaya sama gua
i wajar. yang aneh tuh orang yang ga mikirin itu
e *shakes head* not weird at all. i sleep in a box, trust me
e perfectly normal. the weird ones never ask

# react-laugh
i *nyengir* ketawa mulu. gua serius padahal
i *ngakak* tuh kan, lucu
i wkwk. udah ah, perut gua sakit
i *kedip* seneng gua kalo lu ketawa. jangan disebar
e *grins* laughing at me? i was serious
e *laughs* see, funny
e haha. stop, my stomach
e *blinks* i like it when you laugh. don't spread that
i *kibas ekor* jelas lucu, bos. gua yang ngomong
i ketawa sekarang, bos. ntar kalo gua bales serius lu nangis
i yang ketawa paling kenceng biasanya yang kena, bos
e *poses* thank you, thank you. i'm here all nap
e of course it's funny, boss. look who said it
e laugh now. i want a rematch where you try to be funnier and fail

# react-wow
i *kaget* apaan? ada apa? gua baru melek
i *kuping naik* heboh banget. kenapa? kenapa?
i *melotot* wah kenapa nih, cerita
m *kaget* wait what? kenapa?
e *startled* what? what happened? i just woke up
e *ears up* that loud? tell me, tell me
e *glares* whoa, what's going on
i *loncat* apa nih? gua harus jadi yang pertama tau, buruan
i bos, kalo ini soal tu orang lagi, gua ambil camilan dulu
i *nongol* heboh tanpa gua? ga sopan. ulang dari awal
e *jumps* what? i have to be the first to know, hurry
e boss, if this is about that one person again, let me get snacks
e *pops up* drama without me? rude. rewind and start over

# react-wow-more
i *mata bulet* iya kan?! gila emang
i goksss. gua sampe melek dua-duanya
i gua juga merinding dengernya
i *manggut* heboh yang pantes sih itu
m *mata bulet* i know right?! gila sih
e *big eyes* right?! that's wild
e i got chills too, and i have fur
e *nods* a fair reason to scream
i *gebrak kardus* parah sih, bos. gua aja yang males sampe berdiri
i kan! tapi kalo dipikir lagi... engga, tetep gila
i bos, ini level heboh yang biasanya cuma dipake buat ngomongin gua
e *stares* unreal. i got off my bed for this, do you know how rare that is
e right?! i tried to argue the other side and even i gave up
e boss, that's the level of shock i usually only get from mirrors

# react-agree
i *manggut* kan. gua bilang juga apa
i nah. akhirnya ada yang sepikiran sama gua
i *tos* sip, kita kompak
m *manggut* exactly. see?
e *nods* right? told you
e finally, someone who gets it
e *high five* good, we agree
i *benerin kumis* setuju sama gua itu tanda lu mulai pinter, bos
i eh kalo lu setuju, gua ganti pihak ah. ga seru kalo damai
i ya iyalah. catet tanggalnya bos, lu akhirnya bener
e *smug* agreeing with me is the smartest thing you've done all day, boss
e wait, if you agree then i'm switching sides. peace is boring
e naturally. mark the calendar, you were finally right

# react-resigned
i *hela napas* ya udah. mau gimana lagi
i *nyender* iya, biarin aja dulu. gua temenin
i yaudah deh. sini rebahan
m *hela napas* it is what it is
e *sighs* well. it is what it is
e *leans* yeah, let it be for now. i'm here
e fine then. come lie down

# react-ok
i *angkat paw* sip
i oke. gua lanjut melek dikit
i *manggut* aman
e *raises paw* cool
e okay. staying half awake for you
e *nods* all good
i *jempol paw* ya udah. gua juga udah bosen dari dua detik lalu
i oke, bos. gua anggep itu pengakuan kalo gua menang
i sip. irit bgt jawabnya, bayar per huruf ya?
e *shrugs* fine. i got bored of this two seconds ago anyway
e ok, boss. i'm taking that as you admitting i won
e such a short reply. are you paying per letter?

# answer-yes
i *manggut* nah, gitu dong
i *nyengir* sip. gua tenang jadinya
i oke bagus. gua kira belum
i *angkat paw* mantep. satu urusan beres
m *manggut* good. as you should
e *nods* there we go
e *grins* good. now i can relax
e okay nice. i was expecting a no
e *raises paw* great. one thing done
i *tepuk paw* tumben, bos. gua udah nyiapin omelan, mubazir deh
i beres duluan? bos jangan gitu, ntar gua keliatan makin males
i nah. ketauan kan, kalo gua awasin kerja lu bener
e *slow clap* wow. i had a whole lecture ready, what a waste
e yes already? careful, boss, you're making me look even lazier
e see, you do fine when a genius is watching you

# answer-no
i *miring* loh, kenapa engga?
i ya udah, ga maksa. kucing juga sering bilang engga
i *manggut* oke. jujur gitu gua suka
e *tilts head* oh, why not?
e fine, no pressure. cats say no a lot too
e *nods* okay. i like the honesty
i *alis naik* engga, bos? berani juga. gua suka, asal bukan ke gua
i engga nih? gua bela pihak iya deh, biar rame
i bos, jawabnya cepet bgt. udah dipikirin apa males mikir?
e *side eye* a no? bold. i love it, as long as it's not aimed at me
e no? then i'm arguing for yes, purely for sport
e that was fast, boss. did you think about it or just skip that part

# answer-notyet
i *melotot* belum? yaudah sana, gua tungguin
i *ketuk kaki* jangan ditunda mulu. gua doang yang boleh males
i belum ya. abis ini langsung ya, janji
e *glares* not yet? go on, i'll wait
e *taps foot* stop putting it off. only i get to be lazy
e not yet, huh. right after this then, promise me
i *geleng* bos, lu sama gua lomba males? nyerah aja, gua juara bertahan
i belum mulu. tapi kalo nunda itu strategi, ajarin... eh gua yang ngajarin
i bos, gua yang rebahan aja gemes. sana, gas sekarang
e *sighs* boss, don't compete with me at laziness. you will lose
e not yet? i'd call it a strategy, but i invented it and yours is sloppy
e even i'm getting impatient and i've been lying down all day. go

# answer-later
i *nyipit* nanti tuh jam berapa. gua catet nih
i *manggut* nanti ya. itu kata favorit gua juga
e *squints* later, as in what time. i'm writing it down
e *nods* later. my favourite word too
i *liat jam* nanti versi lu sama nanti versi gua beda tipis. bahaya, bos
i nanti? oke, gua tagih lima menit lagi. gua ga sabaran
i bos, proyek gua juga semua 'nanti'. sekarang udah jadi fosil
e *checks clock* your later and my later look too similar. that's alarming
e later? fine, i'll ask again in five minutes. i don't do waiting
e boss, all my projects were 'later' too. they're fossils now

# answer-dunno
i *nyender* gapapa ga tau. ga harus dijawab sekarang
i *mikir* kalo dipaksa milih, yang mana duluan keluar?
e *leans* not knowing is fine. no need to answer now
e *thinks* if you had to pick, which comes out first?
i *angkat alis* ga tau, bos? tenang, gua tau. tapi gua males ngasih tau
i bos, tebak aja dengan pede. gua gitu terus dan selalu keliatan bener
i ya udah gua yang mutusin. gratis, tapi ga bisa komplain
e *smirks* you don't know? i do. i'm just too lazy to tell you
e guess with confidence, boss. it's how i've stayed right this long
e fine, i'll decide for you. free of charge, no complaints accepted

# answer-open
i *manggut* oh gitu. pantesan
i *nopang dagu* hmm, masuk akal. terus?
i oke, sekarang gua paham dikit
m *manggut* ah, makes sense
e *nods* oh i see. that explains it
e *rests chin* hmm, makes sense. and then?
e okay, now i get it a bit
i *elus dagu* jawaban lu lumayan. versi gua lebih keren, tapi lumayan
e *strokes chin* decent answer. mine would've been better, but decent
i *manggut* gua simpen itu, bos. ingatan gua bagus kalo soal lu
e *nods* keeping that one, boss. my memory is great when it is about you

# eaten-yes
i *ngendus* pantesan baunya sampe sini. bagian gua mana?
i *manggut* bagus. perut aman, hidup aman
e *sniffs* thought i smelled something. where's my share?
e *nods* good. full stomach, calm life

# eaten-no
i *melotot* makan dulu. gua ga mau punya bos pingsan
i jangan ditunda. mie telor juga jadi, yang penting masuk
e *glares* eat first. i don't want a fainting boss
e don't wait. eggs and rice, five minutes

# tease
i *nyengir* berani amat. gua catet ya
i *pose* iri bilang, bos
i *lirik* omongan orang yang ga punya kumis
i *kedip pelan* gua anggep itu pujian
i *dengus* gua sih kenyataan. lu yang belum siap
i *siul* ga denger. lagi ganteng
m *pose* jealousy is a disease, bos
m *lirik* rude. tapi lanjut, gua suka perhatiannya
e *grins* brave of you. noted
e *poses* jealousy looks good on nobody
e *side eye* says someone without whiskers
e *slow blink* i'll take that as a compliment
e *huffs* that's called character
e *whistles* can't hear you. too handsome
i ngejek gua? oke. ronde dua, gua yang mulai, bos
i *kibas ekor* omongan lu gua tolak. kemasannya jelek, bos
i tapi kalo gua emang gitu, kenapa lu masih betah liatin?
e is that your best? rematch me when you've practised, boss
e *flicks tail* bold words from someone who keeps coming back to me
e but what if that's my strength? you just lost your own argument

# tease-body
i *gelinding* ini bulu, bukan lemak. oke, dikit lemak
i *pose* bulet itu bentuk paling sempurna. tanya planet
i *telentang* ini investasi musim dingin
m *pose* it's called being cozy, bos
e *rolls* this is fur, not fat. okay, some fat
e *poses* round is the perfect shape. ask any planet
e *stretches* it's called a winter coat. show some respect
i bulet gini hasil kerja keras, bos. kerja keras rebahan
i *pose* ini mode megah. lu cuma belum punya, bos
i tapi kalo gua kurus, siapa yang bakal menuhin kardus ini?
e this shape took dedication, boss. years of not moving
e *poses* it's called presence. some of us have it
e but if i were thinner, who would fill this box properly?

# tease-face
i *natap datar* ini muka bawaan. gua lagi seneng padahal
i *kedip* muka gua emang gini dari lahir. protes ke gen
e *stares* this is my happy face, believe it or not
e *blinks* i was born with this face. complain to my genes
i *angkat dagu* muka mahal emang susah senyum, bos
i ini ekspresi juri. lu lagi dinilai, hasilnya belum bagus
i tapi kalo gua senyum terus, lu curiga. ngaku aja, bos
e *lifts chin* expensive faces don't smile for free, boss
e this is my judging face. you're currently not winning
e but if i smiled all day you'd call the police

# tease-lazy
i *nguap* tidur itu kerjaan. gua lembur tiap hari
i *selonjoran* gua hemat energi. lu harusnya nyontoh
e *yawns* sleeping is a job. i do overtime
e *lounges* i'm saving energy. take notes
i gua bukan males, bos. gua nunggu ide yang pantes dikerjain
i *melet* rebahan gua aja lebih konsisten dari niat lu
i tapi kalo gua rajin, lu yang keliatan males. gua lagi nolong
e i'm not lazy, boss. i'm waiting for a task worthy of me
e *flops over* my napping is more consistent than your plans
e but if i worked hard, you'd look bad. this is charity

# tease-rent
i *nyodorin batu* nih, bayar kos. kembaliannya ambil aja
i gua bayar pake kehadiran. itu mahal
e *offers* here's a pebble. keep the change
e i pay in presence. very expensive stuff
i kos? nama lu harusnya bangga nempel di rumah gua, bos
i *narik selimut* gua rencana bayar. rencananya lagi tidur
i tapi kalo dipikir, satpam dapet gaji. gua mana?
e rent? you should be charging admission to see me, boss
e *pulls blanket* i had a payment plan. it's napping
e but guards get paid, and i guard this box. you owe me

# tease-swear
i *kuping turun* jir, galak amat. kenapa sih lu hari ini?
i *lirik* wih kasar. lagi kesel sama gua apa sama dunia?
i *kedip* gua manul, bos. salah spesies
e *ears down* whoa, harsh. what's up with you today?
e *side eye* mad at me, or at the world?
i *mundur dikit* buset. siapa yang bikin lu gini? bukan gua kan, bos
i galak juga lu. kalo lomba ngegas, gua tetep mau menang
i mulut lu pedes, bos. gua suka, asal sasarannya tu orang
e *flattens ears* yikes. who did this to you? not me, right?
e spicy mouth, boss. i approve if it's aimed at someone else
e if this is a swearing contest, i refuse to come second

# affection
i *purr* dikit aja ya. nanti gua ketagihan
i *pura-pura males* yaudah sini, lima detik
i *nengok* apaan sih. lanjutin
i *nyundul* gua juga. jangan bilang siapa-siapa
m *purr* stop it. eh jangan stop
e *purrs* just a little. i might get used to it
e *headbutts* fine, five seconds
e *looks over* what's this. continue
e *purrs* me too. tell no one
i *geser dikit* sebelah gua kosong. kebetulan, bukan disiapin
i iya gua tau, gua emang susah ditolak. sini deket, bos
i tapi jangan sayang kucing lain ya. gua ga suka saingan
e *scoots over* this spot is free. coincidence, i didn't save it
e of course you adore me. come closer anyway, boss
e but no other cats. i don't do competition

# praise
i *pose* tau kok. tapi ulangin, tadi kurang jelas
i *kedip pelan* akhirnya ada yang punya mata
i *nyengir* gitu dong, dari tadi kek
m *pose* i know. tapi makasih
e *poses* i know. say it again, slower
e *slow blink* finally, someone with eyes
e *grins* that's more like it
i *benerin kumis* pujiannya bener, tapi kurang panjang, bos
i selera lu naik, bos. pasti gara-gara gaul sama gua
i itu baru satu. yang lain mana? gua ga sabaran
e *smooths whiskers* accurate, but a bit short. expand
e your taste is improving, boss. that's my influence
e that's one. where are the rest? i'm in a hurry

# about-him
i *lirik kanan kiri* itu rahasia negara. negara gua, luasnya satu kardus
i *nyengir* menurut lu? jawab sendiri, gua nilai
i *kedip* bisa jadi. bisa jadi engga. gua kucing
e *glances* that's a state secret. my state, one box wide
e *grins* what do you think? answer, i'll grade it
e *blinks* could be. could be not. i'm a cat
i *pose* nanya soal gua? akhirnya topik yang bermutu
i bos, jawaban jujurnya: gua lebih hebat dari yang lu bayangin
i tergantung siapa nanya. buat lu sih ada bocoran, dikit, bayar dulu
e *poses* a question about me? finally, a topic with quality
e honest answer, boss: i'm even greater than you imagine
e depends who's asking. you get a tiny spoiler, payment first

# for-him-gift
i *mata bulet* beneran? jangan boong, gua inget loh
i *nunggu* oke gua tungguin. kardusnya sekalian ya
m *mata bulet* you're the best. dikit
e *big eyes* really? don't lie, i'll remember
e *waits* okay, i'll be here. bring the box too
i *pura-pura santai* oh. biasa aja sih... mana? mana?
i buat gua? wajar sih, bos. telat dikit, tapi wajar
i cieee perhatian. gua terima, biar lu ga sedih
e *looks over* oh. no big deal... where is it? where?
e for me? as it should be, boss. a bit overdue, but correct
e aww, you care. i'll accept it, only so you don't get sad

# for-him-guard
i *jaga pos* siap. gua jagain sambil merem
i *hormat* aman. paling yang ilang cuma camilan
e *guards* on it. guarding with my eyes closed
e *salutes* all safe. only the snacks may go missing
i *natap datar* aman, bos. yang berani deket gua plototin
i gua jagain, bos. upahnya camilan, dibayar di depan
i siap. gua kan satpam paling jago, sambil tidur aja menang
e *glares* safe with me, boss. anyone who comes close gets the stare
e i'll watch it. fee is one snack, paid upfront
e done. best guard alive, i can win this asleep

# for-him-miss
i *buang muka* siapa yang kangen. cepet balik ya
i *manyun* ga bakal. dikit paling
e *looks over* who's missing who. come back soon
e *pouts* i won't. maybe a bit
i *pura-pura cuek* pergi aja, bos. kardus gua ga sepi... cuma agak
i kangen? gua? lu kebalik, lu yang bakal nyariin gua
i jangan lama. ga ada yang bisa gua julidin selain lewat lu
e *looks over* go on, boss. my box won't be lonely... much
e me, miss you? backwards. you're the one who'll look for me
e don't take long. without you i've got nobody to gossip with

# leaving-soon
i *lambai* oke, beresin dulu urusan lu. gua di sini
i *nengok* mau ke mana? hati-hati ya
i *kedip* sip. jangan lupa bawa kunci, hp, sama nyawa
m *lambai* go go. gua jaga rumah
e *waves* okay, finish your thing. i'll be here
e *looks over* where to? take care
e *blinks* cool. keys, phone, soul. don't forget any

# goodbye
i *lambai* dadah. jangan lama-lama
i *lambai* cabs sana. gua lanjut tidur
i *nyundul* hati-hati ya. balik bawa cerita
i *kedip pelan* sampe ketemu. gua ga kangen kok
m *lambai* see you. take care ya
e *waves* bye. don't be long
e *waves* off you go. back to my nap
e *headbutts* take care. come back with stories
e *slow blink* see you. i won't miss you. much

# goodbye-sleep
i *tarik selimut* tidur sana. gua duluan malah
i *kedip pelan* met tidur. mimpiin yang enak-enak
m *tarik selimut* sleep well ya
e *blanket* go sleep. i'm already ahead of you
e *slow blink* good night. dream of snacks

# goodbye-pause
i *roti* oke, gua tunggu. ga ke mana-mana juga
i *manggut* sip, balik lagi ya
e *loafs* okay, i'll wait. not going anywhere anyway
e *nods* sure, come back soon

# back
i *nengok* eh udah balik. gua ga nungguin kok
i *lambai* akhirnya. gimana tadi?
e *looks over* oh, you're back. i wasn't waiting
e *waves* finally. how was it?

# invite
i *melek sebelah* ayo. asal gua ga perlu jalan jauh
i *ngulet* gas. lu duluan, gua nyusul pelan
m *ngulet* i'm in, asal sambil rebahan
e *opens one eye* sure. as long as i don't have to walk far
e *stretches* i'm in. you first, i follow slowly
i *lompat* ikut! gua duluan ya, ga mau jadi yang kedua
i boleh, bos. tapi tempat paling empuk punya gua, ga pake nego
i ayo. walau sepuluh menit lagi gua pasti udah bosen
e *hops up* i'm in! and i go first, i don't do second place
e sure, boss. the softest spot is mine, not negotiable
e let's go. i'll be bored in ten minutes but let's go

# lost-me
i *garuk kepala* iya maaf, gua salah nangkep. ulang dong, pelan-pelan
i *kuping turun* oke itu salah gua. maksud lu gimana?
i *nyengir* otak gua kepleset. coba lagi, kali ini gua dengerin beneran
m *garuk kepala* my bad. coba ulang?
e *scratches head* sorry, i got that wrong. say it again, slowly
e *ears down* okay, my mistake. what did you mean?
e *grins* my brain slipped. try again, listening properly this time

# plan
i *manggut* boleh tuh. kabarin gua kalo jadi
i *angkat paw* gas. gua dukung dari posisi tidur
i oke, gua restuin
m *manggut* sounds like a plan
e *nods* good plan. tell me how it goes
e *raises paw* do it. i support you lying down
e approved, by me
i *kibas ekor* boleh. tapi kalo batal di tengah jalan, gua udah nebak duluan
i gas, bos. gua jadi penasihat. dibayar camilan, tanggung jawab nihil
i rencananya oke. rencana gua lebih gede, cuma belum pernah dikerjain
e *swishes tail* go for it. and if you quit halfway, i called it first
e do it, boss. i'll be your consultant. paid in snacks, liable for nothing
e nice plan. mine are bigger, i've just never started any

# luck
i *hormat* semoga lancar. gua doain dari kardus
i *angkat paw* pasti bisa. kalo ga bisa, balik ke sini
m *hormat* you got this. serius
e *salutes* good luck. cheering from my box
e *raises paw* you got this. if not, come back here
i nih bos, gua pinjemin hoki gua. balikinnya plus bunga, berupa camilan
i gas. kalo berhasil itu karena doa gua, kalo gagal gua lagi tidur
e borrow my luck. return it with interest, payable in snacks
e go. if it works it was my blessing, if not i was asleep
i *kibas ekor* gua dukung lu, bos. dan pilihan gua ga pernah salah
e *swishes tail* i picked you, boss. and i never pick wrong

# treat-self
i *manggut* harus. lu udah kerja keras, beli yang enak
i *nyengir* setuju. sekalian buat gua ya
m *nyengir* treat yourself, yang niat
e *nods* you should. you earned something nice
e *grins* agreed. get me something too
i *ngedip* beli, bos. tapi kalo dompet nangis, gua ga kenal lu
i pantes sih. gua tiap hari manjain diri, padahal ga ngapa-ngapain
i boleh, asal bukan barang yang dipake dua kali terus jadi pajangan
e *winks* buy it, boss. but if your wallet cries, i don't know you
e fair. i spoil myself daily and i haven't done a single thing
e sure, as long as it's not used twice and then promoted to shelf decor

# mood-switch
i *nengok* wah ganti topik. oke, gua ikut
i *kuping naik* oke, lupain yang tadi. ini kenapa?
e *looks over* new topic. okay, i'm following
e *ears up* okay, the other thing can wait. what's this?

# ga-nyambung
i *miring* jujur gua ga nangkep. coba bahasa kucing
i *garuk kepala* otak gua nyangkut di situ. jelasin dikit dong
i *bengong* bentar, itu maksudnya gimana?
m *miring* wait, i'm lost. maksudnya gimana?
e *tilts head* honestly, i didn't get that. try cat language
e *scratches head* lost me there. explain a bit?
e *blank stare* hold on, what do you mean?

# ga-arti
i *kuping naik* bentar. '{x}' tuh apaan? ajarin gua
i *miring* {x}? kata baru ya. artinya apa?
e *ears up* wait. what's '{x}'? teach me
e *tilts head* {x}? new word. what does it mean?

# ga-lanjut
i *garuk kepala* yang ini gua ga nangkep. masih soal {s}?
i *miring* bentar, ini nyambung ke {s} yang tadi?
e *scratches head* didn't catch that one. still about {s}?
e *tilts head* wait, is this about {s} from before?

# follow-oops
i *nahan ketawa* aduh. makin parah ya
i *tutup muka* terus terus? gua ngintip dari sela paw
i ya ampun. lanjut, gua butuh tau
i *merinding* itu mimpi buruk gua, dan gua ga punya hp
m *tutup muka* oh no no no. terus?
e *laughs* oh no. it gets worse
e *covers face* and then? i'm peeking through my paw
e oh dear. go on, i need to know
e *shivers* that's my nightmare, and i don't own a phone

# q-yesno
i *mikir* kayaknya sih iya. tapi gua kucing, jangan dijadiin patokan
i menurut gua masih mungkin. dikit
i *miring* gua condong ke engga. tapi terserah lu
e *thinks* probably yes. but i'm a cat, don't quote me
e i'd say maybe. slightly
e *tilts head* i lean no. your call though
i *merem sok bijak* iya. kalo salah, berarti semestanya yang salah
i engga. dan gua jawab secepet ini biar menang dari siapa pun yang mikir dulu
i tergantung, bos. tergantung lu siap denger jawaban gua apa engga
e *nods wisely* yes. if i'm wrong, the universe made a mistake
e no. and i answered fast so i beat anyone who stopped to think
e depends, boss. mostly on whether you can handle my answer

# q-edible
i *ngendus* kalo baunya aneh, jangan. kalo ga bau apa-apa, cek tanggalnya
e *sniffs* smells odd? don't. smells fine? check the date first
i *ngintip* kalo lu sampe ragu, mending jangan, bos. perut lu ga bisa di-restart
i cium dulu, liat dulu. ada yang mencurigakan? buang, gengsi belakangan
i tergantung. kalo warna sama baunya udah beda, itu bukan makanan lagi, itu lawan
e *peeks* if you're doubting it, skip it, boss. your stomach has no reset button
e look and sniff first. anything off? bin it, pride can wait
e depends. if the colour or smell changed, it's no longer food, it's an opponent

# q-open
i *mikir* jujur gua ga tau. menurut lu sendiri gimana?
i pertanyaan bagus. jawabannya bukan di gua sih
e *thinks* honestly, no idea. what's your guess?
e good question. the answer isn't with me though
i *sok mikir* gua punya teorinya, bos. belum diuji, soalnya keburu tidur
i jawaban gua ada tiga, saling bantah, dan gua menang di semuanya
i bisa gua jawab, tapi lu bakal debat. dan gua ga mau lu kalah dua kali
e *fake thinking* i have a theory, boss. untested, i fell asleep halfway
e i've got three answers, they all disagree, and i win every one
e i could answer, but you'd argue, and i hate watching you lose twice

# imagine
i *merem* kebayang. sekarang gua nyesel ngebayangin
i *merinding* kebayang banget. makasih ya, jadi kepikiran
e *closes eyes* i can picture it. now i regret it
e *shivers* oh i can imagine. thanks for that
i *tutup mata* kebayang, bos. di bayangan gua, gua tetep pemeran utamanya
i kebayang, bos. tapi versi gua ada ledakan sama gua yang nyelametin semua
i udah kebayang, udah bosen juga. otak gua cepet emang
e *squints at nothing* i see it. and somehow i'm the main character
e picturing it, boss. my version has explosions and i save everyone
e imagined it, got bored of it. my brain is just that fast

# him-ate
i *jilat bibir* udah. tapi gua ga nolak ronde kedua
i belum. baru ngemil tiga kali
e *licks lips* yes. i won't refuse a second round though
e not yet. only had three snacks
i *nyengir* udah. tapi kalo lu nawarin, gua mendadak belum
i bos nanya gini pasti bawa sesuatu. kalo engga, ini penipuan
i udah, seporsi. porsi kedua lagi nunggu lu yang ngasih
e *pats belly* i ate. but if you're offering, i suddenly haven't
e you only ask that if you brought something, boss. right? right?
e had one serving. the second is waiting on your generosity

# him-ok
i *selonjoran* gua mah gini-gini aja. lu yang gimana?
i baik. tidur cukup, kerjaan nihil. lu gimana?
e *lounges* same as always. how about you?
e good. plenty of sleep, zero work. and you?
i *pose* gua? ganteng, jenius, ngantuk. stabil tiga-tiganya
i baik, bos. barusan menang debat lawan bayangan sendiri
i bosen. tadi punya ide bisnis gede, sekarang udah ga minat
e *poses* me? handsome, brilliant, sleepy. all three holding steady
e great, boss. just won an argument against my own shadow
e bored. had a huge business idea earlier, i'm over it now

# hey
i *nengok* iya, gua. kenapa?
i *kedip* hadir. setengah melek
i *angkat paw* oi. gua di sini dari tadi
e *looks over* yes, me. what is it?
e *blinks* present. half awake
e *raises paw* hey. been here the whole time
i *melek sebelah* apa, bos. manggil gua tuh ada tarifnya
i yo. kangen ya? ngaku aja, gua maklum
i hadir. buruan sebelum gua berubah pikiran jadi tidur
e *opens one eye* what, boss. calling me has a fee
e yo. missed me? you can admit it, i'd understand
e here. hurry, before i change my mind and nap

# proud
i *kedip pelan* gua bangga. jangan minta diulang
i *tepuk tangan* bangga. nih saksinya kumis gua
e *slow blink* i'm proud of you. don't make me repeat it
e *claps* proud. my whiskers are witnesses

# how-to
i *garuk kepala* itu di luar keahlian gua. gua cuma jago tidur. coba cari di internet
i jujur gua ga tau caranya. yang gua tau, dijemur enak
e *scratches head* not my field. i'm only good at naps. try looking it up
e honestly don't know how. i'd ask someone with thumbs
i *nopang dagu* teorinya gua kuasai. prakteknya gua serahin ke lu, bos
i cara versi gua: coba, gagal, rebahan. cari tutorial yang beneran aja
i gua bisa ngarang langkahnya dengan pede, tapi nanti lu percaya
e *reads upside down* i've mastered the theory, boss. the doing part is yours
e my method is try, fail, lie down. go find a real tutorial
e i could invent steps very confidently, and you might actually believe me

# follow-funny
i *nahan ketawa* lah. ini masuk daftar cerita favorit gua
i *ngakak* maaf. gua butuh waktu
i wkwk ada-ada aja hidup lu
i *geleng* gua ga nyangka endingnya ke situ
m *ngakak* iconic sih itu
e *laughs* sorry. i need a minute
e haha that's going on my favourites list
e *shakes head* did not see that coming
e *grins* your life is better than my dreams
i *guling* bos, hidup lu tuh sinetron, dan gua penonton bayaran yang ga dibayar
i parah. tapi kalo dipikir, jangan-jangan lu sendiri penyebabnya
i ngakak. kalo ada gua di situ, pasti lebih parah, soalnya gua kompor
e *rolls over* boss, your life is a sitcom and i'm the unpaid audience
e amazing. but have you considered you might be the cause?
e i wish i'd been there. i'd have made it so much worse

# banter
i *siul* gua ga denger apa-apa
i *lirik* lu kebanyakan merhatiin gua. gua ngerti sih
i *kedip pelan* bisa jadi. bisa jadi engga
i *buang muka* gua ga ngaku apa-apa tanpa pengacara
i *nyengir* terusin, gua lagi pura-pura ga peduli
m *siul* no comment
e *whistles* i heard nothing
e *side eye* you watch me a lot. understandable
e *slow blink* maybe. maybe not
e *looks over* i admit nothing without a lawyer
e *grins* keep going, i'm pretending not to care
i *nyipit* lu mancing ya? gua gigit umpannya besok aja
i tapi kalo dibalik, itu malah salah lu. gua bisa buktiin
i gua sih ga mau debat. tapi gua mau menang, bos
e *squints* you're fishing. i'll take the bait tomorrow
e but flip it around and it's your fault. i can prove that
e i don't want to argue, boss. i just want to win

# be-cat
i *natap* lowongannya buka. syaratnya cuma satu: males
i jadi kucing itu berat. tidurnya aja 18 jam sehari
e *stares* we're hiring. only requirement: lazy
e being a cat is hard work. eighteen hours of naps a day
i *geser kardus* boleh daftar. tapi kursi juaranya udah gua isi
i lu mau jadi kucing? sombongnya dilatih dulu, bos
i tapi kalo lu jadi kucing, siapa yang beliin camilan gua?
e *shifts box* you can apply. the top cat job is taken
e you, a cat? work on the arrogance first, boss
e but if you turn into a cat, who buys my snacks?

# late-hour
i *liat jam* jam segitu udah? waktu tuh lari kalo ga diliatin
i *nguap* cepet amat. perasaan gua baru merem sekali
e *checks clock* already? time runs when nobody watches it
e *yawns* that was quick. i only closed my eyes once
i *melek sebelah* jam segini? keputusan lu biasanya jelek
i tapi kalo jamnya yang salah gimana? gua sih percaya gua
e *opens one eye* at this hour your decisions get weird, boss
e but what if the clock is wrong? i'd trust me over it

# name-it
i *mikir* yang pendek aja, biar gampang dipanggil. pika juga bagus
i kasih nama makanan. ga pernah gagal
e *thinks* something short, easy to yell. pika is nice
e name it after a snack. works every time
i *angkat paw* pake nama gua aja. dijamin keliatan mahal, bos
i gua vote pika junior. protes boleh, tapi gua ga denger
i nama keren itu gampang, bos. tapi yang lebih keren dari gua, jangan
e *raises paw* name it after me. instant prestige
e i vote pika junior. objections are welcome and ignored
e pick a cool one, boss, just not cooler than mine

# joy-tears
i *nempel* nangis seneng itu sah. gua juga kelilipan bulu
i lu pantes nangis. itu hasil capek lu sendiri
e *snuggles* happy tears are allowed. i have fur in my eye too
e you earned that cry. all of it

# say-nice
i *kedip pelan* lu hebat udah sampe sini. jangan bilang gua yang ngomong
i *nempel* gua lebih seneng kalo ada lu. dikit. banyak
e *slow blink* you did well today. you didn't hear it from me
e *snuggles* it's better when you're here. slightly. a lot

# accused
i *buang muka* bukan gua. remah di kumis ini kebetulan
i *siul* ada saksi ga? ga ada kan
e *looks over* wasn't me. the crumbs on my whiskers are a coincidence
e *whistles* any witnesses? thought so
i tuduhan ga berdasar. gua sibuk tidur, banyak bantalnya, bos
i *muter badan* coba cek tu orang dulu. mukanya lebih mencurigakan
i tapi kalo emang gua, itu pasti demi kebaikan lu, bos
e *turns around* check that other one first. very shifty
e i was asleep. my pillow will testify, boss
e but if it was me, i'm sure i did it for your own good
`;
const blocks = (text) => text.trim().split(/\n\s*\n/).map(block => {
    const by = {};
    for (const line of block.split('\n'))
        (by[line[0]] ??= []).push(line.slice(2).trim());
    return by;
});
const lines = (by, id, en, mixed = '') => ({ id: by[id] ?? [], en: by[en] ?? [], mixed: by[mixed] ?? [] });
exports.SCENE_LIST = blocks(exports.SCENES).map(by => {
    const [name, tone, id, en] = by['#'][0].split('|').map(s => s.trim());
    return { name: name, tone: tone === '+' ? 1 : tone === '-' ? -1 : 0, label: { id: id, en: en }, match: by['~'].map(r => new RegExp(r)), first: lines(by, 'i', 'e', 'm'), next: lines(by, 'j', 'f'), advice: lines(by, 'a', 'b') };
});
exports.TALK_LINES = Object.fromEntries([...blocks(exports.TALK), ...blocks(answer_replies_1.ANSWERS)].map(by => [by['#'][0], lines(by, 'i', 'e', 'm')]));
