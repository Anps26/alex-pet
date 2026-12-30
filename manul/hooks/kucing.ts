// Otak manul: tenaga, lapar, iseng, dan jam biologis. Satu tik = 100 ms.
import type { Gaya, Kebiasaan, Kondisi, Ngoding, Tingkah } from '../types'
import type { Kedatangan, Situasi, Waktu } from './kebiasaan'
import { BELUM_KENAL, situasi, waktu } from './kebiasaan'
import type { Bagian, Khusus, Topik } from './ucapan'
import { UCAP_HATI, WATAK, hatiHari } from './hati'
import type { Hati } from './hati'
import { CERITA, adaCerita, pilihCerita, pilihMomen } from './cerita'
import type { Babak, Cerita, NamaCerita } from './cerita'
import { DETIK, DURASI, lamaDuduk, lamaKegiatan, PERALIHAN, lamaSelingan, satuPutaran } from './durasi'
import { LOKOMOSI, lakonUntuk } from './aksi'
import type { NamaLakon } from './lakon'
import { pilihLakon } from './panggung'
import { hariKhusus } from './tanggal'
import { ANTIC_LINE, BITE, ACARA, HARI_KHUSUS, BOLA_BASI, BOLA_TERKINI, BOLA_UMUM, GELINDING, BENGONG, HARIAN, INGAT, LOUNGE, PER_SITUASI, PER_WAKTU, SAMBUTAN, SURUHAN, TINGKAH, UMUM, VINYL, VINYL_MALAM, bagian, pilihKata } from './ucapan'

export { DETIK }
const DUDUK = DURASI.duduk[0] // detik; duduk paling singkat
export const LAHIR: Kondisi = { aksi: 'duduk', sisa: DUDUK * DETIK, x: 0, arah: 1, energi: 80, lapar: 30, iseng: 40, kata: '*selonjoran* "santai~"', jedaCerita: 2 * 60 * DETIK }

// Keadaan sekitar saat ini: jam, hari, dan yang diketahui soal kebiasaan yang punya.
export type Suasana = { hari: number; bagian: Bagian; waktu: Waktu; situasi: readonly Situasi[]; jam: number; hati?: Hati; bolaHangat?: boolean; buddy?: boolean; khusus?: readonly Khusus[]; acara?: boolean; ditemani?: boolean; away?: readonly string[] }
// Orangnya dianggap masih di depan layar selama ini sejak prompt terakhirnya (atau sejak sesinya dibuka).
export const MENIT_DITEMANI = 20

export function suasana(jam: number, hari: number, lain: { waktu?: Waktu; situasi?: readonly Situasi[] } = {}): Suasana {
  return { jam, hari, bagian: bagian(jam), waktu: lain.waktu ?? waktu(jam), situasi: lain.situasi ?? [] }
}

export function suasanaKini(kini: number, h: Kebiasaan = BELUM_KENAL, dibuka = 0, hati: Hati = hatiHari(kini)): Suasana {
  const d = new Date(kini)
  return { ditemani: kini - Math.max(h.terakhir, dibuka) < MENIT_DITEMANI * 60_000, bolaHangat: kini < BOLA_BASI, khusus: hariKhusus(kini), ...suasana(d.getHours(), d.getDay(), { situasi: situasi(h, kini, dibuka) }), hati }
}

// Senin lebih mager, Jumat sore lebih banyak tingkah.
function watakKini(s: Suasana) {
  const w = WATAK[s.hati ?? 'biasa']
  if (s.khusus?.includes('senin')) return { ...w, diam: w.diam * 1.25, tingkah: w.tingkah * 0.6 }
  if (s.khusus?.includes('jumatSore')) return { ...w, diam: w.diam * 0.75, tingkah: w.tingkah + 0.15 }
  return w
}

const batas = (n: number) => Math.max(0, Math.min(100, n))

const TANPA_CERITA = { pose: undefined, sisaPose: undefined, cerita: undefined } as const
export const LAMA_CELETUK = 30 // tik: celetukan sehari-hari tampil 3 detik, lalu dia diam

// Gerakan dari kalimatnya diteruskan setelah balonnya hilang, supaya tidak rebahan cuma tiga detik.
// Sambil duduk: selama di tabel. Di tengah kegiatan lain: paling tidak satu putaran, lalu kegiatannya jalan.
export function berkata(k: Kondisi, kata: string): Kondisi {
  const baru = { ...k, kata, tampil: LAMA_CELETUK, pose: undefined, sisaPose: undefined }
  const nama = pilihLakon({ gaya: k.aksi, mood: 'santai', kata })
  if (nama === pilihLakon({ gaya: k.aksi, mood: 'santai', kata: '' }) || (k.aksi !== 'duduk' && lakonUntuk(kata, k.aksi) === k.aksi) || nama === 'ngomong') return baru
  const diTempat = k.aksi === 'duduk' && !LOKOMOSI.includes(nama)
  return { ...baru, pose: nama, sisaPose: diTempat ? lamaKegiatan(nama) : lamaSelingan(nama, LAMA_CELETUK) }
}

// Sapaan waktu sesi dibuka.
export const menyapa = (k: Kondisi, kata: string) => mulai(k, 'duduk', DUDUK, kata)

