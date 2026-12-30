// Alex from the front as a puppet. rangka.js in the engine builds whole poses at ten a second; here every part has its own number
// (how far an eye is shut, where it looks, each ear, each paw, the tail), so any two poses blend at full speed.
// The neutral pose is the engine's own sitting sprite, dot for dot. Pure functions. Coordinates are those of that 40 x 20 sprite.
const path = require('path')
const { LIB } = require('./lib-path')
const { DUDUK: SIT } = require(path.join(LIB, 'gambar'))
const { WIDTH, HEIGHT, tail } = require('./rig')

const [OX, OY] = [10, HEIGHT - 20] // where the sprite's corner is in the pet window
const HOME = { L: [7, 17], R: [22, 17] } // paws on the floor
const SHOULDER = { L: [8, 16], R: [21, 16] }
const MIDDLE = 14.5 // column of his nose

const NEUTRAL = {
  x: 0, y: 0, lean: 0, wide: 0, long: 0, legs: 'sit', // whole body; lean = top goes sideways; wide = dots more on each side, long = rows more
  hx: 0, hy: 0, tilt: 0, turn: 0, nod: 0, earL: 0, earR: 0, // head, face on the head (-3..3), ears -1 pricked .. 2 flat
  lidL: 0, lidR: 0, gx: 0, gy: 0, pupil: 0.4, eyes: 'open', brow: 0, // lids 0 open .. 1 shut; brow > 0 cross, < 0 sad
  mouth: 'cat', blush: false,
  pawL: HOME.L, pawR: HOME.R,
  back: false, // seen from behind
  curl: 0, bend: [36, 18.5], tip: [34, 9], fat: 0, swish: 1, // tail: curl 0 = the sprite's own, otherwise drawn through bend to tip
}

// ---------- face ----------
const LIDS = [null, ['.....', 'ooooo', null, null, null], ['.....', '.ooo.', 'ooooo', null, null], null, ['.....', '.....', 'o...o', '.ooo.', '.....']]
const IRIS = ['.ooo.', 'oyyyo', 'yyyyy', 'yyyyy', '.yyy.']
const PUPILS = [[2, 1, ['k', 'k', 'k']], [1, 2, ['wk.', 'kkk']], [1, 1, ['.k.', 'wkk', 'kkk']]]
const ROUND = ['.ooo.', 'okkko', 'kwwkk', 'kwkkk', '.kkk.']
const STYLES = {
  happy: ['.....', '..o..', '.o.o.', 'o...o', '.....'],
  squeeze: ['.....', '.oo..', '...oo', '.oo..', '.....'],
  wet: ['.ooo.', 'okkko', 'kwwkk', 'kkkwk', '.kkk.'],
  hearts: ['.....', 'mm.mm', 'mwmmm', '.mmm.', '..m..'],
  dizzy: ['.ooo.', 'o...o', 'o.o.o', 'o.oo.', '.o...'],
  small: ['ooooo', 'yyyyy', 'yywky', 'yykky', 'yyyyy'],
}
const MOUTHS = {
  cat: ['wwwwoowwww', 'wwoowwooww', 'wwwwwwwwww'],
  flat: ['wwwwoowwww', 'wwooooooww', 'wwwwwwwwww'],
  smile: ['wowwoowwow', 'wwoowwooww', 'wwwwwwwwww'],
  smirk: ['wwwwoowwow', 'wwwoooooww', 'wwwwwwwwww'],
  grin: ['oooooooooo', 'owwowwowwo', 'woooooooow'],
  pout: ['wwwwoowwww', 'wwwoooowww', 'wwowwwwoww'],
  o: ['wwwwoowwww', 'wwwokkowww', 'wwwwoowwww'],
  open: ['wwwkkkkwww', 'wwkkppkkww', 'wwwkkkkwww'],
  wide: ['wwkkkkkkww', 'wkkkkkkkkw', 'wkkppppkkw', '.wkppppkw.'],
  yawn: ['wkwkkkkwkw', 'wkkkkkkkkw', 'wkkkkkkkkw', 'wkkppppkkw', '.wkppppkw.'],
  tongue: ['wwwwoowwww', 'wwoppppoww', 'wwwppppwww', '.lwwppwwl.'],
  blep: ['wwwwoowwww', 'wwooooooww', 'wwwwppwwww'],
  wobble: ['wwwwoowwww', 'wowwowwoww', 'wwowwowwww'],
  chewL: ['wwwwoowwww', 'woooowwwww', 'wwwwwwwwww'],
  chewR: ['wwwwoowwww', 'wwwwwoooow', 'wwwwwwwwww'],
  lickR: ['wwwwoowppw', 'wwoowwoppw', 'wwwwwwwwww'],
}
const flip = pattern => pattern.map(r => [...r].reverse().join(''))
function eye(p, right) {
  const lid = Math.max(0, Math.min(4, Math.round((right ? p.lidR : p.lidL) * 4)))
  if (lid === 4) return LIDS[4]
  if (p.eyes !== 'open' && lid < 2) return right && p.eyes === 'squeeze' ? flip(STYLES.squeeze) : STYLES[p.eyes]
  const rows = (p.pupil > 0.85 ? ROUND : IRIS).map(r => [...r])
  if (p.pupil <= 0.85) {
    const [x, y, pattern] = PUPILS[p.pupil < 0.2 ? 0 : p.pupil < 0.6 ? 1 : 2]
    const [dx, dy] = [Math.round(p.gx), Math.round(p.gy)]
    pattern.forEach((r, j) => [...r].forEach((c, i) => { if (c !== '.' && /[yo]/.test(rows[y + j + dy]?.[x + i + dx] ?? '.')) rows[y + j + dy][x + i + dx] = c }))
  }
  if (lid === 3) return ['.....', '.....', 'ooooo', `o${rows[3].slice(1, 4).join('')}o`, '.....'] // only a slit of it is left
  return rows.map((r, i) => (lid ? LIDS[lid][i] ?? r.join('') : r.join('')))
}

