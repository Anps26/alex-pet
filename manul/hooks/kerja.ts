// Kejadian kerja yang ditanggapi: tes lulus atau gagal, commit, push, dan giliran yang lama.
// Perintah dan keluarannya cuma dibaca sekilas di sini, lalu dibuang: yang tersisa hanya hitungan dan waktu.
import type { NamaCerita } from './cerita'
import { KERJA } from './ucapan'

export type Kejadian = 'lulus' | 'gagal' | 'commit' | 'push'

const DEPAN = /^(?:(?:\w+=\S*|sudo|time|env|command|npx|bunx|(?:pnpm|yarn|npm) (?:exec|dlx)|(?:uv|poetry|pipenv|rye|hatch) run|bundle exec|timeout(?: -\S+)* \S+|-\S+)(?= |$)|[({]) */
const PERSIAPAN = /^(?:cd|pushd|export|source|\.|set|echo|pwd|true|sleep)(?: |$)/
const PENGELOLA = String.raw`(?:npm|pnpm|yarn|bun)(?: -\S+(?: (?!-|run |t |tests?\b)\S+)?)*` // nilai opsi tidak diawali '-': tiap kata cuma cocok dengan satu cara, jadi perintah yang opsinya banyak tidak macet
const TES = new RegExp(`^(?:${[
  String.raw`${PENGELOLA}(?: run)? (?:t|tests?(?:[:-]\S+)?)`,
  String.raw`(?:jest|vitest|mocha|ava|rspec|phpunit|pest|pytest|py\.test|ctest|tox|nox)`,
  String.raw`(?:playwright|go|cargo|deno|dotnet|swift|mix|flutter|dart|rails|rake|claude plugin|artisan|php artisan) (?:test|nextest)`,
  String.raw`cypress run`,
  String.raw`python[\d.]* (?:-m (?:pytest|unittest)|manage\.py test)`,
  String.raw`node (?:\S+ )*--test`,
  String.raw`(?:mvnw?|gradlew?)(?: \S+)* (?:\S+:)?(?:test|check|verify)`,
  String.raw`make (?:test|check)`,
].join('|')})(?= |$)`)
const BUKAN = /(?:^| )(?:--(?:watch(?:All)?(?!=false)|help|version|collect-only|listTests|list|dry-run|no-run)|--co|-h)(?= |$|=)/
const GIT = /^git(?: -[cC] \S+| --\S+)* (commit|push)(?= |$)/

const GAGAL = /\b[1-9]\d* (?:failed|failing|failures?|fail)\b|\bfail(?:ures|ed)?:? [1-9]|^[ \t]*(?:FAIL|FAILED|--- FAIL)\b|^not ok \d|test result: FAILED|BUILD FAILURE/m
const LULUS = /\b[1-9]\d* (?:passed|passing|pass)\b|\bpass [1-9]|^(?:ok|PASS|OK)\b|test result: ok|BUILD SUCCESS/m
const GIT_BATAL = /nothing (?:added )?to commit|no changes added|Everything up-to-date|\[(?:remote )?rejected\]|^(?:error|fatal):/m

type Bagian = { isi: string; lanjut: string }

// Pecah jadi perintah-perintah. Isi kutip dan heredoc dibuang supaya pesan commit "npm test" tidak dikira menjalankan tes.
function pecah(perintah: string): Bagian[] {
  const polos = perintah
    .slice(0, 20_000)
    .replace(/<<-?\s*(['"]?)(\w+)\1[\s\S]*?\n[ \t]*\2(?=\s|$)/g, ' ')
    .replace(/\\\n/g, ' ')
    .replace(/'[^']*'|"(?:\\.|[^"\\])*"/g, 'KUTIP')
    .replace(/(^|\s)#[^\n]*/g, '$1')
    .replace(/&>>?|\d?>&\d?/g, ' > ')
  const potong = polos.split(/(&&|\|\||[;|&\n])/)
  const hasil: Bagian[] = []
  for (let i = 0; i < potong.length; i += 2) {
    let isi = potong[i]!.replace(/\s+/g, ' ').trim()
    while (DEPAN.test(isi)) isi = isi.replace(DEPAN, '')
    isi = isi.replace(/^\S*\//, '')
    if (isi) hasil.push({ isi, lanjut: potong[i + 1] ?? '' })
  }
  return hasil
}

export type Hasil = { gagal: boolean; teks: string }

// Apa yang terjadi di satu perintah Bash. Yang meragukan tidak dianggap apa-apa.
export function bacaKejadian(perintah: string, hasil: Hasil): Kejadian[] {
  const bagian = pecah(perintah)
  const teks = hasil.teks.length > 24_000 ? `${hasil.teks.slice(0, 2_000)}\n${hasil.teks.slice(-20_000)}` : hasil.teks
  const kejadian: Kejadian[] = []

  const ke = bagian.findIndex(b => TES.test(b.isi) && !BUKAN.test(b.isi))
  if (ke >= 0) {
    // Kode keluarnya memang milik tes itu? Lewat pipa, `||`, atau `;` belum tentu, jadi ringkasan tesnya yang dibaca.
    const lain = bagian.filter((_, i) => i !== ke)
    const sendiri = lain.every((b, i) => i < ke && PERSIAPAN.test(b.isi))
    const berantai = bagian.at(-1)!.lanjut !== '&' && bagian.slice(ke, -1).every(b => b.lanjut === '&&')
    const kode = Number(/exit code (\d+)/i.exec(teks)?.[1] ?? 0)
    if (!hasil.gagal && berantai) kejadian.push('lulus')
    else if (hasil.gagal && sendiri) {
      // 126 ke atas: perintahnya tidak ada, dihentikan, atau kehabisan waktu. Tanpa kode: ditolak atau dibatalkan.
      if (kode > 0 && kode < 126) kejadian.push('gagal')
    } else if (GAGAL.test(teks)) kejadian.push('gagal')
    else if (!hasil.gagal && LULUS.test(teks)) kejadian.push('lulus')
  }

  if (!hasil.gagal && !GIT_BATAL.test(teks))
    for (const b of bagian) {
      const git = GIT.exec(b.isi)
      if (git && !BUKAN.test(b.isi)) kejadian.push(git[1] as 'commit' | 'push')
    }
  return kejadian
}

// ---------- seberapa sering ditanggapi ----------
const MENIT = 60_000
export const JEDA = { lulus: 10 * MENIT, commit: 5 * MENIT, push: 5 * MENIT, temani: 15 * MENIT } as const
export const JEDA_KATA = 15 * MENIT // di antaranya, tanggapannya gerak saja
export const GAGAL_BERUNTUN = 3
const LUPA_GAGAL = 30 * MENIT

export type Catatan = { gagal: number; saatGagal: number; saatKata: number; terakhir: Partial<Record<keyof typeof JEDA, number>> }
export const CATATAN_KOSONG: Catatan = { gagal: 0, saatGagal: 0, saatKata: 0, terakhir: {} }
export type Tanggapan = { cerita: NamaCerita; kata?: string; penting: boolean }

// `tidur`: hitungannya jalan terus, tapi tidak ada yang ditanggapi.
export function tanggapi(c: Catatan, apa: Kejadian, kini: number, tidur: boolean, acak: () => number): { catatan: Catatan; tanggapan: Tanggapan | null } {
  const beruntun = kini - c.saatGagal > LUPA_GAGAL ? 0 : c.gagal
  let catatan: Catatan = apa === 'gagal' ? { ...c, gagal: beruntun + 1, saatGagal: kini } : apa === 'lulus' ? { ...c, gagal: 0 } : c
  const jenis = apa === 'gagal' ? 'temani' : apa
  const akhirnya = apa === 'lulus' && beruntun >= 2
  const terakhir = c.terakhir[jenis]
  if (tidur || (apa === 'gagal' && catatan.gagal < GAGAL_BERUNTUN) || (!akhirnya && terakhir !== undefined && kini - terakhir < JEDA[jenis])) return { catatan, tanggapan: null }

  const bicara = apa === 'gagal' || akhirnya || (apa === 'push' && (c.saatKata === 0 || kini - c.saatKata >= JEDA_KATA))
  const daftar = KERJA[apa === 'gagal' ? 'temani' : apa === 'push' ? 'push' : 'lulus']
  catatan = { ...catatan, terakhir: { ...catatan.terakhir, [jenis]: kini }, saatKata: bicara ? kini : c.saatKata }
  return { catatan, tanggapan: { cerita: jenis, penting: apa === 'gagal' || akhirnya, ...(bicara ? { kata: daftar[Math.min(daftar.length - 1, Math.floor(acak() * daftar.length))]! } : {}) } }
}

// ---------- giliran yang lama ----------
// Menunggu, lihat jam, lalu ketiduran. Masing-masing sekali tiap giliran.
export const TUNGGU: readonly { menit: number; cerita: NamaCerita; kata?: string }[] = [
  { menit: 2, cerita: 'tunggu' },
  { menit: 4, cerita: 'tungguJam', kata: KERJA.tunggu[0] },
  { menit: 8, cerita: 'tungguNgantuk' },
]
// Tahap yang sudah waktunya, dihitung dari 1; 0 = belum lama.
export const tahapTunggu = (lama: number) => TUNGGU.filter(t => lama >= t.menit * MENIT).length

// ---------- antrean ----------
// Paling banyak satu tanggapan yang menunggu dia selesai berkegiatan, dan tidak lama-lama.
export type Antrean<T> = { isi: T; mutu: number; sampai: number }
export const antrekan = <T>(lama: Antrean<T> | null, baru: Antrean<T>, kini: number): Antrean<T> => (lama && kini < lama.sampai && lama.mutu > baru.mutu ? lama : baru)