function mulai(k: Kondisi, aksi: Gaya, detik: number, kata: string): Kondisi {
  const baru = berkata({ ...k, ...TANPA_CERITA, aksi }, kata)
  const gerakan = baru.sisaPose ?? 0
  const diam = k.aksi === 'duduk' && !k.pose && !(k.tampil && lakonUntuk(k.kata))
  const sisa = aksi === 'duduk' ? Math.max(detik * DETIK, gerakan && gerakan + 3 * DETIK) : detik * DETIK + gerakan
  return { ...baru, sisa, ancang: aksi === 'jalan' || aksi === 'gelinding' ? (diam ? PERALIHAN / 2 : PERALIHAN) : undefined, spesial: undefined, bengong: undefined, jedot: undefined, target: undefined, riwayat: [...(k.riwayat ?? []), kata].slice(-INGAT) }
}
// Kegiatan selain duduk dan jalan: lamanya dari tabel di durasi.ts.
const berkegiatan = (k: Kondisi, aksi: Gaya & NamaLakon, kata: string, acak: () => number) => mulai(k, aksi, lamaKegiatan(aksi, acak) / DETIK, kata)

// Celetukan khas mood hari ini, kalau ada untuk topik itu.
function khas(s: Suasana, topik: string): readonly string[] | undefined {
  return s.hati && s.hati !== 'biasa' ? (UCAP_HATI[s.hati] as Partial<Record<string, readonly string[]>>)[topik] : undefined
}

// Kalimat untuk satu kegiatan: keadaan sekarang, jamnya, harinya, atau yang umum.
function ucap(k: Kondisi, topik: Topik, s: Suasana, acak: () => number): string {
  const tema: Partial<Record<Topik, readonly string[]>> = HARIAN[s.hari]!
  const umum: Partial<Record<Topik, readonly string[]>> = UMUM
  const hari = { bobot: 15, isi: tema[topik] }
  const jam = { bobot: 45, isi: PER_WAKTU[s.bagian][topik] }
  const sisanya = { bobot: 15, isi: umum[topik] }
  const grup = topik === 'elus' ? [hari, jam, sisanya] : [...s.situasi.map(n => ({ bobot: 30 / s.situasi.length, isi: PER_SITUASI[n][topik] })), jam, hari, sisanya]
  // His own bite, a little of each kind.
  if (topik === 'santai') grup.push(...Object.values(BITE).map(isi => ({ bobot: 8, isi })))
  // Hari istimewa cuma ikut menyelip, tidak mengambil alih.
  if (topik === 'sapa' || topik === 'santai') grup.push(...(s.khusus ?? []).map(h => ({ bobot: 25, isi: HARI_KHUSUS[h][topik] })))
  if (topik === 'santai' && s.acara) grup.push({ bobot: 25, isi: ACARA.santai })
  const mood = khas(s, topik)
  return pilihKata(mood ? [{ bobot: 60, isi: mood }, ...grup] : grup, s.bagian, k.riwayat ?? [], acak)
}

// Tanpa buddy (`buddy === false`), kalimat yang menyebutnya tidak pernah dipilih.
const tanpaBuddy = <T extends readonly unknown[]>(isi: T, s: Suasana) => (s.buddy === false ? (isi.filter(x => !/sobat/i.test(String(x))) as unknown as T) : isi)

function ucapsobat(k: Kondisi, topik: keyof typeof VINYL, s: Suasana, acak: () => number): string {
  const malam = s.bagian === 'tengahMalam' ? VINYL_MALAM[topik] : undefined
  return pilihKata([{ bobot: 50, isi: VINYL[topik] }, { bobot: 50, isi: malam }], s.bagian, k.riwayat ?? [], acak)
}

// Kejadian spesial, sekali sehari, bergiliran. Nunggu diklik 2 menit.
export const SPESIAL = [
  { kata: '*bawain pika* "buat lu, klik gua"', balas: '*nyengir* "dimakan ya!"' },
  { kata: '*bawa surat* "ada pesan, klik"', balas: '"lu udah keren hari ini"' },
  { kata: '*ngulurin paw* "tos dulu, klik"', balas: '*PLAK* "mantap, gas!"' },
  { kata: '*nahan sesuatu* "tebak, klik"', balas: '*nunjukin batu* "harta gua"' },
  { kata: '*guling manja* "perut gua, klik"', balas: '*HAP* "kena jebakan~"' },
  { kata: '*bawa gelas* "minum dulu, klik"', balas: '*glek* "air putih ya, bos"' },
] as const

export function munculkan(k: Kondisi, i: number): Kondisi {
  return { ...mulai(k, 'duduk', 120, SPESIAL[i]!.kata), spesial: i, kesal: undefined, tampil: undefined }
}

// Dielus pas lagi bangun.
export function elus(k: Kondisi, s: Suasana, acak: () => number): Kondisi {
  if (k.aksi === 'tidur' || k.kesal) return k
  if (k.spesial !== undefined) return berkegiatan(k, 'guling', SPESIAL[k.spesial]!.balas, acak)
  return { ...mulai(k, 'duduk', DUDUK, ucap(k, 'elus', s, acak)), iseng: batas(k.iseng - 10) }
}