// ---------- parts ----------
// His head without a face: 29 columns, rows 2 to 14.
const BLANK = SIT.slice(2, 15).map((r, i) => {
  const row = r.slice(0, i === 12 ? 28 : 29).padEnd(29, '.')
  return i < 5 ? row : row.slice(0, 6) + 'g'.repeat(18) + row.slice(24)
})
// The back of his head: fur and stripes.
const BACK = [[11, 7, 'd.dd.d'], [7, 8, 'dd'], [21, 8, 'dd'], [12, 9, 'dddd'], [8, 10, 'ddd'], [19, 10, 'ddd'], [11, 11, 'd....d'], [6, 12, 'dd'], [22, 12, 'dd'], [12, 13, 'dddd']]
function head(p) {
  const g = Array.from({ length: 18 }, () => Array(29).fill('.'))
  const at = (x, y, c) => { if (c !== '.' && g[y]?.[x] !== undefined) g[y][x] = c }
  BLANK.forEach((r, j) => [...r].forEach((c, i) => at(i, j + 2, c)))
  // An ear moves on its own; its foot stays on the head.
  const ear = (from, to, n) => {
    if (!(n = Math.round(n))) return
    for (let x = from; x <= to; x++) {
      const column = [2, 3, 4, 5].map(y => g[y][x])
      if (n < 0) for (let y = 1; y < 5; y++) g[y][x] = column[y - 1]
      else for (let y = 2; y <= 5; y++) g[y][x] = y - n >= 2 ? column[y - n - 2] : y >= 4 && x > 7 && x < 22 ? column[y - 2] : '.'
    }
  }
  ear(2, 8, p.earL)
  ear(21, 27, p.earR)
  if (p.back) {
    BACK.forEach(([x, y, r]) => [...r].forEach((c, i) => at(x + i, y, c)))
    return g
  }
  const [fx, fy] = [Math.round(p.turn), Math.round(p.nod)]
  const put = (x, y, pattern) => pattern.forEach((r, j) => [...r].forEach((c, i) => { if (x + i + fx >= 4 && x + i + fx <= 25) at(x + i + fx, y + j + fy, c) }))
  const mouth = MOUTHS[p.mouth]
  put(6, 7, eye(p, false))
  put(19, 7, eye(p, true))
  put(10, 10, ['...wwww...', '.wwwppwww.'])
  put(10, 12, mouth)
  if (mouth.length < 4) put(10, 15, ['.lwwwwwwl.'])
  const brow = Math.round(p.brow)
  const thin = p.eyes !== 'open' || p.lidL > 0.4 // a full brow over a shut eye is only a black lump
  for (const [x, y, s] of !brow ? [] : brow > 0 ? (thin ? [[6, 6, 'oo'], [8, 7, 'oo']] : [[5, 5, 'oooo'], [7, 6, 'oooo'], [7, 7, 'ooooo']]) : [[8, 5, 'oo'], [6, 6, 'ooo']]) {
    put(x, y, [s])
    put(30 - x - s.length, y, [s])
  }
  if (p.blush) for (const x of [6, 21]) put(x, 12, ['ppp'])
  return g
}
const LEGS = {
  sit: [SIT[17].slice(5, 25), SIT[18].slice(5, 25), SIT[19].slice(5, 25)],
  loaf: ['oggggggggggggggggggo', 'ogggllllllllllllgggo', '.oooooooooooooooooo.'],
  hang: ['ogggooolllllooogggoo', 'ogggo..ooooo..ogggo.', 'ogggo.........ogggo.', 'owwwo.........owwwo.', '.ooo...........ooo..'],
}
const PAW = ['.ooo.', 'owwwo', 'owwwo', '.ooo.']

