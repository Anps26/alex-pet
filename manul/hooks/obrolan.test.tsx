import { expect, mock, test } from 'claude-code/testing'
import { UDAHAN, rapikanPanjang } from './jawab'

test('jawaban panjang tidak dipotong sependek balon', () => {
  const teks = rapikanPanjang(`*nguap* ${'kata '.repeat(60)}`)
  expect(teks.length).toBeGreaterThan(200)
  expect(teks).not.toMatch(/["\n]/)
  expect([UDAHAN.test('udahan'), UDAHAN.test('bye!'), UDAHAN.test('stop servernya dong')]).toEqual([true, true, false])
})

test('/lex: sekali ngomong dijawab, tanpa pesan jadi mode ngobrol sampai udahan', async ($, on) => {
  mock.clock(on, { now: new Date(2026, 11, 24, 14, 0).getTime() })
  const diteruskan: string[] = []
  const log: string[] = []
  on('prompt.submit', (_, e) => (diteruskan.push(e.text), { text: e.text }))
  on('store.get', () => ({ value: undefined, version: 1 }))
  on('store.set', () => ({ value: { isSet: true, version: 2 } }))
  on('prompt.read', () => ({ value: { text: '', cursor: 0 } }))
  on('prompt.fill', () => ({ isFilled: true, text: '', cursor: 0 }))
  on('ui.log', (_, e) => (log.push(JSON.stringify(e)), { value: undefined }))
  const usage = { input_tokens: 1, output_tokens: 1, cache_creation_input_tokens: 0, cache_read_input_tokens: 0 }
  on('model.complete', () => ({ value: { isAnswered: true, text: '*nguap* cerita aja', usage, model: 'haiku' } }))
  const lex = (args: string) => $.command.run({ command: 'lex', args } as never)
  const kirim = (text: string) => $.prompt.submit({ text, origin: { kind: 'composer' } } as never)

  expect((await lex('lagi ngapain')).text).toMatch(/Alex: \*nguap\* cerita aja/)
  await lex('')
  await kirim('gua capek')
  await kirim('udahan')
  await kirim('benerin bug ini')
  expect(diteruskan).toEqual(['benerin bug ini'])
  expect(log.join(' ')).toMatch(/gua capek/)
})
