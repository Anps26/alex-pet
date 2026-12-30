import { expect, mock, test } from 'claude-code/testing'

import { ambilAksi, cocokkan } from './aksi'
import { rapikanJawaban } from './jawab'
import { ORIGIN, asksOrigin, originAnswer } from './origin'

test('asking why he is like this, or who taught him, is recognised in both languages', () => {
  for (const t of ['kenapa lu tengil banget sih?', 'kok lu nyebelin', 'lu kenapa sih nyebelin banget', 'kenapa sih lu julid', 'kok tengil banget sih lu', 'kok nyebelin sih', 'kenapa lu jadi narsis gitu', 'siapa yang ngajarin lu?', 'sapa sih yg ngajarin lu tengil gitu', 'diajarin siapa lu', 'lu belajar sarkas dari siapa', 'kenapa lu kayak gini', 'kok lu nyebelin banget ke gua']) expect([t, asksOrigin(t)]).toEqual([t, 'id'])
  for (const t of ['why are you so annoying?', 'why r u so sassy', "why're you being such a brat", 'why are you like this', 'who taught you that?', 'who taught you to be so rude', 'who raised you', 'who made you like this', 'where did you get that attitude', 'why you so mean']) expect([t, asksOrigin(t)]).toEqual([t, 'en'])
})

test('other people, other questions and hurt feelings go to the model', () => {
  for (const t of ['kenapa bos gua nyebelin banget', 'kenapa dia tengil', 'kenapa gua nyebelin ya', 'kenapa lu ngantuk', 'siapa yang bikin lu', 'siapa yang ngajarin lu masak nasi goreng', 'kenapa langit biru', 'lu nyebelin', 'kok lu tau', 'gua serius, kenapa lu nyebelin', 'kenapa lu jutek, gua lagi sedih', 'why is my coworker so annoying', 'why am i so annoying', 'who made you', 'who taught you python', 'why are you so mean, that hurt', 'why are you sleepy', '']) expect([t, asksOrigin(t)]).toEqual([t, null])
})

test('every answer names who made him, says he is the mini version or his traits, fits the balloon and moves', () => {
  for (const lines of Object.values(ORIGIN)) {
    expect(lines.length >= 5).toBe(true)
    for (const s of lines) {
      expect([s, s.includes('andhika'), rapikanJawaban(s) === s, /^\*[^*]+\* [\x20-\x7e]+$/.test(s), cocokkan(ambilAksi(s)[0]!) !== null]).toEqual([s, true, true, true, true])
      for (const r of [0, 0.5, 0.999]) expect(originAnswer('id', s, () => r) === s).toBe(false)
    }
  }
})

test('typed to him, he answers by himself in the language of the question, without the model', async ($, on) => {
  mock.clock(on, { now: new Date(2026, 11, 24, 14, 0).getTime() })
  let asked = 0
  on('store.get', () => ({ value: undefined, version: 1 }))
  on('store.set', () => ({ value: { isSet: true, version: 2 } }))
  on('ui.log', () => ({ value: undefined }))
  const usage = { input_tokens: 1, output_tokens: 1, cache_creation_input_tokens: 0, cache_read_input_tokens: 0 }
  on('model.complete', () => (asked++, { value: { isAnswered: true, text: '*nguap* model', usage, model: 'haiku' } }))
  const lex = async (args: string) => (await $.command.run({ command: 'lex', args } as never)).text!.replace(/^Alex: /, '')
  const first = await lex('kenapa lu tengil banget sih?')
  const second = await lex('siapa yang ngajarin lu')
  expect([ORIGIN.id.includes(first), ORIGIN.id.includes(second), first === second]).toEqual([true, true, false])
  expect(ORIGIN.en.includes(await lex('why are you so annoying?'))).toBe(true)
  expect(asked).toBe(0)
  expect(await lex('lagi apa')).toMatch(/model/)
  expect(asked).toBe(1)
})