// p = a pose; swing = where the tail is, -2..2. more = [[x, y, pattern], ...] in front of him, behind = behind him.
function drawFront(p, swing = 0, more = [], behind = []) {
  const g = Array.from({ length: HEIGHT }, () => Array(WIDTH).fill('.'))
  const put = (x, y, c) => { if (c !== '.' && g[y + OY]?.[x + OX] !== undefined) g[y + OY][x + OX] = c }
  const stamp = (x, y, pattern) => pattern.forEach((r, j) => [...r].forEach((c, i) => put(Math.round(x) + i, Math.round(y) + j, c)))
  const [bx, by] = [Math.round(p.x), Math.round(p.y)]
  const lean = y => Math.round(((19 - y) * p.lean) / 17)
  for (const m of behind) stamp(...m)
  swing *= p.swish
  const curled = () => {
    const [X, Y] = [bx + OX, by + OY]
    tail(g, [(p.back ? MIDDLE : 25) + X, 16.5 + Y], [p.bend[0] + X, p.bend[1] + Y], [p.tip[0] + X + swing * 0.8, p.tip[1] + Y], p.fat)
  }
  const round = !p.back && p.tip[0] < 24 // laid round his feet it is in front of him
  if (p.curl < 0.05) {
    // The sitting tail: the tip goes furthest, the foot of it stays.
    for (let y = 7; y < 20; y++) {
      const far = y > 13 ? 0 : Math.round((swing * (14 - y)) / 7)
      for (let x = y < 14 ? 29 : y === 14 ? 28 : 25; x < 40; x++) put(x + far + bx, y + by, SIT[y][x])
    }
    put(27 + bx, 14 + by, 'o')
  } else if (!round && !p.back) curled()

  // Body: 20 wide. What the head leaves free above it is neck.
  const w = Math.max(-4, Math.round(p.wide))
  const top = Math.min(11, 11 + Math.round(p.hy))
  const rows = [...Array(15 - top).fill(`o${'g'.repeat(18)}o`), SIT[15].slice(5, 25), SIT[16].slice(5, 25), ...Array(Math.max(0, Math.round(p.long))).fill('ogggggllllllllgggggo'), ...LEGS[p.legs]]
  rows.forEach((r, i) => {
    const row = w >= 0 ? r.slice(0, 10) + r[9].repeat(w * 2) + r.slice(10) : r.slice(0, 10 + w) + r.slice(10 - w)
    const fur = p.back ? [...row].map((c, x) => (c === 'l' || (c === 'w' && i < rows.length - 2) ? (i % 2 && x > 6 && x < row.length - 7 ? 'd' : 'g') : c)).join('') : row
    stamp(5 - w + bx + lean(top + i), top + i + by, [fur])
  })
  if (p.curl >= 0.05 && round) curled()
  const arms = []
  for (const [side, column] of [['L', 5 - w], ['R', 20 + w]]) {
    const paw = p[`paw${side}`]
    if (Math.hypot(paw[0] - HOME[side][0], paw[1] - HOME[side][1]) < 0.8) continue
    // A paw that is up does not stand on the floor as well.
    if (p.legs === 'sit') for (let i = 0; i < 5; i++) for (const [y, c] of [[18, 'o'], [19, '.']]) if (g[y + by + OY]) g[y + by + OY][column + i + bx + OX] = c
    arms.push([[SHOULDER[side][0] + bx + lean(16) + (side === 'L' ? -w : w), SHOULDER[side][1] + by], [paw[0] + bx, paw[1] + by]])
  }
  const face = head(p)
  const [hx, hy] = [Math.round(p.hx) + bx, Math.round(p.hy) + by]
  for (let y = 0; y < 18; y++) for (let x = 0; x < 29; x++) {
    const far = x - MIDDLE
    const drop = Math.abs(far) < 3 ? 0 : Math.round((p.tilt * Math.max(-12, Math.min(12, far))) / 9)
    put(x + hx + lean(y), y + hy + drop, face[y][x])
  }
  for (const [[ax, ay], [px, py]] of arms) {
    const length = Math.hypot(px - ax, py - ay) || 1
    for (let y = Math.floor(Math.min(ay, py)) - 3; y <= Math.max(ay, py) + 3; y++) for (let x = Math.floor(Math.min(ax, px)) - 3; x <= Math.max(ax, px) + 3; x++) {
      const u = Math.max(0, Math.min(1, ((x - ax) * (px - ax) + (y - ay) * (py - ay)) / length ** 2))
      const off = Math.hypot(x - ax - u * (px - ax), y - ay - u * (py - ay))
      if (off <= 1.3) put(x, y, 'g')
      else if (off <= 2.2 && (u * length > 2.5 || g[y + OY]?.[x + OX] === '.')) put(x, y, 'o')
    }
    stamp(px - 2, py - 2, PAW)
  }
  if (p.back) curled()
  for (const m of more) stamp(...m)
  return g.map(r => r.join(''))
}

// Numbers go over smoothly. A change of eyes happens behind a blink.
function mixFront(a, b, p) {
  if (p >= 1) return b
  const out = {}
  for (const k of Object.keys(NEUTRAL)) {
    const [from, to] = [a[k], b[k]]
    out[k] = typeof to === 'number' ? from + (to - from) * p : Array.isArray(to) ? from.map((n, i) => n + (to[i] - n) * p) : p < 0.5 ? from : to
  }
  if (a.eyes !== b.eyes && Math.abs(p - 0.5) < 0.3) Object.assign(out, { lidL: 1, lidR: 1 })
  return out
}
const front = more => ({ ...NEUTRAL, ...more })

module.exports = { NEUTRAL, HOME, MOUTHS, STYLES, front, drawFront, mixFront }
