// Semua kalimat Wingman. Tambah atau ubah di sini, lalu tulis terjemahannya di en.ts.
// Gayanya: *aksi* "ucapan", pendek, paling banyak dua baris balon (dijaga oleh ucapan.test.ts).
import type { Mood } from '../types'
import type { Antic } from './antics'
import type { Kedatangan, Situasi } from './kebiasaan'

export const LEBAR_TEKS = 21 // lebar isi balon

// Potong kalimat per kata supaya tiap barisnya dapat garis kiri.
export function bungkus(teks: string, lebar: number): string[] {
  return teks.split(' ').reduce<string[]>((baris, kata) => {
    const akhir = baris.at(-1)
    if (akhir !== undefined && `${akhir} ${kata}`.length <= lebar) baris[baris.length - 1] = `${akhir} ${kata}`
    else baris.push(kata)
    return baris
  }, [])
}

export type Bagian = 'subuh' | 'pagi' | 'siang' | 'sore' | 'malam' | 'tengahMalam'

export function bagian(jam: number): Bagian {
  if (jam >= 23 || jam < 4) return 'tengahMalam'
  if (jam < 6) return 'subuh'
  if (jam < 11) return 'pagi'
  if (jam < 15) return 'siang'
  return jam < 18 ? 'sore' : 'malam'
}

type Isi = readonly string[]
export type Topik = 'sapa' | 'santai' | 'makan' | 'bersih' | 'guling' | 'ekor' | 'nguap' | 'elus' | 'gerutu'

// Tema per hari, urut dari Minggu (Date.getDay()).
export const HARIAN: readonly Record<'sapa' | 'santai' | 'makan' | 'bersih' | 'guling' | 'elus', Isi>[] = [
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
    santai: ['"gua awasin. gua nilai"', '"selasa serius? coba buktiin"', '*manggut* "lumayan, buat lu"'],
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
]

// Kalimat hari yang cuma pantas di bagian waktu tertentu.
const HANYA: Record<string, readonly Bagian[]> = {
  '*nyam* "brunch dulu"': ['pagi', 'siang'],
  '*nyam* "bekal enak"': ['pagi', 'siang', 'sore'],
  '*nyam* "bekal selasa"': ['pagi', 'siang', 'sore'],
  '*slurp* "cuci muka dulu"': ['subuh', 'pagi'],
  '*slurp* "mau nongkrong"': ['sore', 'malam'],
  '*purr* "pulang cepet yuk"': ['siang', 'sore'],
  '"elus sampe sore"': ['pagi', 'siang'],
}

// One line for each of the newer routines; the *action* is what makes him perform it. Same names and lines as the terminal edition.
export const ANTIC_LINE = {
  melt: '*meleleh* "gua cair. bukan males"',
  faint: '*pingsan* "lanjutin tanpa gua"',
  chess: '*main catur* "skakmat. bosen"',
  formula: '*nulis rumus* "apa? gua ga nulis apa2"',
  readBook: '*baca buku* "udah tau endingnya"',
  phone: '*main hp* "satu video lagi"',
  fireflies: '*kejar kunang-kunang* "lampu kok terbang"',
  sneeze: '*bersin* "ada yg ngomongin gua"',
  hiccup: '*cegukan* "hik. diem lu"',
  mirror: '*ngaca* "masih yg terganteng"',
  crown: '*pake mahkota* "sujud secukupnya"',
  umbrella: '*pake payung* "gua ga larut, cuma ogah"',
  brushTeeth: '*sikat gigi* "taring itu investasi"',
  telescope: '*neropong* "itu bintang apa kulkas"',
  meditate: '*meditasi* "kosongin pikiran. gampang"',
  iceCream: '*makan es krim* "aw. otak gua beku"',
  guitar: '*main gitar* "lagu galau buat pika"',
  slowClap: '*tepuk pelan* "wow. hebat. banget"',
  eyeRoll: '*muter mata* "iya. terserah lu"',
  cook: '*masak* "chef bintang tujuh"',
} as const satisfies Record<Antic, string>

