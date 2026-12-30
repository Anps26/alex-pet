// ~/.alex-pet.json is shared with the terminal version, which rewrites the whole file from its own memory
// and does not re-read it while it runs. So every write here is a merge, and a stale rewrite is repaired.
const fs = require('fs')

const json = v => JSON.stringify(v)
// Lists are merged item by item; everything else value by value.
const LISTS = {
  pengingat: r => `${r.t}|${r.isi}`, // reminders
  tanggal: json, // dates
  'ingatan.isi': n => String(n.t), // remembered stories
}
// These only ever grow (in `needs` it is the time), so the larger one is the newer one.
const GROWING = { dekat: 'poin', kebiasaan: 'terakhir', needs: 't' }

const flatten = ({ ingatan, ...rest }) => (ingatan && typeof ingatan === 'object' ? { ...rest, ...Object.fromEntries(Object.entries(ingatan).map(([k, v]) => [`ingatan.${k}`, v])) } : rest)
function unflatten(flat) {
  const out = {}
  for (const [k, v] of Object.entries(flat)) {
    if (v === undefined) continue
    if (k.startsWith('ingatan.')) (out.ingatan ??= {})[k.slice(8)] = v
    else out[k] = v
  }
  return out
}
const same = (a, b) => {
  const plain = o => json(Object.entries(o).filter(([, v]) => v !== undefined).sort(([x], [y]) => (x < y ? -1 : 1)))
  return plain(a) === plain(b)
}
const items = (flat, key) => (Array.isArray(flat[key]) ? flat[key].filter(Boolean) : [])

class SharedStore {
  constructor(file, now = Date.now) {
    this.file = file
    this.now = now
    this.announcing = true // false while he is at home: then the terminal handles the reminders
    this.mine = {} // what the engine has in memory, flattened
    this.lastRaw = undefined // file version we already took into account
    this.pending = false // the disk is ahead of the engine, or a write failed
    // Our changes that the other program has not shown to know about yet.
    this.superseded = new Map() // key -> values we replaced
    this.added = Object.fromEntries(Object.keys(LISTS).map(k => [k, new Set()]))
    this.removed = Object.fromEntries(Object.keys(LISTS).map(k => [k, new Set()]))
  }

  // undefined = half-written or broken right now.
  read() {
    let text
    try { text = fs.readFileSync(this.file, 'utf8') } catch (e) { return e.code === 'ENOENT' ? { raw: null, data: {} } : undefined }
    try {
      const data = JSON.parse(text)
      return { raw: this.stamp(text), data: data && typeof data === 'object' && !Array.isArray(data) ? flatten(data) : {} }
    } catch { return undefined }
  }

  // The write time counts too: the same text written again by the other program means that it knows it.
  stamp(text) {
    try { return `${fs.statSync(this.file).mtimeMs} ${text}` } catch { return text }
  }

  load() {
    const disk = this.read()
    this.lastRaw = disk?.raw
    this.mine = disk?.data ?? {}
    return unflatten(structuredClone(this.mine))
  }

  // He goes home: the terminal reads the file again before it writes, so from here on all its changes count.
  handOver() {
    this.superseded.clear()
    for (const set of [...Object.values(this.added), ...Object.values(this.removed)]) set.clear()
  }

  // The engine changed something.
  save(state) {
    const next = flatten(structuredClone(state))
    let disk = this.read()
    for (let i = 0; !disk && i < 5; i++) {
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 10)
      disk = this.read()
    }
    disk ??= { raw: undefined, data: this.mine } // still broken: replace it with what we know
    for (const key of new Set([...Object.keys(this.mine), ...Object.keys(next)])) {
      const id = LISTS[key]
      if (id) {
        const [before, after] = [this.mine, next].map(s => new Set(items(s, key).map(id)))
        for (const x of after) if (!before.has(x)) { this.added[key].add(x); this.removed[key].delete(x) }
        for (const x of before) if (!after.has(x)) { this.removed[key].add(x); this.added[key].delete(x) }
      } else if (json(this.mine[key]) !== json(next[key])) {
        const old = this.superseded.get(key) ?? new Set()
        old.add(json(this.mine[key])).add(json(disk.data[key])).delete(json(next[key]))
        this.superseded.set(key, old)
      }
    }
    this.mine = next
    this.write(this.merge(disk), disk)
  }

  // Call regularly, outside the engine. Returns the state to adopt, or null when nothing changed for us.
  poll() {
    const disk = this.read()
    if (!disk || (disk.raw === this.lastRaw && !this.pending)) return null
    const merged = this.merge(disk)
    const news = !same(merged, this.mine)
    this.mine = merged
    this.write(merged, disk)
    return news ? unflatten(structuredClone(merged)) : null
  }

  merge(disk) {
    const theirs = disk.data
    const foreign = disk.raw !== this.lastRaw // written by the other program since we last looked
    const out = {}
    for (const key of new Set([...Object.keys(theirs), ...Object.keys(this.mine)])) {
      const [a, b] = [this.mine[key], theirs[key]]
      if (LISTS[key]) out[key] = this.mergeList(key, theirs, foreign)
      else if (GROWING[key]) out[key] = (a?.[GROWING[key]] ?? -1) > (b?.[GROWING[key]] ?? -1) ? a : b
      else if (json(a) !== json(b) && this.superseded.get(key)?.has(json(b))) out[key] = a
      else {
        if (foreign) this.superseded.delete(key)
        out[key] = b
      }
    }
    return out
  }

  mergeList(key, theirs, foreign) {
    const id = LISTS[key]
    const [added, removed] = [this.added[key], this.removed[key]]
    const known = new Set(items(theirs, key).map(id))
    if (foreign) {
      // The other program knows these changes now, so from here on its word counts.
      for (const x of added) if (known.has(x)) added.delete(x)
      for (const x of removed) if (!known.has(x)) removed.delete(x)
    }
    // While he is here, a due reminder that a second, older terminal just announced is still ours to announce.
    if (key === 'pengingat' && this.announcing) for (const r of items(this.mine, key)) if (r.t <= this.now() && !known.has(id(r))) added.add(id(r))
    return [...items(theirs, key).filter(x => !removed.has(id(x))), ...items(this.mine, key).filter(x => added.has(id(x)) && !known.has(id(x)))]
  }

  // Written next to it and renamed, so the other program never reads half a file.
  write(merged, disk) {
    this.pending = !same(merged, this.mine)
    if (disk.raw !== undefined && same(merged, disk.data)) {
      this.lastRaw = disk.raw
      return
    }
    const text = json(unflatten(merged))
    const temp = `${this.file}.${process.pid}.tmp`
    try {
      fs.writeFileSync(temp, text, { mode: 0o600 })
      fs.renameSync(temp, this.file)
      this.lastRaw = this.stamp(text)
    } catch {
      this.pending = true // tried again at the next poll
      try { fs.unlinkSync(temp) } catch {}
    }
  }
}

module.exports = { SharedStore }