// Dipanggil namanya: duduk menghadap yang manggil, ngambeknya hilang. Kejadian spesial yang belum diklik tetap disimpan.
export function dipanggil(k: Kondisi): Kondisi {
  return { ...k, ...TANPA_CERITA, aksi: 'duduk', sisa: DUDUK * DETIK, kesal: undefined, tujuan: undefined, tampil: undefined }
}

function kataSuruhan(k: Kondisi, jenis: keyof typeof SURUHAN, s: Suasana, acak: () => number): string {
  return pilihKata([{ bobot: 1, isi: tanpaBuddy(SURUHAN[jenis], s) }], s.bagian, k.riwayat ?? [], acak)
}

export const LAMA_BALON = 25 // tik: tiap celetukan suruhan tampil 2,5 detik

// Sampai di tempat yang disuruh: kalau tadi diusir, bete dulu.
function sampaiTujuan(k: Kondisi, s: Suasana, acak: () => number): Kondisi {
  const diusir = k.tujuan === 'sono'
  const kesobat = k.tujuan === 'sobat'
  const jenis = kesobat ? 'sampaisobat' : diusir ? (acak() < 0.5 ? 'bete' : 'dumel') : acak() < 0.3 ? 'sampaiSini' : 'penasaran'
  // Disuruh main ke buddy padahal tidak ada: main sendiri di sana.
  if (k.tujuan === 'sobat' && s.buddy === false) {
    const mine = (['bola', 'kardus'] as const).filter(n => !s.away?.includes(n))
    const main = mine[Math.floor(acak() * mine.length)] ?? 'joget'
    return { ...berkegiatan(k, main, pilihKata([{ bobot: 1, isi: TINGKAH[main] }], s.bagian, k.riwayat ?? [], acak), acak), spesial: k.spesial, tujuan: undefined, tengah: undefined, tampil: LAMA_BALON }
  }
  // Disuruh ke sobat: nongkrong di sana 2 menit, biar yang punya bisa kerja.
  const baru = { ...mulai(k, 'duduk', kesobat ? 120 : 15, kataSuruhan(k, jenis, s, acak)), spesial: k.spesial, tujuan: undefined, tengah: undefined, tampil: LAMA_BALON }
  return diusir ? { ...baru, kesal: WATAK[s.hati ?? 'biasa'].bete * DETIK } : baru
}

// "sini lex" jalan ke kiri, "sono lu" dan "sono ke sobat" jalan ke kanan.
export function disuruh(k: Kondisi, ke: 'sini' | 'sono' | 'sobat' | 'rebah' | 'santai' | 'gelinding', s: Suasana, acak: () => number, jauh: number): Kondisi {
  if (ke === 'gelinding') return gelinding(k, s, acak, jauh)
  // Stretched out, awake, and he keeps talking (see `maju`). The gesture comes with the line.
  if (ke === 'santai') return { ...mulai(k, 'duduk', DUDUK, pilihKata([{ bobot: 1, isi: LOUNGE.start }], s.bagian, k.riwayat ?? [], acak)), kesal: undefined, tujuan: undefined, tengah: undefined, spesial: k.spesial }
  // Told to sleep: right where he is, for a minute.
  if (ke === 'rebah') return { ...mulai(k, 'tidur', 60, 'z z Z'), kesal: undefined, tujuan: undefined, tengah: undefined, tampil: undefined, selimut: false, spesial: k.spesial }
  const sudah = ke === 'sini' ? k.x <= 0 : k.x >= jauh
  const awal: Kondisi = { ...k, tujuan: ke, target: undefined, kesal: undefined, x: Math.min(k.x, jauh) }
  if (sudah) return sampaiTujuan(awal, s, acak)
  return { ...mulai(awal, 'jalan', 1, kataSuruhan(k, ke, s, acak)), spesial: k.spesial, arah: ke === 'sini' ? -1 : 1, tampil: LAMA_BALON, tengah: Math.round((awal.x + (ke === 'sini' ? 0 : jauh)) / 2) }
}

// Kecenderungan per bagian waktu. lapar = ambang mulai makan (makin kecil makin gampang), sisanya peluang.
const SELERA: Record<Bagian, { lapar: number; bersih: number; guling: number }> = {
  subuh: { lapar: 65, bersih: 0.4, guling: 0.2 },
  pagi: { lapar: 55, bersih: 0.45, guling: 0.25 }, // sarapan, dandan
  siang: { lapar: 60, bersih: 0.3, guling: 0.2 }, // makan siang, malas gerak
  sore: { lapar: 65, bersih: 0.25, guling: 0.35 }, // jam main
  malam: { lapar: 55, bersih: 0.3, guling: 0.25 }, // makan malam
  tengahMalam: { lapar: 55, bersih: 0.35, guling: 0.1 }, // ngemil, mainnya jangan berisik
}

const kataGelinding = (k: Kondisi, jenis: keyof typeof GELINDING, s: Suasana, acak: () => number) =>
  pilihKata([{ bobot: 1, isi: GELINDING[jenis] }], s.bagian, k.riwayat ?? [], acak)