export const PER_WAKTU: Record<Bagian, Record<Topik, Isi>> = {
  subuh: {
    sapa: ['*kucek mata* "subuh, bos"', '*ngulet* "ayam aja belum"', '*bisik* "pagi buta nih"', '*melek sebelah* "udah bangun?"'],
    santai: ['*merinding* "dingin ya"', '"sepi, enak buat mikir"', '*nengok jendela* "masih gelap"', '"ayam belum kerja, lu udah"', '*meringkuk* "selimut mana"', '*nunggu* "matahari mana"', ANTIC_LINE.meditate],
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
    santai: ['*jemur badan* "anget~"', '"udah sarapan belum?"', '*ngitung burung* "tiga.."', '"kopi dulu, baru ngoding"', '*nengok* "rencana? palingan wacana"', '"otak masih seger, gas"', '*nyender* "matahari enak"', ANTIC_LINE.mirror, ANTIC_LINE.sneeze],
    makan: ['*nyam* "sarapan dulu"', '*nyam* "lu sarapan juga ya"', '*lahap* "pika pagi, seger"', '*nyam* "modal buat hari ini"', '*kunyah* "bubur pika, diaduk"', '*nyam* "nambah, masih pagi"'],
    bersih: ['*slurp* "mandi pagi"', '*slurp* "dandan dulu"', '*slurp* "bekas bantal nih"', '*slurp* "biar seger"', '*usap muka* "belek ilang"', ANTIC_LINE.brushTeeth],
    guling: ['*guling* "senam pagi"', '*gedebuk* "pemanasan"', '*muter* "semangat pagi!"', '*guling* "peregangan, bos"', '*gelinding* "kena matahari"'],
    ekor: ['*HAP* "olahraga pagi"', '*muter* "pagi, ekor!"', '*kejar* "kardio dulu"', '"ekor gua udah bangun"'],
    nguap: ['*nguaaap* "pagi, bos"', '*ngulet* "enak tidurnya"', '*hoahm* "udah pagi ya"', '*nguap* "lima menit.. eh"', '*melek* "sarapan mana?"'],
    elus: ['*purr* "sarapan elusan"', '*purr* "mood gua naik"', '*nyundul* "pagi juga, bos"'],
    gerutu: ['*hiss* "snooze dulu!"', '"alarm gua bukan lu!"', '*tarik selimut* "nanti!"'],
  },
  siang: {
    sapa: ['*kipas-kipas* "siang, bos"', '*melek dikit* "udah siang"', '*angkat paw* "siang! makan?"', '*nyender* "halo, siang"'],
    santai: ['*kipas-kipas* "gerah"', '"makan siang jangan skip"', '*nyari adem* "lantai enak"', '*merem melek* "jam ngantuk"', '"minum air, jangan kopi"', '*ngelamun* "es batu.."', '"AC-nya gedein dong"', ANTIC_LINE.iceCream, ANTIC_LINE.melt],
    makan: ['*nyam* "makan siang!"', '*nyam* "lu udah makan?"', '*lahap* "pika bakar siang"', '*nyam* "istirahat makan"', '*nyam* "warteg manul buka"', '*kunyah* "abis ini ngantuk"'],
    bersih: ['*slurp* "lap keringet"', '*slurp* "bulu gua lepek"', '*slurp* "ngadem dulu"', '*slurp* "touch up siang"'],
    guling: ['*guling* "ngusir ngantuk"', '*gelinding* "nyari adem"', '*gedebuk* "lantai adem~"', '*muter* "jadi kipas"'],
    ekor: ['*HAP* "biar ga ngantuk"', '*kejar* "eh, keringetan"', '*muter* "kipas ekor"', '"ekor, siang-siang rusuh"'],
    nguap: ['*nguaaap* "tidur siang mantap"', '*hoahm* "kesiangan gua"', '*ngulet* "masih siang?"', '*nguap* "abis makan sih"'],
    elus: ['*purr* "pelan, gerah"', '*purr* "bikin ngantuk lu"', '*nyundul* "makan siang yuk"'],
    gerutu: ['*hiss* "jam tidur siang!"', '"siang itu buat merem!"', '*grr* "gua baru lelap"'],
  },
  sore: {
    sapa: ['*ngulet* "sore, bos"', '*lompat* "sore! main yuk"', '*melambai* "sore, masih kuat?"', '*nyengir* "eh, udah sore"'],
    santai: ['*liat langit* "jingga~"', '"ngopi sore, yuk"', '*nengok* "progres? ada?"', '"commit dulu, udah sore"', '*nunggu* "tukang bakso mana"', '*selonjoran* "adem ya sore"', '"regangin punggung, bos"', ANTIC_LINE.guitar, ANTIC_LINE.readBook],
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
    santai: ['*mata bulet* "gelap, asik"', '"makan malem jangan lupa"', '*denger jangkrik* "krik"', '"redupin layar, bos"', '*nemenin* "santai, ada gua"', '*liat bulan* "gede ya"', '"besok juga bisa, loh"', ANTIC_LINE.chess, ANTIC_LINE.telescope, ANTIC_LINE.fireflies],
    makan: ['*nyam* "makan malem"', '*nyam* "pika bakar, wangi"', '*nyam* "nasi goreng pika"', '*lahap* "seharian laper"', '*nyam* "lu makan juga sana"', '*kunyah* "pecel manul"', ANTIC_LINE.cook],
    bersih: ['*slurp* "bersih sebelum bobo"', '*slurp* "cuci kaki dulu"', '*slurp* "skincare malem"', '*slurp* "hari yang panjang"', ANTIC_LINE.brushTeeth],
    guling: ['*guling* "energi malem!"', '*wuss* "ninja manul"', '*gedebuk* "maaf, tetangga"', '*muter* "disko dikit"'],
    ekor: ['*ngendap* "mangsa malem"', '*HAP* "kena dalam gelap"', '*kejar* "ronde malem"', '"ekor gua nyala, sumpah"'],
    nguap: ['*nguaaap* "udah malem ya"', '*hoahm* "gua kelewat apa?"', '*ngulet* "shift malem mulai"', '*nguap* "bulan udah nongol"'],
    elus: ['*purr* "nina boboin dong"', '*nempel* "temenin gua"', '*purr* "capek ya lu"'],
    gerutu: ['*hiss* "udah malem, woi!"', '"gua tidur duluan tau!"', '*matiin lampu* "ssst!"'],
  },
  tengahMalam: {
    sapa: ['*bisik* "belum tidur, bos?"', '*mata nyala* "shift malem ya"', '*ngintip* "jam segini?"', '*pelan-pelan* "ssst, pada bobo"'],
    santai: ['*bisik* "sepi banget"', '"tidur gih, besok lanjut"', '*denger suara* "itu apa?"', '*ngeronda* "aman, bos"', '"bug-nya ga kabur kok"', '*liat jam* "waduh"', '"yang bangun kita doang"', '*nyender* "jangan maksain ya"', ANTIC_LINE.phone, ANTIC_LINE.formula],
    makan: ['*nyam* "ngemil tengah malem"', '*kresek* "ssst, ngemil"', '*buka kulkas* "ada pika?"', '*nyam* "indomie rasa pika"', '*nyam* "diet mulai besok"', '*ngunyah pelan* "jangan bilang"', '*nyam* "laper malem, wajar"', '*jilat bibir* "sahur kecepetan"'],
    bersih: ['*slurp* "mandi tengah malem"', '*slurp pelan* "ssst"', '*slurp* "nunggu ngantuk"', '*slurp* "biar mimpi indah"'],
    guling: ['*guling pelan* "ssst"', '*gedebuk* "ups, berisik"', '*wuss* "zoomies malem!"', '*guling* "ga bisa bobo"'],
    ekor: ['*HAP* "eh, ekor sendiri"', '*ngendap* "ada bayangan!"', '*kejar* "hantu? oh, ekor"', '*muter pelan* "gabut gua"'],
    nguap: ['*nguaaap* "kok lu masih ada"', '*hoahm* "jam berapa sih"', '*nguap* "tidur yuk, bos"', '*melek* "laper malem nih"'],
    elus: ['*purr* "abis ini tidur ya lu"', '*nempel* "lu ga ngantuk?"', '*purr pelan* "gua jagain"'],
    gerutu: ['*hiss* "tengah malem, woi!"', '"lu ga tidur, gua tidur!"', '*tutup muka* "besok aja!"'],
  },
}

