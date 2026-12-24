// Pemberitahuan versi baru. Cuma membaca plugin.json di GitHub, tidak mengirim data apa pun.
// VERSI harus sama dengan "version" di .claude-plugin/plugin.json.
export const VERSI = '0.11.1'
export const ALAMAT_VERSI = 'https://raw.githubusercontent.com/Anps26/alex-pet/main/manul/.claude-plugin/plugin.json'
export const KABAR_UPDATE = '"ada update baru, bos!"'

export function versiDari(teks: string): string | null {
  return /"version"\s*:\s*"(\d+\.\d+\.\d+)"/.exec(teks)?.[1] ?? null
}

export function lebihBaru(a: string, b: string): boolean {
  const x = a.split('.').map(Number)
  const y = b.split('.').map(Number)
  const i = [0, 1, 2].find(n => x[n] !== y[n])
  return i !== undefined && x[i]! > y[i]!
}