// Gelinding satu arah, ke sisi yang lebih jauh, sampai kejedot. Sesudahnya lanjut kegiatan lain.
export function gelinding(k: Kondisi, s: Suasana, acak: () => number, jauh: number): Kondisi {
  const x = Math.min(k.x, jauh)
  return { ...mulai({ ...k, x }, 'gelinding', 60, kataGelinding(k, 'mulai', s, acak)), kesal: undefined, tujuan: undefined, tengah: undefined, spesial: k.spesial, arah: x > jauh / 2 ? -1 : 1 }
}

export const LAJU_GELINDING = 4 // kolom per tik
export const LAMA_JEDOT = 24 // tik

// Satu tik gelinding: meluncur, atau diam sebentar habis kejedot.
function lanjutGelinding(k: Kondisi, s: Suasana, acak: () => number, jauh: number): Kondisi {
  if (k.ancang) return { ...k, ancang: k.ancang - 1 }
  if (k.jedot) {
    if (k.jedot > 1) return { ...k, jedot: k.jedot - 1 }
    return { ...mulai(k, 'duduk', DUDUK, kataGelinding(k, 'pusing', s, acak)), spesial: k.spesial }
  }
  const x = Math.max(0, Math.min(jauh, k.x + 4 * k.arah))
  if (k.arah === 1 ? x < jauh : x > 0) return { ...k, x }
  const kata = kataGelinding(k, 'jedot', s, acak)
  return { ...k, x, kata, jedot: LAMA_JEDOT, tampil: LAMA_BALON, riwayat: [...(k.riwayat ?? []), kata].slice(-INGAT) }
}

// Tingkah iseng yang pantas saat ini. Joget lebih sering hari Jumat, kopi hanya pagi atau begadang.
function tingkah(k: Kondisi, s: Suasana, acak: () => number, jauh: number): Kondisi {
  const ngopi = s.bagian === 'pagi' || s.situasi.includes('begadang')
  // Butterflies fly by day; after dark there are fireflies instead (see cerita.ts).
  const day = s.bagian === 'pagi' || s.bagian === 'siang' || s.bagian === 'sore'
  const semua: Tingkah[] = ['bola', 'ngintip', ...(day ? (['kupu'] as const) : []), 'kardus', 'joget', 'injak', 'kepentok', 'flip', ...(jauh > 0 ? (['gelinding'] as const) : []), ...(s.hari === 5 ? (['joget', 'joget'] as const) : []), ...(ngopi ? (['kopi', 'kopi'] as const) : [])]
  const daftar = semua.filter(n => !s.away?.includes(n))
  const t = daftar[Math.min(daftar.length - 1, Math.floor(acak() * daftar.length))]!
  if (t === 'gelinding') return gelinding(k, s, acak, jauh)
  return berkegiatan(k, t, pilihKata(t === 'bola' ? [{ bobot: 2, isi: TINGKAH.bola }, { bobot: 3, isi: BOLA_UMUM }, { bobot: 5, isi: s.bolaHangat ? BOLA_TERKINI : undefined }] : [{ bobot: 1, isi: TINGKAH[t] }], s.bagian, k.riwayat ?? [], acak), acak)
}

const tertidur = (k: Kondisi, s: Suasana): Kondisi => ({ ...k, ...TANPA_CERITA, aksi: 'tidur', sisa: 5 * 60 * DETIK, kata: 'z z Z', spesial: undefined, tampil: undefined, bengong: undefined, selimut: s.bagian === 'tengahMalam' || s.bagian === 'subuh' })

// ---------- cerita dan momen ----------
const keadaan = (k: Kondisi, s: Suasana) => ({ waktu: s.waktu, ditemani: s.ditemani, bagian: s.bagian, hati: s.hati, khusus: s.khusus, away: s.away, energi: k.energi, lapar: k.lapar })

// Benar-benar menganggur: duduk, tidak sedang ngomong, bergerak, atau menunggu diklik.
// Kejadian otomatis hanya boleh masuk di sini; kegiatan lain, apalagi tidur, tidak pernah dipotong.
export const menganggur = (k: Kondisi): boolean =>
  k.aksi === 'duduk' && k.tampil === 0 && !k.cerita && !k.pose && !k.kesal && !k.tujuan && k.spesial === undefined

const JEDA_CERITA = 8 * 60 * DETIK

function babakCerita(k: Kondisi, nama: NamaCerita, ke: number, ganti?: string): Kondisi {
  const b: Babak = CERITA[nama].babak[ke]!
  const kata = ganti ?? b.kata ?? ''
  // Kalimat titipan membawa gerakannya sendiri, supaya posenya tidak berganti waktu balonnya hilang.
  const pose = (ganti && lakonUntuk(ganti)) || b.pose
  const baru = mulai(k, 'duduk', 0, kata)
  return { ...baru, sisa: lamaKegiatan(pose), pose, sisaPose: undefined, cerita: { nama, ke }, ...(kata ? {} : { riwayat: k.riwayat, tampil: 0 }) }
}