// What makes him him: vain, gossipy, argues for sport, full of half-baked ideas, hot-headed for a second. Jabs go to habits,
// choices and code, never to bodies, looks, beliefs, illness or real people. Idle talk only, never comfort or health lines.
export const BITE = {
  vain: [
    '*pose* "bintang acaranya: gua"',
    '"cermin aja kagum"',
    '*kedip* "jangan naksir ya"',
    '"pujiannya mana? gua tunggu"',
    '*pamer ekor* "karya seni"',
    '"cukup soal lu. soal gua?"',
    '*ngaca* "kasian yg bukan gua"',
    '"gua bukan sombong. akurat"',
  ],
  gossip: [
    '*bisik* "tu orang rapat mulu"',
    '*lirik* "nama variabel apaan tuh"',
    '"final_v3_fix? serius?"',
    '*nyengir* "gua ga gosip. gua arsip"',
    '*ngitung jari* "tab lu 40, bos"',
    '*natap sinis* "commit kok isinya asdf"',
    '*bisik* "yg review pasti pasrah"',
    '*geleng* "todo dari taun lalu"',
    '*lirik* "gua ga ngomong apa2"',
  ],
  debate: [
    '"tapi kalo kebalikannya gimana?"',
    '*miring* "setuju. makanya gua bantah"',
    '"mending A? gua bela B"',
    '*nopang dagu* "argumen lu bolong"',
    '"yakin? gua bisa debat dua2nya"',
    '*nyengir* "gua cuma nanya. kok panik"',
  ],
  ideas: [
    '*mata berbinar* "startup kardus!"',
    '*mikir* "sewa bayangan. jenius"',
    '"ide gua 12. kelar 0"',
    '*nulis rumus* "proyek baru! ..bosen"',
    '"rutinitas? gua alergi"',
    '*melamun* "kalo ikan bisa ngoding?"',
    '*pose* "manul: makhluk unggul"',
    '*mikir* "eh, tadi bahas apa"',
  ],
  fire: [
    '*ketuk kaki* "lama bgt sih"',
    '*kuda-kuda* "tanding ulang!"',
    '"gua duluan. titik"',
    '*hiss* "kesel! ..udah lupa"',
    '"gas dulu, mikir belakangan"',
    '"kalah? itu pemanasan"',
    '*jaga pos* "ganggu bos? lawan gua"',
  ],
} as const satisfies Record<string, Isi>

