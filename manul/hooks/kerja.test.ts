import { expect, test } from 'claude-code/testing'

import { CATATAN_KOSONG, JEDA, antrekan, bacaKejadian, tahapTunggu, tanggapi } from './kerja'
import type { Antrean, Catatan, Kejadian } from './kerja'

const MENIT = 60_000
const baik = (teks = '') => ({ gagal: false, teks })
const buruk = (teks = 'Exit code 1\n') => ({ gagal: true, teks })

test('tes dikenali di banyak alat, juga di belakang cd, env, npx, dan path', () => {
  for (const p of ['npm test', 'npm run test', 'npm run test:unit -- --run', 'pnpm --filter web test', 'yarn test', 'bun test', 'npx jest src/a.test.ts', 'npx --yes vitest run', 'cd app && npm test', 'cd "my app" && CI=1 npm test', './node_modules/.bin/vitest run', 'pytest -q', '.venv/bin/pytest', 'python3 -m pytest tests', 'uv run pytest', 'go test ./...', 'cargo test', 'make test', './gradlew test', 'mvn -q test', 'node --test', 'timeout 60 npm test', 'claude plugin test .', 'npm test 2>&1', 'npm test -- --watch=false']) {
    expect([p, bacaKejadian(p, baik())]).toEqual([p, ['lulus']])
    expect([p, bacaKejadian(p, buruk())]).toEqual([p, ['gagal']])
  }
})

test('yang bukan tes tidak dikira tes', () => {
  for (const p of ['cat test.txt', 'ls tests', 'echo "npm test"', 'grep -r "npm test" .', 'npm run build', 'npm install jest', 'git checkout test', 'rm -rf test', 'npm test -- --help', 'npx vitest --watch', 'pytest --collect-only', '# npm test', "cat <<'EOF' > a.md\nnpm test\nEOF", 'test -f a.txt', '', '   ', '"', 'npm test &']) expect([p, bacaKejadian(p, baik())]).toEqual([p, []])
})

test('lewat pipa atau rantai, ringkasannya yang dibaca; yang meragukan didiamkan', () => {
  expect(bacaKejadian('npm test 2>&1 | tail -20', baik('Tests: 1 failed, 12 passed'))).toEqual(['gagal'])
  expect(bacaKejadian('npm test 2>&1 | tail -20', baik('Tests: 0 failed, 12 passed'))).toEqual(['lulus'])
  expect(bacaKejadian('npm test | tail -3', baik('selesai'))).toEqual([])
  expect(bacaKejadian('npm test || true', baik('3 failing'))).toEqual(['gagal'])
  expect(bacaKejadian('npm test && npm run build', buruk('Exit code 2\n12 passed\nbuild error'))).toEqual([])
  expect(bacaKejadian('npm run build && npm test', buruk('Exit code 2\nsyntax error'))).toEqual([])
  // Tidak ketemu, dihentikan, atau ditolak: bukan tes yang gagal.
  for (const t of ['Exit code 127\nnpm: command not found', 'Exit code 130', "The user doesn't want to proceed", '']) expect(bacaKejadian('npm test', buruk(t))).toEqual([])
})

test('commit dan push: yang benar-benar jadi saja', () => {
  expect(bacaKejadian('git commit -m "npm test"', baik('[main 1a2b] x'))).toEqual(['commit'])
  expect(bacaKejadian('git add -A && git commit -m "$(cat <<\'EOF\'\nfix: don\'t "push" it\n\ngit push\nEOF\n)"', baik())).toEqual(['commit'])
  expect(bacaKejadian('git -C "a b" commit -am x && git push -u origin HEAD', baik())).toEqual(['commit', 'push'])
  expect(bacaKejadian('npm test && git commit -m x', baik())).toEqual(['lulus', 'commit'])
  for (const t of ['nothing to commit, working tree clean', 'Everything up-to-date', ' ! [rejected] main -> main', 'fatal: no upstream']) expect(bacaKejadian('git push | cat', baik(t))).toEqual([])
  for (const p of ['git commit --dry-run', 'git log', 'git status', 'git stash push', 'gh pr create', 'echo git push']) expect([p, bacaKejadian(p, baik())]).toEqual([p, []])
  expect(bacaKejadian('git push', buruk())).toEqual([])
})

