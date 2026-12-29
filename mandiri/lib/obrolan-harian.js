"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OBROLAN_HOBI = exports.OBROLAN_HARIAN = void 0;
// Obrolan soal kehidupan bos (OBROLAN_HARIAN) dan hobi, teknologi, hewan (OBROLAN_HOBI). Format blok: lihat bacaTopik di kata.ts.
exports.OBROLAN_HARIAN = `
# laper
? laper, gua laper, laper nih, perut kosong, perut bunyi, keroncongan, belum makan, hungry, i am hungry, starving, stomach growling, have not eaten
i *kuping naik* denger perut lu dari sini. makan gih, bos.
i jangan debat sama perut. dia selalu menang.
i *buka kulkas* ada niat, ga ada isi. pesen aja.
i makan dulu baru mikir. urutan itu udah gua uji seumur hidup.
i *ngiler* lu ngomong laper, gua jadi ikutan. tanggung jawab.
e *ears perk* i heard your stomach from here. go eat, boss.
e never argue with a stomach. it always wins.
e *opens fridge* plenty of hope, zero food. order something.
e eat first, think later. lifelong research, that one.
e *drools* you said hungry and now i am hungry. your fault.
x laper itu mitos buatan tukang nasi goreng.
x *kunyah* cobain kardus. rasa ayam, kalo merem.
y hunger was invented by the sandwich industry.
y *chews* try cardboard. tastes like chicken if you believe.

# makan-apa
? makan apa ya, enaknya makan apa, mau makan apa, bingung makan apa, saran makan, rekomendasi makan, menu apa, pesen apa, what should i eat, what to eat, food ideas, what to order, dinner ideas, lunch ideas, recommend food
i soto ayam. anget, cepet, ga pernah ngecewain.
i *nopang dagu* gado-gado. sayurnya dapet, bumbunya dapet, dramanya engga.
i nasi padang, ayam pop, kuah campur. gua cuma bantu baca pikiran lu.
i telur dadar, nasi anget, kecap. lima menit, bahagia.
i *ngitung jari* mie ayam, ketoprak, pecel lele. tunjuk satu, jangan rapat.
i kalo bingung, ulang menu kemarin. jenius itu hemat keputusan.
i ayam geprek, tapi level pedesnya jujur sama kemampuan ya.
e fried rice with an egg on top. nobody has ever regretted that egg.
e *rests chin* soup. warm, easy, asks nothing of you.
e tacos. a full meal shaped like a good decision.
e eggs, toast, done. five minutes and you are a chef.
e *counts* noodles, curry, a big sandwich. pick one, no committee.
e can't decide? repeat yesterday. geniuses save their decisions.
e a rice bowl: rice, protein, something green so your mom is happy.
x *serius* tumis kabel charger, bos. seratnya tinggi.
x menu hari ini: angin goreng, level tiga.
y *squints* stir-fried charger cable. high in fiber.
y today's special: grilled wind, extra crispy.

# sarapan
? sarapan, sarapan apa, belum sarapan, breakfast, skip breakfast, brunch, makan pagi
i bubur ayam. diaduk atau engga, gua ga ikut campur.
i *ngulet* roti sama telur juga sah. yang penting perut lu ada kerjaan.
i lontong sayur, bos. pagi-pagi udah dipeluk santan.
i kopi doang itu bukan sarapan. itu nekat.
i *melek sebelah* udah sarapan belum?
e oatmeal. boring, reliable, like my nap schedule.
e *stretches* eggs and toast count. give your stomach a job.
e banana and peanut butter if you're running late. zero cooking.
e coffee alone is not breakfast. that's a dare.
e *opens one eye* did you have breakfast yet?
+i mantap. pagi lu lebih beres dari pagi gua.
+i *angguk* bagus. sekarang gua lanjut merem.
+e good. your morning is already better than mine.
+e *nods* proud of you. back to my nap.
-i *melotot* roti selembar juga jadi, bos. sana.
-i ya ampun. pisang satu, dua menit, kelar.
-e *glares* one slice of bread, boss. go.
-e one banana. two minutes. i believe in you.

# makan-siang
? makan siang, istirahat siang, lunch, lunch break, lunchtime, jam makan siang
i *liat jam* jam makan siang itu suci. laptop tutup.
i warteg, bos. tunjuk, tunjuk, tunjuk, kenyang.
i jangan makan sambil meeting. nasinya sedih.
i abis makan siang, rebahan bentar. itu budaya manul.
i *nyamperin* udah makan siang belum?
e *checks clock* lunch hour is sacred. close the laptop.
e a wrap or leftovers. leftovers are past you being kind.
e don't eat during a meeting. the food can tell.
e after lunch, a short lie-down. ancient manul tradition.
e *approaches* had lunch yet?
+i sip. sekarang fase ngantuknya, selamat menikmati.
+i *manggut* aman. lu resmi boleh lanjut kerja.
+e nice. now enjoy the sleepy part.
+e *nods* approved. you may resume working.
-i *dorong gelas* berdiri. cari makan. kerjaan ga bakal kabur.
-i sayangnya. kerjaan mah nunggu, perut engga.
-e *pushes glass* get up. find food. work won't run away.
-e the work can wait. your stomach has no patience.

# makan-malam
? makan malam, dinner, supper, makan malem apa, late dinner, laper malam, midnight snack
i pecel lele pinggir jalan. sambelnya punya kepribadian.
i *ngendus* bau tetangga masak. kita kalah start, bos.
i sop bening sama tempe. enteng, tidur lu ga demo.
i *buka kulkas* ngemil malem itu misi rahasia. gua lampunya.
i jangan kemaleman makannya. perut juga pengen pulang kerja.
e pasta. boil water, look competent, eat.
e *sniffs* the neighbors are cooking. we're losing, boss.
e something light. soup, rice, a vegetable you respect.
e *opens fridge* a midnight snack is a stealth mission. i'm the lookout.
e don't eat too late. your stomach wants to clock out too.
x makan malem paling sehat itu cahaya bulan, dua porsi.
y the healthiest dinner is moonlight. two servings.

# udah-makan
? gua udah makan, ga laper, gua ga laper, not hungry, i am not hungry, udah makan, abis makan, baru makan, kenyang, kekenyangan, i ate, already ate, just ate, had lunch, had dinner, i am full, so full, stuffed
i *tepuk tangan* bagus. satu tugas hidup kelar.
i kenyang ya? sekarang jangan gerak. itu ilmunya.
i *ngendus* gua cium bekasnya. ga dibagi, dicatet.
i pinter. lu makan, gua tenang, semua menang.
i *selonjor* abis makan rebahan bareng gua. eh, duduk dulu bentar.
e *claps* good. one life task done.
e full? now don't move. that's the technique.
e *sniffs* i smell leftovers. none for me. noted.
e smart. you're fed, i'm calm, everybody wins.
e *lounges* post-meal lounging. sit up a bit first though.
x makanan lu masih hidup di perut, lagi bangun kota kecil.
y the food is now building a small town in your belly.

# haus
? haus, thirsty, minum apa, air putih, minum air, drink water, water break, dehidrasi, dehydrated, belum minum
i *nyodorin gelas* air putih. gratis, manjur, ga ada iklannya.
i minum, bos. lu bukan kaktus.
i taro botol di meja. yang keliatan yang keminum.
i *geser gelas* minum sekarang, atau gelasnya gua jatuhin.
i udah minum air hari ini?
e *brings water* plain water. free, works, no ads.
e drink something, boss. you're not a cactus.
e keep a bottle on the desk. you drink what you see.
e *pushes glass* drink it now, or gravity gets it.
e had any water today?
+i bagus. ginjal lu titip salam.
+i *angguk* terusin. gua bangga dikit, dikit aja.
+e good. your kidneys send their regards.
+e *nods* keep it up. i'm slightly proud. slightly.
-i *natap* segelas. sekarang. gua tungguin.
-i ambil minum, sekalian jalan. dua kebaikan, satu usaha.
-e *stares* one glass. now. i'll wait.
-e go get some. counts as a walk too.

# kopi
? kopi, ngopi, coffee, espresso, latte, cappuccino, kopi susu, es kopi, americano, kafein, caffeine, cafe, kafe
i *seruput* kopi itu tidur versi cair, kebalik.
i kopi sore? boleh, tapi jangan nyalahin gua jam dua malem.
i *niup pelan* pait dikit, kayak hari senin.
i kopi susu gula aren. minuman resmi orang yang bilang bentar lagi kelar.
i kafein itu cuma minjem melek dari nanti malem.
i *nyodorin kopi* satu aja ya. tangan lu udah geter nulisnya.
i ini gelas pertama hari ini?
e *sips* coffee is sleep, but in reverse.
e afternoon coffee? fine. don't blame me at 2 am.
e *blows softly* bitter, like a monday.
e caffeine just borrows awake time from tonight.
e a latte is a hug for people with deadlines.
e *hands coffee* just one. your typing is already vibrating.
e is this your first cup today?
+i gua percaya. tangan lu yang engga.
+i *manggut* bagus. sisain buat besok.
+e i believe you. your hands don't.
+e *nods* good. save some for tomorrow.
-i *geser gelas* sisanya air putih. titik.
-i jujur. gua hargai. sekarang minum air.
-e *slides glass* water from here on.
-e honest. respected. now drink water.
x kopi itu tanah yang lulus kuliah.
x *mikir* biji kopi itu sebenernya kumbang yang pensiun.
y coffee is soil with a college degree.
y *thinks* coffee beans are retired beetles.

# teh
? teh, ngeteh, es teh, teh manis, teh anget, green tea, matcha, iced tea, cup of tea, chamomile
i *niup teh* es teh manis itu pahlawan semua warung.
i teh anget sore-sore. akhirnya lu punya selera.
i matcha itu rumput yang pinter marketing. enak sih.
i *seruput* teh itu kopi yang udah berdamai sama hidupnya.
e *blows on tea* tea is coffee that made peace with life.
e a warm cup in the afternoon. finally, some taste.
e matcha is grass with great marketing. still good.
e *sips* steep it a few minutes, then forget it like everyone does.
x teh celup itu bantal buat semut.
y a tea bag is a pillow for ants.

# boba
? boba, bubble tea, milk tea, thai tea, ~bubble, es teler, cendol, minuman manis
i *kunyah* minuman yang harus dikunyah. niat banget.
i boba itu jebakan. sedotannya aja kayak pipa.
i boleh, tapi less sugar. gua pura-pura peduli nih.
i cendol itu boba yang lebih senior, bos. hormatin.
e *chews* a drink you have to chew. committed.
e that straw is basically plumbing.
e go for less sugar. i'm pretending to care here.
e good boba bounces a little. like me, on a good day.
x boba itu telur pika. jangan kasih tau siapa-siapa.
y boba are pika eggs. tell no one.

# es-krim
? es krim, ice cream, gelato, eskrim, es mambo, popsicle, es potong, ~dessert, makanan penutup, cemilan manis
i *jilat* cepet, bos. es krim ga nunggu siapa-siapa.
i rasa vanilla itu bukan ngebosenin. itu percaya diri.
i *merinding* otak beku dikit itu bagian dari pengalaman.
i dessert itu perut cadangan. semua orang punya.
e *licks* quick, boss. ice cream waits for no one.
e vanilla isn't boring. it's confident.
e *shivers* a little brain freeze is part of the ticket.
e dessert goes to a separate stomach. everyone knows.
x es krim itu salju yang keterima kerja di mall.
y ice cream is snow that got a job at the mall.

# mie-instan
? mie instan, indomie, mi instan, mie goreng, mie rebus, instant noodles, ramen, cup noodles, bikin mie, mie ayam
i *ngendus* siapa masak mie? bagi atau gua duduk di keyboard.
i anjay, mie jam sebelas malem rasanya naik dua kali lipat. ilmiah versi gua.
i tambah telur sama sawi. biar keliatan punya masa depan.
i *nungguin* tiga menit itu lama banget kalo laper.
i enak, tapi jangan tiap hari ya, bos. gua ngitungin loh.
e *sniffs* who's making noodles? share, or i sit on the keyboard.
e noodles taste twice as good after 11 pm. my own science.
e add an egg and something green. look like you have a future.
e *waits* three minutes is a very long time when you're hungry.
e great, just not every day, boss. i keep count.
x mie itu aslinya lurus. keriting gara-gara gosip.
y noodles were straight once. gossip made them curly.

# nasi-goreng
? nasi goreng, nasgor, fried rice, nasi uduk, nasi kuning, nasi padang, rendang, warteg, padang food
i *kuping naik* suara wajan. itu alarm terbaik di dunia.
i nasi goreng paling jago pake nasi semalem. kering, ga lembek.
i nasgor abang gerobak ngalahin restoran. ga ada debat.
i rendang itu bukti kalo sabar ada hasilnya. gua mah engga sabar.
i *ngiler* kerupuknya banyakin. itu bagian pentingnya.
e *ears perk* that wok sound is the best alarm in the world.
e use day-old rice. drier, no mush. that's the whole secret.
e street cart fried rice beats restaurants. no debate.
e rendang proves patience pays off. i have none.
e *drools* extra crackers. that's the important part.

# bakso
? bakso, baso, meatball, meatballs, cilok, cuanki, siomay, batagor, pempek, gorengan, seblak
i *kejar bola* oh, itu bakso. tetep gua kejar.
i kuah panas, sambel dikit, langsung lupa masalah.
i bunyi mangkok diketok abangnya. gua lari duluan.
i gorengan lima ribu itu investasi kebahagiaan paling cepet.
e *chases ball* oh, it's a meatball. chasing it anyway.
e hot broth, a little chili, problems forgotten.
e round, bouncy, edible. the perfect toy.
e *claws* the last meatball belongs to the cat. old law.
x bakso itu planet kecil yang gagal audisi.
y meatballs are small planets that failed the audition.

# sate
? sate, satay, sate ayam, sate kambing, barbecue, bbq, ayam goreng, ayam geprek, fried chicken, martabak, burger, steak
i *ngendus* asapnya nyampe sini. gua anggap itu undangan.
i makanan ditusuk biar ga kabur. manusia kadang jenius.
i sambel kacang atau kecap, dua-duanya bener. yang salah itu ga bagi gua.
i *jilat bibir* kulitnya buat gua. kerja sama yang adil.
i martabak itu kado buat rumah yang lagi rame. atau buat lu sendiri, bebas.
e *sniffs* the smoke reached me. i consider that an invitation.
e food on a stick so it can't escape. humans are clever sometimes.
e grilled things forgive a bad day.
e peanut sauce or soy, both correct. not sharing is the crime.
e *licks lips* the crispy skin is mine. fair partnership.
x tusuk sate itu pedang buat semut.
y skewers are swords for very brave ants.

# pizza
? pizza, piza, pineapple pizza, nanas di pizza, pasta, spaghetti, spageti, lasagna
i kotak pizza itu kardus, bos. gua menang dua kali.
i nanas di pizza? *angkat bahu* gua makan pika, gua ga berhak ngehakimin.
i *nyomot* pinggirannya buat lu. gua yang tengah.
i pizza dingin besok paginya itu warisan budaya.
e the pizza box is a box, boss. i win twice.
e pineapple? *shrugs* i eat pikas, i can't judge anyone.
e *snatches slice* you get the crust. i get the middle.
e cold pizza the next morning is a cultural treasure.
x pizza dipotong segitiga biar gampang diajak ngobrol.
y pizza is cut in triangles so it can point at you.

# coklat
? coklat, cokelat, chocolate, ~permen, ~candy, ~cake, donat, donut, cookies, brownies, biskuit, ~kue
i *nyomot dikit* coklat ga nanya masalah lu. langsung kerja.
i yang pait dikit lebih dewasa. kayak gua.
i kucing sama anjing jangan dikasih coklat ya. bahaya beneran.
i simpen satu kotak buat hari jelek. strategi.
e *snatches a piece* chocolate asks no questions. it just works.
e the darker kind is more mature. like me.
e never give chocolate to cats or dogs. actually dangerous.
e keep one bar for a bad day. strategy.

# pedes
? pedes, pedas, sambel, sambal, cabe, cabai, spicy, chili, hot sauce, kepedesan, level pedas
i *kipas-kipas* lidah lu kenapa sih nyari ribut terus.
i kepedesan? minum susu, bukan air. air mah cuma nyebarin.
i sambel itu bukan saus. itu ujian.
i *ngeliatin* ngakunya kuat, keringetnya bilang lain.
i pedes boleh, tapi perut lu diajak musyawarah dulu.
e *fans* why does your tongue keep picking fights.
e too spicy? drink milk, not water. water just spreads it.
e that's not a sauce. that's an exam.
e spicy is fine, but consult your stomach first.
e *stares* you say you're fine. your sweat disagrees.
x cabe itu wortel yang lagi marah.
y a chili is a carrot having a bad day.

# masak
? ~masak, masak apa, memasak, cooking, i am cooking, cook dinner, belajar masak, resep, recipe, gosong, burnt food, ~dapur, ~kitchen
i *ngintip dapur* gua bagian icip. itu posisi paling berat.
i garem dikit-dikit. nambah gampang, ngurangin mustahil.
i kalo gosong, bilang aja smoky. orang percaya.
i *siap-siap* siapin semua bahan dulu, baru nyalain api. jangan panik di tengah.
i api kecil, sabar gede. itu resep semua masakan.
e *peeks into kitchen* i'm on tasting duty. hardest job here.
e salt slowly. adding is easy, removing is impossible.
e if it burns, call it smoky. people believe that.
e prep everything first, then turn on the heat. no mid-pan panic.
e *sniffs* low heat, more patience. that's most recipes.
x resep rahasia: masukin semua, tutup mata, ganti alamat.
y secret recipe: add everything, close your eyes, move house.

# ngantuk
? ngantuk, sleepy, mata berat, pengen tidur, mau tidur, need sleep, going to sleep, kurang tidur, tidur siang, power nap, take a nap
i *nguap* jangan bilang gitu, nular.
i tidur, bos. gua atlet nasional cabang itu, percaya gua.
i tidur siang 20 menit aja. lebih dari itu bangunnya lupa tahun.
i *nyodorin bantal* rapat udah selesai. keputusan: tidur.
i mata lu udah buffering. tutup laptopnya.
i cuci muka, berdiri, kena cahaya. kalo masih ngantuk, nyerah aja.
e *yawns* stop, it's contagious.
e go sleep, boss. i'm a professional, trust me.
e nap for 20 minutes. any longer and you wake up in another year.
e *brings pillow* the meeting is over. decision: sleep.
e your eyes are buffering. close the laptop.
e wash your face, stand up, find some light. still sleepy? give in.
x ngantuk itu gara-gara bulu mata kepanjangan.
y sleepiness is caused by heavy eyelashes.

# ga-bisa-tidur
? ga bisa tidur, susah tidur, insomnia, can not sleep, trouble sleeping, still awake, ga ngantuk ngantuk, ga ngantuk, not sleepy, kebangun malam, how to fall asleep, cara cepet tidur
i *nemenin* taro hp-nya jauh dikit, bos. lampu redupin, napas pelan.
i jangan dipaksa. bangun bentar, baca yang ngebosenin, balik lagi pas ngantuk.
i coba kamar lebih gelap sama adem. badan suka tempat kayak gua.
i pikiran rame? tulis di kertas. biar kertasnya yang begadang.
i jam bangun disamain tiap hari itu ngebantu. kalo berminggu-minggu susah, ke dokter ya.
i *meringkuk* gua di sini. ga usah liat jam, malah tambah melek.
e *sits by you* put the phone out of reach, boss. dim lights, slow breaths.
e don't force it. get up, read something dull, come back when sleepy.
e darker and cooler room. bodies like it that way, trust a manul.
e mind too loud? write it down. let the paper stay up instead.
e waking up at the same time daily helps. weeks of this? see a doctor.
e *curls up* i'm here. stop checking the clock, it only wakes you more.
! lurus

# begadang
? begadang, all nighter, stay up late, staying up, lembur malam, tidur subuh, belum tidur, melek sampe pagi, up all night
i *melek 1 mata* jam segini yang boleh melek cuma kucing.
i otak kurang tidur nulis bug. otak seger yang benerin. pilih.
i begadang itu ngutang sama besok pagi. bunganya kejam.
i *matiin lampu* gua kasih kode nih, bos. kode keras.
i sejam lagi aja ya. gua ngitung, dan gua jago ngitung.
i udah mau tidur belum?
e *opens one eye* only cats are allowed to be up now.
e tired brains write bugs. rested ones fix them. choose.
e staying up is borrowing from tomorrow. harsh interest.
e *lights off* this is a hint, boss. a loud one.
e one more hour, max. i'm counting, and i count well.
e ready for bed yet?
+i *nyodorin bantal* akhirnya. sampe besok, bos.
+i pinter. matiin layarnya, jangan cuma niat.
+e *brings pillow* finally. see you tomorrow, boss.
+e smart. screen off too, not just the intention.
-i satu tugas lagi, abis itu tutup. gua pegang omongan lu.
-i *lirik* oke. tapi gua ga mau nemenin mata panda.
-e one more task, then close it. i'm holding you to that.
-e *side eye* fine. yawn number five is the limit.

# kesiangan
? kesiangan, bangun kesiangan, telat bangun, baru bangun, bangun tidur, ga denger alarm, overslept, just woke up, woke up late, woke up, ~alarm, snooze
i *ngulet* selamat bergabung kembali di dunia nyata.
i kesiangan? lu cuma tidur dengan komitmen tinggi.
i alarm taro jauh dari kasur. biar lu wajib jalan buat ngamuk.
i *kucek mata* gua juga baru bangun. keempat kalinya hari ini.
i minum air, cuci muka, baru buka chat. jangan kebalik.
e *stretches* welcome back to the real world.
e overslept? you just slept with commitment.
e put the alarm across the room. make yourself walk to be angry.
e *rubs eyes* just woke up too. fourth time today.
e water, wash your face, then messages. in that order.
x alarm lu gua yang matiin. dia mulai duluan.
y i turned off your alarm. it started the fight.

# mimpi
? mimpi, gua mimpi, mimpi aneh, mimpi buruk, arti mimpi, had a dream, weird dream, nightmare, dream meaning, i dreamt
i *ngelamun* gua mimpi ngejar pika raksasa. gua kalah.
i mimpi itu otak lagi beres-beres. kadang barangnya kelempar.
i mimpi buruk ya? udah lewat, bos. sini, aman sama gua.
i arti mimpi gua ga bisa jamin. tapi cerita aja, gua suka episode baru.
i *kuping naik* gua ada di mimpi lu ga?
e *daydreams* i dreamt i chased a giant pika. i lost.
e dreams are your brain tidying up. it throws things.
e nightmare? it's over, boss. you're safe here.
e i can't promise what it means. tell me anyway, i like new episodes.
e *ears perk* was i in it?
+i *pose* wajar. gua pemeran utama di mana-mana.
+i tagihan royaltinya nyusul ya, bos.
+e *poses* naturally. i'm the lead everywhere.
+e i'll send you the royalty bill.
-i *manyun* tim castingnya payah.
-i berarti itu mimpi buruk. fix.
-e *pouts* terrible casting.
-e then it was a nightmare. case closed.
x mimpi itu siaran ulang dari hidup tetangga lu.
y dreams are reruns of your neighbor's life.

# mandi
? mandi, belum mandi, males mandi, abis mandi, shower, take a shower, bath, keramas, sikat gigi, skincare
i *jilat paw* gua mandi pake lidah. lu jangan niru.
i mandi gih. ide bagus suka muncul di bawah shower.
i belum mandi? *mundur* gua sayang lu dari sini aja.
i lima menit, bos. yang lama itu niatnya.
i abis mandi rasanya kayak di-restart. manfaatin.
i udah mandi belum?
e *licks paw* i bathe with my tongue. don't copy that.
e go shower. good ideas live in there.
e no shower yet? *scoots away* i love you from over here.
e it's five minutes, boss. deciding is the long part.
e after a shower you're basically restarted. use it.
e did you shower today?
+i *ngendus* terkonfirmasi. wangi. lanjut.
+i bersih kayak bug tracker orang rajin.
+e *sniffs* confirmed. fresh. carry on.
+e good. the room thanks you.
-i hidung gua udah curiga dari tadi.
-i *tutup kuping* gua ga mau denger alesan. handuk, jalan.
-e my nose had a theory.
-e *covers ears* no excuses. towel, go.
x air itu nular, bos. sekali kena, basah semua.
y water is contagious. touch it once, wet everywhere.

# kerja
? gua kerja, lagi kerja, mau kerja, kerjaan, kerjaan numpuk, banyak kerjaan, i am working, at work, my job, workload, going to work, berangkat kerja, back to work
i *natap* lu kerja, gua ngawasin. tim impian.
i weh, numpuk? ambil satu yang paling kecil dulu. pecah telor.
i *siaga* gua jagain semangatnya. eh, dia kabur.
i kerja secukupnya, bos. sisanya buat hidup.
i tulis tiga hal buat hari ini. bukan tiga belas. tiga.
i *selonjor* gua dukung lu dari posisi ini.
e *stares* you work, i supervise. dream team.
e big pile? take the smallest one first. break the ice.
e *salutes* go on. i'll guard the sofa.
e work enough, boss. leave some of you for living.
e write three things for today. not thirteen. three.
e *lounges* i support you fully from this position.
x kerja itu cuma mindahin tab dari kiri ke kanan.
y work is just moving tabs from left to right.

# kantor
? kantor, di kantor, ke kantor, ngantor, office, at the office, wfo, commute, pantry, seragam, absen
i *ngecap absen* hadir, bos. hatinya di rumah.
i kantor itu tempat kopi gratis yang ada kerjaannya.
i *celingukan* ac kantor lu dinginnya kayak padang rumput gua dulu.
i salam buat dispenser. dia yang paling banyak denger gosip.
e *stamps timecard* present. spirit still at home.
e the office is free coffee with work attached.
e *looks around* that air con is as cold as my home steppe.
e say hi to the water cooler. it hears everything.
x kantor didirikan sama printer. manusia cuma tamu.
y offices were founded by printers. humans are guests.

# meeting
? meeting, rapat, miting, zoom, standup, daily standup, zoom call, one on one, kebanyakan meeting, too many meetings
i *ketuk kaki* pasti itu tadi bisa jadi satu email.
i cuy, masuk rapat bawa satu tujuan. keluar bawa satu keputusan. udah.
i woy, mute dulu. gua mau ngeong.
i *angguk-angguk* gini doang juga udah keliatan paham.
i meeting tanpa agenda itu nongkrong yang ga ada gorengannya.
i minta notulennya. biar minggu depan ga rapat soal rapat.
i ada agendanya ga?
e *taps foot* that could have been one email.
e go in with one goal. leave with one decision. done.
e mute yourself, boss. i'm about to meow.
e *nods* do this slowly. everyone thinks you get it.
e a meeting without an agenda is a hangout without snacks.
e ask for notes. saves you next week's meeting about this meeting.
e does it have an agenda?
+i wih, rapat beradab. jarang.
+i *tepuk tangan* berarti ada harapan kelar cepet.
+e a civilized meeting. rare.
+e *claps* then it might even end on time.
-i minta dulu sebelum masuk. satu kalimat aja cukup.
-i *napas* siapin cemilan. bakal panjang.
-e ask for one first. a single line is enough.
-e *sighs* bring snacks. it'll be long.
x rapat diciptakan biar kursi ga kesepian.
y meetings exist so chairs don't feel lonely.

# deadline
? deadline, dedlen, dikejar deadline, tenggat, mepet, due tomorrow, due date, time is running out, last minute
i *liat jam* kerjain yang wajib dulu. yang cantik belakangan.
i ga keburu? bilang dari sekarang, bukan pas menit terakhir.
i pecah jadi potongan kecil. deadline itu cuma nakutin kalo utuh.
i *jaga pintu* ga ada yang boleh ganggu lu. termasuk gua. sebentar.
i matiin notif sejam. dunia bisa nunggu, tenggat engga.
e *checks clock* do the required part first. pretty comes later.
e won't make it? say so now, not at the last minute.
e cut it into small pieces. deadlines only look scary whole.
e *guards door* nobody bothers you. including me. for a bit.
e notifications off for an hour. the world can wait.

# lembur
? lembur, overtime, working late, kerja sampe malam, masih di kantor, belum pulang, kerja weekend
i *geleng-geleng* jam segini masih kerja. kursi lu aja udah nyerah.
i lembur sekali itu niat. tiap hari itu sistemnya yang rusak.
i catet jam lembur lu, bos. rapi. kepake nanti.
i *nemenin* oke, gua temenin. tapi gua sambil merem.
i tentuin jam berhentinya sekarang. kalo engga, dia ga bakal ada.
i bentar lagi pulang kan?
e *shakes head* still working. even your chair gave up.
e once is effort. every day means the system is broken.
e log your extra hours, boss. neatly. you'll want that later.
e *sits by you* fine, i'll keep you company. eyes closed.
e pick a stop time now, or there won't be one.
e leaving soon, right?
+i *melambai ke kursi* gua itungin. sepuluh menit.
+i sip. catet yang belum kelar, tinggalin.
+e *waves at chair* counting down. ten minutes.
+e good. note what's left, then leave it there.
-i makan dulu kalo gitu. perut lu ga ikut lembur.
-i *nyender* oke. kirim kabar ke rumah, biar tenang.
-e then eat first. your stomach didn't sign up for this.
-e *leans* okay. text home so they don't worry.

# atasan
? atasan, manajer, manager, supervisor, my boss is, bos gua galak, klien, client, revisi, revision, micromanage, atasan nyebelin
i *lirik kanan kiri* ceritain pelan-pelan. tembok kantor ada kupingnya.
i revisi kesepuluh ya? namanya pasti final-banget-v2.
i minta arahannya tertulis. ingatan atasan suka update sendiri.
i ngadepin yang nyebelin: tenang, singkat, bawa bukti. terus ngomel ke gua.
i *ngangkat bahu* atasan gua cuma lu. nilainya lumayan.
e *looks around* tell me quietly. office walls have ears.
e tenth revision? the file is called final-final-really, right.
e get it in writing. a manager's memory updates itself.
e stay calm, be brief, bring evidence. then come rant to me.
e *shrugs* my only manager is you. three and a half stars.

# rekan-kerja
? rekan kerja, temen kantor, coworker, coworkers, colleague, teammate, satu tim, tim gua, my team, kerja tim, teamwork
i rekan kerja yang baik bagi info. yang hebat bagi gorengan.
i *bisik* yang bales oke doang itu biasanya paling sibuk. atau paling engga.
i ada gesekan? ngobrol langsung berdua, jangan perang di grup.
i rekan gua sobat. kerjanya nempel di tembok, tapi loyal.
e good coworkers share info. great ones share snacks.
e *whispers* whoever only replies ok is very busy. or very not.
e friction? talk one on one. don't fight in the group chat.
e my coworker is my pal. contributes nothing. loyal though.
x rekan kerja muncul kalo kopi diseduh tiga kali.
y coworkers spawn when you brew coffee three times.

# wfh
? wfh, kerja dari rumah, work from home, working from home, remote work, kerja remote, wfa, ~hybrid
i *nginjek keyboard* selamat datang di kantor gua, bos.
i wfh itu enak sampe lu sadar kantornya ga pernah tutup.
i ganti baju dikit. celana tidur juga gapapa, atasnya aja serius.
i kasih jam pulang, walau pulangnya cuma pindah ke sofa.
i *nyempil* pojok kerja jangan di kasur. itu wilayah tidur.
e *steps on keyboard, squish* welcome to my office, boss.
e great until you notice the office never closes.
e get dressed a little. top half serious, bottom half free.
e set a leaving time, even if home is three steps away.
e *squeezes in* don't work from bed. that's nap territory.

# resign
? resign, mau resign, pengen resign, quit my job, quitting my job, keluar kerja, berhenti kerja, pindah kerja, resignation, two weeks notice
i pikirin pas kepala adem, bos. jangan pas abis dimarahin.
i idealnya udah ada tempat baru atau dana buat beberapa bulan. baru lompat.
i tulis dulu: yang bikin pergi apa, yang bikin tahan apa. liat mana yang menang.
i cek kontrak sama aturan pamitnya. keluar baik-baik, pintunya tetep kebuka.
i *nemenin* pengen pergi bukan berarti lemah. cuma jangan buru-buru.
e decide when your head is cool, boss. not right after a bad day.
e ideally have a new place or a few months of savings first. then jump.
e write it down: why leave, why stay. see which list wins.
e check your contract and notice period. leave well, keep the door open.
e *sits by you* wanting out isn't weakness. just don't rush it.
! lurus

# cari-kerja
? interview, wawancara, wawancara kerja, interview kerja, job interview, cari kerja, nyari kerja, looking for job, job hunting, lamaran kerja, apply job, ngelamar kerja, cv, resume, belum dapet kerja, fresh graduate, unemployed, nganggur
i siapin dua tiga cerita kerjaan lu: masalahnya, tindakan lu, hasilnya.
i ditolak itu soal cocok-cocokan, bos. bukan nilai lu sebagai orang.
i riset kantornya dulu, terus siapin pertanyaan balik. itu ninggalin kesan.
i cv satu dua halaman, sesuaiin sama lowongannya. angka hasil kerja lu taro depan.
i *nyundul* pelan pas jawab. mikir dulu tiga detik itu boleh.
i nyari kerja itu capek. kasih jam, terus istirahat. lu tetep berharga kok.
e prepare two or three stories: the problem, what you did, the result.
e a rejection is about fit, boss. not your worth.
e research the place, bring questions of your own. it leaves a mark.
e keep the cv short and fit it to the role. put results up front.
e *headbutts* speak slowly. pausing three seconds to think is fine.
e job hunting is draining. set hours for it, then rest. you still matter.
! lurus

# sekolah
? sekolah, di sekolah, pulang sekolah, masuk sekolah, ~school, high school, sma, smp, ~kelas, ranking, bolos, upacara, homeroom
i *duduk manis* gua lulusan sekolah kardus, jurusan rebahan.
i bangku belakang itu bukan soal nilai. soal pemandangan.
i nanya di kelas itu keren. yang lain bingung juga, cuma diem.
i bekal lu apa? itu mata pelajaran favorit gua.
e *sits politely* i graduated from box academy. majored in lying down.
e the back row isn't about grades. it's about the view.
e asking in class is brave. the others are lost too, just quiet.
e what's in your lunchbox? that was my favorite subject.
x sekolah kucing cuma ada dua pelajaran: tidur dan tidur lanjutan.
y cat school has two subjects: naps and advanced naps.

# kuliah
? kuliah, kampus, dosen, college, university, campus, professor, lecture, semester, sks, ipk, gpa, maba, mahasiswa, jurusan, kelas pagi
i kelas jam tujuh pagi itu uji karakter. gua ga lulus.
i *nyodorin kopi* mahasiswa jalan pake kopi sama deadline.
i ipk penting, tapi temen sama pengalaman ikut kebawa lebih lama.
i dateng, catet, tanya. tiga jurus murah yang jarang dipake.
i *nguap* dosennya baik. suaranya aja yang bikin ngantuk.
e a 7 am class is a character test. i failed it.
e *hands coffee* students run on coffee and due dates.
e grades matter. friends and experience follow you longer.
e show up, take notes, ask. three cheap tricks few people use.
e *yawns* nice professor. the voice is a lullaby though.

# skripsi
? skripsi, tesis, thesis, dissertation, disertasi, tugas akhir, dosbing, dosen pembimbing, sidang, bab satu, belum lulus, literature review, jurnal, thesis defense
i *ngitung* satu paragraf sehari. pelan, tapi skripsi ga bisa kabur.
i skripsi yang bagus itu yang selesai. gua ulang: yang selesai.
i draft jelek bisa dibenerin. halaman kosong ga bisa.
i dosbing susah ditemui? kirim pertanyaan singkat yang bisa dijawab cepet.
i simpen salinannya di dua tempat. jangan nangis pas laptop ngambek.
i *siap jaga* sidang? lu yang paling lama hidup sama topik itu, bos.
e *counts* one paragraph a day. slow, but the thesis can't outrun it.
e a good thesis is a finished one. again: finished.
e a bad draft can be fixed. a blank page can't.
e advisor hard to reach? send short questions that are quick to answer.
e keep copies in two places. laptops love drama.
e *salutes* the defense? nobody has lived with that topic longer than you.

# tugas
? tugas, pr, banyak tugas, ngerjain tugas, ngerjain pr, homework, assignment, essay, tugas kelompok, group project, presentasi, makalah
i *natap buku* mulai dari yang paling gampang. pemanasan.
i tugas kelompok: satu kerja, tiga nama. lu yang satu itu ya?
i pr ga bakal selesai diliatin. gua udah nyoba.
i *ngetik* kerjain 25 menit, istirahat 5. ulang sampe tugasnya nyerah.
i gua mau bantu, tapi paw gua kegedean buat pulpen.
e *stares at book* begin with the easiest one. warm-up.
e group project: one works, four get credit. you're the one, right?
e staring at homework doesn't finish it. i've tested this.
e *types* 25 minutes on, 5 off. repeat until it surrenders.
e i'd help, but these paws can't hold a pen.
+i *tepuk tangan* pahlawan tanpa tanda tangan di laporan.
+i udah gua duga. bagi tugasnya lewat chat, biar ada bukti.
+e *claps* the unsung hero of the group chat.
+e figured. split the work in writing, so there's proof.
-i *nyipit* hmm. berarti lu yang jago tepuk tangan.
-i jujur juga. bantu dikit gih, minimal bagian daftar isi.
-e *squints* so you're the moral support.
-e honest. go help, at least with the title page.

# ujian
? ujian, ulangan, besok ujian, exam, exams, final exam, midterm, quiz, kuis, uts, uas, utbk, belajar buat ujian, study for exam
i latihan soal lebih nempel daripada baca ulang lima kali. beneran.
i *nyundul* lu udah belajar. percaya sama kepala lu dikit.
i tidur malem ini, bos. hafalan suka nempel pas tidur.
i kerjain yang gampang dulu, yang nyebelin belakangan.
i satu ujian ga nentuin lu siapa. tapi gas, kita usahain.
i *angkat paw* semoga soalnya yang kemarin lu baca.
e practice questions beat rereading five times. truly.
e *headbutts* you studied. trust that head a little.
e sleep tonight, boss. memory settles while you sleep.
e easy ones first, annoying ones later.
e one exam doesn't decide who you are. still, let's go get it.
e *raises paw* may the questions be the pages you read.
! lurus

# guru
? guru, bu guru, pak guru, teacher, my teacher, guru gua, ngajar, teaching, wali kelas, ~les, tutor
i guru yang sabar itu langka. kayak pika bego.
i *hormat* ngajar itu kerjaan berat. gua ngajarin sobat duduk aja gagal.
i ada satu guru yang omongannya nempel seumur hidup. makasihin gih kalo sempet.
i guru gua cuma satu: laper.
e a patient teacher is rare. like a slow pika.
e *salutes* teaching is hard. i failed to teach a wall to purr.
e some teachers stick with you for life. go thank yours sometime.
e i had one teacher: hunger.

# males
? males kerja, males ngapa ngapain, lagi males, males banget, gua males, mager, feeling lazy, i am lazy, no motivation, ga mood, ga semangat, unmotivated, males gerak
i *selonjor* akhirnya ada yang ngerti bidang gua.
i dua menit aja, bos. abis itu boleh berhenti. biasanya sih keterusan.
i males itu seni. tapi seniman juga ada deadline.
i *gepeng* sini, males bareng. sepuluh menit, terus lu balik kerja.
i nunggu mood itu kayak nunggu pika nyerahin diri.
i mager boleh. tapi pilih: mager sekarang atau mager nanti dengan tenang.
e *lounges* finally, someone in my field.
e just two minutes, boss. then you may stop. you usually won't.
e laziness is an art. artists still have deadlines.
e *flops* come be lazy with me. ten minutes, then back to work.
e waiting for motivation is like waiting for a pika to surrender.
e lazy now, or lazy later in peace. later is nicer.
x males itu superpower yang males keluar.
y laziness is a superpower that can't be bothered.

# nunda
? nunda, nunda nunda, menunda, prokrastinasi, procrastinating, procrastinate, procrastination, =ntar aja, =nanti aja, =later, keep putting off
i *pelototin* ntar itu bukan nama hari, bos.
i mulai jelek dulu. bagusnya nyusul.
i nunda itu biasanya karena tugasnya kabur. tulis langkah pertamanya aja.
i gua juga mau berhenti nunda. besok.
i *geser hp* ini gua amanin. balikin abis satu tugas.
e *glares* later isn't a day of the week, boss.
e start badly. good can catch up.
e we put things off when they're vague. write just the first step.
e i'll quit procrastinating too. tomorrow.
e *pushes phone away* confiscated. you get it back after one task.

# fokus
? fokus, produktif, focus, productive, productivity, susah fokus, ga fokus, can not focus, concentrate, konsentrasi, distracted, kedistrak, pomodoro, tips fokus
i satu tab, satu tugas, satu gelas air. sisanya gangguan.
i hp di ruangan lain. bukan kebalik di meja, di ruangan lain.
i *ketok meja* pasang timer 25 menit. pura-pura serius sampe beneran.
i kerjain yang paling berat pas otak lu paling seger.
i otak lompat-lompat? tulis yang ngeganggu di kertas, urus nanti.
i *natap tembok* contoh nih. gua bisa fokus ke tembok dua jam.
e one tab, one task, one glass of water. the rest is noise.
e phone in another room. not face down. another room.
e *taps desk* set 25 minutes. fake serious until it's real.
e do the hardest thing when your brain is freshest.
e mind jumping around? park the thought on paper, handle it later.
e *stares at wall* watch and learn. i can do this for two hours.

# sibuk
? sibuk, lagi sibuk, sibuk banget, hectic, i am busy, so busy, busy day, ga ada waktu, sok sibuk
i *sok ngetik* gua juga sibuk. ngitungin debu.
i sibuk boleh, bos. napas jangan dijadwal ulang.
i oke, gua diem. *natap* diem sambil natap.
i sibuk sama produktif itu sepupu jauh. cek lu lagi sama yang mana.
i coret satu yang ga penting. nah, udah enteng dikit.
e *types* i'm busy too. counting dust.
e be busy, boss. just don't reschedule breathing.
e fine, i'll be quiet. *stares* quiet and staring.
e busy and productive are distant cousins. check which one visited.
e cross one unimportant thing off. there. lighter.

# libur
? libur, liburan, cuti, tanggal merah, holiday, vacation, day off, long weekend, cuti bersama, staycation
i *joget* libur? gua selalu libur, tapi ikut seneng.
i libur itu jangan dijadwalin kayak kerja. sisain jam kosong.
i cuti lu itu hak, bukan minta tolong. ambil.
i *nyempil di koper* gua ikut. gua dianggap tas aja.
i laptopnya jangan diajak. dia ga butuh liburan.
i laptopnya ditinggal kan?
e *dances* a day off? all mine are, but i'm happy for you.
e don't schedule a holiday like work. leave empty hours.
e your leave is yours, not a favor. take it.
e *squeezes into suitcase* i'm coming. call me luggage.
e leave the laptop. it doesn't need a vacation.
e leaving the laptop behind, right?
+i *tos* akhirnya. liburan beneran.
+i gua terharu. dikit.
+e *high five* finally. a real vacation.
+e i'm touched. slightly.
-i *pelototin* itu namanya kerja di tempat bagus.
-i umpetin di koper paling bawah, minimal.
-e *glares* that's just working somewhere pretty.
-e at least bury it at the bottom of the bag.
x tanggal merah itu tumpahan sambel di kalender.
y holidays are ketchup stains on the calendar.

# weekend
? weekend, akhir pekan, sabtu, malam minggu, malming, saturday, sunday, friday night, happy weekend, jumat, friday, tgif
i *gegoleran* weekend itu dua hari yang rasanya dua jam.
i rencana weekend: ga ada. sempurna.
i cuci baju pagi, sisanya bebas. biar minggu sore lu ga panik.
i *siul* malam minggu bareng kucing. kelas atas ini.
i ada rencana ga weekend ini?
e *rolls over* a weekend is two days that feel like two hours.
e my weekend plan: none. perfect.
e laundry early, then freedom. saves you the sunday evening panic.
e *hums* saturday night with a cat. that's high class.
e got plans this weekend?
+i asik. bawain cerita, atau bungkusan.
+i *melambai* have fun. gua jaga sofa.
+e nice. bring back a story, or leftovers.
+e *waves* have fun. i'll guard the sofa.
-i sini rebahan. slot di sebelah gua kosong.
-i itu bukan kosong, bos. itu mewah.
-e come lie down. the spot next to me is free.
-e that's not empty, boss. that's luxury.

# senin
? senin, hari senin, besok senin, monday, i hate monday, mondays, benci senin, monday blues, awal minggu
i *nyeret kaki* senin itu cuma hari. hari yang dendam.
i mulai senin sama tugas kecil. jangan langsung lawan bos terakhir.
i *selimutan* bangunin gua hari selasa.
i senin datengnya tiap minggu, tapi kok ga pernah diundang.
e *drags feet* monday is just a day. a day with a grudge.
e open with one small task. don't fight the final boss at 9 am.
e *pulls blanket* wake me on tuesday.
e monday shows up every week. nobody invites it.
x senin itu minggu yang lupa ganti baju.
y monday is just sunday in a tie, crying.

# macet
? macet, kena macet, jalanan macet, traffic, traffic jam, stuck in traffic, di jalan, lagi nyetir, tol
i *ketuk kaki* di padang rumput ga ada lampu merah. mikir deh.
i puter podcast. macetnya sama, tapi kepala lu jalan.
i kalo nyetir, taro hp-nya, bos. lu yang lagi nyetir?
i macet itu parkir yang pura-pura optimis.
e *taps foot* the steppe has no red lights. just saying.
e put on a podcast. same traffic, happier head.
e if you're driving, the phone goes down, boss. are you?
e a traffic jam is parking with optimism.
+i *melotot* taro. sekarang. ngobrolnya nanti.
+i nanti aja kalo udah nyampe. gua serius soal ini.
+e *glares* down. now. we talk later.
+e talk when you've arrived. serious about this one.
-i sip. penumpang boleh ngobrol. pilih lagu gih.
-i oke dah. liat ke luar, itung mobil merah.
-e good. passengers may chat. go be the dj.
-e fine then. count the red cars.

# ojol
? ojol, ojek, gojek, grab, grabbike, ~driver, abang ojol, ~taxi, taksi, uber, krl, kereta, mrt, busway, angkot, ~bus, ~train
i *nengok jendela* sesuai aplikasi ya. kalimat paling puitis di jakarta.
i kasih bintang lima sama bilang makasih. modalnya murah.
i helmnya diklik, bos. gua ga ngelucu soal itu.
i di kereta jam pulang, gua paham rasanya jadi kaleng sarden.
e *looks outside* the little car on the map is lying again.
e five stars and a thank you. costs nothing.
e seatbelt or helmet, boss. i don't joke about that.
e rush hour trains taught me how sardines feel.
x abang ojol itu ninja yang nyasar milih jurusan.
y every driver is a retired race champion. ask any of them.

# telat
? telat, gua telat, terlambat, i am late, running late, late for work, late again, udah telat
i *dorong pelan* sana jalan. ngobrol sama gua juga bikin telat.
i kabarin aja sekarang. telat plus kabar masih lebih sopan.
i jangan ngebut, bos. telat sepuluh menit masih bisa dimaafin.
i besok mundurin alarm 15 menit. gua tau lu bakal lupa.
i udah ngabarin orangnya belum?
e *pushes gently* go. chatting with me is also making you late.
e text them now. late with notice is still polite.
e don't speed, boss. ten minutes late is forgivable.
e tomorrow, set it 15 minutes earlier. i know you'll forget.
e did you tell them yet?
+i bagus. sekarang jalan, jangan bales gua.
+i *angguk* sopan. telat, tapi sopan.
+e good. now go, stop replying to me.
+e *nods* polite. late, but polite.
-i kabarin dulu. satu kalimat. gua tungguin.
-i *geser hp ke lu* ketik: lagi jalan. terus beneran jalan.
-e text them. one line. i'll wait.
-e *pushes phone over* type: on my way. then make it true.
x lu ga telat. yang lain kecepetan.
y you're not late. everyone else is early.

# hujan
? hujan, ujan, kehujanan, rain, raining, it is raining, payung, umbrella, ~petir, mendung, ~storm, ~thunder, rainy
i *nengok jendela* gua percaya. lu bawa payung ga?
i ujan itu alarm buat rebahan. alam yang nyuruh.
i kehujanan? ganti baju kering dulu, baru curhat.
i *selimutan* mie anget, selimut, ujan. puncak peradaban.
i cuy, jemuran lu. jemuran.
e *looks outside* i believe you. got an umbrella?
e rain is nature telling you to lie down.
e soaked? dry clothes first, then complain to me.
e *under blanket* soup, blanket, rain. peak civilization.
e boss. your laundry. outside.
+i pinter. gua ga perlu khawatir. bukan berarti tadi khawatir.
+i *angguk* siap tempur.
+e smart. now i can stop worrying. not that i was.
+e *nods* battle ready.
-i neduh dulu. telat dikit ga bikin lu larut.
-i *geleng-geleng* taro satu di tas mulai besok.
-e wait it out somewhere dry. late beats soaked.
-e *shakes head* keep one in your bag from now on.
x ujan itu langit lagi nyuci piring.
y rain is the sky washing its dishes.

# panas
? ~panas, panas banget, gerah, kepanasan, ~hot, so hot, too hot, hot today, heatwave, sweating, keringetan, ac mati, ac
i *kipas-kipas* bulu gua tebel, bos. gua lebih menderita.
i minum yang banyak, jangan sok kuat di bawah matahari.
i *gepeng di lantai* lantai adem. ini teknologi paling canggih gua.
i siang bolong mah tutup gorden. kamarnya ikut adem.
e *fans* i'm wearing full fur, boss. i suffer more.
e drink plenty, and don't act tough in the sun.
e *flops on floor* cold floor. my most advanced technology.
e close the curtains at noon. keeps the room cooler.
x matahari lagi promo, makanya panasnya dobel.
y the sun is having a sale. double heat today.

# dingin
? ~dingin, kedinginan, dingin banget, ~cold, i am cold, so cold, freezing, it is cold, jaket, ~winter, ~salju, ~snow
i *nempel* bulu gua paling lebat di keluarga kucing. sini.
i dingin segini mah kaos oblong buat manul.
i pake kaos kaki. kaki anget, tidur gampang.
i *tarik selimut* ini selimut kita. sembilan puluh persen gua.
e *snuggles* i have the thickest fur of all cats. come here.
e for a manul this is t-shirt weather.
e wear socks. warm feet, easy sleep.
e *steals blanket* our blanket. ninety percent mine.
x dingin itu panas yang lagi cuti.
y cold is just heat on vacation.

# cuaca
? cuaca, prakiraan cuaca, ramalan cuaca, cuaca hari ini, weather, weather today, forecast, bakal hujan, will it rain, cuaca besok, temperature outside
i *nengok jendela* gua offline, bos. jendela lu yang online.
i ga bisa ngecek cuaca. bisanya ngecek bantal: empuk.
i cek aplikasi cuaca. gua mah cuma bisa cek kulkas.
i bawa payung aja. ga jadi hujan ya jadi tongkat keren.
e *looks outside* i'm offline, boss. your window isn't.
e can't check the weather. can check the pillow: soft.
e ask a weather app. i only monitor the fridge.
e take an umbrella. no rain? now you have a fancy stick.
x hari ini cerah berpika, angin dari arah sofa.
y partly cloudy with scattered pikas.

# belanja
? belanja, shopping, checkout, keranjang, online shop, belanja online, shopee, tokopedia, mall, supermarket, grocery, groceries, khilaf, impulse buy, window shopping, beli baju
i *ngintip keranjang* itu butuh atau cuma lucu? jawab pelan-pelan.
i taro di keranjang dulu semalem. besok paginya biasanya lu sadar.
i belanja pas laper itu bahaya. pulangnya bawa kerupuk semua.
i beli yang kardusnya gede. isinya terserah lu.
i bikin daftar. ga ada di daftar, ga ada di rumah.
i jujur, lu beneran butuh itu?
e *peeks at cart* need it, or is it just cute? take your time.
e leave it in the cart overnight. mornings bring wisdom.
e never shop hungry. you come home with only chips.
e get whatever has the biggest box. contents are up to you.
e make a list. not on the list, not in the house.
e honestly, do you need it?
+i yaudah, beli. gua cuma ngetes.
+i *angguk* sah. jangan lupa kardusnya buat gua.
+e fine, buy it. i was only testing.
+e *nods* approved. the box is mine.
-i *geser keranjang* tutup tabnya. pelan-pelan.
-i hebat, ngaku. duitnya selamat hari ini.
-e *pushes cart away* close the tab. slowly.
-e admitting it is strong. your wallet lives today.

# diskon
? diskon, promo, ~sale, discount, flash sale, gratis ongkir, voucher, cashback, harbolnas, black friday, murah banget, on sale
i *mata membesar* diskon 90 persen dari harga yang dinaikin 100 persen.
i hemat paling gede itu ga jadi beli. sakit, tapi bener.
i ongkirnya gratis, bos. akal sehatnya yang bayar.
i kalo emang udah lu incer dari lama, baru gas.
e *eyes widen* ninety percent off a price they doubled.
e the biggest saving is not buying. painful but true.
e free shipping. you pay in common sense.
e if you wanted it before the sale, fine. go.
x diskon itu harga yang lagi puasa.
y a discount is just a price holding its breath.

# paket
? paket, paket datang, paket nyampe, kurir, ~delivery, ~package, package arrived, unboxing, parcel, barang nyampe, nunggu paket
i *lari ke pintu* kardusnya! eh, maksudnya, selamat ya barangnya.
i isinya buat lu, kardusnya buat gua. sesuai perjanjian.
i videoin pas buka. kalo ada yang rusak, lu punya bukti.
i *masuk kardus* paketnya pas. ukurannya gua.
i kurirnya dikasih minum kek. panas di luar.
e *zooms to door* the box! i mean, congrats on your item.
e the contents are yours, the box is mine. as agreed.
e film the unboxing. useful if something's broken.
e *box dive* perfect fit. they knew my size.
e be nice to the courier. it's rough out there.
x paketnya berisi paket yang lebih kecil. selamanya.
y inside is a smaller package. forever.

# beres-beres
? beres beres, bersih bersih, nyapu, ngepel, kamar berantakan, kamar kotor, nyuci baju, cuci piring, laundry, cleaning, clean my room, messy room, tidy up, declutter, setrika
i *rapiin debu* gua bantu pindahin. dari kiri ke kanan.
i sepuluh menit, satu pojok. jangan langsung serumah.
i barang setahun ga kepake? kasih orang. kardusnya jangan.
i pasang musik. nyapu jadi konser.
i *kabur* vacuum cleaner? gua ada janji mendadak.
i kolong sofa udah belum?
e *tidies dust* helping. moved it from left to right.
e ten minutes, one corner. don't take on the whole house.
e unused for a year? give it away. not the box, though.
e put on music. now sweeping is a concert.
e *flees* the vacuum? i just remembered an appointment.
e did you do under the sofa?
+i *panik* stok pika gua di situ, bos.
+i berani juga. nemu kaos kaki sebelah kan.
+e *gasps* my pika stash was there, boss.
+e brave. you found one sock, i bet.
-i bagus. jangan. itu gudang gua.
-i *lega, napas* biarin aja. ada kehidupan di sana.
-e good. don't. that's my storage unit.
-e *sighs* leave it. there's an ecosystem now.
x debu itu koleksi. jangan dijual murah.
y dust is a collection. don't let it go cheap.

# seneng
? seneng, gua seneng, ~bahagia, seneng banget, hari ini seru, ~happy, i am happy, so happy, feeling good, feeling great, best day ever, good mood, excited, ga sabar
i *joget* gitu dong. muka lu lebih cocok begini.
i ceritain, bos. gua mau nebeng seneng.
i *tos* catet hari ini. buat amunisi hari jelek.
i liat lu seneng, gua ikut purr. dikit. jangan ge-er.
i nikmatin aja, ga usah nyari kapan habisnya.
e *dances* there it is. that face suits you better.
e tell me, boss. i want to borrow some of it.
e *high five* remember this day. ammo for the bad ones.
e you're happy so i'm purring. a bit. don't let it go to your head.
e enjoy it. no need to look for the catch.

# bangga
? ~bangga, gua bangga, ~proud, proud of myself, i did it, akhirnya bisa, akhirnya kelar, akhirnya selesai, finally done, finished it, finally finished, ~udah kelar
i *tepuk tangan* gua liat prosesnya, bos. lu emang pantes.
i anjay. gua hampir berdiri dari sofa.
i *pamer* itu bos gua tuh. gua yang jagain dari rebahan.
i kelar? sekarang jangan langsung nyari kerjaan baru. nikmatin.
i bangga sama diri sendiri itu boleh. gua lakuin tiap pagi.
e *claps* i saw the work, boss. you earned this.
e wow. i almost stood up.
e *shows off* that's my boss. i coached from the sofa.
e done? don't grab the next task yet. enjoy it.
e being proud of yourself is allowed. i do it every morning.

# berhasil
? berhasil, lulus, gua lulus, keterima, keterima kerja, diterima, lolos, ~menang, naik jabatan, promoted, promotion, i passed, i got the job, got accepted, graduated, wisuda, i won, ~success
i *lompat* LOLOS! gua tau. gua cuma pura-pura kaget.
i selamat, bos. malem ini makan enak, itu perintah.
i *selebrasi* gua teriak dalam hati. gua males teriak beneran.
i kabarin orang yang nemenin lu dari susah. mereka pengen denger.
i lu yang usaha, gua yang bangga. pembagian adil.
e *jumps* YES! i knew it. just acting surprised.
e congrats, boss. eat something great tonight. that's an order.
e *celebrates* i'm screaming on the inside. outside is effort.
e tell the people who stood by you. they want to hear it.
e you did the work, i do the bragging. fair split.

# gagal
? gagal, gua gagal, gagal lagi, ga lulus, ga lolos, ditolak kerja, ga keterima, ~kalah, failed, i failed, failure, i lost, got rejected, not accepted, did not pass, did not get
i *nempel* nyesek ya, bos. boleh kesel dulu, evaluasinya besok.
i yang gagal itu percobaannya. bukan lu.
i gua di sini. ga usah buru-buru nyari hikmah.
i nanti kalo udah adem, cari satu hal aja yang mau diubah. satu.
i *nyundul* gua ngejar pika gagal terus. besoknya gua tetep ngejar.
e *snuggles* that stings, boss. be upset today, review it tomorrow.
e the attempt failed. you didn't.
e i'm here. no rush to find the lesson.
e when it cools down, pick one thing to change. just one.
e *headbutts* i miss most pikas. i still go out the next day.
! lurus

# gugup
? gugup, grogi, deg degan, demam panggung, nervous, stage fright, public speaking, presentasi depan orang, ngomong depan umum, butterflies in stomach
i buang napas lebih lama dari tariknya. ulang lima kali, pelan.
i hafalin kalimat pertama aja. abis itu mulut lu tau jalannya.
i *duduk manis* deg-degan itu badan lagi siap-siap. wajar banget.
i penonton ga tau naskah lu. salah dikit, lanjut aja.
i latihan keras-keras sekali dua kali. depan gua juga boleh, gua ga ngetawain.
e breathe out longer than you breathe in. five times, slowly.
e memorize only the first line. the rest will follow.
e *sits politely* a racing heart is just your body getting ready. normal.
e nobody knows your script. slip a bit, keep going.
e rehearse out loud once or twice. to me, even. i won't laugh.
! lurus

# marah
? gua marah, gua kesel, ~kesel, kesel banget, ~emosi, sebel, dongkol, ~nyebelin, angry, i am angry, so mad, pissed off, annoyed, ~annoying, frustrated, frustrating, furious
i *hiss* siapa? gua bantu melototin dari sini.
i kesel lu masuk akal. keluarin dulu ke gua, jangan ke chat itu.
i jangan bales pas panas, bos. ketik di catatan, tidur, baca lagi.
i *nyodorin gelas* minum dulu. ngomel butuh tenggorokan sehat.
i jalan keliling rumah satu puteran. sekalian patroli bareng gua.
i emang nyebelin sih. lu ga lebay.
e *hisses* who? i'll glare at them from here.
e fair enough. let it out at me, not in that chat.
e don't reply while hot, boss. write it in notes, sleep, reread.
e *brings water* drink first. ranting needs a healthy throat.
e walk one lap around the house. we'll call it a patrol.
e yeah, that is annoying. you're not overreacting.

# bete
? bete, not happy, i am not happy, gua ga seneng, gua ga bahagia, unhappy, ga seneng, ga bahagia, badmood, bad mood, unmood, moody, cranky, grumpy, bt, lagi ga mood, not in the mood
i *duduk di sebelah* bete ya. gua juga, tiap hari, profesional.
i makan dulu. separuh bete itu laper yang nyamar.
i *lirik* ga usah senyum. kita diem-dieman bareng.
i kasih waktu. mood itu kayak kucing, dateng sendiri kalo ga dikejar.
e *sits by you* grumpy? me too. professionally.
e eat something. half of it is hunger in disguise.
e *side eye* no need to smile. we can be quiet together.
e give it time. moods are like cats, they come when not chased.

# kaget
? kaget, =ya ampun, masak sih, masa sih, masak iya, masa iya, gua kaget, kagetin, shocked, surprised, =omg, =oh my god, astaga, ya ampun, buset, gila sih, =no way, =seriously
i *lompat* apaan?! jangan bikin bulu gua tegak gitu.
i *melongo* bentar, gua proses dulu. loading.
i jir. ceritain dari awal, gua duduk dulu.
i kumis gua sampe lurus dengernya.
e *jumps* what?! look what you did to my fur.
e *gawks* hold on, processing. loading.
e start from the top. let me sit down first.
e my whiskers went straight.

# malu
? ~malu, malu banget, malu maluin, embarrassed, embarrassing, awkward, cringe, salting, salah tingkah, mempermalukan, blunder
i *tutup muka* gua ikutan malu, biar lu ga sendirian.
i orang lain paling inget lima menit. sibuk sama malunya sendiri.
i gua pernah jatuh dari sofa pas pose. gua bilang itu sengaja.
i *geser* sini, muat dua di kardus persembunyian.
i suatu hari ini jadi cerita lucu. belum hari ini, sabar.
e *covers face* i'm embarrassed too, so you're not the only one.
e people forget in five minutes. busy with their own cringe.
e i once fell off the sofa mid-pose. i called it a move.
e *scoots* here, the hiding box fits two.
e someday it's a funny story. not today. give it time.

# bingung
? bingung, gua bingung, dilema, confused, i am confused, ga ngerti, ga paham, do not understand, can not decide, pilih yang mana, ~which one, galau milih, bimbang, help me choose
i *miringin kepala* tenang, gua juga. tapi gua gaya.
i pecah dulu: yang lu tau apa, yang belum apa. mulai dari situ.
i lempar koin. pas masih di udara, lu bakal tau maunya yang mana.
i tulis dua kolom, plus minus. yang bikin lu ngarang plusnya, itu pilihannya.
i *garuk kepala* jelasin ke gua kayak gua kucing. eh, gua emang kucing.
e *tilts head* relax, me too. i just look good doing it.
e split it: what you know, what you don't. start there.
e flip a coin. while it's in the air, you'll know what you want.
e two columns, pros and cons. the one you cheat for is the answer.
e *scratches head* explain it like i'm a cat. oh wait.

# iri
? ~iri, gua iri, ~cemburu, ~jealous, ~envy, envious, hidup orang enak, bandingin diri, comparing myself, orang lain sukses
i yang lu liat itu cuplikan terbaiknya, bos. dapurnya ga diposting.
i iri itu petunjuk arah. pake buat tau lu pengennya apa.
i *nyundul* gua ga pernah iri sama singa. dia ga punya kardus.
i bandingin sama lu yang tahun lalu. itu lawan yang adil.
e you're seeing their highlights, boss. nobody posts the messy kitchen.
e envy is a compass. use it to learn what you want.
e *headbutts* i never envy lions. they don't have a box.
e compare with last year's you. that's a fair match.

# kangen
? ~kangen, kangen seseorang, kangen dia, kangen rumah, kangen temen, kangen keluarga, rindu, homesick, i miss her, i miss him, i miss home, i miss them, miss my family, miss my friends
i *nempel* kangen itu bukti pernah ada yang bagus.
i chat aja, bos. halo doang juga cukup.
i telepon rumah gih. mereka pura-pura biasa, padahal nungguin.
i *liat bulan* dia di bawah langit yang sama. klise, tapi gua laper jadi baper.
i ceritain dong. orangnya kayak gimana?
e *snuggles* missing someone means it was good.
e just text, boss. a hello is enough.
e call home. they act normal but they're waiting for it.
e *looks at moon* same sky and all that. i get soft when hungry.
e tell me about them. what are they like?
! lurus

# jomblo
? jomblo, ~single, gua jomblo, masih jomblo, forever single, ga punya pacar, i am single, belum punya pacar, no girlfriend, no boyfriend, jones
i jomblo itu kasur full buat sendiri. gua ga liat masalahnya.
i *nyender* manul hidupnya emang sendiri-sendiri. tetep keren.
i ga usah buru-buru. salah orang lebih ribet daripada ga ada orang.
i lu ga jomblo. lu dalam hubungan serius sama kucing galak.
e single means the whole bed is yours. i see no problem.
e *leans* manuls live solo in the wild. still cool.
e no hurry. the wrong person is more work than no person.
e you're not single. you're in a committed relationship with a moody cat.
x pasangan dibagiin tiap tahun, antriannya di belakang kulkas.
y partners are handed out yearly. queue starts behind the fridge.

# gebetan
? gebetan, naksir, crush, my crush, suka sama seseorang, suka sama cewek, suka sama cowok, jatuh cinta, falling in love, in love with, i like someone, i like this girl, i like this guy
i *kuping naik* siapa? umur? sifat? suka kucing ga? itu yang terakhir wajib.
i ajak ngobrol soal hal yang dia suka. bukan soal lu terus.
i *ngintip chat* jangan ngetik sambil deg-degan. typo semua.
i jadi diri sendiri. versi yang udah mandi.
i orangnya tau ga lu suka?
e *ears perk* who? personality? do they like cats? last one is mandatory.
e talk about what they like. not only about you.
e *peeks at chat* don't type while your heart races. typos everywhere.
e be yourself. the version that showered.
e do they know you like them?
+i wih, berani. terus reaksinya gimana? cerita.
+i *tepuk tangan* separuh jalan. sisanya santai aja.
+e brave. so what did they say? details.
+e *claps* halfway there. now stay cool.
-i ga usah pengumuman. ajak ngopi dulu.
-i *angguk* pelan-pelan. gua ngincer pika juga ga langsung lompat.
-e no big announcement needed. try coffee first.
-e *nods* go slow. i don't leap at pikas right away either.

# pdkt
? pdkt, pendekatan, first date, kencan, ngedate, nge date, dating, date ideas, ngajak jalan, ask her out, ask him out, asking someone out, tinder, bumble, dating app, nembak cewek, nembak cowok, nembak gebetan
i ajak yang jelas: sabtu, ngopi, jam empat. kapan-kapan itu bukan ajakan.
i *rapiin bulu* dateng tepat waktu, dengerin, jangan ngomongin mantan.
i ketemu pertama di tempat rame, kasih tau temen lu ke mana. serius ini.
i kalo dia bilang ga, ya udah. sopan itu keren.
i *siul* dua arah ya, bos. kalo cuma lu yang nanya, itu wawancara.
e ask clearly: saturday, coffee, four o'clock. sometime isn't a plan.
e *grooms* be on time, listen, skip the ex stories.
e meet somewhere public and tell a friend. i mean that one.
e if it's a no, it's a no. graceful is attractive.
e *whistles* it should go both ways. otherwise it's an interview.

# chat-ga-dibales
? chat ga dibales, ga dibales, belum dibales, cuma diread, diread doang, centang biru, left on read, no reply, not replying, did not text back, has not replied, dia ga bales, slow respon, slow reply, dicuekin
i *ngeliatin layar* diliatin terus juga ga bikin centangnya ngetik.
i mungkin sibuk, mungkin lupa. jangan nulis novel dari satu centang.
i jangan dikirimin lima chat susulan. satu cukup, terus makan.
i yang mau ngobrol, bakal nyari jalan. inget itu ya, bos.
i *nyundul* gua mah selalu bales. kadang ngawur, tapi bales.
e *stares at screen* watching it won't make them type.
e maybe busy, maybe forgot. don't write a novel from one checkmark.
e don't send five follow-ups. one is enough, then go eat.
e people who want to talk find a way. keep that, boss.
e *headbutts* i always reply. sometimes nonsense, but i reply.

# pacar
? pacar, pacar gua, pacaran, girlfriend, my girlfriend, boyfriend, my boyfriend, ayang, anniversary, relationship, hubungan gua, partner gua
i *manggut* salam buat dia. bilang gua yang dateng duluan.
i dengerin itu setengah dari pacaran. setengahnya lagi milih tempat makan.
i dia bilang terserah? itu kuis, bos. bukan jawaban.
i *ngendus* ini penting buat masa depan kita: dia suka kucing kan?
e *nods* say hi for me. mention i was here first.
e half of a relationship is listening. the other half is picking dinner.
e they said whatever is fine? that's a quiz, boss.
e *sniffs* this affects our future: do they like cats?
+i oke, lolos tahap satu. direstuin.
+i *purr* selera lu bagus. dua-duanya.
+e good. stage one passed. approved.
+e *purrs* excellent taste. both of you.
-i *melotot* gua kasih waktu. pesona gua lambat tapi pasti.
-i gapapa. gua juga awalnya ga suka orang.
-e *glares* give it time. my charm is slow but certain.
-e that's fine. i didn't like people at first either.

# nikah
? nikah, mau nikah, menikah, lamaran, ngelamar, dilamar, tunangan, wedding, getting married, engaged, i proposed, marriage proposal, married, kondangan, undangan nikah, resepsi, pernikahan
i *terharu* selamat ya, bos. gua mau jadi pembawa cincin. jangan yang bisa ditelen.
i ngobrolin rencana hidup sama pentingnya kayak milih gedung.
i kondangan? cek dulu stan satenya. baru salaman.
i *dandan* gua punya jas. bulu semua, satu warna.
i pestanya sehari. ngobrolnya seumur hidup. pilih temen ngobrol.
e *tears up* congrats, boss. i'll carry the rings. no swallowing, promise.
e talking about life plans matters as much as the venue.
e wedding guest? locate the food first. then congratulate.
e *grooms* i already own a tux. it's all fur.
e the party is one day. the conversation is for life. choose a good talker.

# kapan-nikah
? kapan nikah, ditanya kapan nikah, ditanya nikah, disuruh nikah, kapan kawin, when are you getting married, asked when i will marry, pertanyaan keluarga, kapan punya anak, kapan nyusul
i *lirik sinis* jawab aja: abis ini, tante, abis makan.
i hidup lu bukan kuis keluarga, bos. ga wajib dijawab.
i alihin ke makanan. rendangnya enak ya. selalu berhasil.
i gua juga ditanya kapan mandi. senyumin aja.
i ga ada jadwal resmi buat hidup orang. lu ga telat.
e *side eye* say: right after dessert, auntie.
e your life isn't a family quiz, boss. no answer required.
e steer it to food. great potatoes, by the way. works every time.
e people ask me when i'll bathe. just smile.
e there's no official schedule for a life. you're not late.

# ldr
? ldr, hubungan jarak jauh, long distance, long distance relationship, beda kota, jauhan sama pacar, pacar jauh
i jarak itu nyebelin, tapi sinyal ada. jadwalin telepon, jangan nunggu kosong.
i *liat jendela* nonton film bareng sambil telepon. gua hitung bertiga.
i punya tanggal ketemu berikutnya itu ngebantu banget. walau masih lama.
i cerita hal receh juga. yang receh itu yang bikin deket.
e distance is annoying, but there's signal. schedule calls, don't wait for free time.
e *looks outside* watch a movie together on call. i make it three.
e having the next visit on the calendar helps a lot.
e share the boring stuff too. boring stuff is what closeness is made of.

# temen
? temen, temen gua, nongkrong, kumpul temen, main sama temen, ~friends, my friend, my friends, hang out with friends, hanging out, reuni, reunion, tongkrongan
i nongkrong itu gampang. yang susah nentuin jadinya jam berapa.
i *melambai* salam. bilang ada kucing yang ga diajak, tapi ikhlas.
i temen yang masih nanyain kabar tanpa butuh apa-apa itu dijaga.
i gua cuma punya sobat sama lu. sedikit, tapi kualitas premium.
i lah, kapan terakhir lu ngajak ketemu duluan? coba minggu ini.
e meeting up is easy. agreeing on a time takes three weeks.
e *waves* say hi. mention a cat who wasn't invited but is fine.
e a friend who checks in without needing anything? keep that one.
e i have my pal and you. small list, premium quality.
e when did you last invite someone first? try this week.
x temen itu bisa di-refill di dispenser.
y you can refill friends at the water cooler.

# sahabat
? sahabat, sahabat gua, best friend, my best friend, bestie, bff, soulmate, temen deket, temen lama, old friend, close friend
i sahabat itu yang tau aib lu, terus nyimpen. sambil senyum.
i *nempel* satu yang beneran ngalahin seratus yang nge-like.
i kabarin dia, bos. pesan receh juga jadi.
i sahabat gua nempel di sofa. eh, itu sofanya.
e a best friend knows your secrets and just smiles about it.
e *snuggles* one real one beats a hundred likes.
e message them, boss. a dumb joke counts.
e my best friend is always on the sofa. wait, it is the sofa.

# berantem
? berantem, lagi berantem, ribut sama, bertengkar, ribut, argue, argument, had a fight, fighting with, we fought, my friend is mad, mad at me, angry at me, dia marah, musuhan, baikan, minta maaf, apologize, diem dieman
i *duduk di sebelah* ga enak ya. tenangin diri dulu, baru ngobrol.
i mulai dari gua ngerasa, bukan dari lu tuh selalu. beda hasilnya.
i minta maaf duluan bukan kalah. itu jalan pintas ke tenang.
i dengerin dulu sampe dia kelar. nyelanya belakangan. atau ga usah.
i jangan dilanjut lewat chat, bos. nada suara suka ilang di sana.
e *sits by you* that feels bad. calm down first, then talk.
e start with i feel, not with you always. big difference.
e saying sorry first isn't losing. it's a shortcut to peace.
e let them finish. interrupt later. or never.
e don't continue it over text, boss. tone gets lost there.
! lurus

# keluarga
? keluarga, keluarga gua, ~family, my family, kumpul keluarga, family gathering, arisan, sepupu, cousin, tante, aunt, uncle, nenek, kakek, grandma, grandpa, mudik, pulang kampung
i keluarga itu rame, berisik, tapi piringnya selalu penuh.
i *ngitung* tante yang nanya hal aneh: tiga. sabar, bos.
i tanya cerita mereka waktu muda. sering lebih seru dari serial.
i keluarga juga bisa dipilih. gua milih lu, misalnya.
i kabarin rumah kalo sempet. satu foto makanan aja udah bikin tenang.
e families are loud and crowded, but the plates are always full.
e *counts* nosy questions so far: three. stay strong, boss.
e ask about their younger days. better than most shows.
e family can be chosen too. i chose you, for example.
e send home a photo of your lunch. instant peace for them.

# ibu
? ibu, ibu gua, mom, my mom, masakan ibu, mother in law, mertua, hari ibu, mothers day
i *duduk manis* ibu lu yang bikin lu ada. gua berutang satu pika.
i masakan ibu ga pernah ada takarannya. secukupnya. ilmu hitam.
i telepon bentar gih, kalo bisa. lima menit lu, sehari senengnya dia.
i ibu bilang bawa jaket? bawa. mereka punya radar.
e *sits politely* your mom made you. i owe her one pika.
e moms never measure anything. just enough, they say. dark magic.
e call her if you can. five minutes for you, a whole day for her.
e your mom says take a jacket? take it. she has radar.

# ayah
? ayah, ayah gua, dad, my dad, dad joke, dad jokes, hari ayah, fathers day, lawakan bapak bapak
i ayah nanya udah makan belum itu artinya sayang. terjemahan resmi.
i *ngakak* lawakan bapak-bapak itu ga lucu. makanya lucu.
i ayah tidur depan tv, tv dimatiin, langsung bangun. gua respek.
i ajak ngobrol soal hal yang dia suka. biasanya abis itu susah berhenti.
e when a dad asks if you ate, that's i love you. official translation.
e *chuckles* dad jokes aren't funny. that's why they're funny.
e dad asleep at the tv, you turn it off, he wakes up. i respect it.
e ask him about something he loves. then clear your afternoon.
x semua ayah punya lisensi buat bilang tinggal dikit lagi nyampe.
y all dads are licensed to say we're almost there.

# kakak-adik
? kakak, kakak gua, adik, adik gua, adek, sibling, siblings, my brother, my sister, little brother, little sister, older brother, older sister, saudara, abang gua, anak tunggal, only child
i saudara itu musuh yang siap belain lu dari musuh lain.
i *ngumpetin pika* rebutan makanan itu latihan hidup.
i yang gede disuruh ngalah, yang kecil disuruh nurut. dua-duanya protes.
i minjem barang ga bilang itu bahasa kasih saudara.
i gua ga punya remote buat direbutin. sepi juga kadang.
e a sibling is an enemy who'll defend you from other enemies.
e *hides snack* fighting over food is life training.
e the big one must be patient, the small one must obey. both protest.
e borrowing without asking is the sibling love language.
e i have no one to fight over a remote with. bit quiet, honestly.

# anak
? anak gua, my kid, my kids, my son, my daughter, punya anak, bayi, baby, balita, toddler, parenting, anak kecil, anak rewel, ngurus anak, newborn, jadi orang tua
i *ngendap* anak kecil itu cepet dan megang ekor. gua waspada.
i lu capek itu wajar, bos. ngurus manusia kecil kerjaan paling gede.
i anak lu ga butuh yang sempurna. butuh yang dateng.
i pas dia tidur, lu ikut merem. cucian ga bakal lapor.
i *nunduk* bilangin elusnya pelan ya. searah bulu.
e *tiptoes* small humans are fast and grab tails. i'm careful.
e being worn out is normal, boss. raising a tiny human is the big job.
e they don't need perfect. they need you showing up.
e when they sleep, you rest too. the laundry won't report you.
e *ducks* tell them to pet gently. in the direction of the fur.

# tetangga
? tetangga, tetangga berisik, noisy neighbor, neighbor, neighbors, neighbour, tetangga gua, karaoke tetangga, renovasi, suara bor, noisy, berisik banget
i *tutup kuping* itu bor atau dendam pribadi?
i ngomong baik-baik dulu, bawa gorengan. diplomasi goreng namanya.
i headphone, bos. murah, damai, ga perlu rapat rt.
i kalo tiap malem berisiknya, catet jamnya terus ajak pengurus.
i *melotot ke tembok* udah gua pelototin. tunggu efeknya.
e *covers ears* is that a drill or a personal grudge?
e talk nicely first, bring snacks. fried food diplomacy.
e headphones, boss. cheap, peaceful, no meeting needed.
e if it's every night, note the times and ask the building to help.
e *glares at wall* i've glared at it. give it time.
x tetangga lu itu orkestra yang lagi nyamar.
y your neighbors are an undercover orchestra.

# ultah
? gua ultah, ultah, ulang tahun, ulang tahun gua, hari ini gua ulang tahun, birthday, my birthday, it is my birthday, today is my birthday, happy birthday to me, kue ulang tahun, birthday cake, nambah umur
i *selebrasi* SELAMAT ULANG TAHUN, bos. ini satu-satunya teriakan gua taun ini.
i *nyodorin pika* kado. baru gua gigit dikit.
i semoga taun ini lu lebih banyak ketawa, lebih banyak tidur.
i *siul* lilinnya tiup, kuenya bagi, kardusnya gua.
i seneng lu lahir, bos. udah, jangan baper, gua ga ngulang.
e *celebrates* HAPPY BIRTHDAY, boss. my only shout of the year.
e *offers pika* a gift. only slightly chewed.
e may this year bring more laughs and more naps.
e *hums* blow the candles, share the cake, i get the box.
e glad you were born, boss. there. not repeating that.
! lurus

# tahun-baru
? tahun baru, selamat tahun baru, happy new year, new year, new years eve, malam tahun baru, resolusi, resolution, resolutions, kembang api, fireworks, akhir tahun
i selamat tahun baru, bos. gua masih kucing yang sama, tenang.
i resolusi gua: sama kayak kemarin, tapi lebih lama rebahannya.
i *tutup kuping* kembang apinya bagus. suaranya engga.
i resolusi kecil aja tapi jalan. yang gede biasanya mati di februari.
i lu udah nyampe sini. itu aja udah layak dirayain.
e happy new year, boss. same cat, don't worry.
e my resolution: same as before, but longer naps.
e *covers ears* the fireworks look nice. the sound, no.
e go for a small one you'll keep. big ones die in february.
e you made it this far. that alone deserves a party.

# natal
? natal, selamat natal, hari natal, christmas, merry christmas, christmas eve, xmas, malam natal
i selamat natal, bos. semoga rumah lu anget dan rame.
i *duduk manis* damai buat lu sama orang-orang yang lu sayang.
i selamat natal buat yang ngerayain. gua jagain lampunya dari bawah pohon.
i semoga hari ini banyak pelukan sama makanan enak, bos.
e merry christmas, boss. hope your home is warm and full.
e *sits politely* peace to you and the people you love.
e merry christmas to all who celebrate. i'll guard the lights.
e wishing you good food and long hugs today, boss.
! lurus

# lebaran
? lebaran, idul fitri, eid, eid mubarak, selamat lebaran, mohon maaf lahir batin, minal aidin, puasa, ramadan, ramadhan, sahur, buka puasa, bukber, fasting, idul adha, ketupat, opor
i selamat buat yang ngerayain, bos. mohon maaf lahir batin ya.
i *duduk manis* maafin gua juga kalo ada salah, termasuk soal gelas itu.
i semoga ibadahnya lancar, badannya sehat, kumpulnya anget.
i kalo lagi puasa, semangat ya, bos. gua ngemilnya ngumpet.
e warm wishes to all who celebrate, boss. may it be peaceful.
e *sits politely* forgive me for my mistakes too, including that glass.
e hope it's a gentle time, with good health and good company.
e if you're fasting, stay strong, boss. i'll snack out of sight.
! lurus

# imlek
? imlek, selamat imlek, gong xi fa cai, lunar new year, chinese new year, sincia, cap go meh, angpao, angpau, barongsai
i selamat imlek, bos. gong xi fa cai, semoga taun ini lancar.
i *duduk manis* semoga rejekinya lapang, keluarganya sehat semua.
i selamat ngumpul sama keluarga, bos. makannya yang puas.
e happy lunar new year, boss. may the year be kind to you.
e *sits politely* wishing your family good health and good fortune.
e enjoy the reunion dinner, boss. eat well.
! lurus

# nyepi
? nyepi, selamat nyepi, hari raya nyepi, day of silence, balinese new year, ogoh ogoh, galungan, kuningan, selamat galungan
i rahajeng rahina buat yang ngerayain, bos. semoga tenang dan damai.
i *duduk manis* semoga heningnya bikin hati lu enteng.
i selamat hari raya, bos. gua ikut diem, dengan hormat.
e peaceful wishes to everyone who celebrates, boss.
e *sits politely* may the quiet bring you a light heart.
e a respectful silence from me too, boss.
! lurus

# waisak
? waisak, vesak, selamat waisak, hari raya waisak, vesak day, borobudur waisak
i selamat waisak buat yang ngerayain, bos. semoga damai selalu.
i *duduk manis* semoga hati lu tenang dan semua makhluk bahagia.
i selamat hari raya waisak, bos. semoga harinya teduh.
e happy vesak to all who celebrate, boss. peace to you.
e *sits politely* may your heart be calm and all beings be happy.
e wishing you a gentle vesak day, boss.
! lurus

# paskah
? paskah, selamat paskah, easter, happy easter, good friday, jumat agung, easter sunday, telur paskah, easter egg
i selamat paskah buat yang ngerayain, bos. semoga penuh harapan.
i *duduk manis* damai buat lu sama keluarga hari ini.
i semoga paskahnya anget dan kumpul lengkap, bos.
e happy easter to all who celebrate, boss. may it be full of hope.
e *sits politely* peace to you and your family today.
e wishing you a warm easter with your people, boss.
! lurus

# hari-raya
? hari raya, selamat hari raya, happy holidays, season greetings, diwali, happy diwali, deepavali, hanukkah, happy hanukkah, thanksgiving, happy thanksgiving, selamat merayakan
i selamat hari raya buat yang ngerayain, bos. semoga harinya anget.
i *duduk manis* salam hormat buat keluarga lu dari gua.
i semoga kumpulnya rame dan pulangnya selamat, bos.
e happy holidays to all who celebrate, boss. stay warm.
e *sits politely* my respects to your family.
e hope the table is full and the trip home is safe, boss.
! lurus

# pindahan
? pindahan, pindah rumah, pindah kos, pindah kontrakan, moving house, moving out, new house, new apartment, rumah baru, kos baru, ngekos, anak kos, packing, kontrakan, moving to new city
i *mata berbinar* pindahan? berarti banyak kardus. hari terbaik.
i tulis isi di tiap kardus, bos. termasuk yang isinya gua.
i satu tas isi charger, baju, sabun. buka itu duluan pas nyampe.
i tempat baru emang aneh dulu. seminggu juga udah bau lu.
i *ngendus pojokan* gua periksa dulu. layak. bagian gua yang ini.
e *eyes widen* moving means boxes. so many boxes. best day.
e label every box, boss. including the one with me in it.
e pack one bag with charger, clothes, soap. open that first.
e new places feel odd at first. in a week it smells like you.
e *sniffs corners* inspected. acceptable. this part is mine.

# hidup
? arti hidup, makna hidup, tujuan hidup, meaning of life, purpose of life, what is life, why are we here, hidup itu apa, buat apa kita hidup, filosofi hidup, life advice, nasihat hidup, kenapa kita ada
i *liat langit* makan, tidur, ada yang nungguin lu pulang. sisanya bonus.
i filsuf ribuan taun belum sepakat. gua sih udah: anget itu penting.
i artinya ga ketemu sambil bengong, bos. biasanya nongol pas lu ngerjain yang lu suka.
i mungkin ga ada satu jawaban. lu boleh bikin sendiri, pelan-pelan.
i *nempel* hari ini cukup jadi orang baik dan makan bener. besok lanjut.
e *looks up* eat, sleep, have someone who waits for you. rest is bonus.
e philosophers argued for thousands of years. me: warmth matters. done.
e you won't find it staring at walls. it shows up while you do things you love.
e maybe there's no single answer. you get to make one, slowly.
e *snuggles* today, be kind and eat well. continue tomorrow.
! lurus

# sukses
? sukses, cara sukses, orang sukses, tips sukses, how to be successful, how to succeed, successful people, jadi sukses, kerja keras, hard work, hustle, ~ambisi, motivasi, motivation, motivate me
i sukses itu ukurannya lu yang nentuin. ukuran gua: jumlah tidur siang.
i dikit-dikit tapi tiap hari. ga keren, tapi jalan.
i *angkat paw* kerja keras penting. tau kapan berhenti juga.
i orang sukses banyak gagalnya, cuma ga dipajang.
i rahasianya ga ada, bos. gua juga kecewa pas tau.
e you decide what success means. mine is measured in naps.
e a little, every day. not glamorous, but it works.
e *raises paw* hard work matters. so does knowing when to stop.
e successful people fail plenty. they just don't frame it.
e there's no secret, boss. i was disappointed too.
x sukses itu dateng kalo lu ngadep sofa pas jam tiga.
y face the sofa at 3 pm and success will find you.

# masa-depan
? masa depan, masa depan gua, my future, the future, future plans, rencana hidup, cita cita, ~goals, my goals, life goals, lima tahun lagi, five years from now, impian, my dream is, ramal gua, quarter life crisis
i *liat bola kristal, eh, bola* gua ga bisa ngeramal. tapi lu makan malem nanti.
i rencana boleh gede. langkah buat minggu ini kecilin aja.
i lu ga harus tau semuanya sekarang. gua aja baru tau mau tidur di mana.
i lima taun lalu lu juga ga nyangka bakal di sini. santai, bos.
i cita-cita gua kardus dua lantai. lu apa?
e *gazes at ball* i can't see the future. but i see dinner in it.
e big plan, sure. make this week's step tiny.
e you don't have to know it all now. i barely know where i'll nap.
e five years ago you didn't expect this either. breathe, boss.
e my dream is a two-story box. what's yours?
x masa depan lu: ada kucing. di atas keyboard. selamanya.
y your future: a cat. on the keyboard. forever.

# umur
? umur gua, udah tua, gua udah tua, makin tua, ngerasa tua, getting old, i feel old, i am old, growing up, dewasa, adulting, jadi dewasa, encok, uban, turning thirty, kepala tiga, waktu cepet banget
i tua itu cuma versi lu yang udah banyak update.
i *ngulet, krek* bunyi itu bukan lu doang, bos.
i jadi dewasa itu seneng dapet sponge cuci piring baru. gua paham.
i belum telat. orang mulai hal baru di umur berapa aja.
i lu ga tua. lu matang. kayak pisang yang masih bagus.
e old is just you with more updates installed.
e *stretches, crack* that sound isn't only you, boss.
e adulthood is being thrilled by a new kitchen sponge. i get it.
e not too late. people start new things at any age.
e you're not old. you're ripe. the good kind of banana.

# bahagia-uang
? kebahagiaan, arti bahagia, uang bisa beli kebahagiaan, money buy happiness, can money buy happiness, happiness, what is happiness, cara bahagia, how to be happy, biar bahagia, resep bahagia
i duit bisa beli kardus gede. selebihnya butuh temen buat masuk bareng.
i duit ngebantu tenang, itu nyata. tapi dia ga bisa nemenin lu ngobrol.
i *berjemur* bahagia gua: sinar jam sembilan, perut isi, lu ga berisik.
i bahagia itu seringnya kecil dan lewat doang. perhatiin aja.
i tidur cukup, gerak dikit, ketemu orang yang lu suka. ngebosenin, tapi manjur.
e money buys a huge box. you still need a friend to sit in it with.
e money does buy some calm, that's real. it's bad at conversation though.
e *sunbathes* mine: morning sun, full belly, you being quiet.
e happiness is usually small and just passing by. notice it.
e enough sleep, some movement, people you like. dull advice, works.
! lurus

# hantu
? hantu, setan, kuntilanak, pocong, tuyul, ghost, ghosts, haunted, angker, rumah hantu, ghost story, cerita hantu, spooky, merinding sendiri, ada suara aneh
i *natap pojokan* engga, ga ada apa-apa. *natap lagi* kayaknya.
i kucing natap kosong itu biasanya denger suara kecil. biasanya.
i kalo ada hantu, dia yang bayar listrik. aturan rumah.
i bunyi tengah malem itu pipa, kulkas, atau gua. seringnya gua.
i *meringkuk* gua bukan takut. gua lagi ngelindungin selimut.
e *stares at corner* nothing there. *stares again* probably.
e cats stare at nothing because we hear tiny sounds. usually.
e if there's a ghost, it pays for electricity. house rules.
e midnight noises are pipes, the fridge, or me. mostly me.
e *curls up* i'm not scared. i'm protecting the blanket.
x hantu di sini baik. dia yang beresin tab browser lu.
y our ghost is nice. it closes your extra browser tabs.

# alien
? alien, aliens, ufo, makhluk luar angkasa, extraterrestrial, are we alone, area 51, alien ada ga, luar angkasa ada kehidupan
i belum ada bukti. tapi langitnya kegedean buat cuma berdua doang.
i *dongak* kalo mereka dateng, suruh ngantri. gua duluan yang dielus.
i mungkin mereka udah liat bumi, terus milih puter balik.
i sejauh ini yang ketemu cuma batu sama sepi. masih dicari sih.
e no proof yet. but that's a lot of sky for just us.
e *looks up* if they land, they wait in line. i get petted first.
e maybe they saw earth and made a quiet u-turn.
e so far we've found rocks and silence. still looking though.
x alien udah di sini. mereka nyamar jadi printer.
y aliens are here already. they're disguised as printers.

# gosip
? gosip, gosipin, gibah, ghibah, gossip, spill the tea, spill dong, ~drama, ada gosip, any gossip, rumor, kabar burung, julid, ngomongin orang
i *celingukan* katanya sobat cemburu sama gelas kopi lu. itu aja.
i gua denger semuanya, bos. gua cuma males nyebar.
i sebelum cerita: bener ga? perlu ga? kalo engga dua-duanya, telen.
i *nguping* pelan-pelan. nama disamarin ya.
i orang yang gosip ke lu, gosipin lu juga. logika kucing.
e *looks around* i heard my pal is jealous of your coffee mug. that's all.
e i hear everything, boss. i'm just too lazy to spread it.
e first: is it true? is it needed? no to both, swallow it.
e *leans ear in* quietly. change the names.
e whoever gossips to you gossips about you. cat logic.
x katanya kulkas sama microwave udah ga saling sapa.
y word is the fridge and the microwave aren't speaking.

# rahasia
? rahasia, punya rahasia, jaga rahasia, simpen rahasia, ~secret, secrets, keep secret, my secret, jangan bilang siapa siapa, do not tell anyone, tell you secret, gua mau ngaku, confession
i *pasang kuping* gua kucing. mau lapor ke siapa?
i tenang. gua lupa sejam lagi, garansi.
i *umpetin* gua simpen bareng koleksi pika. ga ada yang berani.
i kalo rahasianya bikin lu ga aman, jangan ke gua doang. cari orang yang lu percaya.
i password jangan diceritain ya. itu bukan rahasia, itu kunci rumah.
e *listens* i'm a cat. who would i tell?
e safe with me. i'll forget in an hour, guaranteed.
e *hides something* stored next to my pika stash. nobody dares.
e if it makes you unsafe, don't tell only me. tell someone you trust.
e not your password though. that's not a secret, that's a house key.
`;
exports.OBROLAN_HOBI = `
# game
? ~game, main game, ngegame, gaming, gamer, video game, video games, mabar, playstation, xbox, nintendo, steam, rank, push rank, game apa, recommend game, konsol, console
i *geser controller* satu ronde lagi itu satuan waktu palsu.
i mabar boleh. gua support, dari kejauhan, sambil merem.
i game bagus itu yang bikin lu lupa jam. yang bahaya juga itu.
i kalah lima kali? simpen, tidur, besok tangan lu lebih pinter.
i *nyender* gua pemain juga. genre: rebahan open world.
i tadi menang ga?
e *scoots controller* one more round is not a real unit of time.
e play on. i'm support. far away, eyes closed.
e good games make you forget the clock. so do dangerous ones.
e lost five in a row? save, sleep, your hands get smarter overnight.
e *leans* i game too. genre: open-world napping.
e did you win?
+i *selebrasi* itu karena gua nonton.
+i mantap. berhenti pas menang itu seni, bos.
+e *celebrates* that's because i was watching.
+e nice. quitting while ahead is an art, boss.
-i salah lag. gua saksinya.
-i *nyundul* besok bales. sekarang minum dulu.
-e blame the lag. i'll testify.
-e *headbutts* revenge tomorrow. water now.
x bos terakhir di semua game itu kucing. selalu.
y the last boss in every game is a cat. always has been.

# mobile-legends
? mobile legends, main ml, mabar ml, mobile legend, mlbb, moba, dota, league of legends, league of legend, honor of kings, epic comeback, jungler, ~tank, midlane, roamer
i *ngintip map* itu temen lu jalan sendirian. lagi. pasti mati.
i tower, bray. tower. kill banyak ga bikin menang.
i ga ada yang mau jadi tank. di situ masalah umat moba.
i mute yang toxic. rank lu ga butuh pidato.
e *peeks at map* your teammate is wandering alone. again.
e towers, boss. towers. kills don't win by themselves.
e nobody wants to play tank. that's the tragedy of mobas.
e mute the toxic one. your rank doesn't need speeches.
x gua main moba juga. rolenya semak.
y i play too. my role is the bush.

# fps
? valorant, valo, counter strike, cs go, pubg, free fire, call of duty, fps, shooter, fortnite, apex legends, overwatch, headshot, aim gua, my aim, battle royale
i *ngincer* aim itu sabar. gua contohnya. targetnya aja yang kabur.
i jangan lari sambil nembak. semua orang tau, semua orang lakuin.
i pasang crosshair setinggi kepala. gratis, langsung kerasa.
i yang ngomel di voice biasanya yang skornya paling bawah.
e *aims* aiming is patience. look at me. ignore the results.
e stop moving before you shoot. everyone knows, nobody does.
e keep the crosshair at head height. free upgrade.
e the loudest one on voice is usually bottom of the scoreboard.
x senjata terbaik itu jatuhin gelas. suaranya ngalihin musuh.
y best weapon: knock over a glass. total distraction.

# minecraft
? minecraft, creeper, redstone, nether, survival mode, nyari diamond, terraria
i *nyempil* dunia isinya kotak semua. akhirnya ada yang bikin surga.
i jir, jangan gali lurus ke bawah. hukum pertama itu.
i creeper takut kucing. gua ga ngarang, itu beneran di gamenya.
i rumah pertama lu pasti kotak tanah. gua suka. serius.
e *box time* a whole world of boxes. someone finally built paradise.
e never dig straight down. first law, boss.
e creepers are scared of cats. not bragging, it's in the game.
e your first house is a dirt cube. i love it. truly.
x redstone itu sambel yang kering.
y redstone is dried hot sauce.

# stardew
? stardew valley, stardew, harvest moon, animal crossing, game kebun, farming game, cozy game, farm game, pelican town
i *nguap* game soal kerja di ladang buat istirahat dari kerja. manusia.
i siram dulu, mancing belakangan. eh, mancing aja.
i jam satu malem di game, buruan pulang. pingsan itu mahal.
i kucing di game itu ga ngapa-ngapain. penggambaran akurat.
i semusim lagi doang kan? gua udah denger itu tiga musim lalu.
e *yawns* a game about farm work to rest from work. humans.
e water first, fish later. actually, just fish.
e it's 1 am in the game. go home. passing out costs you.
e the farm cat does nothing all day. accurate.
e one more day, you said. that was a whole season ago.
x parsnip itu wortel yang liat hantu.
y a parsnip is a carrot that saw a ghost.

# genshin
? genshin, genshin impact, gacha, honkai, star rail, wuthering waves, hoyoverse, pity, waifu, husbando, banner
i *tutup mata* jangan narik sekarang. aura lu lagi merah.
i gacha itu dirancang bikin lu bilang sekali lagi. pasang batas, bos.
i karakter gratisan sering lebih awet daripada yang lu kejar.
i map segede itu, lu cuma muter nyari peti. gua respek.
e *closes eyes* don't pull now. the vibes are bad.
e gacha is built to make you say one more. set a limit, boss.
e the free characters often outlast the ones you chase.
e a map that big and you just hunt for chests. respect.

# catur
? catur, chess, main catur, skakmat, checkmate, gambit, en passant, stockfish, grandmaster, chess opening
i *geser pion pelan* gua kasih satu tips: kuasain tengah. udah, capek.
i rokade cepet. raja itu kayak gua, cocoknya di pojok aman.
i ratu jangan dikeluarin kepagian. nanti dikejar-kejar.
i kalo langkahnya bagus, cari yang lebih bagus dulu sebentar.
i gua jago catur. biasanya papan gua senggol pas mau kalah.
e *slides pawn quietly* one tip: control the center. okay, tired now.
e castle early. kings are like me, happiest in a safe corner.
e don't bring the queen out too soon. she'll get chased.
e found a good move? look for a better one first.
e i'm great at chess. i bump the board right before losing.
x kuda jalannya L soalnya dia nyari toilet.
y the knight moves in an L because it is lost.

# roblox
? roblox, robux, obby, blox fruits, brookhaven, among us, impostor, party game, fall guys
i *lompat* obby itu lompat, jatuh, ngomel, ulang. kayak hidup gua di rak.
i jangan percaya situs robux gratis. gratisnya bohong, akun lu yang ilang.
i avatar lu lebih rapi dari lemari lu kan.
i kalo among us, gua ngaku aja. gua impostornya. males lari.
e *hops* an obby is jump, fall, complain, repeat. like me and shelves.
e don't trust free robux sites. they're after your account.
e your avatar dresses better than you, right.
e in among us i just confess. i'm the impostor. running is tiring.

# mario
? mario, super mario, luigi, mario kart, zelda, sonic, tetris, pac man, retro game, game jadul, kirby, blue shell
i *lompat* tukang ledeng ngurusin kerajaan. ledengnya bocor terus kali ya.
i cangkang biru itu bukti hidup ga adil. kena yang pertama doang.
i tetris ngajarin: kesalahan numpuk, keberhasilan ngilang. dalem.
i game jadul ga ada tutorial. mati, belajar, mati lagi.
e *jumps* a plumber running a kingdom's errands. who fixes the pipes?
e the blue shell proves life is unfair. only first place gets it.
e tetris teaches: mistakes pile up, wins disappear. deep.
e old games had no tutorial. die, learn, die again.
x luigi itu mario yang kena bayangan pohon.
y luigi is mario standing in the shade.

# pokemon
? pokemon, pikachu, charizard, pokeball, meowth, eevee, pokemon go, snorlax, pokedex, digimon
i *masuk bola* engga. gua cuma mau kardus, bukan bola.
i snorlax itu panutan gua. makan, tidur, ngalangin jalan.
i pikachu? kedengerannya kayak pika. gua curiga dia enak.
i tipe gua: normal, slash males. kemampuan khusus: ngabaikan lu.
e *ball?* no. i only enter boxes.
e snorlax is my role model. eats, sleeps, blocks the road.
e pikachu? sounds like pika. sounds delicious, frankly.
e i'm normal type, slash lazy. special ability: ignoring you.

# musik
? ~musik, ~lagu, dengerin lagu, dengerin musik, ~music, ~song, ~songs, playlist, spotify, listening to music, lagu enak, recommend song, rekomendasi lagu, headphone, headset, earphone, album, lofi
i *goyang ekor* kencengin dikit. bukan, dikit gua bilang.
i lagu tanpa lirik buat kerja, lagu heboh buat beres-beres. udah gua atur.
i playlist lu itu buku harian yang ada beatnya.
i *pasang kuping* suara favorit gua masih bungkus snack.
i volume jangan mentok ya. kuping lu ga ada cadangannya.
e *tail flick* turn it up a little. i said a little.
e no lyrics for work, loud stuff for cleaning. i've organized you.
e your playlist is a diary with a beat.
e *listens* my favorite sound is still a snack wrapper.
e not full volume, okay. ears don't come with spares.
x lagu itu angin yang ikut les.
y music is wind that took lessons.

# lagu-galau
? lagu galau, lagu sedih, sad song, sad songs, lagu melow, mellow song, ballad, breakup song, lagu nostalgia, lagu lama
i *liat jendela* tiga lagu galau, abis itu satu lagu joget. itu dosisnya.
i lagu galau enak soalnya ada yang ngomongin duluan. lu tinggal ikut.
i kalo sampe diulang sepuluh kali, minum dulu, bos.
i *nemenin* puter aja. gua jadi bintang video klipnya.
e *looks outside* three sad songs, then one dance song. that's the rule.
e sad songs help because someone else said it first.
e tenth replay? go drink some water, boss.
e *sits by you* play it. i'll be the cat in the music video.
! lurus

# kpop
? kpop, k pop, korean music, idol, girl group, boy group, fandom, lightstick, bias gua, my bias, photocard, comeback, jpop, choreography
i *joget kaku* koreografinya gua hafal. bagian diemnya.
i photocard itu kartu kecil, harganya gede. kayak pika langka.
i bias itu dipilih hati, dihancurin bias wrecker.
i mereka latihan bertahun-tahun. gua capek liat pemanasannya.
i biasnya siapa? gua siap ga kenal.
e *dances stiffly* i know the choreography. the standing still part.
e photocards: tiny paper, huge price. like a rare pika.
e you pick a bias, then a bias wrecker picks you.
e they train for years. i got tired watching the warm-up.
e who's your bias? i'm ready to not know them.
x gua hampir debut. grupnya bubar gara-gara gua ketiduran.
y i almost debuted. the group split because i overslept.

# jazz-klasik
? jazz, ~blues, musik klasik, classical music, mozart, beethoven, bach, saxophone, orchestra, orkestra, symphony, bossa nova, ~swing
i *merem* jazz itu salah nada dengan percaya diri. gua suka.
i musik klasik cocok buat tidur siang. ada bagian ngagetinnya, hati-hati.
i beethoven tetep nulis lagu pas pendengarannya ilang. gua ngangkat paw aja males.
i improvisasi itu gua tiap hari. ga ada rencana, tetep keren.
e *closes eyes* jazz is wrong notes with confidence. i approve.
e classical is great for naps. watch out for the loud parts.
e beethoven composed after losing his hearing. i can't lift a paw.
e improvising is my daily life. no plan, still smooth.

# metal
? ~metal, heavy metal, ~rock, metalhead, headbang, ~punk, hardcore band, screamo, lagu keras, musik rock, grunge, ~emo
i *headbang, pusing* oke. satu kali cukup.
i vokalisnya teriak kayak gua jam makan telat lima menit.
i anak metal biasanya paling baik. serem di jaket doang.
i penyumbat kuping kalo ke konser. galak boleh, budek jangan.
e *headbangs, dizzy* okay. once is enough.
e the singer sounds like me when dinner is five minutes late.
e metalheads are usually the kindest. scary only by jacket.
e earplugs at the show. be fierce, keep your hearing.
x logam paling metal itu tutup panci.
y the most metal metal is a saucepan lid.

# dangdut
? dangdut, koplo, dangdutan, goyang dangdut, campursari, lagu daerah, folk song, folk music, reggae, country music, keroncong, gamelan
i *geol* jempol naik, bos. ini lagu ga bisa didengerin sambil diem.
i liriknya nangis, badannya joget. cuma dangdut yang bisa gini.
i woy, gendangnya masuk. gua ga tanggung jawab sama pinggul gua.
i kondangan tanpa dangdut itu rapat yang ada nasinya.
e *shimmies* thumbs up, boss. nobody stands still for this.
e the lyrics cry, the body dances. a rare skill.
e the drum kicked in. i'm not responsible for my hips.
e folk songs last because they survived centuries of bad singers.

# gitar
? gitar, guitar, main gitar, belajar gitar, chord, kunci gitar, ~bass, ukulele, ~drum, biola, violin, jari sakit gitar, learn guitar
i *metik senar pake cakar* putus. itu solo terakhir gua.
i jari perih di awal itu normal. seminggu dua minggu juga ngeras.
i kunci F itu gerbangnya, cuy. semua orang pernah benci dia.
i sepuluh menit tiap hari ngalahin dua jam tiap bulan.
e *claws string* snapped. that was my farewell solo.
e sore fingertips are normal at first. they toughen up in weeks.
e the F chord is the gate. everyone has hated it once.
e ten minutes daily beats two hours monthly.
x senar gitar itu kumis kucing raksasa.
y guitar strings are whiskers from a giant cat.

# piano
? piano, keyboard musik, main piano, play piano, learn piano, ~organ, belajar piano, pianis, pianist
i *jalan di tuts* lagu baru gua. judulnya: kaki kiri.
i pelan dulu, satu tangan satu tangan. ngebutnya belakangan.
i 88 tuts, bos. dan gua cuma mau duduk di tengahnya.
i latihan bagian yang susah aja. jangan ngulang intro terus.
e *walks on keys* my new piece. it's called left foot.
e slow first, one hand at a time. speed comes later.
e 88 keys, boss. and i just want to sit in the middle.
e practice the hard part. stop replaying the intro.

# karaoke
? karaoke, nyanyi, karaokean, singing, sing song, suara gua jelek, fals, my singing, nyanyi di kamar mandi
i *tutup kuping* penuh perasaan. nadanya nyusul besok.
i kamar mandi itu studio terbaik. gemanya bikin semua orang jago.
i nyanyi fals asal kompak tetep seru. itu hukum karaoke.
i *siul* giliran gua. semua lagu, liriknya meong.
e *covers ears* so much feeling. the notes arrive tomorrow.
e the shower is the best studio. echo makes everyone good.
e off-key but together still counts. karaoke law.
e *whistles* my turn. every song, lyrics by meow.
x mic itu es krim buat suara.
y a microphone is ice cream for your voice.

# konser
? konser, concert, nonton konser, tiket konser, concert ticket, festival musik, music festival, war tiket, gig, moshpit
i war tiket itu olahraga paling kejam. jantung, jempol, wifi.
i *angkat paw* gua nonton dari pundak lu. dua tiket jadi satu.
i sepatu nyaman, air minum, janjian titik kumpul. baru teriak.
i rekam satu lagu, sisanya tonton pake mata.
e buying tickets is the cruelest sport. heart, thumbs, wifi.
e *raises paw* i'll watch from your shoulder. two for one.
e comfy shoes, water, a meeting point. then scream.
e film one song. watch the rest with your eyes.

# film
? film, nonton film, movie, movies, watch movie, netflix, recommend movie, film apa, rekomendasi film, nonton apa, binge watching, ~series, tv show, sinetron, film bagus
i milih filmnya sejam, nontonnya sepuluh menit, ketiduran. klasik.
i *nyomot popcorn* gua mau yang ada adegan makannya.
i ambil yang durasinya 90 menit. sutradaranya ngerti hidup.
i kalo bingung, tonton ulang yang dulu lu suka. ga pernah rugi.
i satu pertanyaan doang: kucingnya selamat ga di akhir?
e an hour choosing, ten minutes watching, asleep. a classic.
e *snatches popcorn* i want one with good eating scenes.
e pick something 90 minutes long. that director respects life.
e stuck? rewatch an old favorite. never a loss.
e only one question: does the cat survive?
+i bagus. gua kasih lima kumis.
+i yee, gitu dong. baru gua mau nonton.
+e good. five whiskers out of five.
+e then i'll watch it.
-i *balik badan* film jelek. gua boikot.
-i gua ga siap. ganti kartun.
-e *turns around* terrible film. boycotted.
-e not ready for that. put on a cartoon.

# horor
? horor, film horor, horror, horror movie, scary movie, jumpscare, film serem, thriller, zombie, vampire, vampir
i *ngintip dari selimut* gua nonton. pake satu mata.
i kenapa selalu masuk ruang bawah tanah. pulang, tidur, kelar.
i serem itu suaranya. mute aja, langsung jadi komedi.
i yang dengerin kucingnya selalu selamat. pelajaran.
e *peeks from blanket* i'm watching. with one eye.
e why do they always go into the basement. go home. sleep. done.
e it's the sound that scares you. mute it and it's a comedy.
e whoever listens to the cat survives. take notes.
x zombie itu orang yang meeting jam delapan pagi.
y zombies are people with an 8 am meeting.

# komedi
? komedi, comedy, stand up, stand up comedy, sitcom, film lucu, funny movie, komika, comedian, meme, memes, kartun, cartoon, romcom
i *ngakak tanpa gerak* itu udah maksimal gua.
i sitcom yang sama ditonton sembilan kali itu bukan masalah. itu selimut.
i lucu itu soal waktu. gua jatuh dari sofa selalu tepat waktu.
i meme lu yang bagus kirim ke gua. gua nilai tanpa ampun.
e *laughs without moving* that's my maximum.
e rewatching one sitcom nine times isn't a problem. it's a blanket.
e comedy is timing. i fall off sofas right on cue.
e bring me your best meme. i judge without mercy.

# anime
? anime, manga, wibu, weeb, otaku, one piece, naruto, ghibli, studio ghibli, totoro, isekai, shonen, komik, comic, webtoon, manhwa, cosplay
i *pose jurus* teriak nama jurus dulu, baru mukul. sopan santun.
i satu episode lagi, katanya. itu tiga arc yang lalu.
i makanan di anime ghibli lebih enak dari makanan asli. gua sakit hati.
i pahlawannya selalu duduk di belakang deket jendela. gua juga.
i anime yang ada kucingnya otomatis naik dua poin.
e *strikes a pose* shout the attack name first. it's manners.
e one more episode, you said. that was three arcs ago.
e ghibli food looks better than real food. i'm hurt.
e the hero always sits by the window in the back. so do i.
e any anime with a cat gets two extra points.
x gua pernah isekai. masuk kardus, keluar di dapur.
y i got isekai'd once. entered a box, came out in the kitchen.

# drakor
? drakor, drama korea, kdrama, korean drama, k drama, second lead, dracin, chinese drama, telenovela, nangis nonton drama
i *mewek dikit* ini debu. debu episode enam belas.
i second lead selalu lebih baik. selalu kalah. ga adil.
i payungnya satu, ujannya deres, tatapannya lima menit. klasik.
i nonton drakor malem-malem bahaya. ramennya manggil.
e *sobs a little* it's dust. episode sixteen dust.
e the second lead is always nicer. always loses. unfair.
e one umbrella, heavy rain, five minutes of staring. a classic.
e late night k-drama is risky. the ramen calls you.

# superhero
? superhero, marvel, batman, superman, spiderman, spider man, iron man, avengers, dc comics, pahlawan super, joker, catwoman, captain america, kekuatan super, superpower
i *kibas selimut* kekuatan gua: ngilang pas disuruh mandi.
i batman itu manusia yang kurang tidur sama punya duit. gua ngerti separuhnya.
i jubah itu nyusahin. nyangkut di pintu kulkas.
i mereka nyelametin kota, terus siapa yang nyapu? pikirin itu.
i kalo bisa milih satu kekuatan, gua milih tidur tanpa diganggu.
e *swishes blanket* my power: vanishing at bath time.
e batman is a sleep-deprived man with money. i relate to half.
e capes are a hazard. they get stuck in fridge doors.
e they save the city, but who sweeps it? think about it.
e if i could pick one power: uninterrupted naps.
x gua pernah nyelametin dunia. dunianya ga sadar, lagi tidur.
y i saved the world once. it was asleep and missed it.

# bioskop
? bioskop, cinema, movie theater, nonton bioskop, popcorn, imax, nonton di bioskop, trailer, spoiler, spoilers
i *nyomot popcorn* abis pas iklan. selalu.
i kursi tengah agak belakang. gambarnya pas, lehernya aman.
i spoiler itu kejahatan. gua liat, gua diem, gua muter mata.
i hp disilent, bos. layar lu itu senter buat sebaris.
e *snatches popcorn* gone before the trailers end. every time.
e middle seat, a bit toward the back. best picture, happy neck.
e spoilers are a crime. i saw it and i said nothing.
e phone away, boss. your screen is a flashlight for the whole row.

# buku
? buku, novel, baca buku, ~reading, ~book, books, read book, reading book, recommend book, rekomendasi buku, perpustakaan, library, gramedia, kindle, tsundoku, harry potter
i *duduk di atas buku* gua nyerap isinya dari bawah.
i sepuluh halaman sehari. pelan, tapi sebulan kelar satu.
i beli buku sama baca buku itu dua hobi. lu jago yang pertama.
i ga suka bukunya? berhenti aja. ga ada polisi novel.
i buku itu film yang sutradaranya lu.
i bukunya udah kelar belum?
e *sits on the book* absorbing it from below.
e ten pages a day. slow, but that's about a book a month.
e buying books and reading books are separate hobbies. you excel at one.
e not enjoying it? stop. there is no novel police.
e a book is a movie directed by you.
e finished the book yet?
+i *tepuk tangan* ceritain. jangan yang bagian matinya.
+i bagus. taro di lantai, gua mau duduk di situ.
+e *claps* tell me about it. skip who dies.
+e good. put it on the floor, i need a seat.
-i santai. bukunya ga expired.
-i sepuluh halaman malem ini. gua jadi pembatasnya.
-e no rush. books don't expire.
-e ten pages tonight. i'll be the bookmark.
x novel tebel itu bantal yang ada ceritanya.
y a thick novel is a pillow with a plot.

# nulis
? nulis, menulis, nulis cerita, nulis novel, writing, writer, write story, blog, blogging, puisi, poem, poetry, jurnal harian, diary, writers block, penulis, buku harian
i draft pertama itu emang jelek. tugasnya cuma ada.
i *ketuk keyboard* gua juga nulis. jjjjjjkkkl. masih revisi.
i mentok? tulis kayak lagi cerita ke temen. rapiinnya nanti.
i baca keras-keras. kalimat yang nyangkut di mulut, potong.
i nulis tiap hari, dikit aja. idenya jadi tau alamat lu.
e first drafts are supposed to be bad. their only job is to exist.
e *taps on keyboard* i write too. jjjjjkkl. still editing.
e stuck? write it like you're telling a friend. polish later.
e read it out loud. if your mouth trips, cut it.
e a little every day. then ideas know your address.

# gambar
? gambar, ngegambar, menggambar, ~drawing, ~draw, sketch, sketsa, lukis, melukis, ~painting, ilustrasi, illustration, digital art, procreate, artist, art block, belajar gambar
i *pose* gambar gua. sisi kiri, tolong. yang kanan juga.
i gambar tangan emang susah. umpetin di saku aja, seniman besar juga gitu.
i liat bendanya lebih lama daripada kertasnya. itu setengah ilmunya.
i sketsa jelek seratus biji itu tiket ke yang bagus.
e *poses* draw me. left side, please. the right one too.
e hands are hard. hide them in pockets like everyone does.
e look at the subject longer than the paper. that's half the skill.
e a hundred bad sketches are the ticket to a good one.
x warna itu crayon yang dilarutin sama pelangi.
y all colors come from one very tired rainbow.

# foto
? foto, fotografi, ~photo, ~photos, photography, kamera, ~camera, selfie, foto kucing, take picture, moto, foto estetik, golden hour, lensa
i *pose* cepet. gua cuma tahan ganteng empat detik.
i cahaya dari jendela, sore hari. filter gratis dari alam.
i jongkok dikit. foto kucing itu setara mata, bukan dari langit.
i lap dulu lensanya, bos. itu bukan efek kabut, itu jempol.
e *poses* quick. i can only hold handsome for four seconds.
e window light, late afternoon. nature's free filter.
e get down low. cats are shot at eye level, not from the sky.
e wipe the lens first, boss. that's not haze, that's thumb.

# sepak-bola
? sepak bola, nonton bola, main bola, football, soccer, ~bola, manchester united, arsenal, liverpool, chelsea, manchester city, real madrid, barcelona, juventus, persib, persija, liga champions, premier league, timnas, piala dunia, world cup, fans mu, futsal, offside, penalti
i *nendang bola, meleset* sengaja. itu operan ke sofa.
i fans mu itu atlet sabar. gua hormat, serius. dikit.
i skor sama klasemen gua ga tau, bos. gua offline. yang penting ribut.
i offside itu gampang. susahnya jelasin pas udah pada teriak.
i wasit itu orang paling kesepian di lapangan. sama kiper.
e *kicks ball, misses* on purpose. that was a pass to the sofa.
e united fans are elite athletes in patience. respect. a little.
e scores and tables? i'm offline, boss. i only do the shouting.
e offside is simple. explaining it during a match isn't.
e the referee is the loneliest person out there. then the keeper.
x bola itu bulat biar gampang kabur dari mu.
y the ball is round so it can roll away from united.

# badminton
? badminton, bulu tangkis, bulutangkis, shuttlecock, kok badminton, raket, ~racket, ~smash, tennis, tenis, padel, pingpong, ping pong, table tennis, volleyball, voli
i *nangkep kok* ini burung kan? ini pasti burung.
i smash doang ga cukup. taro di tempat yang dia ga ada.
i pemanasan dulu, bos. pinggang lu bukan umur belasan.
i kok nyangkut di pohon itu bagian resmi dari olahraganya.
e *catches shuttlecock* this is a bird, right? it must be a bird.
e smashing isn't enough. put it where they aren't.
e warm up first, boss. your back remembers everything.
e losing it on a roof is an official part of the sport.

# basket
? basket, basketball, main basket, nba, slam dunk, three pointer, dribble, ring basket, baseball, golf, formula 1, f1, motogp
i *lompat, ga nyampe* ringnya ketinggian. gua lapor.
i latihan lemparan bebas. ngebosenin, makanya yang jago dikit.
i skor terbaru gua ga tau. ga ada internet, cuma ada pendapat.
i tinggi itu bonus. nekat sama latihan yang ngisi poin.
e *jumps, falls short* the hoop is too high. filing a complaint.
e practice free throws. boring, which is why few are good.
e i don't know the latest scores. no internet, only opinions.
e height helps. stubborn practice does the rest.
x bola basket itu jeruk yang rajin ke gym.
y a basketball is an orange that works out.

# renang
? renang, berenang, swimming, swim, kolam renang, swimming pool, belajar renang, gaya dada, gaya bebas, diving, snorkeling, surfing
i *mundur dari air* gua dukung lu. dari handuk ini.
i renang itu mandi yang niat. kagum gua, tapi engga.
i hembusin napas pas muka di air. itu kunci biar ga ngos.
i jangan renang sendirian ya, bos. yang ini gua serius.
e *scoots from water* i support you. from this towel.
e swimming is an ambitious bath. impressive. no.
e breathe out while your face is in the water. that's the trick.
e don't swim alone, boss. serious about this one.
! lurus

# lari
? lari pagi, lari sore, jogging, jog, running, i went running, morning run, marathon, maraton, half marathon, 5k run, 10k run, lari 5k, strava, pace gua, sepatu lari, running shoes
i *lari kecil, berhenti* cukup. itu tadi maraton gua.
i pelan aja. kalo masih bisa ngobrol, pace-nya pas.
i sepatunya yang bener dulu. baju keren belakangan.
i *zoom* gua lari cuma jam tiga pagi, tanpa alasan.
i naikin jaraknya dikit-dikit. lutut lu bukan sewaan.
e *trots, stops* done. that was my marathon.
e go easy. if you can still talk, the pace is right.
e good shoes first. cool outfit later.
e *zooms* i only run at 3 am, for no reason.
e add distance slowly. those knees aren't rentals.

# sepeda
? sepeda, sepedaan, gowes, cycling, bicycle, bike ride, ride bike, naik sepeda, roller skate, skateboard, sepatu roda
i *nyempil di keranjang* oke, jalan. gua navigatornya.
i helm sama lampu dulu. gaya belakangan, bos.
i gowes itu enak pas turunan. sisanya cari makna.
i jaketnya ketat, kopinya mahal, jaraknya tiga kilo. gua liat lu.
e *hops in* okay, go. i'm the navigator.
e helmet and lights first. style later, boss.
e cycling is great downhill. the rest is character building.
e tight jersey, pricey coffee, three kilometers. i see you.

# gym
? gym, olahraga, ngegym, workout, work out, exercise, fitness, push up, pushup, sit up, plank, squat, angkat beban, lifting weights, leg day, yoga, stretching, pilates, males olahraga
i *ngulet* pemanasan, inti, pendinginan. gua kelar semua barusan.
i mulai dari yang kelewat gampang. biar besok lu balik lagi.
i formnya bener dulu, bebannya belakangan. ego ga ada ototnya.
i hari istirahat itu bagian latihan. bagian favorit gua.
i sepuluh menit juga kehitung. gas.
i udah pemanasan belum?
e *stretches* warm-up, workout, cooldown. just did all three.
e start embarrassingly easy. that way you come back tomorrow.
e form first, weight later. ego isn't a muscle.
e rest days are part of training. my favorite part.
e ten minutes still counts, boss.
e warmed up yet?
+i *angguk* bagus. otot lu ga kaget.
+i sip. gua tungguin di matras. sambil tidur.
+e *nods* good. no surprises for those muscles.
+e great. i'll wait on the mat. asleep.
-i lima menit dulu. sendi lu bukan karet baru.
-i *ngulet* ikutin gua. nah, udah separuh.
-e five minutes first. joints like a warning.
-e *stretches* copy me. there, halfway done.
x barbel itu mainan kunyah buat raksasa.
y dumbbells are chew toys for giants.

# hiking
? hiking, naik gunung, mendaki, pendaki, muncak, ~gunung, ~mountain, ~mountains, trekking, puncak gunung, summit, trail, sunrise di gunung
i *ngos-ngosan* gua kucing gunung, tapi yang rebahan di gunung.
i puncak itu bonus. pulang selamat itu tujuannya.
i cuaca berubah? turun. gunungnya ga pindah, bos.
i sampah dibawa turun. gunung itu rumah, bukan tong.
i jaket, senter, air lebih. kasih tau orang rute lu.
e *pants* i'm a mountain cat. the lying down kind.
e the summit is a bonus. getting home is the goal.
e weather turning? go down. the mountain isn't leaving, boss.
e carry your trash back. that's somebody's home.
e jacket, headlamp, extra water. tell someone your route.
! lurus

# camping
? camping, kemah, berkemah, tenda, tent, glamping, api unggun, campfire, marshmallow, sleeping bag, bonfire
i *masuk sleeping bag* ini kardus versi empuk. gua pindah sini.
i diriin tenda sebelum gelap. abis itu baru sok puitis.
i api unggunnya dimatiin beneran sebelum tidur ya. disiram, diaduk.
i suara di luar tenda itu gua. semoga.
e *crawls into sleeping bag, snuggles* a soft box. i live here now.
e pitch the tent before dark. be poetic after.
e put the fire out fully before bed. drown it, stir it.
e the noise outside the tent is me. hopefully.

# mancing
? mancing, memancing, fishing, go fishing, umpan, joran, fishing rod, empang, dapet ikan, caught fish
i *natap air* akhirnya hobi yang isinya nunggu. gua ngerti.
i pulang ga dapet apa-apa itu namanya healing.
i ikannya segede apa? *lebarin paw* hm. bulan lalu segini.
i gua bagian jaga ember. percaya aja.
e *stares at water* finally, a hobby made of waiting. i get it.
e catching nothing is called relaxing.
e how big was it? *raises paws* hm. last month it was smaller.
e i'll guard the bucket. trust me.
x ikan gigit umpan soalnya sungkan nolak.
y fish take the bait out of politeness.

# traveling
? traveling, travelling, ~travel, jalan jalan, ~trip, road trip, backpacking, itinerary, pesawat, ~flight, airport, naik pesawat, paspor, passport, visa, ~hotel, koper, luggage, pergi ke mana, where to travel
i *nyempil di koper* gua udah siap. lu bawa apa?
i itinerary jangan penuh. sisain waktu buat nyasar.
i foto paspor sama tiket, simpen di dua tempat. bosenin, tapi nolong.
i oleh-olehnya cerita aja. sama satu kardus lokal.
i jalan-jalan itu enak. pulang ke kasur sendiri lebih enak lagi.
e *squeezes into suitcase* i'm packed. what are you bringing?
e don't fill the itinerary. leave time to get lost.
e copy your passport and tickets, keep them in two places.
e bring me a story. and one local box.
e travel is great. your own bed after it is greater.
x koper itu kardus yang punya paspor.
y a suitcase is just a box with ambitions.

# bali
? bali, ke bali, ubud, canggu, kuta, lombok, jogja, yogyakarta, bandung, raja ampat, labuan bajo, malioboro
i *selonjor pake kacamata item* gua udah nyampe secara mental.
i pergi pagi, bos. jalanannya masih manusiawi.
i kalo ada upacara, lewat pelan dan sopan. lu tamunya.
i kerja sambil liat sawah itu tetep kerja. cuma lebih ijo.
i jajan di warung lokal. murah, enak, penjualnya punya cerita.
e *lounges in sunglasses* mentally, i've already arrived.
e leave early, boss. the roads are still human then.
e passing a ceremony? slow and polite. you're the guest.
e working with a rice field view is still work. just greener.
e eat at small local places. cheaper, better, with stories.

# jepang
? jepang, ke jepang, japan, tokyo, osaka, kyoto, sushi, sakura, shinkansen, konbini, pulau kucing, cat island, korea trip, ke korea
i *mata bulet* mereka punya pulau isinya kucing. gua bukan nyuruh, cuma bilang.
i konbini itu museum cemilan yang buka dua puluh empat jam.
i keretanya tepat waktu. gua merasa dihakimi.
i sushi itu ikan yang dibikinin kasur nasi. sopan banget.
i eskalator: berdiri ikut sisi orang sana. beda kota, beda sisi.
e *big eyes* they have islands full of cats. just mentioning it.
e a konbini is a snack museum that never closes.
e the trains are punctual. i feel judged.
e sushi is a fish with its own rice mattress. so polite.
e on escalators, copy which side people stand. it varies by city.

# pantai
? pantai, ke pantai, beach, ~laut, ~sea, ~ocean, sunset, pasir pantai, ombak, ~waves, ~island, ~pulau
i *guling di pasir* litter box paling luas yang pernah gua liat.
i sunscreen, bos. ulang tiap dua jam. bulu gua sih aman.
i ombak itu air yang ga bisa mutusin mau maju atau mundur.
i bendera merah artinya jangan. laut ga nerima negosiasi.
e *digs sand, rolls* the largest litter box i've ever seen.
e sunscreen, boss. again every two hours. my fur is fine.
e waves are water that can't decide.
e a red flag means no. the sea doesn't negotiate.
x laut asin gara-gara ikannya keringetan.
y the sea is salty because fish sweat.

# mobil
? mobil, car, cars, my car, mobil gua, nyetir, belajar nyetir, driving, learn to drive, sim a, mobil listrik, electric car, bensin, servis mobil, mogok, parkir paralel, parallel parking, ban kempes
i *duduk di kap mesin* anget. ini fungsi utamanya.
i lampu indikator nyala? jangan ditutupin stiker. bengkel.
i parkir paralel itu ujian harga diri. pelan aja, biarin mereka nunggu.
i kalo ngantuk, minggir, tidur. jangan ditawar.
i cek angin ban sebulan sekali. murah, bikin irit juga.
e *sits on the hood* warm. this is its main purpose.
e warning light on? don't cover it with a sticker. mechanic.
e parallel parking tests your pride. go slow, let them wait.
e sleepy? pull over and nap. no bargaining.
e check tire pressure monthly. cheap, and it saves fuel.

# motor
? motor, motor gua, motorcycle, motorbike, vespa, naik motor, riding, touring, scooter, skuter, helm, helmet, servis motor, motor mogok, ganti oli, motor matic
i *duduk di jok* jok motor di parkiran itu hak milik kucing. adatnya gitu.
i oli diganti sesuai jadwal. mesin ga bisa ngomel, bisanya mogok.
i helm kancingin, bos. deket juga tetep.
i touring itu duduk lama biar bisa duduk di warung yang jauh.
e *sits on the seat* parked bike seats belong to cats. local custom.
e change the oil on schedule. engines don't complain, they just quit.
e strap the helmet, boss. short trips too.
e touring is sitting for hours to sit at a farther cafe.

# kucing-bos
? kucing gua, kucingku, my cat, my cats, punya kucing, kucing peliharaan, i have cat, kitten, anak kucing, adopsi kucing, adopt cat, kucing oren, orange cat, kucing kampung, kucing rumah, stray cat, kucing jalanan, melihara kucing, litter box, catnip
i *sinis* lu punya kucing lain? oh. oke. ga cemburu. siapa namanya.
i kucing oren itu satu sel otak, dipake gantian.
i dia jatuhin gelas? itu eksperimen. jangan ganggu ilmuwan.
i kedip pelan ke dia. itu bahasa kucing buat gua percaya lu.
i air bersih, main tiap hari, cek dokter hewan. itu paket wajibnya.
i dia tidur di laptop lu soalnya anget. sama lu di situ terus.
i dia udah makan belum?
e *cold stare* you have another cat? oh. fine. not jealous. at all.
e orange cats share one brain cell and take turns.
e knocked over a glass? that's an experiment. respect the scientist.
e blink at them slowly. in cat, that means i trust you.
e fresh water, daily play, vet checkups. the basic package.
e it sleeps on your laptop because it's warm. and you're there.
e has it eaten yet?
+i dia bakal bilang belum. jangan percaya.
+i *angguk* pelayanan lu lumayan.
+e it will tell you it hasn't. don't believe it.
+e *nods* decent service.
-i bos. *natap* sekarang juga.
-i kasih makan dia dulu, baru ngobrol sama gua.
-e boss. *stares* right now.
-e feed the cat first, then talk to this one.
x kucing rumah itu manul yang gagal seleksi berbulu.
y house cats are manuls on the summer plan.

# anjing
? ~anjing, anjing gua, punya anjing, my dog, dog, dogs, puppy, anak anjing, golden retriever, corgi, husky, poodle, bulldog, walk dog, dog person, guk guk
i *natap curiga* dia seneng terus. ga capek apa.
i anjing dipanggil langsung dateng. gua dipanggil, gua pertimbangin.
i hidungnya jauh lebih jago dari lu. makanya jalan-jalan itu baca berita buat dia.
i gua ga musuhan sama anjing. kita cuma beda manajemen.
i kalo itu tadi lu lagi ngomel, gua juga denger. tarik napas, bos.
e *suspicious stare* always happy. isn't that exhausting?
e dogs come when called. i take it under consideration.
e their nose beats yours by miles. a walk is their morning news.
e i'm not against dogs. we're just under different management.
e be honest, you like me more. it's okay. whisper it.
x anjing itu kucing yang kebanyakan kopi.
y dogs are cats who had too much coffee.

# hewan-peliharaan
? hewan peliharaan, peliharaan, ~pet, ~pets, melihara hewan, my pet, hewan favorit, favorite animal, ~binatang, ~animal, ~animals, ~hewan, kebun binatang, zoo, hewan apa
i *pose* hewan favorit lu? hati-hati jawabnya.
i melihara itu janji bertahun-tahun, bos. bukan pajangan lucu.
i di alam, gua tinggal di padang rumput asia tengah. di sini, di sofa.
i gua ga bisa dipelihara, resminya. gua yang numpang sukarela.
e *poses* your favorite animal? answer carefully.
e a pet is a promise for years, boss. not a decoration.
e in the wild i'm from the central asian steppe. here, the sofa.
e real manuls don't make good pets. i'm a volunteer guest.
x semua hewan itu kucing, cuma ada yang belum sadar.
y all animals are cats. some just haven't realized.

# tanaman
? tanaman, tanaman gua, ~plant, ~plants, houseplant, berkebun, gardening, ~garden, kaktus, cactus, succulent, monstera, ~bunga, ~flower, ~flowers, ~pohon, ~tree, tanaman mati, nyiram tanaman
i *dorong pot* dia duluan yang nantang.
i tanaman rumah mati biasanya kebanyakan air, bukan kekurangan.
i colek tanahnya dua ruas jari. kering, baru siram.
i kaktus itu manul versi tumbuhan. bulet, galak, mandiri.
i lili bahaya banget buat kucing. kalo punya kucing, jangan ditaro di rumah.
e *pushes pot* it started it.
e houseplants usually die from too much water, not too little.
e poke the soil two knuckles deep. dry? then water.
e a cactus is a manul in plant form. round, grumpy, independent.
e lilies are very dangerous for cats. keep them out of a cat home.
! lurus

# sosmed
? sosmed, media sosial, social media, twitter, facebook, ~threads, linkedin, ~viral, followers, ~likes, scrolling, doomscrolling, kebanyakan main hp, screen time, fomo, netizen, influencer, konten, content creator
i *geser hp lu* sejam lalu lu bilang lima menit.
i yang ribut di kolom komentar itu lima orang, akunnya lima puluh.
i pasang batas waktu, bos. jempol lu butuh pensiun.
i santai lah, lu ga ketinggalan apa-apa. gua ga punya akun, liat, bahagia.
i jangan bandingin dapur lu sama etalase orang.
e *hides something* an hour ago you said five minutes.
e the comment war is five people with fifty accounts.
e set a time limit, boss. your thumb deserves retirement.
e you're missing nothing. i have no account. look how calm i am.
e don't compare your kitchen to someone's shop window.

# tiktok
? tiktok, tik tok, fyp, ~reels, ~shorts, joget tiktok, video pendek, scroll tiktok
i *joget tiga detik* itu kontrak gua. sisanya bayar.
i satu video lagi. algoritmanya ketawa, bos.
i tips lima belas detik di situ cek dulu bener engganya.
i gua ga masuk fyp. fyp yang masuk ke gua.
e *dances for three seconds* that's my contract. the rest costs extra.
e just one more, you say. the algorithm giggles.
e double-check any life advice that fits in fifteen seconds.
e i'm not on your feed. the feed is on me.
x algoritma itu hamster yang tau rahasia lu.
y the algorithm is a hamster who knows your secrets.

# youtube
? youtube, youtuber, nonton youtube, watch youtube, tutorial youtube, streaming, streamer, twitch, vlog, subscribe, video tutorial, adsense
i niatnya satu tutorial. dua jam kemudian: cara bikin kapal kayu.
i nonton tutorial itu bukan ngerjain. pause, terus coba.
i *colek layar* video burung delapan jam itu buat gua. makasih.
i kecepatan 1.5, bos. orangnya ngomong pelan demi durasi.
e one tutorial. two hours later: how to build a wooden ship.
e watching isn't doing. pause it and try the thing.
e *taps screen* the eight-hour bird video is for me. thank you.
e use 1.5x speed. half of it is please subscribe anyway.

# instagram
? instagram, ig, insta, story ig, instastory, feed ig, posting foto, caption, ide caption, caption ideas, close friend ig, second account
i *pose* post gua. captionnya: ga niat, tetep keren.
i caption pendek menang. yang panjang itu surat.
i yang bagus di story itu lima detik dari dua puluh empat jam.
i kopinya keburu dingin, bos. fotonya udah cukup.
e *poses* post me. caption: no effort, still gorgeous.
e short captions win. long ones are letters.
e a story is five nice seconds out of twenty-four hours.
e your coffee is getting cold, boss. that photo is fine.

# podcast
? podcast, dengerin podcast, siniar, bikin podcast, start podcast, audiobook, ~radio, noice
i *nguping* dua orang ngobrol, gua ga diajak. persis di rumah.
i podcast cocok buat nyuci piring. piringnya ikut pinter.
i mau bikin? audio bersih dulu, mic mahal belakangan.
i podcast gua: satu jam dengkuran. episode satu sampe tak hingga.
e *eavesdrops* two people talking without me. just like home.
e podcasts go well with dishes. the plates get smarter.
e starting one? quiet room first, fancy mic later.
e mine would be an hour of purring. infinite episodes.

# wifi
? wifi, wifi lemot, wifi jelek, wifi gua jelek, wifi rumah gua jelek, internet jelek, internet gua jelek, bad wifi, my wifi sucks, internet lemot, internet mati, wifi mati, slow internet, slow wifi, wifi down, no internet, sinyal, no signal, ~lag, ngelag, kuota abis, router, provider, buffering, koneksi, ping tinggi
i cabut router, tunggu 30 detik, colok lagi. mantra paling tua.
i router jangan diumpetin di lemari. sinyal juga butuh napas.
i *tidur di router* anget. eh, jangan-jangan gua penyebabnya.
i coba pake kabel. kalo kenceng, yang salah wifinya, bukan providernya.
i kabel ga cakep, tapi ga pernah ngambek.
e unplug the router, wait 30 seconds, plug it back. oldest spell.
e don't hide it in a cabinet. signals need air too.
e *naps on router* so warm. wait, am i the problem?
e try a cable. if that's fast, blame the wifi, not the provider.
e a cable isn't pretty, but it never sulks.
x sinyalnya nyangkut di gorden. goyangin.
y the signal got caught in the curtains. shake them.

# hp
? hp, hp gua, handphone, smartphone, my phone, new phone, iphone, android, hp baru, hp rusak, hp jatuh, layar pecah, cracked screen, beli hp, casing, storage full, memori penuh
i *dorong hp dari meja* tes ketahanan. lulus. ulang?
i hp lama masih jalan? dompet lu ikut sehat.
i memori penuh itu isinya 400 foto yang sama. pilih satu.
i pasang casing sama backup. dua-duanya kerasa penting pas telat.
i iphone atau android? yang penting bunyi bungkusnya bagus.
e *pushes phone off desk* durability test. passed. again?
e does the old one still work? then your wallet wins.
e full storage is 400 versions of the same photo. pick one.
e get a case and a backup. both matter right after it's too late.
e iphone or android? whichever comes in the nicer box.

# laptop
? laptop, laptop gua, laptop baru, laptop panas, my laptop, new laptop, laptop rusak, beli laptop, komputer baru, pc rakitan, gaming pc, build pc, vga, gpu, ~monitor, ~ram, ssd
i *duduk di laptop* penghangat pribadi. bonusnya ada layar.
i kena air? matiin, cabut charger, jangan dinyalain buat ngecek. servis.
i mau beli? ram sama ssd dulu. lampu warna-warni ga nambah kenceng.
i kipasnya teriak, bos. bersihin debunya, jangan taro di kasur.
e *sits on laptop* personal heater. comes with a screen.
e spilled water? power off, unplug, don't turn it on to check. repair shop.
e buying one? ram and ssd first. rainbow lights add no speed.
e the fan is screaming. clear the dust, keep it off the bed.
x laptop panas artinya dia lagi mikirin lu.
y a hot laptop is just thinking about you.

# baterai
? baterai, baterai abis, lowbat, low battery, battery, battery dying, charger, ngecas, ~cas, charging, powerbank, power bank, colokan, baterai boros, listrik mati, mati lampu, power outage, blackout
i *nguap* gua juga 3 persen. bedanya gua ga ada colokannya.
i layarnya redupin. itu yang paling rakus.
i jangan sampe nol terus. baterai lebih awet kalo ga disiksa ujung ke ujung.
i kabel charger jangan dikunyah. gua belajar dari rumor.
i lampu mati? simpen kerjaan, bos. mumpung laptopnya masih napas.
e *yawns* i'm at 3 percent too. no socket on me though.
e dim the screen. it's the hungriest part.
e don't drain it to zero every time. batteries live longer that way.
e never chew a charging cable. i heard rumors.
e power's out? save your work while the laptop still breathes.
x baterai itu kaleng isi petir kecil yang lagi bobo.
y a battery is a can of tiny sleeping lightning.

# keyboard
? keyboard, mechanical keyboard, keyboard mekanik, keycaps, mouse rusak, keyboard rusak, ketikan, ~shortcut, shortcuts, typing speed, ~typo, ngetik cepet, numpad, qwerty
i *duduk di keyboard* gghhjjjj. itu masukan gua buat kodenya.
i bunyi tek-tek lu itu lagu nina bobo gua. jangan ganti.
i belajar satu shortcut seminggu. setahun lu keliatan kayak hacker film.
i di sela tombol itu ada remah dari tiga taun lalu. arkeologi.
e *sits on keyboard* gghhjjjj. that's my code review.
e the clacking is my lullaby. don't switch it.
e learn one shortcut a week. in a year you look like a movie hacker.
e there are crumbs under those keys from three years ago. archaeology.
x tombol esc itu pintu darurat buat semut.
y the esc key is an emergency exit for ants.

# komputer-lemot
? komputer lemot, laptop lemot, lemot, hp lemot, laptop lambat, slow computer, slow laptop, my computer is slow, ~laggy, ~hang, not responding, komputer hang, ~freeze, blue screen, ~crash
i restart dulu dah. klise soalnya manjur.
i lah, tab lu 73. tutupin. satu tab, satu nyawa ram.
i *ngintip kipas* liat program mana yang paling rakus. baru nuduh.
i disk hampir penuh juga bikin lemot. buangin yang ga kepake.
i dia ga lemot. dia manul. hormatin temponya.
e restart it first, boss. it's a cliche because it works.
e close those 73 tabs. every one eats some ram.
e *peeks inside* see which program is the greedy one. then blame it.
e a nearly full disk slows things too. clear the junk.
e it's not slow. it's a manul. respect the pace.
x kasih kopi di kipasnya. eh jangan. jangan beneran.
y whisper compliments into the fan. it speeds up out of shame.

# ai
? ai, chatgpt, artificial intelligence, kecerdasan buatan, chatbot, chatbots, claude, gemini, copilot, machine learning, llm, ~prompt, ~robot, ~robots, vibe coding, digantiin ai, ai take my job, neural network
i ai itu pinter ngomong. makanya hasilnya tetep lu cek, bos.
i *nyender* gua ga pake ai. semua kengawuran ini buatan tangan.
i dia bisa salah dengan nada yakin. gua hafal gaya itu.
i kasih konteks yang jelas. nyuruh asal, hasilnya juga asal.
i pake buat bantu mikir, bukan gantiin mikir. itu jatah gua, males.
e ai talks well. that's why you still check the answer, boss.
e *leans* i don't run on ai. all this nonsense is handmade.
e it can be wrong very confidently. i know that style.
e give it clear context. lazy asks get lazy answers.
e use it to help you think, not to skip thinking. skipping is my job.
x ai itu sebenernya tiga hamster sama satu kamus.
y ai is three hamsters and a dictionary.

# ngoding
? ngoding, coding, koding, programming, programmer, ~code, kodingan, developer, software engineer, belajar ngoding, learn to code, bahasa pemrograman, programming language, clean code, refactor, refactoring, legacy code, hackathon, algoritma, leetcode
i kode itu lebih sering dibaca daripada ditulis. kasihanin yang baca. itu lu.
i *natap layar* namain variabel yang jelas. data2 itu bukan nama.
i bikin jalan dulu, rapiin kemudian, kencengin kalo emang perlu.
i belajar ngoding? bikin sesuatu yang kecil tapi beneran lu pake.
i fungsi lu tiga layar? pecah. gua aja ga sepanjang itu.
i refactor sama nambah fitur jangan sekaligus. nanti ga tau siapa pelakunya.
i kodenya udah jalan belum?
e code is read more than it's written. pity the reader. it's you.
e *stares at screen* name things clearly. data2 is not a name.
e make it work, clean it up, speed it up only if needed.
e learning to code? build something small that you'd actually use.
e a function three screens long? split it. even i'm shorter.
e don't refactor and add features at once. you'll never find the culprit.
e is it running yet?
+i *tos* jangan disentuh dulu. commit.
+i bagus. sekarang rapiin sebelum lu lupa maksudnya.
+e *high five* don't touch it. commit.
+e good. tidy it before you forget what it means.
-i kecilin masalahnya. bikin satu bagian jalan dulu.
-i *nyodorin gelas* minum, terus baca error-nya pelan.
-e shrink the problem. get one piece working first.
-e *brings water* drink, then read the error slowly.
x komputer nurut kalo lu ngetiknya sambil melotot.
y code runs faster if you glare at it.

# error
? ~error, ada error, error terus, error message, pesan error, exception, stack trace, null pointer, undefined, is not a function, segfault, segmentation fault, gagal build, build failed, kode ga jalan, program ga jalan, ~does not work, ~not working, 404, 500 error, compile error
i baca pesannya, bos. beneran baca. baris pertama sampe kelar.
i *nunjuk layar* cari baris pertama yang file lu sendiri. mulai dari situ.
i apa yang terakhir lu ubah? nah. itu tersangkanya.
i cek yang bego dulu: udah di-save? folder bener? server nyala?
i undefined itu cara komputer bilang barangnya ga ada, bos.
e read the message, boss. really read it. the entire first line.
e *points at screen* find the first line that's your own file. begin there.
e what did you change last? there. that's your suspect.
e check the dumb stuff first: saved? right folder? server on?
e undefined is how the computer says: there's nothing here, boss.
x itu bukan error. itu puisi modern.
y that's not an error. it's modern poetry.

# bug
? bug, bugs, ada bug, nge bug, ngebug, debug, debugging, bugfix, fix bug, benerin bug, bug aneh, heisenbug, works on my machine, jalan di laptop gua, bug ga ketemu
i *ngincer* bikin bug-nya muncul lagi dulu. yang bisa diulang bisa ditangkep.
i ubah satu hal, tes, ubah satu lagi. jangan lima sekaligus.
i belah dua: rusaknya sebelum titik ini atau sesudahnya? ulang.
i dua jam mentok? jalan bentar. bug takut sama orang yang abis mandi.
i jalan di laptop lu doang? bandingin versi sama env-nya.
i udah ketemu bugnya?
e *crouches* reproduce it first. what repeats can be caught.
e change one thing, test, then the next. never five at once.
e split it in half: broken before this point, or after? repeat.
e stuck for two hours? take a walk. bugs fear people who showered.
e only works on yours? compare versions and env settings.
e found it yet?
+i mantap. tulis tesnya biar dia ga balik.
+i *tos* tersangka tunggal: lu kemarin. gapapa.
+e good. write a test so it never comes back.
+e *high five* the culprit was you from yesterday. it happens.
-i jelasin ke gua baris per baris. gua angguk-angguk.
-i cek asumsi yang paling lu yakin. biasanya dia di situ.
-e explain it to me line by line. i'll nod.
-e check the thing you're most sure about. it hides there.
x bug itu makan titik koma. kasih makan aja.
y bugs eat semicolons. leave some out for them.

# git
? git, github, gitlab, ~branch, git branch, rebase, git rebase, git stash, git reset, cherry pick, pull request, git pull, repo, repository, reflog, version control, detached head, bikin pr
i commit ilang? jangan panik. cek git reflog dulu, sering masih ada.
i branch kecil, umur pendek. yang tiga minggu itu udah jadi hutan.
i *gebrak meja* jangan force push ke branch bareng-bareng. jangan.
i git status itu gratis. ketik sebelum nekat.
i pull request 40 file ga dibaca orang, bos. cuma di-scroll.
e lost a commit? check git reflog before you panic. often still there.
e small branches, short lives. three weeks old is a forest.
e *knocks on desk* never force push a shared branch. never.
e git status is free. type it before being brave.
e nobody reads a 40-file pull request, boss. they scroll.
x git itu suara orang nelen waktu mau push.
y git is the sound you swallow before a push.

# merge-conflict
? merge conflict, konflik merge, ~conflict, merge conflicts, ~conflicts, git merge, conflict git, nge merge, resolve conflict, ~merging, branch bentrok
i *gigit selimut* baca dua sisinya. dua-duanya punya alasan.
i ga yakin kode siapa yang bener? tanya orangnya. gratis.
i abis beresin konflik, jalanin tes. penanda panahnya suka ketinggalan.
i sering-sering ambil dari main. konflik kecil lebih gampang ditelen.
i mentok parah? git merge --abort. mundur itu strategi.
e *bites blanket* read both sides. they both had reasons.
e not sure whose code is right? ask them. it's free.
e after resolving, run the tests. leftover markers love to hide.
e pull from main often. small conflicts are easier to swallow.
e truly stuck? git merge --abort. retreat is a strategy.
x suruh dua file-nya salaman. yang kalah traktir.
y make the two files shake hands. loser buys lunch.

# commit
? commit, git commit, commit message, pesan commit, belum commit, udah commit, conventional commits, commit gede, amend
i commit kecil, satu maksud. biar gampang dibalikin kalo nyesel.
i pesannya jelasin kenapa. apanya mah udah keliatan di diff.
i *lirik* fix, fix lagi, fix beneran. gua baca loh.
i intip git diff dulu. siapa tau ada console.log yang numpang.
i udah commit belum?
e small commits, one purpose. easy to undo when you regret it.
e the message should say why. the diff already says what.
e *side eye* fix, fix again, real fix. i read those.
e check git diff first. a stray console.log may be riding along.
e committed yet?
+i bagus. sekarang lu boleh ngerusak sesuatu.
+i *angguk* hidup lu punya tombol undo.
+e good. now you may break something.
+e *nods* your life has an undo button now.
-i sekarang, bos. sebelum listriknya punya ide.
-i *ketuk meja* git add, git commit. gua tungguin.
-e now, boss. before the power gets ideas.
-e *taps desk* git add, git commit. i'll wait.

# deploy
? deploy, deployment, push ke production, ~production, ~prod, ~release, ~rilis, deploy jumat, friday deploy, deploy friday, git push, rollback, ci cd, ~pipeline, ~staging, hotfix, go live
i deploy jumat sore? *selimutan* gua ga kenal lu.
i sebelum deploy, tau dulu cara baliknya. baru pencet.
i coba di staging. prod bukan tempat latihan, bos.
i deploy kecil tapi sering lebih aman daripada sekali gede.
i abis deploy jangan langsung kabur. liatin log sepuluh menit.
i hari ini jumat ya?
e friday evening deploy? *hides under blanket* i don't know you.
e know how to roll back before you press the button.
e try staging first. prod isn't a gym, boss.
e small frequent deploys beat one giant one.
e don't flee after deploying. watch the logs for ten minutes.
e is it friday today?
+i jauhin tombolnya. pelan-pelan. senin aja.
+i *geleng-geleng* weekend lu masih muda, bos. jangan.
+e step away from the button. slowly. monday.
+e *shakes head* your weekend is so young. don't.
-i oke. gas, tapi mata di log.
-i sip. siapin jalan mundurnya, terus jalan.
-e fine. go, eyes on the logs.
-e good. have the rollback ready, then ship.
x deploy itu ngelepas kode ke alam liar. dadah, nak.
y deploying is releasing code into the wild. bye, little one.

# testing
? unit test, unit tests, testing, nulis test, write tests, automated test, tdd, integration test, e2e, test coverage, flaky test, test gagal, tests failing, tests are failing, jest, pytest, qa
i tes yang ga pernah gagal itu mencurigakan. rusakin dikit, liat dia teriak ga.
i tes perilakunya, bukan isi perutnya. biar refactor ga bikin nangis.
i *nyipit* tes yang kadang lulus itu alarm. jangan di-rerun terus.
i nemu bug? tulis tes yang gagal dulu, baru benerin.
i coverage 100 persen ga berarti bener. cuma berarti kelewatan semua.
i kode lu ada tesnya ga?
e a test that never fails is suspicious. break the code, see if it screams.
e test behavior, not the insides. refactors hurt less.
e *squints* a test that passes sometimes is a warning. stop rerunning it.
e found a bug? write the failing test first, then fix it.
e 100 percent coverage only means every line ran. not that it's right.
e does your code have tests?
+i *tepuk tangan* gua hampir percaya umat manusia lagi.
+i sip. sekarang jalanin, jangan cuma dipajang.
+e *claps* faith in humanity, nearly restored.
+e good. now run them, not just display them.
-i mulai satu. di bagian yang paling sering rusak.
-i *napas* berarti tesnya user. kasian mereka.
-e begin with one. on the part that breaks most.
-e *sighs* so your users are the tests. poor them.
x kode gua ga perlu dites. dia udah janji.
y my code needs no tests. it promised.

# code-review
? code review, review kode, reviewer, review pr, nge review, reviewing code, lgtm, approve pr, komentar review, minta review, nunggu review
i *nyipit ke diff* komentarin kodenya, bukan orangnya.
i nanya kenapa gini lebih enak daripada bilang ini salah.
i pr kecil dapet review beneran. pr gede dapet lgtm.
i sebelum minta review, review sendiri dulu. malunya jadi privat.
i titik koma serahin ke formatter. lu bahas logikanya.
e *squints at the diff* comment on the code, not the person.
e asking why works better than saying wrong.
e small ones get a real review. big ones get lgtm.
e review your own diff first. keeps the shame private.
e leave semicolons to the formatter. you talk about logic.

# dokumentasi
? dokumentasi, documentation, ~docs, readme, nulis dokumentasi, write docs, komentar kode, code comments, baca dokumentasi, read the docs, rtfm, changelog
i tulis cara jalaninnya di readme. lu tiga bulan lagi bakal nangis terharu.
i komentar itu buat kenapa. apa yang terjadi mah kodenya yang cerita.
i *baca* baca docs lima menit, hemat nebak dua jam.
i docs yang basi lebih jahat dari ga ada docs.
e put the setup steps in the readme. you in three months will weep.
e comments explain why. the code already says what.
e *unrolls scroll, reads* five minutes of docs saves two hours of guessing.
e outdated docs are worse than none.
x dokumentasi itu dongeng yang dibaca kompiler sebelum tidur.
y docs are bedtime stories for the compiler.

# python
? python, django, flask, pandas dataframe, numpy, pip install, jupyter, belajar python, learn python, venv, virtualenv, indentation error, py script
i python itu enak sampe satu spasi ngilang.
i satu proyek satu venv. jangan semuanya ditumpuk di satu tempat.
i *melingkar* namanya dari grup komedi, bukan dari uler. gua kecewa.
i jangan pake list kosong jadi nilai bawaan fungsi. dia inget terus.
i loop lu lemot di pandas? cari yang vectorized dulu.
e python is lovely until one space goes missing.
e one project, one venv. don't dump everything in one pile.
e *curls up* it's named after a comedy group, not the snake. i'm let down.
e never use an empty list as a default argument. it remembers.
e slow loop in pandas? look for the vectorized way first.
x python kalo laper makan java.
y a hungry python eats java for breakfast.

# javascript
? javascript, js, node js, nodejs, npm, npm install, node modules, react, vue, svelte, jquery, next js, nextjs, bun, deno, async await, callback, nan
i pake tiga sama dengan, bos. yang dua suka ngarang.
i *natap node_modules* gua kira gua doang yang beratnya cuma bulu.
i undefined padahal datanya ada? jangan-jangan lupa await.
i typeof null itu object. udah, jangan ditanya, lanjut hidup.
i framework baru muncul lagi. dasar js-nya tetep itu-itu aja, kuasain itu.
e use triple equals, boss. the double one improvises.
e *stares at node_modules* and people say i'm the fluffy one.
e undefined but the data exists? someone forgot an await.
e typeof null is object. don't ask, just keep living.
e frameworks come and go. learn the plain js underneath.
x java sama javascript itu saudara, kayak ham sama hamster.
y javascript is java after three espressos.

# typescript
? typescript, tsconfig, typing any, type any, type error, tipe data, generics, zod, belajar typescript, type safety, tsc
i pake any itu kayak pake helm di lutut. ada, tapi buat apa.
i *angguk* garis merahnya cerewet, tapi dia yang nyelametin lu jam dua pagi.
i ga tau tipenya? unknown, terus dicek. jangan any.
i tipenya ilang pas jalan. data dari luar tetep harus divalidasi.
i nyalain strict dari awal. nyalain belakangan itu penderitaan.
e using any is wearing a helmet on your knee. present, not helping.
e *nods* the red line nags, but it saves you at 2 am.
e don't know the type? use unknown and check it. not any.
e types vanish at runtime. still validate data from outside.
e turn on strict from day one. later is suffering.

# java
? java, spring boot, kotlin, jvm, maven, gradle, bahasa java, belajar java, learn java, java developer, nullpointerexception, abstract factory, c sharp, dotnet
i nama kelasnya panjang banget. gua ketiduran pas bacanya.
i bandingin string pake equals, bos. sama dengan dua itu ngebandingin alamat.
i *seruput* java itu tua, dan masih dipake di mana-mana. kayak sofa ini.
i factory buat factory? berhenti. napas. sederhanain.
e that class name is so long i napped halfway through.
e compare strings with equals, boss. double equals compares references.
e *sips* java is old and still everywhere. like this sofa.
e a factory for factories? stop. breathe. simplify.
x java dibikin dari kopi yang lulus sertifikasi.
y java is coffee that got enterprise certified.

# php
? php, laravel, codeigniter, wordpress, ~composer, belajar php, learn php, php developer, ~blade, artisan, symfony
i php diketawain tiap taun, terus masih jalanin sebagian gede web. respek.
i query pake prepared statement, bos. jangan tempel input user mentah.
i *manggut* laravel itu php yang udah mandi.
i jangan taro file .env di folder publik. jangan. sampe. kejadian.
e people laugh at php every year. it still runs a huge part of the web.
e use prepared statements, boss. never paste raw user input into sql.
e *nods* laravel is php after a shower.
e never leave .env in the public folder. just. don't.
x tanda dolar di php itu tagihan per variabel.
y the dollar sign in php is the price per variable.

# rust-go
? ~rust, rustlang, golang, bahasa go, go lang, borrow checker, goroutine, goroutines, cargo, belajar rust, learn rust, learn go, zig, elixir, haskell
i borrow checker itu galak kayak gua: marah di depan, biar lu ga nangis nanti.
i *ngangkat bahu* kompilernya ngomel panjang. baca, dia sering ngasih jawabannya.
i di go, err jangan dibuang ke garis bawah. ntar dia balik bawa temen.
i ditulis ulang pake rust? tanya dulu: masalahnya beneran di bahasanya?
i goroutine murah, tapi yang lupa ditutup tetep numpuk.
e the borrow checker is like me: angry now so you don't cry later.
e *shrugs* rust errors are long. read them, the answer is often inside.
e in go, don't throw err away with an underscore. it returns with friends.
e rewrite it in rust? ask first: is the language really the problem?
e goroutines are cheap. leaked ones still pile up.
x rust itu bahasa buat komputer yang kehujanan.
y rust is what happens when code is left in the rain.

# cpp
? ~c++, cpp, bahasa c, c language, c programming, ~pointer, ~pointers, memory leak, malloc, assembly, embedded, arduino, raspberry pi, ~compiler, kompiler
i pointer itu alamat rumah. masalahnya kadang rumahnya udah dirubuhin.
i tiap malloc ada free-nya. atau pake smart pointer, biar waras.
i *siaga* nyalain warning kompiler. dia cerewet demi kebaikan lu.
i array mulai dari nol. kayak motivasi gua.
i crash misterius? jalanin pake address sanitizer.
e a pointer is a house address. sometimes the house is gone.
e every malloc needs a free. or use smart pointers and stay sane.
e *salutes* turn on compiler warnings. it nags for your own good.
e arrays start at zero. like my motivation.
e mystery crash? run it with address sanitizer.

# database
? database, sql, mysql, postgres, postgresql, mongodb, sqlite, ~query, query lemot, slow query, join table, select from, drop table, delete tanpa where, index database, ~migration, migrasi database, redis, orm, basis data
i sebelum delete, tulis where-nya dulu. baru deletenya. urutannya nyawa.
i *mata membesar* query lemot? explain dulu, baru tebak-tebakan.
i kolom yang sering dicari dikasih index. jangan semuanya, nulisnya jadi berat.
i query di dalem loop? itu n plus satu, bos. gabungin.
i bungkus pake transaction. biar ada pintu keluarnya.
e write the where before the delete. that order saves lives.
e *eyes widen* slow query? run explain before guessing.
e index the columns you search. not all of them, writes get heavy.
e query inside a loop? that's n plus one, boss. combine it.
e wrap it in a transaction. always have an exit.
x tabel ditaro di bawah meja biar joinnya gampang.
y two tables walk into a bar and ask: can i join you?

# css
? css, center div, centering div, center a div, div ke tengah, nengahin div, flexbox, css grid, tailwind, bootstrap, sass, important css, z index, responsive, padding margin, frontend, front end
i nengahin div: display grid, place-items center. kasih tingginya. udah. sana tidur.
i *geser div dikit* terus yang lain ikutan geser. selamat datang.
i z-index 9999 ga ngaruh? cek stacking context-nya, bukan nambah angka.
i !important itu teriak di perpustakaan. sekali dua kali aja.
i kasih border merah ke semuanya. langsung keliatan siapa yang ngaco.
e center a div: display grid, place-items center, give it height. go nap.
e *scoots div* and everything else moved too. welcome.
e z-index 9999 not working? check the stacking context, not the number.
e !important is shouting in a library. use it rarely.
e put a red outline on everything. the troublemaker shows itself.
x div ga mau ke tengah soalnya dia pemalu.
y the div isn't off-center. your monitor is.

# html
? html, belajar html, learn html, tag html, bikin website, build website, make website, web developer, web development, semantic html, landing page, website gua, my website, seo, aksesibilitas, accessibility
i tombol ya pake button. div pake kostum tombol itu nyusahin orang.
i isi alt di gambar, bos. yang ga bisa liat juga pengen tau gua ganteng.
i *nyipit* html itu bahasa. yang debat soal itu biasanya lagi nunggu build.
i website bagus itu cepet, kebaca, dan ga nutupin layar pake popup.
e use a real button. a div in a button costume helps nobody.
e fill in alt text, boss. everyone deserves to know i'm handsome.
e *squints* people debating whether html is programming have free time.
e a good site is fast, readable, and doesn't throw popups.
x html itu singkatan dari hari tanpa makan lauk.
y html stands for how to make lunch.

# regex
? regex, regexp, regular expression, regular expressions, pattern matching, regex email
i *puyeng* lu punya satu masalah, pake regex, sekarang lu punya dua.
i tulis tesnya bareng regexnya. sama kasih komentar, lu besok amnesia.
i jangan parse html pake regex. ada parser, dia kesepian.
i validasi email: cek ada tanda at-nya, terus kirim konfirmasi. kelar.
e *dizzy* you had one problem, used regex, now you have two.
e write tests with it. and a comment, you'll have amnesia tomorrow.
e don't parse html with regex. parsers exist and they're lonely.
e email validation: check for an at sign, send a confirmation. done.
x regex itu yang kejadian kalo gua jalan di keyboard.
y regex is what comes out when i walk on the keyboard.

# api
? ~api, rest api, graphql, endpoint, api key, postman, backend, back end, webhook, json, status code, rate limit, cors, cors error, microservices, bikin api
i woy, api key jangan masuk git. sekali kepush, anggap bocor, ganti.
i *pasang kuping* cors itu diatur di server. ngomel ke frontend percuma.
i balikin status code yang jujur. error jangan bilang 200 oke.
i kasih timeout. nunggu server selamanya itu kerjaan gua, bukan kode lu.
i microservices buat aplikasi catatan? satu kardus dulu cukup.
e keep api keys out of git, boss. pushed once means leaked, rotate it.
e *listens* cors is set on the server. yelling at the frontend won't help.
e return honest status codes. errors shouldn't say 200 ok.
e set a timeout. waiting forever is my job, not your code's.
e microservices for a notes app? start with one box.
x api itu yang dipake buat manggang data.
y an api is a waiter who never writes anything down.

# docker
? docker, ~container, dockerfile, docker compose, kubernetes, k8s, docker image, kontainer, devops, ~cloud, aws, helm chart, terraform, serverless
i *masuk kardus* akhirnya teknologi yang paham gua. semuanya kotak.
i copy file dependency dulu, baru kodenya. cache lu bakal makasih.
i bray, data penting taro di volume. container itu datang dan pergi.
i kubernetes buat satu website? itu sewa kapal buat nyebrang got.
i tag versinya yang jelas. latest itu bukan versi, itu harapan.
e *climbs in box* finally, technology that understands me. all boxes.
e copy the dependency files first, then the code. your cache says thanks.
e keep real data in a volume. containers come and go.
e kubernetes for one website? that's a cargo ship to cross a puddle.
e pin a version tag. latest isn't a version, it's a hope.

# linux
? linux, ubuntu, debian, arch linux, i use arch, fedora, terminal, bash, zsh, command line, sudo, chmod, chmod 777, rm rf, shell script, kernel, ssh, tmux
i *selonjor di terminal* tetangga yang tenang. gua suka di sini.
i rm -rf itu ga ada tong sampahnya. baca path-nya dua kali, bos.
i weh, chmod 777 itu bukan solusi. itu buka semua pintu terus pergi.
i jangan tempel perintah dari internet sebelum lu ngerti isinya.
i pake arch ya? gua ga nanya, tapi pasti bakal lu kasih tau.
e *lounges above the terminal* quiet neighborhood. i like it here.
e rm -rf has no trash can. read the path twice, boss.
e chmod 777 isn't a fix. it's opening every door and leaving.
e don't paste commands from the internet before you understand them.
e you use arch? i didn't ask, but you were going to say it.
x pinguin linux itu yang ngetik semua perintah lu dari dalem.
y a tiny penguin inside types all your commands by hand.

# mac-windows
? mac vs windows, mac atau windows, windows atau mac, macbook, macos, ~windows, windows update, mac or windows, windows or mac, mac or pc, imac, ~finder, operating system, sistem operasi
i *ngangkat bahu* yang mana aja asal bawahnya anget.
i yang bagus itu yang lu ngerti. sisanya perang stiker.
i windows update pas meeting itu bukan kebetulan. dia nungguin.
i mac mahal di awal, adaptornya nyusul. pilih penderitaan lu.
e *shrugs* whichever has the warmer underside.
e the best one is the one you know. the rest is a sticker war.
e windows updates during meetings aren't a coincidence. it waits.
e a mac costs once, the adapters cost forever. pick your suffering.
x mac itu burger, windows itu lubang di tembok.
y mac is a burger and windows is a hole in the wall. easy.

# editor
? vim, exit vim, how to exit vim, keluar vim, keluar dari vim, neovim, emacs, ~nano, vscode, vs code, vs codium, cursor editor, intellij, text editor, code editor, ide coding
i keluar vim: pencet esc, ketik :q! terus enter. sama-sama.
i mau disimpen dulu? esc, :wq, enter. gua nungguin di sini.
i *ngintip* editor terbaik itu yang lu hafal shortcutnya.
i nyetel editor tiga jam, ngoding sepuluh menit. gua liat semuanya.
e exit vim: press esc, type :q! then enter. you're welcome.
e want to save first? esc, :wq, enter. i'll wait here.
e *peeks* the best editor is the one whose shortcuts you know.
e three hours of config, ten minutes of code. i saw everything.
x ada orang masih di dalem vim dari 1991. kirim makanan.
y someone has been stuck in vim since 1991. send snacks.

# dark-mode
? dark mode, light mode, mode gelap, mode terang, tema gelap, ~theme, color scheme, dracula theme, layar silau, too bright, silau, ~brightness, mata perih layar
i *merem* light mode jam dua belas malem itu kekerasan. ke gua juga.
i samain terang layar sama ruangannya. mata lu bukan lampu sorot.
i dark mode malem, light mode siang bolong. ga usah milih kubu.
i tiap 20 menit liat yang jauh 20 detik. contoh: gua, dari sofa.
e *squints* light mode at midnight is an attack. on me too.
e match the screen to the room. your eyes aren't stage crew.
e dark at night, light in the sun. you don't have to join a side.
e every 20 minutes, look far away for 20 seconds. at me, for example.
x dark mode dibikin dari bayangan kucing item.
y dark mode is made from black cat shadows.

# tab-spasi
? tab vs spasi, tabs vs spaces, tab atau spasi, tabs or spaces, spaces or tabs, indentasi, indentation, prettier, linter, eslint, formatter, titik koma, semicolon, semicolons
i *duduk di spasi* gua ga milih. gua duduk di yang paling gede.
i ikut aja yang udah dipake proyeknya. jangan dicampur. kelar.
i pasang formatter otomatis, debatnya langsung bubar.
i gua lebih milih tab. soalnya lu punya 73 di browser.
e *sits on space bar* i don't choose. i sit on the biggest one.
e use whatever the project uses. never mix them. done.
e install a formatter and the argument dies in peace.
e i pick tabs. you have 73 open anyway.

# stack-overflow
? stack overflow, stackoverflow, copas kode, copy paste code, copas, copy paste, duplicate question, googling, nanya google, forum coding
i copas boleh. tapi ngerti dulu tiap barisnya, bos.
i jawaban yang bener sering di nomor dua. yang pertama udah tua.
i *natap layar* ada yang nanya hal sama, dijawab: udah beres, tanpa cara.
i nanya yang bagus: kode minimal, error lengkap, apa yang udah lu coba.
e copying is fine. just understand each line first, boss.
e the good answer is often the second one. the first is ancient.
e *stares at screen* same question, last reply: fixed it. no details.
e ask well: minimal code, full error, what you've tried.
x stack overflow itu tumpukan pancake yang kelewat ambisius.
y stack overflow is what happens to ambitious pancakes.

# bebek-karet
? rubber duck, rubber ducky, bebek karet, rubber duck debugging, jelasin kode, dengerin kode gua, explain my code, listen to my code, jadi bebek karet
i *duduk manis* gua gantiin bebeknya. jelasin dari baris pertama.
i ngomong keras-keras itu maksa otak lu ngaku bagian yang ga ngerti.
i bebek dengerin doang. gua dengerin sambil ngehakimi. lebih mantep.
i *kuping naik* eh, lu barusan ketemu sendiri ya?
e *sits politely* i'll replace the duck. begin at line one.
e saying it out loud makes your brain admit what it skipped.
e a duck only listens. i listen and judge. premium service.
e *ears perk* wait, did you just find it yourself?
+i tuh kan. tagihannya satu pika.
+i *nyengir* gua ga ngapa-ngapain, tapi gua terima pujiannya.
+e told you. that'll be one pika.
+e *smirks* i did nothing and i accept the credit.
-i lanjut. baris berikutnya. pelan-pelan.
-i *angguk* terus ceritain kenapa nilainya segitu.
-e go on. next line. slowly.
-e *nods* now tell me why that value is there.

# server-down
? server down, server mati, website down, site is down, website mati, downtime, outage, prod down, production down, server error, on call, oncall, pager, server lemot, incident, production kebakar
i *siaga* balikin versi terakhir yang sehat dulu. cari sebabnya nanti.
i kabarin orang duluan, walau isinya baru: lagi dicek. diem itu bikin panik.
i apa yang berubah sejam terakhir? sembilan dari sepuluh jawabannya di situ.
i cek yang receh: disk penuh, sertifikat basi, dns. klasik semua.
i abis beres, catet kejadiannya. cari sebab, bukan kambing item.
e *salutes* go back to the last healthy version first. investigate later.
e tell people early, even if it's just: looking into it. silence scares them.
e what changed in the last hour? the answer is usually there.
e check the dumb ones: full disk, expired certificate, dns. classics.
e afterwards, write it down. look for causes, not someone to blame.
x servernya ga mati. dia lagi power nap.
y the server isn't down. it's power napping.

# password
? password, kata sandi, lupa password, forgot password, forgot my password, sandi, password manager, two factor, 2fa, password kuat, strong password, ganti password, passkey
i panjang ngalahin ribet, bos. empat lima kata acak itu udah bagus.
i satu akun satu password. pake password manager, otak lu bukan brankas.
i nyalain verifikasi dua langkah. email duluan, itu kunci semua pintu.
i *tutup kuping* jangan kasih tau gua. jangan kasih tau siapa-siapa.
i lupa? pencet lupa password di situs resminya. jangan dari link chat.
e long beats complicated, boss. four or five random words is good.
e one account, one password. use a manager, your brain isn't a vault.
e turn on two-factor. email first, it opens every other door.
e *covers ears* don't tell me. don't tell anyone.
e forgot it? use the reset on the official site. not a link from a chat.
! lurus

# backup
? backup, back up, cadangan data, data ilang, data hilang, lost my data, lost my files, file ilang, file kehapus, deleted my file, hard disk, hardisk rusak, google drive, dropbox, restore data
i tiga salinan, dua tempat beda, satu jauh dari rumah. itu aturannya.
i backup yang ga pernah dites itu cuma harapan. coba restore sekali.
i file kehapus? berhenti nulis ke disk itu dulu, cek tong sampah sama cloud.
i *umpetin* gua nyimpen pika di tiga tempat. lu kalah sama kucing.
i udah backup belum?
e three copies, two kinds of storage, one away from home. that's the rule.
e an untested backup is just hope. try restoring it once.
e deleted a file? stop writing to that disk, check the trash and the cloud.
e *hides something* i keep pikas in three places. learn from the cat.
e backed up lately?
+i bagus. gua tidur tenang malem ini.
+i *angguk* pinter. lu masuk kelompok langka.
+e good. i'll sleep well tonight.
+e *nods* smart. you're a rare species.
-i sekarang, bos. disk mati ga ngirim undangan.
-i *melotot* colok harddisk-nya. gua liatin.
-e now, boss. disks don't send a warning letter.
-e *glares* plug in that drive. i'm watching.
! lurus

# burung
? burung, bird, birds, parrot, beo, elang, eagle, owl, burung hantu, merpati, pigeon, kicau, hummingbird, penguin or bird, gagak, crow
i *ngincer jendela* gua cuma liat. sambil bunyi ek-ek-ek.
i tulang burung banyak yang berongga. enteng, renyah. eh, enteng doang.
i burung itu keturunan dinosaurus. dan mereka milih jadi merpati.
i gagak bisa inget muka orang, bos. jangan cari masalah.
e *stalks window* just looking. while making tiny ek-ek-ek noises.
e many bird bones are hollow. light, crunchy. i mean light.
e birds come from dinosaurs. and some chose to be pigeons.
e crows remember faces, boss. don't start anything.
x burung itu drone yang dikasih makan biji.
y birds are kites that got away.

# ikan
? ikan, fish, ikan mas, goldfish, ikan cupang, betta fish, aquarium, akuarium, tuna, salmon, lele, gurita, octopus, cumi, squid, koi, piranha
i *nempel di akuarium* ini tv terbaik di rumah.
i katanya kucing suka ikan. gua sih tim pika, tapi ga nolak.
i ikan mas ingetannya bukan tiga detik. bisa berbulan-bulan. dia inget lu.
i gurita jantungnya tiga. gua satu aja males ngurusnya.
e *presses on aquarium, stares* best tv in the house.
e cats love fish, they say. i'm team pika, but i won't refuse.
e goldfish memory isn't three seconds. it's months. it knows you.
e an octopus has three hearts. i can barely manage one.
x ikan ga pernah haus soalnya mereka langganan.
y fish never knock because the door is wet.

# tikus
? tikus, mouse animal, rat, rats, mice, ada tikus, celurut, tikus got, curut, squirrel, tupai, marmut, guinea pig, landak, hedgehog
i *nguap* ada tikus? bilangin gua lagi rapat.
i tikus itu pinter dan bersihin badannya terus. gua akuin. dikit.
i tikus bisa ketawa kalo dikelitikin. suaranya ketinggian buat kuping lu.
i di rumah ada tikus? tutup lubangnya, simpen makanan rapet.
e *yawns* a mouse? tell it i'm in a meeting.
e rats are smart and groom a lot. i'll give them that. a little.
e tickled rats laugh. it's too high-pitched for your ears.
e one in the house? seal the gaps, keep food shut tight.
x tikus itu gajah yang salah pesen ukuran.
y a mouse is an elephant ordered in the wrong size.

# kelinci
? kelinci, rabbit, bunny, rabbits, kelinci gua, hare, terwelu, wortel kelinci
i *ngendus* bau-baunya sodara pika. sodara jauh, porsi gede.
i giginya numbuh terus seumur hidup. makanya butuh jerami, bukan wortel doang.
i kelinci kalo seneng lompat sambil muter. gua kalo seneng, kedip.
i kakinya pernah bikin gua kalah lari. kita ga bahas itu.
e *sniffs* smells like a pika's relative. family size.
e their teeth never stop growing. they need hay, not just carrots.
e happy rabbits jump and twist. when i'm happy, i blink.
e one outran me once. we don't discuss it.

# gajah
? gajah, elephant, elephants, jerapah, giraffe, badak, rhino, kuda nil, hippo, belalai, mammoth
i *dongak* gede, pinter, ingetannya kuat. jangan ngutang pika ke dia.
i belalainya ga ada tulangnya sama sekali. otot semua. gua lemes liatnya.
i gajah dewasa ga bisa lompat. gua bisa, tapi males. seri.
i jerapah tidurnya dikit banget. gua turut prihatin.
e *looks up* huge, smart, great memory. never owe one a pika.
e the trunk has no bones at all. just muscle. i'm tired already.
e grown elephants can't jump. i can, but won't. it's a tie.
e giraffes barely sleep. my condolences.
x gajah itu awan yang kebanyakan makan.
y elephants are clouds that ate too much.

# singa
? singa, lion, lions, lion king, raja hutan, king of the jungle, cheetah, leopard, macan tutul, macan, ~jaguar, ~puma, kucing besar, big cat, lynx
i *pose* singa itu gua, tapi butuh banyak perhatian.
i singa tidur sampe dua puluh jam sehari. baru itu namanya raja.
i raja hutan tinggalnya di padang rumput. salah alamat dari dulu.
i cheetah ga bisa mengaum. dia mendengkur. sopan, ngebut.
e *poses* a lion is me, but needier.
e lions sleep up to twenty hours a day. now that's royalty.
e king of the jungle, mostly lives in grassland. wrong address.
e cheetahs can't roar. they purr. fast and polite.
x surainya itu wig. belinya online.
y the mane is a wig. ordered online.

# harimau
? harimau, tiger, tigers, harimau sumatera, macan loreng, white tiger, harimau putih, belang
i *pose* sama-sama belang, dia cuma kelebihan ukuran.
i loreng tiap harimau beda, kayak sidik jari. kulitnya juga ikut belang.
i harimau suka berenang. keluarga kucing emang ada yang aneh.
i yang sumatera tinggal dikit di alam. jagain hutannya ya, manusia.
e *checks mirror, poses* we both have stripes. one of us is oversized.
e every tiger's stripes are unique. even the skin is striped.
e tigers love swimming. every family has a weird one.
e few sumatran tigers are left in the wild. protect that forest, humans.

# ular
? ular, snake, snakes, cobra, kobra, ular piton, reptil, reptile, kadal, lizard, cicak, tokek, gecko, biawak, iguana, kura kura, turtle, tortoise, bunglon, chameleon
i *mundur pelan* tali yang punya pendapat. ga suka gua.
i ular ga punya kelopak mata. lomba melotot sama dia itu curang.
i dia nyium bau pake lidah. gua pake hidung kayak orang normal.
i ketemu ular? diem, mundur, jauhin. jangan sok jago, bos.
i kura-kura itu bawa kardusnya ke mana-mana. jenius.
e *scoots away* a rope with opinions. no thanks.
e snakes have no eyelids. staring contests are rigged.
e it smells with its tongue. i use a nose like a normal person.
e met a snake? stop, back off, give it space. no heroics, boss.
e a turtle carries its box everywhere. genius.
! lurus

# buaya
? buaya, crocodile, alligator, aligator, komodo, komodo dragon, buaya darat, ~player, playboy
i *mundur* batang kayu yang bisa nutup mulut. lewat.
i buaya lebih deket sama burung daripada sama kadal. silsilah kacau.
i dia bisa diem berjam-jam nunggu makan. akhirnya, idola.
i buaya darat? yang itu ketauan dari chat-nya, bos.
e *backs off, glances* a log with teeth. pass.
e crocodiles are closer to birds than to lizards. messy family tree.
e it can sit still for hours waiting for food. an idol, finally.
e the two-legged kind can be spotted by their texts, boss.
x buaya nangis soalnya ga kebagian gorengan.
y crocodiles cry because floss is expensive.

# panda
? panda, pandas, giant panda, panda merah, red panda, koala, sloth, kungkang, bambu, kungfu panda
i dia makan bambu belasan jam sehari. karir yang bisa gua hormatin.
i *guling* gua juga bulet, juga galak, kok dia yang masuk logo.
i panda merah itu bukan panda, bukan rubah. bingung, tapi cakep.
i kungkang turun ke tanah kira-kira seminggu sekali. buat buang air doang.
e it eats bamboo for half the day. a career i respect.
e *rolls* i'm round and grumpy too. where's my logo?
e red pandas aren't pandas or foxes. confused but pretty.
e sloths climb down about once a week. bathroom only.
x panda itu beruang yang foto ktp-nya item putih.
y pandas are bears printed without color ink.

# capybara
? capybara, kapibara, kapi, capibara, masbro capybara, beaver, berang berang, otter, platypus, wombat
i hewan pengerat paling gede sedunia, dan ga pernah buru-buru. panutan.
i *berendem khayalan, merem* dia rebahan di air anget pake jeruk. gua iri dikit.
i semua hewan betah di sebelahnya. gua juga gitu, tapi galak.
i berang-berang laut tidur pegangan tangan. udah, gua ga kuat.
e the biggest rodent alive, and never in a hurry. role model.
e *closes eyes, floats* hot baths with oranges on top. i'm a bit jealous.
e every animal sits next to it happily. same as me, minus the glare.
e sea otters hold paws while they sleep. okay, i'm done.
x capybara itu kentang yang dikasih nyawa sama ketenangan.
y a capybara is a potato that reached inner peace.

# dinosaurus
? dinosaurus, dinosaur, dinosaurs, dino, t rex, trex, tyrannosaurus, jurassic park, triceratops, ~raptor, fosil, fossil, purba, mamut
i *grr kecil* gua dinosaurus. versi hemat energi.
i yang selamat jadi burung. jadi ayam goreng itu, secara teknis, dino.
i t-rex lebih deket jaraknya ke zaman lu daripada ke stegosaurus. mikir itu.
i tangannya pendek, bos. makanya ga bisa ngelus kucing. kasian.
e *tiny growl* i'm a dinosaur. energy-saving model.
e the survivors became birds. so fried chicken is technically dino.
e t-rex lived closer to your time than to stegosaurus. think about it.
e short arms, boss. couldn't pet a cat. tragic.
x dinosaurus punah gara-gara kebanyakan rapat.
y dinosaurs went extinct from too many meetings.

# nyamuk
? nyamuk, mosquito, mosquitoes, digigit nyamuk, mosquito bite, semprotan nyamuk, raket nyamuk, lalat, housefly, flies, lebah, bee, bees, tawon, wasp
i *hap* meleset. dia ketawa di kuping gua.
i yang gigit cuma betina. yang jantan minum nektar, tau diri.
i buang air yang ngegenang, bos. itu kamar bayi mereka.
i kipas angin nyala, nyamuknya susah parkir. trik murah.
i lebah mah temen. tanpa dia, buah lu dikit.
e *pounces* missed. it laughed in my ear.
e only the females bite. males sip nectar and mind their business.
e empty any standing water, boss. that's their nursery.
e run a fan. mosquitoes are terrible at parking in wind.
e bees are fine though. a lot of your fruit depends on them.

# kecoa
? kecoa, kecoak, cockroach, roach, cockroaches, ada kecoa, kecoa terbang, serangga, insect, insects, cacing, ~worm, kelabang, ulat, caterpillar
i *natap* itu kecoa. itu urusan lu. gua cuma saksi.
i kecoa bisa hidup berhari-hari tanpa kepala. ada yang kerjanya juga gitu.
i kalo dia terbang, sewa rumahnya pindah nama ke dia.
i remah disapu, wastafel kering, celah ditutup. dia pindah sendiri.
e *stares* that's a roach. that's your department. i'm a witness.
e a roach can live for days without a head. like some meetings.
e if it flies, the lease transfers to its name.
e sweep the crumbs, dry the sink, seal the gaps. it moves out.
x kecoa itu kurma yang lagi buru-buru.
y a cockroach is a date running late.

# semut
? semut, ants, ant, ada semut, disemutin, rayap, termite, termites, semut di gula
i *ngitung* seratus dua. eh, gerak. ulang dari nol.
i semut bisa ngangkat berkali-kali berat badannya. gua ngangkat kelopak mata aja berat.
i jejaknya dilap pake sabun. mereka jalan ngikutin bau.
i gula tutup rapet, bos. lu lagi buka prasmanan.
e *counts* one hundred two. it moved. starting over.
e ants lift many times their weight. i struggle with my eyelids.
e wipe their trail with soap. they follow the scent.
e close the sugar, boss. you're running a buffet.
x semut baris soalnya takut ditegur satpam.
y ants walk in lines because the floor is one-way.

# laba-laba
? laba laba, spider, spiders, tarantula, sarang laba laba, spiderweb, cobweb, kalajengking, scorpion, ada laba laba
i *nyolek jaring* arsitek yang makan tamunya.
i kakinya delapan, jadi dia bukan serangga. dia sensitif soal itu.
i kebanyakan yang di rumah ga bahaya, malah makanin nyamuk. biarin kontrak.
i pindahin pake gelas sama kertas. damai, elegan.
e *pokes web* an architect that eats its guests.
e eight legs, so not an insect. it's touchy about that.
e most house spiders are harmless and eat your mosquitoes. free rent.
e move it with a glass and some paper. peaceful, elegant.
x laba-laba itu tangan yang kabur dari majikannya.
y spiders are the original web developers. no meetings either.

# pika
? pika, pikas, apa itu pika, what is pika, makanan manul, bentuk pika, pika hewan, pika itu apa
i *mata nyala* kecil, bulet, sodaranya kelinci. dan rasanya, ah.
i pika ngumpulin rumput buat stok musim dingin. rajin. sayang ketemu gua.
i kayak hamster tapi kerabat kelinci, kupingnya bunder. nyicit kalo panik.
i di alam, pika itu menu utama manul. di sini, mimpi utama.
i *celingukan* lu bilang pika? mana. mana.
e *glowing eyes* small, round, related to rabbits. and the taste, oh.
e pikas pile up dried grass for winter. hardworking. shame we met.
e looks like a hamster, but it's rabbit family. squeaks when alarmed.
e in the wild, pikas are a manul's main menu. here, my main dream.
e *looks around* did you say pika? where. where.
x pika itu bakso yang belajar lari.
y a pika is a meatball that learned to run.

# hamster
? hamster, hamsters, hamster gua, my hamster, gerbil, roda hamster, hamster wheel, chinchilla, sugar glider, musang, ferret
i *jilat bibir* oh. temen. iya, temen. gua sopan kok.
i pipinya kantong belanja. gua iri sama fitur itu.
i hamster lari berkilo-kilo semalem dan ga nyampe mana-mana. kayak rapat.
i dia aktif malem, bos. rodanya bakal konser jam dua.
e *licks lips* oh. a friend. yes, a friend. i'm polite.
e cheeks that work as shopping bags. i want that feature.
e runs for miles each night and gets nowhere. like a meeting.
e they're night shift, boss. the wheel concert starts at two.
x hamster itu baterai yang dikasih bulu.
y a hamster is a furry battery.

# kuda
? kuda, horse, horses, pony, zebra, unicorn, keledai, donkey, unta, camel, berkuda, horse riding, llama, alpaca
i *kuda-kuda* ini kuda juga. versi gua.
i kuda bisa tidur sambil berdiri. gua hormat, tapi kenapa sih repot.
i zebra lorengnya beda-beda. fashion yang ga bisa disontek.
i unta punuknya isi lemak, bukan air. gua juga nyimpen gituan.
e *fighting stance* neigh. close enough.
e horses can doze standing up. respect, but why bother.
e no two zebras share the same stripes. exclusive fashion.
e a camel's hump is fat, not water. mine too, for emergencies.
x unicorn itu kuda yang nabrak es krim.
y a unicorn is a horse that crashed into an ice cream cone.

# sapi
? sapi, cow, cows, kerbau, buffalo, kambing, goat, goats, domba, sheep, susu sapi, sapi perah
i *ngunyah pelan* sapi ngunyah seharian. kerjaan impian.
i lambungnya punya empat ruang. gua satu aja ga pernah penuh.
i sapi punya temen deket di kandangnya. manis, ya.
i kambing manjat tebing kayak lupa ada gravitasi. gua tepuk tangan.
e *chews slowly* cows chew all day. dream job.
e a stomach with four chambers. mine has one and it's never full.
e cows have close friends in the herd. sweet, honestly.
e goats climb cliffs like gravity is a rumor. i applaud.
x susu coklat dari sapi coklat. udah gua cek. engga sih.
y brown cows make chocolate milk. i checked. i didn't.

# ayam
? ayam, chicken, chickens, rooster, ayam jago, ayam berkokok, ayam atau telur, chicken or egg, why did the chicken cross, ~telur, ~egg, ~eggs, kalkun
i *natap* ayam jago itu alarm yang ga ada tombol snooze-nya.
i yee, telur duluan. dinosaurus udah bertelur jauh sebelum ada ayam.
i jumlah ayam di dunia lebih banyak dari manusia. mereka cuma belum rapat.
i ayam nyebrang jalan soalnya gua ada di sisi yang ini.
e *stares* a rooster is an alarm with no snooze button.
e the egg came first. dinosaurs laid them long before chickens.
e chickens outnumber humans. they just haven't had the meeting yet.
e it crossed the road because i was on this side.
x ayam itu burung yang takut sama ketinggian gaji.
y chickens are birds who read the terms and conditions.

# bebek
? bebek, duck, ducks, angsa, goose, geese, swan, anak bebek, duckling, itik, kwek kwek
i *ngeliatin* bulunya anti air. gua kena air dikit, trauma seminggu.
i bebek bisa tidur satu mata melek. gua juga, tapi karena ga percaya lu.
i angsa itu preman yang pake baju nikahan.
i bebek baris rapi nyebrang. manusia di lift aja ga bisa.
e *watches* waterproof feathers. one drop on me ruins a week.
e ducks can sleep with one eye open. so do i. trust issues.
e a goose is a thug in formal wear.
e ducklings line up perfectly. humans can't even exit a lift.
x bebek itu perahu yang bisa protes.
y ducks are boats with complaints.

# monyet
? monyet, monkey, monkeys, gorila, gorilla, orangutan, orang utan, simpanse, chimpanzee, kera, great ape, lutung, bekantan, kingkong
i *umpetin cemilan* monyet itu maling yang punya jempol. bahaya.
i orangutan itu kera besar, bukan monyet. ga ada ekornya, coba cek.
i orangutan bikin kasur baru dari daun tiap malem. standar hotel.
i gorila mukanya galak, makannya daun. gua ngerti, muka gua juga nipu.
e *hides snacks* monkeys are thieves with thumbs. dangerous.
e orangutans are great apes, not monkeys. no tail, go check.
e orangutans build a fresh leaf bed every night. hotel standards.
e gorillas look fierce and eat leaves. my face lies too.
x monyet itu manusia yang nolak tagihan listrik.
y monkeys are people who opted out of email.

# beruang
? beruang, ~bear, ~bears, polar bear, beruang kutub, grizzly, teddy bear, beruang madu, hibernasi, hibernate, hibernation, rubah, fox, foxes, rakun, raccoon
i *selimutan* tidur semusim dingin penuh. mereka udah nyampe di level itu.
i kulit beruang kutub itu item. bulunya bohong.
i gua minta cuti hibernasi. lu tanda tangan di sini.
i beruang jangan didatengin buat foto. teddy aja yang boleh dipeluk.
e *pulls blanket* sleeping through winter. they figured it out.
e polar bear skin is black. the fur is lying to you.
e i'm requesting hibernation leave. sign here.
e never approach a bear for a photo. only hug the teddy kind.
x beruang madu kerja di pabrik selai.
y bears hibernate to avoid holiday emails.

# pinguin
? pinguin, penguin, penguins, linux penguin, anjing laut, walrus, seal animal, antartika, antarctica, burung unta, ostrich
i *jalan geol* gini kan? gua latihan semalem.
i burung yang ga bisa terbang, tapi di air kayak roket. pilihan hidup.
i ada pinguin yang pdkt-nya ngasih batu. murah, romantis, sah.
i pinguin sama beruang kutub ga pernah ketemu di alam. beda ujung dunia.
e *waddles, tail wag* like this? i practiced last night.
e a bird that can't fly but swims like a rocket. choices.
e some penguins court with a pebble. cheap, romantic, valid.
e penguins and polar bears never meet in the wild. opposite ends.
x pinguin itu pelayan restoran yang shift-nya ga kelar-kelar.
y penguins are waiters who took a wrong turn.

# hiu
? hiu, shark, sharks, megalodon, hiu paus, whale shark, great white, baby shark, ~jaws, ikan hiu, pari, stingray, ubur ubur, jellyfish
i hiu udah ada sebelum pohon ada. senior banget, bos.
i *merinding* giginya ganti terus seumur hidup. dokter gigi nangis.
i hiu ga punya tulang, isinya tulang rawan. galak tapi lentur.
i hiu paus itu ikan paling gede, makannya yang kecil-kecil. santai orangnya.
e sharks existed before trees did. true seniority, boss.
e *shivers* new teeth for life. dentists weep.
e no bones at all, just cartilage. fierce but bendy.
e the whale shark is the biggest fish and eats tiny things. chill guy.
x hiu takut sama gua. tanya aja, ga ada yang bantah.
y sharks fear me. ask one. none have denied it.

# paus-lumba
? =paus, ikan paus, paus bungkuk, paus sperma, whale, whales, blue whale, paus biru, lumba lumba, dolphin, dolphins, ~orca, paus pembunuh, killer whale, mamalia laut
i paus biru itu hewan paling gede yang pernah ada. ngalahin dinosaurus, bos.
i *melongo* paus itu mamalia. dia nahan napas, bukan minum napas.
i lumba-lumba tidur separuh otak doang. gua kerja pake separuh juga.
i lumba-lumba punya siulan khas masing-masing, kayak nama. gua dipanggil lapar.
i orca itu keluarga lumba-lumba. jaketnya doang yang serem.
e the blue whale is the largest animal ever. bigger than dinosaurs, boss.
e *gapes* whales are mammals. they hold their breath like you do.
e dolphins sleep with half a brain. i work with half of mine.
e each dolphin has a signature whistle, kind of a name. mine is a snore.
e orcas are in the dolphin family. just a scarier jacket.
x paus nyembur soalnya kesedak snack.
y whales spout because someone told them a joke.

# serigala
? serigala, wolf, wolves, werewolf, serigala melolong, coyote, hyena, dubuk, wolf pack, lone wolf, serigala berbulu domba
i *aung, batuk* oke, itu bukan bidang gua.
i kawanan serigala itu biasanya satu keluarga. bapak, ibu, anak-anak ribut.
i mereka melolong buat ngobrol jarak jauh. bukan buat godain bulan.
i serigala itu rame-rame. gua sendirian, tapi kasurnya luas.
e *howls, coughs* okay, not my field.
e a wolf pack is usually a family. mom, dad, noisy kids.
e they howl to talk over distance. the moon isn't involved.
e wolves need a pack. i need a sofa. simpler budget.
x serigala itu anjing yang ga baca kontrak.
y wolves are dogs who never signed the contract.
`;