// Pantas kapan saja.
export const UMUM: Record<Exclude<Topik, 'sapa'>, Isi> = {
  santai: ['*selonjoran* "santai~"', '*ngeliatin kursor* "lucu"', '*kedip pelan* "aman kok"', '*pasang kuping* "ngetik apa?"', '"gua bantu doa ya"', '*duduk bulet* "gua roti"', '*bengong* "mikirin pika"', '"tes ijo? kebetulan kali"'],
  makan: ['*nyam* "pika emang juara"', '*lahap* "jangan minta ya"', '*nyam* "resep rahasia"', '*nyodorin pika* "mau?"'],
  bersih: ['*slurp* "bulu itu aset"', '*slurp* "ganteng itu beban"', '*slurp* "jangan ngintip"', '*slurp* "dikit lagi rapi"'],
  guling: ['*gelinding* "wuhuu"', '*guling* "gua donat"', '*gedebuk* "gapapa, sengaja"', '*muter* "liat gua, bos"'],
  ekor: ['"sini lu, ekor!" *HAP*', '*muter* "ekor siapa ini"', '*ngintai* "dikit lagi.."', '*HAP* "meleset, tes doang"', '*gigit pelan* "aduh, ekor gua"'],
  nguap: ['*nguaaap* "hoaahm~"', '*ngulet* "mimpi pika tadi"', '*nguap* "gua kelewat apa"'],
  elus: ['*purr* "gua suka ini"', '*merem* "terusin, bos"', '*nyundul* "selera lu bagus"'],
  gerutu: ['*hiss* "apaan sih!"', '"ganggu aja" *cakar*', '"lagi mimpi pika!" *grr*', '*tutup kuping* "5 menit lagi"', '*buang muka* "males ah"'],
}