test('perintah aneh dan panjang tidak bikin macet', () => {
  const mulai = Date.now()
  for (const p of ['npm '.repeat(20_000), 'node ' + 'a '.repeat(20_000), '<<E '.repeat(10_000), '"'.repeat(30_001), "\\\n".repeat(10_000), 'npm --a b '.repeat(4_000)]) bacaKejadian(p, { gagal: false, teks: 'x '.repeat(200_000) })
  expect(Date.now() - mulai < 1500).toBe(true)
})

// Jalankan deretan kejadian [menit, apa] dan kembalikan ceritanya.
const jalankan = (urutan: readonly (readonly [number, Kejadian])[], tidur = false) => {
  let c: Catatan = CATATAN_KOSONG
  return urutan.map(([m, apa]) => {
    const h = tanggapi(c, apa, (1000 + m) * MENIT, tidur, () => 0)
    c = h.catatan
    return h.tanggapan && (h.tanggapan.kata ? `${h.tanggapan.cerita}+` : h.tanggapan.cerita)
  })
}

test('lulus dirayakan tanpa kata, paling sering tiap 10 menit; habis gagal beruntun langsung dan bicara', () => {
  expect(jalankan([[0, 'lulus'], [1, 'lulus'], [9, 'lulus'], [10, 'lulus']])).toEqual(['lulus', null, null, 'lulus'])
  expect(jalankan([[0, 'lulus'], [1, 'gagal'], [2, 'gagal'], [3, 'lulus'], [4, 'lulus']])).toEqual(['lulus', null, null, 'lulus+', null])
})

test('gagal terus: ditemani mulai yang ketiga, tidak tiap kali', () => {
  expect(jalankan([[0, 'gagal'], [1, 'gagal'], [2, 'gagal'], [3, 'gagal'], [16, 'gagal'], [17, 'gagal']])).toEqual([null, null, 'temani+', null, null, 'temani+'])
  expect(jalankan([[0, 'gagal'], [40, 'gagal'], [80, 'gagal']])).toEqual([null, null, null]) // jaraknya jauh: bukan beruntun
})

test('commit dan push dibatasi, dan push jarang bicara', () => {
  expect(jalankan([[0, 'commit'], [1, 'commit'], [5, 'commit']])).toEqual(['commit', null, 'commit'])
  expect(jalankan([[0, 'push'], [6, 'push'], [16, 'push']])).toEqual(['push+', 'push', 'push+'])
  expect(JEDA.commit >= 5 * MENIT).toBe(true)
})

test('selagi tidur tidak ada yang ditanggapi, dan catatannya cuma angka', () => {
  expect(jalankan([[0, 'lulus'], [1, 'commit'], [2, 'push'], [3, 'gagal'], [4, 'gagal'], [5, 'gagal']], true)).toEqual([null, null, null, null, null, null])
  const { catatan } = tanggapi(CATATAN_KOSONG, 'push', 5, false, () => 0)
  expect(JSON.stringify(catatan)).toBe('{"gagal":0,"saatGagal":0,"saatKata":5,"terakhir":{"push":5}}')
})

test('giliran lama: 2, 4, lalu 8 menit', () => {
  expect([0, 1.9, 2, 4, 7.9, 8, 60].map(m => tahapTunggu(m * MENIT))).toEqual([0, 0, 1, 2, 2, 3, 3])
})

test('antrean cuma satu: yang penting tidak digeser yang biasa, kecuali sudah basi', () => {
  const a = (isi: string, mutu: number, sampai: number): Antrean<string> => ({ isi, mutu, sampai })
  expect(antrekan(a('commit', 2, 100), a('joget', 1, 100), 50).isi).toBe('commit')
  expect(antrekan(a('commit', 2, 100), a('joget', 1, 200), 100).isi).toBe('joget')
  expect(antrekan(a('joget', 1, 100), a('push', 2, 100), 50).isi).toBe('push')
  expect(antrekan(null, a('joget', 1, 100), 50).isi).toBe('joget')
})

test('perintah dengan banyak opsi atau baris kosong tidak membuat pembacaannya macet', () => {
  const mulai = performance.now()
  for (const p of [`npm ${'--aa '.repeat(200)}install`, `npm ${'-a b '.repeat(200)}install`, `cat <<EOF${'\n'.repeat(19_000)}`]) expect(bacaKejadian(p, { gagal: false, teks: '' })).toEqual([])
  expect(performance.now() - mulai < 1000).toBe(true)
  expect(bacaKejadian('pnpm --filter web --silent run test', { gagal: false, teks: '' })).toEqual(['lulus'])
})
