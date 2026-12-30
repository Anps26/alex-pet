import { expect, test } from 'claude-code/testing'

import { ITEMS, createItems, fetchLine, needsFor, withItem, withoutAway } from './items'
import type { Disk } from './places'

function disk(start = '') {
  let file = start ? { text: start, version: 1 } : null
  const d: Disk = {
    read: async () => file,
    write: async (_, text, ifVersion) => {
      if (ifVersion !== (file?.version ?? 0)) return false
      file = { text, version: ifVersion + 1 }
      return true
    },
  }
  return d
}

test('one thing is in one place, also with two writers at once', async () => {
  const d = disk()
  const [a, b] = [createItems(d), createItems(d)]
  await a.look()
  expect([a.where('ball'), a.atHand('ball')]).toEqual(['home', false])
  await Promise.all([a.pickUp('ball'), b.pickUp('box')])
  await a.look()
  await b.look()
  expect(a.carrying()).toBe(b.carrying())
  expect(ITEMS).toContain(a.carrying()!)
  const held = a.carrying()!
  await a.putDown(1)
  await b.look()
  expect([b.where(held), b.carrying(), b.atHand(held)]).toEqual(['claude', null, true])
  await b.bringHome()
  expect(b.carrying()).toBe(held)
})

test('a broken file leaves everything at home', async () => {
  for (const bad of ['{"items":{"ball":{"at":"ou', 'null', '{"items":{"ball":{"at":"moon"}},"carrying":"cat"}']) {
    const it = createItems(disk(bad))
    await it.look()
    expect([it.where('ball'), it.carrying()]).toEqual(['home', null])
  }
})

test('half a file, or no file system: the last good reading counts', async () => {
  let text = '{"v":1,"items":{"ball":{"at":"out","t":1}}}'
  let broken = false
  const d: Disk = { read: async () => { if (broken) throw new Error('no'); return { text, version: 1 } }, write: async (_, t) => { if (broken) throw new Error('no'); text = t; return true } }
  const it = createItems(d)
  await it.look()
  text = '{"v":1,"it'
  await it.look()
  expect(it.where('ball')).toBe('out')
  await it.pickUp('box')
  expect(JSON.parse(text)).toEqual({ v: 1, items: { ball: { at: 'out', t: 1 } }, carrying: 'box' })
  broken = true
  await it.look()
  await it.putDown(2)
  expect(it.where('ball')).toBe('out')
})

test('words and pictures', () => {
  expect(needsFor('readBook')).toBe('book')
  expect(needsFor('constructor')).toBeNull()
  expect(withoutAway('*nendang bola* "gol"', () => false, 'id')).toBe('"gol"')
  expect(withoutAway('*nguap* "gol"', () => false, 'id')).toBe('*nguap* "gol"')
  expect(fetchLine('ball', 'home', 'id')).toContain('bola gua di rumah')
  const frame = Array.from({ length: 20 }, () => '.'.repeat(30))
  expect(withItem(frame, 'ball', true).join('')).toContain('owmwo')
})