// Ngobrol dengan sobat di ujung kanan.
export const VINYL: Record<'santai' | 'makan' | 'ekor' | 'pergi' | 'pulang' | 'sampai' | 'nyampe', Isi> = {
  santai: ['*nyolek* "sobat, woi"', '*bisik* "sobat, gosip dong"', '*nyender* "sobat asik ya"', '*nengok* "sobat, lagu apa?"'],
  makan: ['*nyodorin pika* "mau, sobat?"', '*nyam* "sobat, bagi dua"', '*nyam* "ini punya gua, sobat"'],
  ekor: ['*pamer* "ekor gua nih"', '*HAP* "sobat, liat ga?"', '*muter* "sobat, itungin"'],
  pergi: ['*endap-endap* "sobat~"', '*jalan santai* "main ah"', '*lari kecil* "sobat, tunggu"', '*patroli* "cek sebelah sana"'],
  pulang: ['*balik badan* "cabut ah"', '*melambai* "dah, sobat"', '*jalan pulang* "capek juga"', '*patroli* "balik ke pos"'],
  sampai: ['"sobat! main yuk" *lompat*', '*nyundul* "halo, sobat"', '*duduk* "geser dong, sobat"', '*ngos-ngosan* "sobat, minum"'],
  nyampe: ['*ngos-ngosan* "nyampe.."', '*duduk* "home sweet home"', '*selonjor* "pos gua aman"', '*ngelap jidat* "jauh juga"'],
}
export const VINYL_MALAM: Partial<Record<keyof typeof VINYL, Isi>> = {
  santai: ['*bisik* "sobat, begadang?"', '*nyolek* "sobat, tidur yuk"'],
  makan: ['*bisik* "sobat, ngemil?"', '*nyam* "rahasia ya, sobat"'],
  pergi: ['*jinjit* "ssst, ronda"', '*ngendap* "sobat bobo ga ya"'],
  pulang: ['*jinjit* "sobat ngantuk"', '*nguap* "balik, mau bobo"'],
}

// Komentar soal keadaan sekarang dan kebiasaan yang punya.
export const PER_SITUASI: Record<Situasi, Partial<Record<Topik, Isi>>> = {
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
    santai: ['*geleng* "begadang mulu lu"', '"tim begadang, hadir"', '*nyodorin bantal* "nih"', '"begadang bukan prestasi"', '"kebiasaan deh lu"'],
    makan: ['*nyam* "bekal begadang"', '*nyam* "ngemil lagi, begadang"'],
    bersih: ['*slurp* "ritual begadang"'],
  },
  tumben: {
    santai: ['*liat jam* "tumben lu"', '"ga biasanya jam segini"', '*heran* "jadwal baru, bos?"', '*nengok* "tumben. ada maunya?"'],
    makan: ['*nyam* "tumben ada temen"'],
    bersih: ['*slurp* "tamu? gua dandan dulu"'],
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
    santai: ['*manggut* "jam rajin lu nih"', '"jadwal lu ketebak, bos"', '*duduk manis* "kayak biasa"', '"jam segini pasti ada lu"'],
    bersih: ['*slurp* "rutinitas kita"'],
  },
}

// Menyambut yang baru datang. {n} = berapa hari tidak ketemu.
export const SAMBUTAN: Record<Exclude<Kedatangan['jenis'], 'hariBaru'>, Isi> = {
  lama: ['*lari* "{n} hari ke mana aja!"', '*nyundul* "kangen, {n} hari"', '*pura-pura lupa* "siapa ya"', '*ngambek dikit* "lama amat"', '*lompat* "balik juga lu!"'],
  kurangTidur: ['*nengok* "semalem begadang ya"', '*nyodorin kopi* "melek, bos"', '"tidur berapa jam lu?"', '*nyipit* "maraton serial ya"'],
  telat: ['*liat jam* "telat nih, bos"', '*ketok meja* "baru dateng?"', '"gua udah nungguin tau"'],
  kepagian: ['*kaget* "cepet amat hari ini"', '*kucek mata* "lebih awal ya"', '"rajin? pencitraan nih"'],
  habisIstirahat: ['*tepuk tangan* "gitu dong"', '*manggut* "istirahat, pinter"', '*nyengir* "seger? kodenya belum"', '"nah, baru sehat"'],
  balik: ['*nengok* "eh, udah balik"', '*melambai* "lanjut, bos?"', '*geser* "kursi lu gua jagain"', '"gua jaga pos tadi"'],
}