// Mulai satu cerita. `kata` menggantikan kalimat babak pertamanya.
export function bercerita(k: Kondisi, nama: NamaCerita, kata?: string): Kondisi {
  const c: Cerita = CERITA[nama]
  const awal = { ...k, kesal: undefined, tujuan: undefined, tengah: undefined }
  if (!c.bobot) return babakCerita(awal, nama, 0, kata)
  return { ...babakCerita(awal, nama, 0, kata), jedaCerita: JEDA_CERITA, ceritaLalu: nama, iseng: batas(k.iseng - 20), lapar: batas(k.lapar - (c.kenyang ?? 0)), energi: batas(k.energi - (c.energi ? 3 : 0)) }
}

// Babak berikutnya, atau null kalau ceritanya habis.
function lanjutCerita(k: Kondisi, s: Suasana): Kondisi | null {
  if (!k.cerita || !adaCerita(k.cerita.nama)) return null
  const { nama, ke } = k.cerita
  const c: Cerita = CERITA[nama]
  if (ke + 1 < c.babak.length) return babakCerita(k, nama, ke + 1)
  return c.tidur ? tertidur(k, s) : null
}

// Orangnya menyuruh sesuatu: yang sedang dikerjakan bubar dan tidak disambung, supaya tidak tersisa cuma sedetik. Yang tidur tetap tidur.
export function bubar(k: Kondisi): Kondisi {
  if (k.aksi === 'tidur') return k
  if (k.spesial !== undefined) return { ...k, ...TANPA_CERITA }
  return { ...k, ...TANPA_CERITA, aksi: 'duduk', sisa: DUDUK * DETIK, kata: '', tampil: 0, kesal: undefined, tujuan: undefined, tengah: undefined, target: undefined, jedot: undefined, bengong: undefined }
}

// Dimunculkan orangnya: bangun, dan yang tadi dikerjakan ditinggal. Kejadian spesial yang belum diklik tetap menunggu.
export const dimunculkan = (k: Kondisi): Kondisi => (k.spesial !== undefined ? { ...k, ...TANPA_CERITA } : bubar(k.aksi === 'tidur' ? { ...k, aksi: 'duduk' } : k))
// Sudah masuk layar: menyapa.
export const menyambut = (k: Kondisi, kata: string): Kondisi => (k.spesial !== undefined || k.aksi === 'tidur' ? k : menyapa(k, kata))

// Jawaban atau berita yang bergerak: jadwalnya berhenti selama balonnya tampil, lalu sisa gerakannya (menurut tabel) diteruskan.
export function teruskan(k: Kondisi, nama: NamaLakon | null, balon: number): Kondisi {
  if (k.aksi === 'tidur') return k
  const sisa = nama && nama !== 'ngomong' && !LOKOMOSI.includes(nama) ? lamaKegiatan(nama) - balon : 0
  const diam = k.pose || k.cerita || k.aksi !== 'duduk' ? bubar(k) : k
  return sisa > 0 ? { ...diam, pose: nama!, sisaPose: sisa, sisa: Math.max(diam.sisa, sisa + 3 * DETIK) } : diam
}

// Selagi duduk diam, sesekali satu gerakan tanpa kata. Duduknya diperpanjang kalau perlu, jadi tidak pernah terpotong.
function momen(k: Kondisi, s: Suasana, acak: () => number): Kondisi {
  const jeda = () => Math.round((12 + 15 * acak()) * watakKini(s).diam) * DETIK
  if (!menganggur(k)) return k
  if (k.jedaPose === undefined) return { ...k, jedaPose: jeda() }
  if (k.jedaPose > 0) return { ...k, jedaPose: k.jedaPose - 1 }
  const pose = pilihMomen(keadaan(k, s), k.poseLalu ?? [], acak)
  if (!pose) return k
  const lama = lamaKegiatan(pose, acak)
  return { ...k, pose, sisaPose: lama, sisa: Math.max(k.sisa, lama + 3 * DETIK), jedaPose: jeda(), poseLalu: [...(k.poseLalu ?? []), pose].slice(-5) }
}

// Memilih kegiatan berikutnya setelah yang sekarang selesai.
export const PELUANG_PINDAH = 0.3
const JARAK_JALAN = 12 // kolom; ruang jalannya paling tidak dua kali ini
const JARAK_ENAK = 30 // kolom = 3 detik jalan, kalau tempatnya cukup

export function jalanSantai(k: Kondisi, acak: () => number, jauh: number): Kondisi {
  const x = Math.min(k.x, jauh)
  const jarak = Math.min(JARAK_ENAK, Math.floor(jauh / 2))
  let target = Math.floor(acak() * (jauh + 1))
  if (Math.abs(target - x) < jarak) target = x < jauh / 2 ? x + jarak : x - jarak
  target = Math.max(0, Math.min(jauh, target))
  return { ...mulai({ ...k, x }, 'jalan', 1, ''), riwayat: k.riwayat, target, arah: target > x ? 1 : -1, tampil: 0 }
}

