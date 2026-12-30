"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.INGAT = exports.BASAH = exports.TEMPAT = exports.PERABOT = exports.LUAR = exports.PAMIT = exports.KENAL = exports.MASUK = exports.DEKAT = exports.ACARA = exports.HARI_KHUSUS = exports.KERJA = exports.CERITA_KATA = exports.BOLA_UMUM = exports.BOLA_TERKINI = exports.BOLA_BASI = exports.GELINDING = exports.UCAPAN = exports.BENGONG = exports.SURUHAN = exports.TINGKAH = exports.GAGAL = exports.MIKIR = exports.NYAUT = exports.SAMBUTAN = exports.PER_SITUASI = exports.VINYL_MALAM = exports.VINYL = exports.UMUM = exports.PER_WAKTU = exports.HARIAN = exports.LEBAR_TEKS = void 0;
exports.bungkus = bungkus;
exports.bagian = bagian;
exports.pilihKata = pilihKata;
// Semua kalimat Wingman. Tambah atau ubah di sini, lalu tulis terjemahannya di en.ts.
// Gayanya: *aksi* "ucapan", pendek, paling banyak dua baris balon (dijaga oleh ucapan.test.ts).
const aksi_1 = require("./aksi");
const schedule_1 = require("./schedule");
exports.LEBAR_TEKS = 21; // lebar isi balon
// Potong kalimat per kata supaya tiap barisnya dapat garis kiri.
function bungkus(teks, lebar) {
    return teks.split(' ').reduce((baris, kata) => {
        const akhir = baris.at(-1);
        if (akhir !== undefined && `${akhir} ${kata}`.length <= lebar)
            baris[baris.length - 1] = `${akhir} ${kata}`;
        else
            baris.push(kata);
        return baris;
    }, []);
}
function bagian(jam) {
    if (jam >= 23 || jam < 4)
        return 'tengahMalam';
    if (jam < 6)
        return 'subuh';
    if (jam < 11)
        return 'pagi';
    if (jam < 15)
        return 'siang';
    return jam < 18 ? 'sore' : 'malam';
}
// Tema per hari, urut dari Minggu (Date.getDay()).
exports.HARIAN = [
    {
        sapa: ['*ngulet* "minggu kok ngoding?"', '*ngintip* "minggu nih, bos"'],
        santai: ['"mager nasional"', '*rebahan* "minggu itu sakral"', '"besok senin.. ssst"'],
        makan: ['*nyam* "brunch dulu"', '*nyam* "jajan minggu"'],
        bersih: ['*slurp* "spa day"', '*slurp* "mandi mingguan"'],
        guling: ['*gegoleran* "libur woi"', '*guling* "minggu males"'],
        elus: ['*purr* "lagi, lagi"', '"weekend gini enaknya"'],
    },
    {
        sapa: ['*nguap* "senin lagi..."', '*nyeret kaki* "senin, bos"'],
        santai: ['"nyawa gua belum kumpul"', '"senin kok panjang ya"', '*bengong* "loading senin"'],
        makan: ['*nyam* "isi bensin"', '*nyam* "obat hari senin"'],
        bersih: ['*slurp* "cuci muka dulu"', '*slurp* "senin harus rapi"'],
        guling: ['*gedebuk* "biar melek"', '*guling* "nolak senin"'],
        elus: ['*purr* "semangatin gua"', '"oke, gua kuat"'],
    },
    {
        sapa: ['*regang* "selasa, gas"', '*pasang kuda-kuda* "selasa!"'],
        santai: ['"ngawasin lu nih"', '"selasa, mode serius"', '*manggut* "progres oke"'],
        makan: ['*nyam* "bekal enak"', '*nyam* "bekal selasa"'],
        bersih: ['*slurp* "biar fokus"', '*slurp* "kinclong selasa"'],
        guling: ['*wuss* "jurus manul!"', '*gedebuk* "latihan selasa"'],
        elus: ['*purr* "kerja bagus"', '*tos* "lanjut!"'],
    },
    {
        sapa: ['*ngintip* "rabu, separuh jalan"', '*melambai* "halo rabu"'],
        santai: ['"ngitungin bug lu"', '"rabu, tengah-tengah"', '*nengok* "masih rabu ya?"'],
        makan: ['*nyam* "ngemil tengah minggu"', '*nyam* "jatah rabu"'],
        bersih: ['*slurp* "rapiin bulu"', '*slurp* "servis rabu"'],
        guling: ['*muter* "pusing.."', '*guling* "separuh jalan!"'],
        elus: ['*purr* "dikit lagi weekend"', '"belakang kuping dong"'],
    },
    {
        sapa: ['*lompat* "kamis manis!"', '*senyum tipis* "kamis nih"'],
        santai: ['"udah commit belum?"', '"besok jumat, sabar"', '*ngitung jari* "dikit lagi"'],
        makan: ['*nyam* "pika spesial"', '*nyam* "menu kamis"'],
        bersih: ['*slurp* "harum nih"', '*slurp* "kamis kinclong"'],
        guling: ['*gedebuk* "besok jumat!"', '*guling* "kamis ceria"'],
        elus: ['*purr* "sayang lu"', '*nyundul* "hehe"'],
    },
    {
        sapa: ['*joget* "JUMAT!!"', '*lari kecil* "jumat, bos!"'],
        santai: ['"jangan deploy, sumpah"', '"bau weekend nih"', '*ngelirik* "deploy? jumat?"'],
        makan: ['*nyam* "traktiran dong"', '*nyam* "pika jumat berkah"'],
        bersih: ['*slurp* "mau nongkrong"', '*slurp* "siap weekend"'],
        guling: ['*breakdance* "yeay~"', '*muter* "jumaaat!"'],
        elus: ['*purr* "pulang cepet yuk"', '"jumat berkah"'],
    },
    {
        sapa: ['*melek dikit* "sabtu, santuy"', '*selonjor* "sabtu nih, bos"'],
        santai: ['"main game aja yuk"', '"sabtu jangan serius"', '*males* "libur kan?"'],
        makan: ['*nyam* "nambah boleh?"', '*nyam* "sabtu bebas diet"'],
        bersih: ['*slurp* "wangi weekend"', '*slurp* "dandan sabtu"'],
        guling: ['*gegulingan* "bebaaas"', '*guling* "sabtu, uhuy"'],
        elus: ['*purr* "betah gua"', '"elus sampe sore"'],
    },
];
// Kalimat hari yang cuma pantas di bagian waktu tertentu.
const HANYA = {
    '*nyam* "brunch dulu"': ['pagi', 'siang'],
    '*nyam* "bekal enak"': ['pagi', 'siang', 'sore'],
    '*nyam* "bekal selasa"': ['pagi', 'siang', 'sore'],
    '*slurp* "cuci muka dulu"': ['subuh', 'pagi'],
    '*slurp* "mau nongkrong"': ['sore', 'malam'],
    '*purr* "pulang cepet yuk"': ['siang', 'sore'],
    '"elus sampe sore"': ['pagi', 'siang'],
};
exports.PER_WAKTU = {
    subuh: {
        sapa: ['*kucek mata* "subuh, bos"', '*ngulet* "ayam aja belum"', '*bisik* "pagi buta nih"', '*melek sebelah* "udah bangun?"'],
        santai: ['*merinding* "dingin ya"', '"sepi, enak buat mikir"', '*nengok jendela* "masih gelap"', '"ayam belum kerja, lu udah"', '*meringkuk* "selimut mana"', '*nunggu* "matahari mana"', '*meditasi* "kosongin pikiran. gampang"'],
        makan: ['*nyam* "sarapan curi start"', '*nyam* "pemanasan perut"', '*kunyah pelan* "ssst, subuh"', '*nyam* "pika embun"', '*nyam* "duluan dari ayam"'],
        bersih: ['*slurp* "brr, dingin"', '*slurp* "mandi subuh"', '*slurp* "biar melek"', '*slurp* "siap-siap dulu"'],
        guling: ['*guling* "olahraga subuh"', '*gedebuk* "ups, pada tidur"', '*muter* "ngangetin badan"', '*guling* "senam dulu"'],
        ekor: ['*ngendap* "ekor, bangun!"', '*HAP* "pemanasan subuh"', '*kejar ekor* "biar anget"', '"ekor gua kedinginan"'],
        nguap: ['*nguaaap* "jam berapa ini"', '*nguap* "masih gelap.."', '*hoahm* "kepagian deh"', '*ngulet* "subuh ya?"'],
        elus: ['*purr* "anget, lagi dong"', '*nempel* "dingin, bos"', '*purr* "lu rajin amat"'],
        gerutu: ['*hiss* "masih subuh!"', '*tutup muka* "gelap gini?!"', '"ayam aja masih tidur!"'],
    },
    pagi: {
        sapa: ['*ngulet* "pagi, bos"', '*melambai* "pagi! gas?"', '*nguap* "pagi.. kopi mana"', '*duduk manis* "siap, pagi"', '*kedip* "cerah nih, bos"'],
        santai: ['*jemur badan* "anget~"', '"udah sarapan belum?"', '*ngitung burung* "tiga.."', '"kopi dulu, baru ngoding"', '*nengok* "rencana hari ini?"', '"otak masih seger, gas"', '*nyender* "matahari enak"', '*ngaca* "masih yg terganteng"'],
        makan: ['*nyam* "sarapan dulu"', '*nyam* "lu sarapan juga ya"', '*lahap* "pika pagi, seger"', '*nyam* "modal buat hari ini"', '*kunyah* "bubur pika, diaduk"', '*nyam* "nambah, masih pagi"'],
        bersih: ['*slurp* "mandi pagi"', '*slurp* "dandan dulu"', '*slurp* "bekas bantal nih"', '*slurp* "biar seger"', '*usap muka* "belek ilang"', '*sikat gigi* "taring itu investasi"'],
        guling: ['*guling* "senam pagi"', '*gedebuk* "pemanasan"', '*muter* "semangat pagi!"', '*guling* "peregangan, bos"', '*gelinding* "kena matahari"'],
        ekor: ['*HAP* "olahraga pagi"', '*muter* "pagi, ekor!"', '*kejar* "kardio dulu"', '"ekor gua udah bangun"'],
        nguap: ['*nguaaap* "pagi, bos"', '*ngulet* "enak tidurnya"', '*hoahm* "udah pagi ya"', '*nguap* "lima menit.. eh"', '*melek* "sarapan mana?"'],
        elus: ['*purr* "sarapan elusan"', '*purr* "mood gua naik"', '*nyundul* "pagi juga, bos"'],
        gerutu: ['*hiss* "snooze dulu!"', '"alarm gua bukan lu!"', '*tarik selimut* "nanti!"'],
    },
    siang: {
        sapa: ['*kipas-kipas* "siang, bos"', '*melek dikit* "udah siang"', '*angkat paw* "siang! makan?"', '*nyender* "halo, siang"'],
        santai: ['*kipas-kipas* "gerah"', '"makan siang jangan skip"', '*nyari adem* "lantai enak"', '*merem melek* "jam ngantuk"', '"minum air, jangan kopi"', '*ngelamun* "es batu.."', '"AC-nya gedein dong"', '*meleleh* "gua cair. bukan males"'],
        makan: ['*nyam* "makan siang!"', '*nyam* "lu udah makan?"', '*lahap* "pika bakar siang"', '*nyam* "istirahat makan"', '*nyam* "warteg manul buka"', '*kunyah* "abis ini ngantuk"', '*makan es krim* "aw. otak beku"'],
        bersih: ['*slurp* "lap keringet"', '*slurp* "bulu gua lepek"', '*slurp* "ngadem dulu"', '*slurp* "touch up siang"'],
        guling: ['*guling* "ngusir ngantuk"', '*gelinding* "nyari adem"', '*gedebuk* "lantai adem~"', '*muter* "jadi kipas"'],
        ekor: ['*HAP* "biar ga ngantuk"', '*kejar* "eh, keringetan"', '*muter* "kipas ekor"', '"ekor, siang-siang rusuh"'],
        nguap: ['*nguaaap* "tidur siang mantap"', '*hoahm* "kesiangan gua"', '*ngulet* "masih siang?"', '*nguap* "abis makan sih"'],
        elus: ['*purr* "pelan, gerah"', '*purr* "bikin ngantuk lu"', '*nyundul* "makan siang yuk"'],
        gerutu: ['*hiss* "jam tidur siang!"', '"siang itu buat merem!"', '*grr* "gua baru lelap"'],
    },
    sore: {
        sapa: ['*ngulet* "sore, bos"', '*lompat* "sore! main yuk"', '*melambai* "sore, masih kuat?"', '*nyengir* "eh, udah sore"'],
        santai: ['*liat langit* "jingga~"', '"ngopi sore, yuk"', '*nengok* "progres aman?"', '"commit dulu, udah sore"', '*nunggu* "tukang bakso mana"', '*selonjoran* "adem ya sore"', '"regangin punggung, bos"', '*main gitar* "lagu galau buat pika"', '*baca buku* "udah tau endingnya"'],
        makan: ['*nyam* "cemilan sore"', '*nyam* "gorengan pika"', '*nyomot* "satu lagi, sore kok"', '*nyam* "bakso pika lewat"', '*nyam* "ganjel sampe malem"'],
        bersih: ['*slurp* "mandi sore"', '*slurp* "biar ganteng sore"', '*slurp* "debu seharian"', '*slurp* "wangi lagi"'],
        guling: ['*guling* "main sore!"', '*wuss* "jamnya lari-lari"', '*gedebuk* "smackdown sore"', '*gelinding* "wiii~"', '*muter* "tenaga sisa nih"'],
        ekor: ['*HAP* "jam main nih!"', '*kejar* "sini lu, ekor"', '*lompat* "hampir kena!"', '*muter* "ronde sore"'],
        nguap: ['*nguaaap* "udah sore aja"', '*ngulet* "seger, main yuk"', '*hoahm* "kelewat siangnya"', '*nguap* "sore, bos"'],
        elus: ['*purr* "pas capek-capeknya"', '*nyundul* "main sama gua"', '*purr* "sore gua lengkap"'],
        gerutu: ['*hiss* "belum magrib!"', '"gua nabung tenaga tau!"', '*grr* "bentar lagi bangun"'],
    },
    malam: {
        sapa: ['*mata nyala* "malem, bos"', '*ngintip* "malem, lembur?"', '*duduk rapi* "gua temenin"', '*melambai* "udah makan malem?"'],
        santai: ['*mata bulet* "gelap, asik"', '"makan malem jangan lupa"', '*denger jangkrik* "krik"', '"redupin layar, bos"', '*nemenin* "santai, ada gua"', '*liat bulan* "gede ya"', '"besok juga bisa, loh"', '*main catur* "skakmat. bosen"'],
        makan: ['*nyam* "makan malem"', '*nyam* "pika bakar, wangi"', '*nyam* "nasi goreng pika"', '*lahap* "seharian laper"', '*nyam* "lu makan juga sana"', '*kunyah* "pecel manul"', '*masak* "chef bintang tujuh"'],
        bersih: ['*slurp* "bersih sebelum bobo"', '*slurp* "cuci kaki dulu"', '*slurp* "skincare malem"', '*slurp* "hari yang panjang"', '*sikat gigi* "sebelum bobo. rajin"'],
        guling: ['*guling* "energi malem!"', '*wuss* "ninja manul"', '*gedebuk* "maaf, tetangga"', '*muter* "disko dikit"'],
        ekor: ['*ngendap* "mangsa malem"', '*HAP* "kena dalam gelap"', '*kejar* "ronde malem"', '"ekor gua nyala, sumpah"'],
        nguap: ['*nguaaap* "udah malem ya"', '*hoahm* "gua kelewat apa?"', '*ngulet* "shift malem mulai"', '*nguap* "bulan udah nongol"'],
        elus: ['*purr* "nina boboin dong"', '*nempel* "temenin gua"', '*purr* "capek ya lu"'],
        gerutu: ['*hiss* "udah malem, woi!"', '"gua tidur duluan tau!"', '*matiin lampu* "ssst!"'],
    },
    tengahMalam: {
        sapa: ['*bisik* "belum tidur, bos?"', '*mata nyala* "shift malem ya"', '*ngintip* "jam segini?"', '*pelan-pelan* "ssst, pada bobo"'],
        santai: ['*bisik* "sepi banget"', '"tidur gih, besok lanjut"', '*denger suara* "itu apa?"', '*ngeronda* "aman, bos"', '"bug-nya ga kabur kok"', '*liat jam* "waduh"', '"yang bangun kita doang"', '*nyender* "jangan maksain ya"', '*main hp* "satu video lagi"', '*nulis rumus* "apa? ga nulis apa2"'],
        makan: ['*nyam* "ngemil tengah malem"', '*kresek* "ssst, ngemil"', '*buka kulkas* "ada pika?"', '*nyam* "indomie rasa pika"', '*nyam* "diet mulai besok"', '*ngunyah pelan* "jangan bilang"', '*nyam* "laper malem, wajar"', '*jilat bibir* "sahur kecepetan"'],
        bersih: ['*slurp* "mandi tengah malem"', '*slurp pelan* "ssst"', '*slurp* "nunggu ngantuk"', '*slurp* "biar mimpi indah"'],
        guling: ['*guling pelan* "ssst"', '*gedebuk* "ups, berisik"', '*wuss* "zoomies malem!"', '*guling* "ga bisa bobo"'],
        ekor: ['*HAP* "eh, ekor sendiri"', '*ngendap* "ada bayangan!"', '*kejar* "hantu? oh, ekor"', '*muter pelan* "gabut gua"'],
        nguap: ['*nguaaap* "kok lu masih ada"', '*hoahm* "jam berapa sih"', '*nguap* "tidur yuk, bos"', '*melek* "laper malem nih"'],
        elus: ['*purr* "abis ini tidur ya lu"', '*nempel* "lu ga ngantuk?"', '*purr pelan* "gua jagain"'],
        gerutu: ['*hiss* "tengah malem, woi!"', '"lu ga tidur, gua tidur!"', '*tutup muka* "besok aja!"'],
    },
};
// Pantas kapan saja.
exports.UMUM = {
    santai: ['*selonjoran* "santai~"', '*ngeliatin kursor* "lucu"', '*kedip pelan* "aman kok"', '*pasang kuping* "ngetik apa?"', '"gua bantu doa ya"', '*duduk bulet* "gua roti"', '*bengong* "mikirin pika"', '"tesnya ijo ga tuh?"', '*pingsan* "lanjutin tanpa gua"', '*bersin* "ada yg ngomongin gua"', '*pake mahkota* "sujud secukupnya"', '*muter mata* "iya. terserah lu"', '*tepuk pelan* "wow. hebat. banget"'],
    makan: ['*nyam* "pika emang juara"', '*lahap* "jangan minta ya"', '*nyam* "resep rahasia"', '*nyodorin pika* "mau?"', '*cegukan* "hik. diem lu"'],
    bersih: ['*slurp* "bulu itu aset"', '*slurp* "ganteng maksimal"', '*slurp* "jangan ngintip"', '*slurp* "dikit lagi rapi"'],
    guling: ['*gelinding* "wuhuu"', '*guling* "gua donat"', '*gedebuk* "gapapa, sengaja"', '*muter* "liat gua, bos"'],
    ekor: ['"sini lu, ekor!" *HAP*', '*muter* "ekor siapa ini"', '*ngintai* "dikit lagi.."', '*HAP* "meleset, tes doang"', '*gigit pelan* "aduh, ekor gua"'],
    nguap: ['*nguaaap* "hoaahm~"', '*ngulet* "mimpi pika tadi"', '*nguap* "gua kelewat apa"'],
    elus: ['*purr* "gua suka ini"', '*merem* "terusin, bos"', '*nyundul* "lu baik deh"'],
    gerutu: ['*hiss* "apaan sih!"', '"ganggu aja" *cakar*', '"lagi mimpi pika!" *grr*', '*tutup kuping* "5 menit lagi"', '*buang muka* "males ah"'],
};
// Ngobrol dengan sobat di ujung kanan.
exports.VINYL = {
    santai: ['*nyolek* "sobat, woi"', '*bisik* "sobat, gosip dong"', '*nyender* "sobat asik ya"', '*nengok* "sobat, lagu apa?"'],
    makan: ['*nyodorin pika* "mau, sobat?"', '*nyam* "sobat, bagi dua"', '*nyam* "ini punya gua, sobat"'],
    ekor: ['*pamer* "ekor gua nih"', '*HAP* "sobat, liat ga?"', '*muter* "sobat, itungin"'],
    pergi: ['*endap-endap* "sobat~"', '*jalan santai* "main ah"', '*lari kecil* "sobat, tunggu"', '*patroli* "cek sebelah sana"'],
    pulang: ['*balik badan* "cabut ah"', '*melambai* "dah, sobat"', '*jalan pulang* "capek juga"', '*patroli* "balik ke pos"'],
    sampai: ['"sobat! main yuk" *lompat*', '*nyundul* "halo, sobat"', '*duduk* "geser dong, sobat"', '*ngos-ngosan* "sobat, minum"'],
    nyampe: ['*ngos-ngosan* "nyampe.."', '*duduk* "home sweet home"', '*selonjor* "pos gua aman"', '*ngelap jidat* "jauh juga"'],
};
exports.VINYL_MALAM = {
    santai: ['*bisik* "sobat, begadang?"', '*nyolek* "sobat, tidur yuk"'],
    makan: ['*bisik* "sobat, ngemil?"', '*nyam* "rahasia ya, sobat"'],
    pergi: ['*jinjit* "ssst, ronda"', '*ngendap* "sobat bobo ga ya"'],
    pulang: ['*jinjit* "sobat ngantuk"', '*nguap* "balik, mau bobo"'],
};
// Komentar soal keadaan sekarang dan kebiasaan yang punya.
exports.PER_SITUASI = {
    sepi: {
        santai: ['*celingukan* "pada ke mana"', '*jaga pos* "nungguin lu"', '*ngetok layar* "halo?"', '"sepi, ga ada lu"', '*jaga keyboard* "aman"'],
        makan: ['*nyam* "mumpung ga diliat"', '*nyam* "jatah lu gua makan"'],
        guling: ['*guling* "bebas, ga diawasin"', '*gelinding* "bosen nunggu"'],
        ekor: ['*HAP* "main sendiri deh"', '*muter* "lu lama amat"'],
        bersih: ['*slurp* "dandan nunggu lu"'],
    },
    maraton: {
        santai: ['*nyolek* "udah lama nih"', '"lurusin punggung dulu"', '*geser gelas* "minum, bos"', '"kursi lu udah panas"', '*nguap* "ga capek apa"', '"matanya kedip dong"'],
        makan: ['*nyam* "lu juga makan sana"', '*nyodorin* "isi tenaga, bos"'],
        bersih: ['*slurp* "lu mandi belum?"'],
        guling: ['*guling* "contoh nih, gerak"'],
    },
    begadang: {
        santai: ['*geleng* "begadang mulu lu"', '"tim begadang, hadir"', '*nyodorin bantal* "nih"', '"kantung mata lu, bos"', '"kebiasaan deh lu"'],
        makan: ['*nyam* "bekal begadang"', '*nyam* "ngemil lagi, begadang"'],
        bersih: ['*slurp* "ritual begadang"'],
    },
    tumben: {
        santai: ['*liat jam* "tumben lu"', '"ga biasanya jam segini"', '*heran* "jadwal baru, bos?"', '*nengok* "kok ada lu"'],
        makan: ['*nyam* "tumben ada temen"'],
        bersih: ['*slurp* "ga nyangka ada tamu"'],
    },
    awal: {
        santai: ['*ngecap absen* "on time"', '"jam mulai lu nih, gas"', '*pemanasan* "yuk mulai"'],
        makan: ['*nyam* "bekal sebelum mulai"'],
    },
    penghujung: {
        santai: ['"biasanya bentar lagi kelar"', '*beresin meja* "yuk kelar"', '*liat jam* "dikit lagi, bos"', '"jangan lupa commit"'],
        makan: ['*nyam* "hadiah mau kelar"'],
    },
    jamnya: {
        santai: ['*manggut* "jam rajin lu nih"', '"gua hafal jadwal lu"', '*duduk manis* "kayak biasa"', '"jam segini pasti ada lu"'],
        bersih: ['*slurp* "rutinitas kita"'],
    },
};
// Menyambut yang baru datang. {n} = berapa hari tidak ketemu.
exports.SAMBUTAN = {
    lama: ['*lari* "{n} hari ke mana aja!"', '*nyundul* "kangen, {n} hari"', '*pura-pura lupa* "siapa ya"', '*ngambek dikit* "lama amat"', '*lompat* "balik juga lu!"'],
    kurangTidur: ['*nengok* "semalem begadang ya"', '*nyodorin kopi* "melek, bos"', '"tidur berapa jam lu?"', '*nyipit* "mata panda tuh"'],
    telat: ['*liat jam* "telat nih, bos"', '*ketok meja* "baru dateng?"', '"gua udah nungguin tau"'],
    kepagian: ['*kaget* "cepet amat hari ini"', '*kucek mata* "lebih awal ya"', '"wih, rajin lu"'],
    habisIstirahat: ['*tepuk tangan* "gitu dong"', '*manggut* "istirahat, pinter"', '*nyengir* "udah seger lu?"', '"nah, baru sehat"'],
    balik: ['*nengok* "eh, udah balik"', '*melambai* "lanjut, bos?"', '*geser* "kursi lu gua jagain"', '"gua jaga pos tadi"'],
};
// Dipanggil namanya, sedang mikir jawaban, dan kalau modelnya tidak bisa dihubungi.
exports.NYAUT = ['*nengok* "apa, bos?"', '*kuping naik* "hadir!"', '*nyaut* "manggil gua, bos?"', '"iya bos, kenapa?"', '*angkat paw* "siap, bos"', '*ngulet* "ada apa, bos?"', '*kedip* "kangen ya, bos?"'];
exports.MIKIR = ['*pura-pura mikir* "hmm"', '*nguap* "males mikir.."', '*garuk kuping* "apa ya.."', '*merem* "ribet amat.."', '*ngitung kumis* "hmm"'];
exports.GAGAL = ['*bengong* "otak gua libur"', '*nguap* "males, ulang dong"', '*garuk* "lupa, tanya lagi"'];
// Celetukan untuk tiap tingkah.
exports.TINGKAH = {
    injak: ['*NYIT* "ekor gua!!"', '*nginjek* "aww siapa?!"', '*niup ekor* "oh, gua"'],
    kepentok: ['*PLETAK* "apaan sih"', '*TUK* "siapa lempar?!"', '*ngusap* "benjol lagi"'],
    flip: ['*hup* "manul flip!"', '*gedebuk* "10/10, bos"', '*telentang* "sengaja itu"'],
    ngulet: ['*ngulet* "enak bener"', '*molor* "panjang gua"'],
    bola: ['*tepok bola* "gol!"', '*ngejar* "sini lu, bola"', '*plak* "3-0, bos"'],
    joget: ['*goyang* "asik~"', '*joget* "tarik mang"', '*geol* "jangan liat"'],
    ngintip: ['*ngintip* "ciluk.."', '*ngintip* "gua ga ada"', '*nongol* "ba!"'],
    kupu: ['*melirik* "kupu-kupu!"', '*ngincer* "diem lu"', '"cantik, gua makan ya"'],
    kardus: ['*masuk kardus* "sah"', '"ini rumah gua"', '*nyempil* "muat kok"'],
    kopi: ['*seruput* "ahh, kopi"', '*niup* "panas, bos"', '"kopi dulu, mikir nanti"'],
};
// Disuruh pindah: waktu berangkat, sesampainya, dan betenya kalau diusir.
exports.SURUHAN = {
    // Waktu berangkat: ngedumel.
    sini: ['*lari kecil* "iya iya"', '*nyamperin* "otw, bos"', '*jalan* "apa lagi nih"', '*dumel* "baru juga pw"', '*ngos-ngosan* "jauh amat"', '"manggil mulu lu"', '*nyeret kaki* "males.."', '"awas kalo ga penting"'],
    sampaiSini: ['*duduk* "nih, udah sini"', '*nyender* "kangen ya?"', '*nengok* "kenapa, bos?"', '*napas* "nyampe juga"'],
    // Sesampainya: penasaran kalau dipanggil, bete kalau diusir.
    penasaran: ['*ngintip* "lagi apa sih?"', '*nyipit* "ada pika ya?"', '"mau curhat ya lu?"', '*ngendus* "bau snack nih"', '"error lagi ya, bos?"', '*miring* "ada gosip apa?"', '"kok diem? ngomong"', '*nunggu* "trus apa?"', '"jangan bilang iseng"'],
    sono: ['*manyun* "iya, minggir"', '*mendengus* "galak amat"', '*jalan lesu* "ya udah.."', '*dumel* "diusir lagi"', '"salah gua apa coba"', '*nendang kerikil* "huh"', '"tadi manggil, skrg.."', '"ngalangin apaan sih"'],
    // Through the distance instead of across the screen.
    dashHere: ['*tancap gas* "otw, bos!"', '*tancap gas* "sedetik nyampe"', '*tancap gas* "pemanasan dulu"'],
    dashAway: ['*tancap gas* "oke, gua ilang"', '*tancap gas* "jauh kan? puas?"', '*tancap gas* "dadah, dunia"'],
    sobat: ['*lari kecil* "oke, sobat!"', '"ya udah, kerja sono"', '*dumel* "gua ke sobat"', '*manyun* "sobat lebih asik"', '"awas kangen ya"'],
    sampaisobat: ['"sobat, gua diusir"', '*nyender* "gosip yuk"', '"sobat, bos sibuk"', '*duduk* "main yuk, sobat"'],
    bete: ['*buang muka* "bete gua"', '*manyun* "jahat lu, bos"', '*hmph* "males sama lu"'],
    dumel: ['"awas nanti manggil"', '*ngedumel* "dasar.."', '"gua aduin sobat nih"', '*lirik* "nyesel kan lu"', '"gua mogok lucu"', '*gerutu* "bos galak"', '"ga usah elus2 gua"'],
};
// Bengong natap yang punya sambil ngomong sendiri.
exports.BENGONG = ['"gitu doang, bos?"', '*lirik* "yakin tuh kode?"', '"gua sih bisa. males"', '*hela napas* "dasar manusia"', '"wow. terkesan. dikit"', '*natap* "bos lagi kerja"', '*melongo* "rajin amat"', '"liatin bos ah"', '*bengong* "serius bener"', '*natap lama* "hmm.."', '"ngetik mulu si bos"', '*kedip* "gua diliat ga?"', '*nopang dagu* "oh gitu"', '"bos keren juga ya"', '*melamun* "pika.."'];
// Cadangan menurut apa yang sedang dikerjakan Claude.
exports.UCAPAN = { santai: '*selonjoran* "santai~"', kerja: '*sok sibuk* "bentar.."', senang: '*tos* "beres!" \\o/' };
// Gelinding: berangkat, kejedot pinggir layar, lalu puyeng.
exports.GELINDING = {
    mulai: ['*ancang2* "gelinding ah"', '*muter* "wuhuuu~"', '"liat jurus bola gua"'],
    jedot: ['*DUG* "aduh jidat gua!"', '*BRAK* "tembok sialan"', '*jeduk* "sapa naro ini"', '*DUAK* "sakit woi!"', '"awas lu, tembok"'],
    pusing: ['*puyeng* "kapok gua.."', '*elus jidat* "benjol deh"', '"tembok kurang ajar"'],
};
// Celetukan bola. Yang TERKINI menyebut keadaan klasemen, jadi berhenti dipakai setelah BOLA_BASI.
exports.BOLA_BASI = Date.UTC(2027, 0, 31);
exports.BOLA_TERKINI = [
    '*nendang* "MU juru kunci, wkwk"',
    '*ngakak* "natalan di dasar, MU"',
    '"MU ngincer degradasi ya?"',
    '*bisik* "Poch, tolongin MU.."',
    '"MU 20 dari 20. konsisten"',
    '*sundul* "Arsenal puncak? wah"',
];
exports.BOLA_UMUM = [
    '*nendang* "GOOOL!! eh, kardus"',
    '*nyundul* "gua Ronaldo-nya manul"',
    '"VAR! bolanya ngelawan"',
    '*ngeles* "offside itu fitnah"',
    '*selebrasi* "SIUUU~ meong"',
];
// Paling banyak satu kalimat pendek per cerita; pose-nya di cerita.ts.
exports.CERITA_KATA = {
    bola: '*ngos-ngosan* "udahan ah"',
    kupu: '*buang muka* "ga niat kok"',
    gelas: '*siul* "bukan gua"',
    kopi: '*pemanasan* "oke, gas"',
    gaya: '*pose* "cakep kan"',
    silat: '*gedebuk* "jurus baru"',
    genius: '*main catur* "sekak mat. gampang"',
    diva: '*pingsan* "kegantengan gua"',
    bedtime: '*main hp* "5 menit. janji"',
};
// Menanggapi kerjaan. `temani` untuk tes yang gagal terus: menyemangati, tidak pernah mengejek.
exports.KERJA = {
    lulus: ['*selebrasi* "ijo juga!"', '*tepuk tangan* "akhirnya!"'],
    temani: ['*nemenin* "gua temenin, bos"', '*nempel* "pelan aja, bisa kok"', '*nyodorin minum* "jeda bentar?"'],
    push: ['*melambai* "dadah, kode"', '*melambai* "jalan jauh ya"'],
    tunggu: ['*liat jam* "lama juga ya"'],
};
exports.HARI_KHUSUS = {
    senin: { sapa: ['*nguap* "senin. santai dulu"'], santai: ['*gepeng* "senin itu berat"', '*nyender* "besok aja, bos"'] },
    jumatSore: { sapa: ['*selebrasi* "jumat sore!"'], santai: ['*goyang* "dikit lagi weekend"', '*siul* "beres-beres yuk"'] },
    gajian: { sapa: ['*ngendus* "bau gajian nih"'], santai: ['"gajian? pika dong"', '*ngintip* "dompet lu aman?"', '*ngitung jari* "dikit lagi cair"'] },
};
// Tanggal yang didaftarkan. {l} = namanya, diisi waktu digambar.
exports.ACARA = {
    rayakan: ['*selebrasi* "{l}!"', '*selebrasi* "hari ini {l}!"'],
    santai: ['*siul* "{l} nih"', '*tepuk tangan* "{l}!"'],
    tahunBaru: ['*selebrasi* "selamat tahun baru!"', '*selebrasi* "tahun baru, bos! gua tetep mager"'],
};
// Makin sering diajak ngobrol makin nempel, tapi tetap males dan nyinyir (lihat dekat.ts). Yang dipakai: tingkat sekarang dan semua yang di bawahnya.
exports.DEKAT = [
    { sapa: ['*lirik* "oh, lu. boleh lah"', '*melek 1 mata* "gua kenal lu"'], santai: ['*geser dikit* "duduk. jangan berisik"', '"lu lumayan. dikit"'], elus: ['*pasrah* "boleh, lu temen"'] },
    { sapa: ['*nguap* "gua ga nungguin kok"', '*nyender* "pas, gua butuh sandaran"'], santai: ['*nempel* "lu anget. itu doang"', '*nyender* "sandaran gua lu ya"'], elus: ['*purr* "jangan bilang siapa2"'] },
    { sapa: ['*nempel* "manusia gua. mana pika"', '*melek 1 mata* "bagus, bantal gua dateng"'], santai: ['*nempel* "lu milik gua. sah"', '*nyundul* "gua sayang pika. lu nomor 2"'], elus: ['*merem* "berhenti = gua gigit"'] },
];
// Baru dimunculkan: habis masuk layar dia menyapa sekali. Waktu disembunyikan, kadang pamit.
exports.MASUK = [
    '*nengok* "lu manggil gua, bos?"', '*melambai* "hadir, bos!"', '*nguap* "iya iya, ini dateng"', '*nyengir* "kangen ya?"', '*ngendus* "ada pika ga?"',
    '*celingukan* "mana kerjaannya?"', '*ngos-ngosan* "sampe juga"', '*angkat paw* "absen dulu"', '*kucek mata* "lagi tidur padahal"',
];
// Kenalan pertama kali (lihat kenal.ts).
exports.KENAL = {
    halo: ['*melambai* "nama gua Alexander Maximus von Schwartz the 3rd"', '*nengok* "nama gua Alexander Maximus von Schwartz the 3rd"'],
    halo2: ['"bisa lu panggil alex, lex, bebas"'], // balon kedua: nama panggilannya
    nama: ['*ngendus* "nama lu siapa?"', '*natap* "lu siapa namanya?"'],
    panggil: ['*garuk* "gua panggil lu apa?"', '*natap* "mau dipanggil apa?"'],
    beres: ['*angguk* "oke, bos. gua inget"', '*nyengir* "sip, bos. dicatet"', '*angkat paw* "salam kenal, bos"'],
    lewat: ['*angguk* "yaudah, bos aja"'],
};
exports.PAMIT = ['*melambai* "cabut dulu"', '"dadah, bos"', '"gua ngumpet ya"'];
// Pindah antara rumahnya (terminal) dan desktop (lihat presence.ts).
exports.LUAR = {
    pergi: ['*melambai* "main dulu, bos"', '*pemanasan* "gua keluar bentar ya"', '*nyengir* "jaga rumah, bos"'],
    pulang: ['*ngos-ngosan* "pulang. luar berisik"', '*ngulet* "rumah. akhirnya"', '*selonjoran* "cukup. sosial gua abis"'],
    belum: ['*ngangkat bahu* "alex desktop belum dipasang. gua di sini aja"'], // aplikasinya tidak ada di komputer ini
    toClaude: ['*melambai* "ke claude dulu, bos"', '*pemanasan* "gua mandorin claude bentar"'],
    noClaude: ['*ngangkat bahu* "claude code lagi tutup. gua di sini aja"'], // no session of it is open
};
// With his own furniture (furniture.ts). The gesture is always the one he makes there.
exports.PERABOT = {
    food: ['*nyam* "mangkuk gua, aturan gua"', '*nyam* "resto paling deket"', '*nyam* "jangan diliatin"', '"pika kering. klasik"'],
    water: ['*minum* "air putih, bos juga"', '*glek* "seger. gratis lagi"', '*glek* "kadar air manul: aman"'],
    nest: ['"kasur gua. antre"', '"di sini gua jenius"', '"jam kerja gua di kasur"'],
    couch: ['"sofa ini udah milih gua"', '"duduk itu olahraga juga"', '"geser? ga denger"'],
    lounge: ['"gua ga tidur. gua selonjoran"', '"ini namanya manajemen energi"', '"sini, sebelahan. gratis"', '"mata melek, badan libur"', '"cerita dong. gua lagi kosong"', '"posisi terbaik buat mikir"'],
    ball: ['*tepok bola* "gocek dikit"', '*tepok bola* "latihan, bukan main"'],
    toy: ['"mainan ini nantangin gua"', '"riset fisika. serius"', '"dia duluan yang mulai"'],
    // The things of one place, see pieces.ts.
    swing: ['"dorongin. cape sendiri"', '"ini riset gravitasi"', '"tinggi dikit lagi, bulan"'],
    slide: ['"minggir. gua turun"', '"naik cape, turun sah"', '"sekali doang. bohong"'],
    sandbox: ['"proyek properti. rahasia"', '"ini istana, bukan toilet"', '"nyari pika. arkeologi"'],
    pot: ['"pot ini goyang sendiri"', '"bukan gua. gravitasi"', '"dia lompat. gua saksi"'],
    flowers: ['"wangi. bukan pika"', '"kebun gua. jangan dipetik"'],
    beanbag: ['"kursi ini nelen gua"', '"bangun dari sini mustahil"'],
    scratcher: ['"manikur. jangan ganggu"', '"sofa lu aman. hari ini"', '"asah pena dulu"'],
    tv: ['"dokumenter pika. nangis gua"', '"spoiler: pikanya lolos"', '"remote-nya gua dudukin"'],
    chair: ['"rapat direksi. muter dulu"', '"CEO juga begini. yakin"', '"dunia yang muter, bukan gua"'],
    mug: ['"ini gelas. tadinya"', '"uji meja. standar ISO"', '"dia mau jatuh. gua bantu"'],
    paperbox: ['"arsip penting. gua dudukin"', '"lembar ini ga perlu"', '"laporan lu anget. sama2"'],
    lamp: ['"matahari cabang kantor"', '"anget. gua lembur di sini"'],
    rail: ['"kota gua. dari sini keliatan"', '"gua ga oleng. anginnya"'],
    antenna: ['"dipukul dikit. teknisi nih"', '"sinyal pika: dua bar"'],
    line: ['"kaos kaki ini mulai duluan"', '"jemuran lu nantangin"'],
    mat: ['"tiket planetarium: gratis"', '"langit lagi tayang"'],
    toBed: ['*nguap* "kasur, gua dateng"', '*nguap* "tutup toko dulu"', ''],
    pour: ['"kosong. gua lagi yg isi"', '"swalayan. as usual"', '"gua babu gua sendiri"'],
    emptyFood: ['"mangkuk gua bunyi. kosong"', '"bos, ini mangkuk apa cermin"'],
    emptyWater: ['"air gua nguap semua, bos"', '"mangkuk minum gua gurun"'],
    thanksFood: ['*nyam* "nah, gitu dong bos"', '*nyam* "lu boleh tinggal di sini"'],
    thanksWater: ['*glek* "makasih, bos"', '*glek* "pelayanan bintang lima"'],
    homeFood: ['"pulang demi mangkuk. ya gitu"', '"laper. luar ga ada mangkuk"'],
    homeWater: ['"haus. desktop lu gersang"', '"gua pulang cuma buat air"'],
    homeSleep: ['*nguap* "capek. kasur gua mana"', '*nguap* "shift gua kelar"'],
};
// Menurut latar yang sedang tampil. Aksinya sekaligus kegiatannya: yang mengetik berjalan dulu ke mejanya (lihat tempat.ts dan kucing.ts).
// `kering` = tidak hujan, siang atau malam. `petir` ditambahkan di atas `hujan`.
exports.TEMPAT = {
    kamar: {
        selalu: ['*selonjoran* "kasur mah buat pajangan"', '"kasur itu kantor gua"', '*selimutan* "5 menit. jam siapa?"', '*nyodorin bantal* "rapat rebahan"', '*ngumpetin snack* "ga ada apa2"', '*gepeng* "karpet gua, jangan injek"', '*masuk kardus* "kamar dalam kamar"', '*ngelamun* "mimpi, tapi melek"', '*guling* "beresin kasur itu mitos"'],
        siang: ['*nengok jendela* "silau. tutup aja"', '*nguap* "siang2 di kasur. sah"'],
        malam: ['*merem* "lampunya lu aja"', '*matiin lampu* "bos juga, tidur"', '*meringkuk* "mode hemat daya"'],
        hujan: ['*denger hujan* "lullaby gratis"', '*selimutan* "hujan. libur resmi"', '*nengok jendela* "hujan. mager sah"'],
        petir: ['*selimutan* "gua ga takut. dingin"'],
    },
    taman: {
        kering: ['*guling* "rumput > kasur"', '*gegulingan* "mandi rumput ini"', '*guling* "gatel dikit, worth it"', '*ngendus bunga* "wangi. bukan pika"', '*ngincer semut* "jalan lu miring"', '*nyender pohon* "sinyalnya enak sini"', '*kunyah rumput* "kurang garam"', '*nendang bola* "rumputnya offside"'],
        siang: ['*berjemur* "gua panel surya"', '*kupu-kupu* "woi, idung bukan parkiran"', '*telentang* "awannya mirip pika"', '*ngitung burung* "tujuh. ga ada kurir"'],
        malam: ['*denger jangkrik* "band indie, gratis"', '*ngincer kunang2* "lampu kok terbang"', '*liat bulan* "lampu taman gede amat"', '*ngejar kunang2* "woi, idung gua"'],
        hujan: ['*merinding* "rumput basah. ogah guling"', '*masuk kardus* "ini payung riset gua"', '*manyun* "siapa nyiram taman?"', '*slurp* "mandi, ga sengaja"', '"paw gua becek. salah lu"', '*pake payung* "gua ga larut. ogah aja"'],
        petir: ['*tutup kuping* "langit lagi debat"', '*panik* "itu blitz siapa?!"'],
    },
    kerja: {
        selalu: ['*ngoding* "compile pake feeling"', '*sok sibuk* "bug lu gua pindahin"', '*ngoding* "test itu buat manusia"', '*ngoding* "O(log n). eh, meong"', '*ngoding* "beres dari tadi. ssst"', '*ngetik* "asdfgh. deep work"', '*ngoding* "jangan liat, masih beta"', '*jaga keyboard* "enter punya gua"', '*geser gelas* "meja lu kepenuhan"', '*beresin kertas* "penting. kosong sih"', '*garuk* "siapa nulis ini? oh, gua"', '*pura2 mikir* "rapatnya bisa chat"', '*nulis rumus* "bug lu kelar di sini"'],
        siang: ['*ngecap absen* "masuk. lembur"', '*ngoding* "meeting? gua lagi fokus"'],
        malam: ['*ngoding* "lembur itu pilihan. salah"', '*kucek mata* "layar lu silau, bos"', '*ngantuk* "commit besok aja"'],
        hujan: ['*denger hujan* "white noise premium"', '*ngoding* "hujan. alesan ga pulang"'],
        petir: ['*jaga keyboard* "petir. save dulu"'],
    },
    atap: {
        kering: ['*ngelamun* "gedung itu gua beli. nanti"', '*pose* "skyline, gua. sempurna"', '*ngintip jemuran* "kaos lu kering?"', '*natap* "macet dari sini lucu"', '"kota segede ini, pikanya mana"'],
        siang: ['*berjemur* "kasur plus matahari"', '*liat burung* "parkir liar tuh"', '*kipas-kipas* "panas. males turun"'],
        malam: ['*liat bintang* "itu rasi pika. sumpah"', '*liat bintang* "ada yg jatoh. minta pika"', '*liat bintang* "udah tua. sama kok"', '*liat bulan* "384.400 km. kira2"', '*telentang* "planetarium gratis"', '*ngitung lampu kota* "1204. ulang ah"', '*neropong* "itu bintang apa kulkas"'],
        hujan: ['*celingukan* "bintangnya neduh ya"', '*merinding* "atapnya bocor. oh iya"', '*masuk kardus* "atap buat atap"', '*ngelirik jemuran* "bodo amat"', '*payungan* "VIP, sendirian"'],
        petir: ['*tutup kuping* "cari antena lain"', '*panik* "turun yuk. ini serius"'],
    },
};
// Guling di luar waktu hujan: tetap jadi, tapi ngomel.
exports.BASAH = ['*guling* "basah woi! terlanjur"', '*guling* "becek! salah siapa nih"', '*gelinding* "hujan. nyesel gua"'];
exports.INGAT = 10; // kalimat terakhir yang tidak boleh keluar lagi dulu
// Pilih grup menurut bobotnya, lalu satu kalimat yang belum lama ini dipakai.
function pilihKata(grup, b, riwayat, acak) {
    const saring = (terlarang) => grup.map(g => ({ bobot: g.bobot, isi: (g.isi ?? []).filter(s => (HANYA[s]?.includes(b) ?? true) && (0, schedule_1.fits)((0, aksi_1.lakonUntuk)(s), b) && !terlarang.includes(s)) })).filter(g => g.isi.length > 0);
    let sisa = saring(riwayat);
    if (sisa.length === 0)
        sisa = saring(riwayat.slice(-1));
    if (sisa.length === 0)
        return riwayat.at(-1) ?? '*selonjoran* "santai~"';
    let r = acak() * sisa.reduce((n, g) => n + g.bobot, 0);
    const isi = (sisa.find(g => (r -= g.bobot) < 0) ?? sisa.at(-1)).isi;
    return isi[Math.min(isi.length - 1, Math.floor(acak() * isi.length))];
}