// Dipanggil namanya, sedang mikir jawaban, dan kalau modelnya tidak bisa dihubungi.
export const NYAUT: Isi = ['*nengok* "apa, bos?"', '*kuping naik* "hadir!"', '*nyaut* "manggil gua, bos?"', '"iya bos, kenapa?"', '*angkat paw* "siap, bos"', '*ngulet* "ada apa, bos?"', '*kedip* "kangen ya, bos?"']
export const MIKIR: Isi = ['*pura-pura mikir* "hmm"', '*nguap* "males mikir.."', '*garuk kuping* "apa ya.."', '*merem* "ribet amat.."', '*ngitung kumis* "hmm"']
export const GAGAL: Isi = ['*bengong* "otak gua libur"', '*nguap* "males, ulang dong"', '*garuk* "lupa, tanya lagi"']

// Celetukan untuk tiap tingkah.
export const TINGKAH = {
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
} as const satisfies Record<string, Isi>

// Lying about, awake: "selonjoran" is not sleeping. `more` comes while he lies there, so it brings no gesture of its own.
export const LOUNGE = {
  start: ['*selonjoran* "melek kok ini"', '*selonjoran* "badan libur"', '*selonjoran* "sini, sebelahan"'],
  more: ['"gua ga tidur ya"', '"cerita dong, bos"', '"posisi buat mikir"', '"manajemen energi"'],
} as const satisfies Record<string, Isi>

// Disuruh pindah: waktu berangkat, sesampainya, dan betenya kalau diusir.
export const SURUHAN = {
  // Waktu berangkat: ngedumel.
  sini: ['*lari kecil* "iya iya"', '*nyamperin* "otw, bos"', '*jalan* "apa lagi nih"', '*dumel* "baru juga pw"', '*ngos-ngosan* "jauh amat"', '"manggil mulu lu"', '*nyeret kaki* "males.."', '"awas kalo receh"'],
  sampaiSini: ['*duduk* "nih, udah sini"', '*nyender* "kangen ya?"', '*nengok* "kenapa, bos?"', '*napas* "nyampe juga"'],
  // Sesampainya: penasaran kalau dipanggil, bete kalau diusir.
  penasaran: ['*ngintip* "lagi apa sih?"', '*nyipit* "ada pika ya?"', '"mau curhat ya lu?"', '*ngendus* "bau snack nih"', '"error lagi ya, bos?"', '*miring* "ada gosip apa?"', '"kok diem? ngomong"', '*nunggu* "trus apa?"', '"jangan bilang iseng"'],
  sono: ['*manyun* "iya, minggir"', '*mendengus* "galak amat"', '*jalan lesu* "ya udah.."', '*dumel* "diusir lagi"', '"salah gua apa coba"', '*nendang kerikil* "huh"', '"tadi manggil, skrg.."', '"ngalangin apaan sih"'],
  sobat: ['*lari kecil* "oke, sobat!"', '"ya udah, kerja sono"', '*dumel* "gua ke sobat"', '*manyun* "sobat lebih paham seni"', '"awas kangen ya"'],
  sampaisobat: ['"sobat, gua diusir"', '*nyender* "gosip yuk"', '"sobat, bos sibuk"', '*duduk* "main yuk, sobat"'],
  bete: ['*buang muka* "bete gua"', '*manyun* "jahat lu, bos"', '*hmph* "males sama lu"'],
  dumel: ['"awas nanti manggil"', '*ngedumel* "dasar.."', '"gua aduin sobat nih"', '*lirik* "nyesel kan lu"', '"gua mogok lucu"', '*gerutu* "bos galak"', '"ga usah elus2 gua"'],
} as const satisfies Record<string, Isi>