// Irama hariannya. lelah = pasti tidur di bawah tenaga ini; di bawah kantuk, tidurnya berpeluang. iseng = ambang mulai main.
// boros = seberapa cepat tenaganya habis: saat fajar dan senja dia tahan lama.
// Selagi orangnya bekerja dia ikut melek, jam berapa pun; begitu orangnya pergi, kembali ke irama ini.
export const IRAMA: Record<Waktu | 'ditemani', { lelah: number; kantuk: number; tidur: number; iseng: number; tingkah: number; boros: number }> = {
  ditemani: { lelah: 12, kantuk: 0, tidur: 0, iseng: 60, tingkah: 0.8, boros: 0.3 },
  aktif: { lelah: 12, kantuk: 0, tidur: 0, iseng: 45, tingkah: 1.4, boros: 0.4 },
  santai: { lelah: 25, kantuk: 78, tidur: 0.6, iseng: 80, tingkah: 0.5, boros: 1 },
  lelap: { lelah: 25, kantuk: 88, tidur: 0.7, iseng: 85, tingkah: 0.4, boros: 1 },
}

export const iramanya = (s: Suasana) => IRAMA[s.ditemani && s.waktu !== 'aktif' ? 'ditemani' : s.waktu]

export function pilih(k: Kondisi, s: Suasana, acak: () => number, jauh: number): Kondisi {
  const selera = SELERA[s.bagian]
  const irama = iramanya(s)
  const watak = watakKini(s)
  const disobat = s.buddy !== false && jauh > 0 && k.x >= jauh
  const kata = (topik: 'santai' | 'makan' | 'ekor') => (disobat ? ucapsobat(k, topik, s, acak) : ucap(k, topik, s, acak))

  // Kebiasaan: bangun tidur nguap lalu bersih-bersih, habis makan juga bersih-bersih.
  if (k.aksi === 'tidur') return berkegiatan(k, 'nguap', ucap(k, 'nguap', s, acak), acak)
  if (k.aksi === 'nguap') return berkegiatan(k, 'ngulet', pilihKata([{ bobot: 1, isi: TINGKAH.ngulet }], s.bagian, k.riwayat ?? [], acak), acak)
  // Ate too fast.
  if (k.aksi === 'makan' && acak() > 0.85) return mulai(k, 'duduk', DUDUK, ANTIC_LINE.hiccup)
  if (k.aksi === 'ngulet' || k.aksi === 'makan') return berkegiatan(k, 'jilat', ucap(k, 'bersih', s, acak), acak)

  // Habis berkegiatan, diam dulu sebentar sebelum yang berikutnya.
  if (k.aksi !== 'duduk' || k.cerita) return { ...k, ...TANPA_CERITA, aksi: 'duduk', sisa: lamaDuduk(acak(), watak.diam, 25), kata: '', tampil: 0, bengong: undefined }

  // Kebutuhan dulu.
  if (k.lapar > selera.lapar) return berkegiatan(k, 'makan', kata('makan'), acak)
  const ngantuk =
    k.energi < irama.lelah ||
    (k.energi < irama.kantuk && acak() < irama.tidur) ||
    (s.hati === 'males' && s.waktu !== 'aktif' && !s.ditemani && k.energi < 80 && acak() < 0.3)
  if (ngantuk) return tertidur(k, s)

  // Sesekali satu rangkaian cerita, kalau yang terakhir sudah lama.
  if (!k.jedaCerita && acak() < (s.hati === 'caper' || s.khusus?.includes('jumatSore') ? 0.6 : 0.35)) {
    const nama = pilihCerita(keadaan(k, s), k.ceritaLalu, acak)
    if (nama) return bercerita(k, nama)
  }

  // Baru main kalau iseng, atau memang jamnya aktif.
  if (k.iseng > irama.iseng || (s.waktu === 'aktif' && acak() < 0.65)) {
    const r = acak()
    if (r >= (s.buddy === false ? 0 : 0.15) && r < 0.45 && jauh >= JARAK_JALAN * 2) return { ...jalanSantai(k, acak, jauh), iseng: batas(k.iseng - 25) }
    if (r < 0.15 && jauh > 0 && s.buddy !== false) {
      const keKanan = k.x < jauh / 2
      return { ...mulai(k, 'jalan', 1, ucapsobat(k, keKanan ? 'pergi' : 'pulang', s, acak)), arah: keKanan ? 1 : -1, iseng: batas(k.iseng - 25) }
    }
    // Sebagian isengnya jadi tingkah lain, supaya mainnya bukan ekor melulu.
    if (r >= 0.45 && r < 0.6) return tingkah({ ...k, iseng: batas(k.iseng - 25) }, s, acak, jauh)
    if (r < 1 - selera.guling) return berkegiatan(k, 'ekor', kata('ekor'), acak)
    return berkegiatan(k, 'guling', ucap(k, 'guling', s, acak), acak)
  }

  // Satu lemparan untuk bersih-bersih, tingkah iseng, atau cuma duduk.
  const r = acak()
  if (r >= selera.bersih && r < selera.bersih + watak.tingkah * irama.tingkah) return tingkah(k, s, acak, jauh)
  if (r < selera.bersih) return berkegiatan(k, 'jilat', ucap(k, 'bersih', s, acak), acak)
  // Cuma duduk, lama. Seringnya bengong natap yang punya.
  const d = acak()
  if (d >= 1 - PELUANG_PINDAH && jauh >= JARAK_JALAN * 2) return jalanSantai(k, acak, jauh)
  const lama = lamaDuduk(d, watak.diam) / DETIK
  if (d < 0.4) return mulai(k, 'duduk', lama, kata('santai'))
  return { ...mulai(k, 'duduk', lama, pilihKata([{ bobot: 50, isi: khas(s, 'bengong') }, { bobot: 50, isi: BENGONG }], s.bagian, k.riwayat ?? [], acak)), bengong: true }
}