// Bengong natap yang punya sambil ngomong sendiri.
export const BENGONG: Isi = ['"gitu doang, bos?"', '*lirik* "yakin tuh kode?"', '"gua sih bisa. males"', '*hela napas* "dasar manusia"', '"wow. terkesan. dikit"', '*natap* "bos lagi kerja"', '*melongo* "rajin amat"', '"liatin bos ah"', '*bengong* "serius bener"', '*natap lama* "hmm.."', '"ngetik mulu si bos"', '*kedip* "gua diliat ga?"', '*nopang dagu* "oh gitu"', '"bos keren juga. dikit"', '*melamun* "pika.."']

// Cadangan menurut apa yang sedang dikerjakan Claude.
export const UCAPAN: Record<Mood, string> = { santai: '*selonjoran* "santai~"', kerja: '*sok sibuk* "bentar.."', senang: '*tos* "beres!" \\o/' }

// Gelinding: berangkat, kejedot pinggir layar, lalu puyeng.
export const GELINDING = {
  mulai: ['*ancang2* "gelinding ah"', '*muter* "wuhuuu~"', '"liat jurus bola gua"'],
  jedot: ['*DUG* "aduh jidat gua!"', '*BRAK* "tembok sialan"', '*jeduk* "sapa naro ini"', '*DUAK* "sakit woi!"', '"awas lu, tembok"'],
  pusing: ['*puyeng* "kapok gua.."', '*elus jidat* "benjol deh"', '"tembok kurang ajar"'],
} as const satisfies Record<string, Isi>

// Celetukan bola. Yang TERKINI menyebut keadaan klasemen, jadi berhenti dipakai setelah BOLA_BASI.
export const BOLA_BASI = Date.UTC(2027, 0, 31)
export const BOLA_TERKINI = [
  '*nendang* "MU juru kunci, wkwk"',
  '*ngakak* "natalan di dasar, MU"',
  '"MU ngincer degradasi ya?"',
  '*bisik* "Poch, tolongin MU.."',
  '"MU 20 dari 20. konsisten"',
  '*sundul* "Arsenal puncak? wah"',
] as const satisfies Isi
export const BOLA_UMUM = [
  '*nendang* "GOOOL!! eh, kardus"',
  '*nyundul* "gua Ronaldo-nya manul"',
  '"VAR! bolanya ngelawan"',
  '*ngeles* "offside itu fitnah"',
  '*selebrasi* "SIUUU~ meong"',
] as const satisfies Isi

// Paling banyak satu kalimat pendek per cerita; pose-nya di cerita.ts.
export const CERITA_KATA = {
  bola: '*ngos-ngosan* "udahan ah"',
  kupu: '*buang muka* "ga niat kok"',
  gelas: '*siul* "bukan gua"',
  kopi: '*pemanasan* "oke, gas"',
  gaya: '*pose* "museum mana nih"',
  silat: '*gedebuk* "jurus baru"',
} as const satisfies Record<string, string>

// Menanggapi kerjaan. `temani` untuk tes yang gagal terus: menyemangati, tidak pernah mengejek.
export const KERJA = {
  lulus: ['*selebrasi* "ijo juga!"', '*tepuk tangan* "akhirnya!"'],
  temani: ['*nemenin* "gua temenin, bos"', '*nempel* "pelan aja, bisa kok"', '*nyodorin minum* "jeda bentar?"'],
  push: ['*melambai* "dadah, kode"', '*melambai* "jalan jauh ya"'],
  tunggu: ['*liat jam* "lama juga ya"'],
} as const satisfies Record<string, Isi>

// Hari yang ada rasanya sendiri: Senin mager, Jumat sore semangat, akhir bulan soal gajian.
export type Khusus = 'senin' | 'jumatSore' | 'gajian'
export const HARI_KHUSUS: Record<Khusus, { sapa: Isi; santai: Isi }> = {
  senin: { sapa: ['*nguap* "senin. santai dulu"'], santai: ['*gepeng* "senin itu berat"', '*nyender* "besok aja, bos"'] },
  jumatSore: { sapa: ['*selebrasi* "jumat sore!"'], santai: ['*goyang* "dikit lagi weekend"', '*siul* "beres-beres yuk"'] },
  gajian: { sapa: ['*ngendus* "bau gajian nih"'], santai: ['"gajian? pika dong"', '*ngintip* "dompet lu aman?"', '*ngitung jari* "dikit lagi cair"'] },
}
// Tanggal yang didaftarkan. {l} = namanya, diisi waktu digambar.
export const ACARA = {
  rayakan: ['*selebrasi* "{l}!"', '*selebrasi* "hari ini {l}!"'],
  santai: ['*siul* "{l} nih"', '*tepuk tangan* "{l}!"'],
} as const satisfies Record<string, Isi>

// Baru dimunculkan: habis masuk layar dia menyapa sekali. Waktu disembunyikan, kadang pamit.
export const MASUK = [
  '*nengok* "lu manggil gua, bos?"', '*melambai* "hadir, bos!"', '*nguap* "iya iya, ini dateng"', '*nyengir* "kangen ya?"', '*ngendus* "ada pika ga?"',
  '*celingukan* "mana kerjaannya?"', '*ngos-ngosan* "sampe juga"', '*angkat paw* "absen dulu"', '*kucek mata* "lagi tidur padahal"',
] as const
// Kenalan pertama kali (lihat kenal.ts).
export const KENAL = {
  halo: ['*melambai* "nama gua Alexander Maximus von Schwartz the 3rd"', '*nengok* "nama gua Alexander Maximus von Schwartz the 3rd"'],
  halo2: ['"bisa lu panggil alex, lex, bebas"'], // balon kedua: nama panggilannya
  nama: ['*ngendus* "nama lu siapa?"', '*natap* "lu siapa namanya?"'],
  panggil: ['*garuk* "gua panggil lu apa?"', '*natap* "mau dipanggil apa?"'],
  beres: ['*angguk* "oke, bos. gua inget"', '*nyengir* "sip, bos. dicatet"', '*angkat paw* "salam kenal, bos"'],
  lewat: ['*angguk* "yaudah, bos aja"'],
} as const
// Between here, the terminal and the desktop (places.ts), and his bowls (needs.ts).
export const PLACE_LINES = {
  toHome: ['*melambai* "pulang dulu, bos"', '*nguap* "ke terminal ah. kasur"'],
  toOut: ['*melambai* "main di desktop ah"', '*pemanasan* "ke desktop dulu, bos"'],
  noHome: ['*angkat bahu* "terminal lagi tutup"'],
  noOut: ['*angkat bahu* "desktop lagi tutup"'],
  here: ['*celingukan* "lah, gua udah di sini"'],
} as const
export const NEED_LINES = {
  emptyFood: ['"mangkuk gua bunyi. kosong"', '*ngendus* "mangkuknya kosong"'],
  emptyWater: ['"air gua nguap semua, bos"', '"mangkuk minum gua gurun"'],
  selfFood: ['*nyam* "isi sendiri. mandiri"'],
  selfWater: ['*glek* "ambil sendiri. as usual"'],
  thanksFood: ['*nyam* "nah, gitu dong bos"', '*nyam* "lu boleh tinggal di sini"'],
  thanksWater: ['*glek* "makasih, bos"', '*glek* "pelayanan bintang lima"'],
} as const
export const PAMIT = ['*melambai* "cabut dulu"', '"dadah, bos"', '"gua ngumpet ya"'] as const

export type Grup = { bobot: number; isi: Isi | undefined }
export const INGAT = 10 // kalimat terakhir yang tidak boleh keluar lagi dulu

// Pilih grup menurut bobotnya, lalu satu kalimat yang belum lama ini dipakai.
export function pilihKata(grup: readonly Grup[], b: Bagian, riwayat: readonly string[], acak: () => number): string {
  const saring = (terlarang: readonly string[]) =>
    grup.map(g => ({ bobot: g.bobot, isi: (g.isi ?? []).filter(s => (HANYA[s]?.includes(b) ?? true) && !terlarang.includes(s)) })).filter(g => g.isi.length > 0)
  let sisa = saring(riwayat)
  if (sisa.length === 0) sisa = saring(riwayat.slice(-1))
  if (sisa.length === 0) return riwayat.at(-1) ?? '*selonjoran* "santai~"'
  let r = acak() * sisa.reduce((n, g) => n + g.bobot, 0)
  const isi = (sisa.find(g => (r -= g.bobot) < 0) ?? sisa.at(-1)!).isi
  return isi[Math.min(isi.length - 1, Math.floor(acak() * isi.length))]!
}