// Sapaan saat sesi dibuka atau orangnya balik lagi.
export function salam(k: Kondisi, s: Suasana, datang: Kedatangan | null, acak: () => number): string {
  if (!datang || datang.jenis === 'hariBaru') return ucap(k, 'sapa', { ...s, situasi: [] }, acak)
  return pilihKata([{ bobot: 1, isi: SAMBUTAN[datang.jenis] }], s.bagian, k.riwayat ?? [], acak).replace('{n}', String(datang.hari))
}

// Orangnya balik di tengah sesi. Kalau lagi tidur, biarkan.
export function sambut(k: Kondisi, s: Suasana, datang: Kedatangan, acak: () => number): Kondisi {
  if (k.aksi === 'tidur' || k.kesal || k.spesial !== undefined) return k
  return mulai(k, 'duduk', DUDUK, salam(k, s, datang, acak))
}

// Tenaga, lapar, dan isengnya setelah `n` tik kegiatan yang sama.
export function tumbuh(k: Kondisi, n: number, boros = 1): Kondisi {
  const tidur = k.aksi === 'tidur'
  const main = k.aksi === 'ekor' || k.aksi === 'guling'
  return {
    ...k,
    energi: batas(k.energi + n * (tidur ? 0.035 : boros * (main || k.aksi === 'jalan' ? -0.025 : -0.012))),
    lapar: batas(k.lapar + n * (k.aksi === 'makan' ? -0.4 : tidur ? 0.005 : 0.02)),
    iseng: batas(k.iseng + n * (main ? -0.3 : tidur ? 0 : 0.05)),
    jedaCerita: Math.max(0, (k.jedaCerita ?? 0) - n),
  }
}
// Kolom tempat jalannya berakhir.
export const ujungJalan = (k: Kondisi, jauh: number) => (k.target === undefined ? (k.arah === 1 ? jauh : 0) : Math.min(jauh, k.target))

// Satu tik kehidupan.
const CHATTY = 1 / 300 // per tick
export function maju(lama: Kondisi, s: Suasana, acak: () => number, jauh: number): Kondisi {
  const k = lama.tampil || lama.sisaPose ? { ...lama, ...(lama.tampil ? { tampil: lama.tampil - 1 } : {}), ...(lama.sisaPose ? { sisaPose: lama.sisaPose - 1 } : {}) } : lama
  if (k.sisaPose === 0) k.pose = k.sisaPose = undefined // salinan sendiri, jadi aman diubah
  // Lagi ngambek karena dibangunkan: jadwalnya berhenti dulu, lalu tidur lagi.
  if (k.kesal) return { ...k, kesal: k.kesal - 1 }
  let baru: Kondisi = { ...tumbuh(k, 1, iramanya(s).boros), x: Math.min(k.x, jauh) }

  if (baru.aksi === 'gelinding') return lanjutGelinding(baru, s, acak, jauh)

  if (baru.aksi === 'jalan') {
    // Letting go of the last pose and turning happens on the spot; only then does he move.
    if (baru.ancang) return { ...baru, ancang: baru.ancang - 1 }
    const x = Math.max(0, Math.min(jauh, baru.x + baru.arah))
    baru = { ...baru, x }
    const ujung = ujungJalan(baru, jauh)
    const sampai = baru.arah === 1 ? x >= ujung : x <= ujung
    if (!sampai) {
      if (!baru.tujuan || x !== baru.tengah) return baru
      // Di tengah jalan: satu dumelan lagi.
      const kata = kataSuruhan(baru, baru.tujuan === 'sono' ? 'dumel' : baru.tujuan, s, acak)
      return { ...berkata(baru, kata), tampil: LAMA_BALON, tengah: undefined, riwayat: [...(baru.riwayat ?? []), kata].slice(-INGAT) }
    }
    if (baru.tujuan) return sampaiTujuan(baru, s, acak)
    // Sampai di tempat pilihannya sendiri: duduk saja, tanpa komentar soal sobat.
    if (baru.target !== undefined) return { ...mulai(baru, 'duduk', DUDUK, ''), riwayat: baru.riwayat, tampil: 0 }
    if (s.buddy === false) return { ...mulai(baru, 'duduk', DUDUK, ''), riwayat: baru.riwayat, tampil: 0 }
    return mulai(baru, 'duduk', DUDUK, ucapsobat(baru, baru.arah === 1 ? 'sampai' : 'nyampe', s, acak))
  }

  baru = { ...baru, sisa: baru.sisa - 1 }
  // Stretched out he is awake, and now and then he has something to say.
  if (baru.sisa > LAMA_CELETUK && baru.aksi === 'duduk' && baru.pose === 'selonjor' && !baru.tampil && !baru.cerita && s.waktu !== 'lelap' && acak() < CHATTY) {
    const kata = pilihKata([{ bobot: 1, isi: LOUNGE.more }], s.bagian, baru.riwayat ?? [], acak)
    return { ...baru, kata, tampil: LAMA_CELETUK, riwayat: [...(baru.riwayat ?? []), kata].slice(-INGAT) }
  }
  if (baru.sisa > 0) return momen(baru, s, acak)
  return lanjutCerita(baru, s) ?? pilih(baru, s, acak, jauh)
}

// ---------- pengingat istirahat ----------
export const MENIT_SEBELUM_NGOMEL = 60
export const MENIT_ULANG = 15 // kalau masih lanjut, ngomel lagi
export const MENIT_JEDA = 10 // diam selama ini dianggap sudah istirahat

// Cerita omelannya, berurutan. Ubah kalimat atau lamanya di sini ({m} = lama ngoding dalam menit).
export const BABAK = [
  { gambar: 'tatap', detik: 5, kata: '*melotot* "udah {m} menit"' },
  { gambar: 'lirik', detik: 5, kata: '*mewek* "mata lu ga capek?"' },
  { gambar: 'teriak', detik: 8, kata: '"ISTIRAHAT WOIII!!" *HISSS*' },
] as const
export const LAMA_NGOMEL = BABAK.reduce((n, b) => n + b.detik * 1000, 0)
const menit = (n: number) => n * 60_000

export const BELUM_NGODING: Ngoding = { mulai: 0, terakhir: 0, berikut: 0, sampai: 0 }

// Dipanggil tiap kali ada aktivitas (kirim prompt, giliran selesai).
export function catat(n: Ngoding, kini: number): Ngoding {
  const baru = n.terakhir === 0 || kini - n.terakhir > menit(MENIT_JEDA)
  return baru ? { mulai: kini, terakhir: kini, berikut: kini + menit(MENIT_SEBELUM_NGOMEL), sampai: 0 } : { ...n, terakhir: kini }
}

// Catatan dari dua sesi digabung: yang terakhir aktif, dan omelan yang sudah keluar di mana pun tidak diulang.
export function gabung(a: Ngoding, b: unknown): Ngoding {
  const n = b as Partial<Ngoding> | null | undefined
  if (!n || ![n.mulai, n.terakhir, n.berikut, n.sampai].every(x => typeof x === 'number' && Number.isFinite(x))) return a
  const c = n as Ngoding
  const baru = c.terakhir > a.terakhir ? c : a
  const hasil = { mulai: baru.mulai, terakhir: baru.terakhir, berikut: Math.max(a.berikut, c.berikut), sampai: Math.max(a.sampai, c.sampai) }
  return hasil.mulai === a.mulai && hasil.terakhir === a.terakhir && hasil.berikut === a.berikut && hasil.sampai === a.sampai ? a : hasil
}

// Waktunya ngomel? Hanya kalau orangnya masih di depan layar.
export function cek(n: Ngoding, kini: number): Ngoding {
  if (n.terakhir === 0 || kini < n.berikut || kini - n.terakhir > menit(MENIT_JEDA)) return n
  return { ...n, sampai: kini + LAMA_NGOMEL, berikut: kini + menit(MENIT_ULANG) }
}

// Babak yang sedang main (indeks BABAK), atau -1 kalau tidak sedang ngomel.
export function babak(n: Ngoding, kini: number): number {
  if (kini >= n.sampai) return -1
  let lewat = kini - (n.sampai - LAMA_NGOMEL)
  return BABAK.findIndex(b => (lewat -= b.detik * 1000) < 0)
}

export function ucapanBabak(i: number, n: Ngoding, kini: number): string {
  const lama = Math.max(1, Math.round((kini - n.mulai) / 60_000))
  return BABAK[i]!.kata.replace('{m}', String(lama))
}

// Dipencet pas lagi tidur: marah sebentar. Selain itu tidak terjadi apa-apa.
export function bangunkan(k: Kondisi, s: Suasana, acak: () => number): Kondisi {
  if (k.aksi !== 'tidur' || k.kesal) return k
  const kata = ucap(k, 'gerutu', s, acak)
  const gerakan = lakonUntuk(kata)
  return { ...k, kesal: gerakan ? PERALIHAN + satuPutaran(gerakan) * Math.ceil((5 * DETIK) / satuPutaran(gerakan)) : 5 * DETIK, tampil: undefined, kata, riwayat: [...(k.riwayat ?? []), kata].slice(-INGAT) }
}

// Energy bar di atas kepalanya. Waktu tidur dia mengisi ulang.
export const KOTAK_ENERGI = 10
export function energiBar(energi: number, tidur: boolean, t: number) {
  const persen = Math.round(Math.max(0, Math.min(100, energi)))
  // Waktu tidur, kotak yang sedang diisi berkedip.
  const isi = Math.round((persen * KOTAK_ENERGI) / 100)
  const tampak = Math.min(KOTAK_ENERGI, isi + (tidur && persen < 100 && Math.floor(t / 5) % 2 ? 1 : 0))
  return {
    isi: '▰'.repeat(tampak),
    kosong: '▱'.repeat(KOTAK_ENERGI - tampak),
    persen: `${persen}%`,
    warna: tidur ? '#7dcfff' : persen > 50 ? '#9ece6a' : persen > 20 ? '#e0af68' : '#f7768e',
  } as const
}
