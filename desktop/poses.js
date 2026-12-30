// Frames for the big screen. Same sprite, same colour letters as the engine (see gambar.js there); most are the engine's own.
const path = require('path')
const { LIB } = require('./lib-path')
const { bingkai, DASAR } = require(path.join(LIB, 'panggung'))
const { LAKON } = require(path.join(LIB, 'lakon'))
const { ayunan, cermin: mirror, rakit } = require(path.join(LIB, 'rangka'))
const { WIDTH, HEIGHT, POSES, WALL, draw, gait, mix, onWall, stride } = require('./rig') // the pet window, in dots
const { BOLA: BALL, bola, bingkaiGelinding, gepeng: squash } = require(path.join(LIB, 'gerak'))

const SIDE = 10 // empty dots left and right of the 40-dot sprite
const POSE = { ...DASAR, e: 1, ekor: 0 }

// One frame of an engine animation; `tick` = 100 ms; e < 1 = on its way into the pose.
function act(name, tick, left = false, e = 1) {
  const { n, tempo } = LAKON[name]
  return bingkai(name, Math.floor(tick / tempo) % n, e, ayunan(tick), left)
}
const lasts = name => (LAKON[name].n * LAKON[name].tempo) / 10 // seconds for one round

// ---------- new frames ----------
const TORSO = ['.....oggggglwwwwwwlgggggo...............', '.....oggggglllllllllggggo...............']
const LEGS = ['.....ogggooolllllooogggo................', '.....ogggo..ooooo..ogggo................', '.....ogggo.........ogggo................', '.....owwwo.........owwwo................', '......ooo...........ooo.................']
const PAWS = ['ooo', 'gggo', 'wwwo', 'ooo']
const TAIL = ['oddo', 'ollo', 'ollo', 'oddo', 'oddo', 'ollo', 'okko', 'okko', '.oo.']
function paint(rows, x, y, pattern) {
  pattern.forEach((r, j) => {
    const row = rows[y + j]
    if (row) [...r].forEach((c, i) => { if (c !== '.' && row[x + i] !== undefined) row[x + i] = c })
  })
}
// Picked up by the scruff: long body, legs and tail hanging. `sway` moves the lower part sideways.
function held(sway = 0, look = 'bulat') {
  const head = rakit({ mata: look, mulut: 'manyun', kuping: 1, ekor: 'tanpa' }, POSE).slice(0, 15)
  const rows = [...head, TORSO[0], TORSO[0], TORSO[0], TORSO[1], TORSO[1], ...LEGS, ...Array(6).fill('.'.repeat(40))].map(r => [...r])
  paint(rows, 13, 21, TAIL)
  paint(rows, 8, 15, PAWS)
  paint(rows, 18, 15, PAWS)
  return rows.map((r, y) => {
    const shift = Math.round((sway * Math.max(0, y - 10)) / 20)
    return Array.from(r, (_, x) => r[x - shift] ?? '.').join('')
  })
}
// In the air: arms up, legs kicking.
function falling(tick) {
  const b = rakit({ kiri: [4, tick % 2 ? 3 : 5], kanan: [25, tick % 2 ? 5 : 3], mata: 'bulat', mulut: 'mangap' }, POSE).slice(0, 18)
  const legs = tick % 2 ? LEGS.slice(1) : LEGS.slice(1).map(r => `.${r.slice(0, -1)}`)
  return [...b, ...legs]
}
const landing = f => squash(rakit({ mata: 'rapat', mulut: 'datar' }, POSE), f)
const rolling = angle => bola(20, angle, 1, 12)
const crash = (left, n) => bingkaiGelinding(n, left ? 0 : 40, 40, left ? -1 : 1, n, DASAR) // n counts down from 18

const BUTTERFLY = [['bb...bb', 'bbbobbb', '.bbobb.', '..bob..'], ['.b...b.', '.bbobb.', '..bob..', '...o...'], ['...b...', '..bob..', '..bob..', '...o...'], ['.b...b.', '.bbobb.', '..bob..', '...o...']]
const butterfly = tick => BUTTERFLY[tick % 4]
const ball = tick => BALL[tick % 2]

// ---------- the pet window ----------
// Everything visible as one HEIGHT x WIDTH picture. A rig frame already is one; the engine's 40 dots go in the middle, on the floor.
function compose(art, props) {
  if (art.length === HEIGHT && !props?.length) return art
  const rows = Array.from({ length: HEIGHT }, () => Array(WIDTH).fill('.'))
  paint(rows, art[0].length === WIDTH ? 0 : SIDE, HEIGHT - art.length, art)
  for (const [x, y, pattern] of props ?? []) paint(rows, Math.round(x), Math.round(y), pattern)
  return rows.map(r => r.join(''))
}

module.exports = { gait, stride, WIDTH, HEIGHT, SIDE, act, lasts, held, falling, landing, POSES, WALL, mix, onWall, rig: (p, left) => (left ? mirror(draw(p)) : draw(p)), rolling, crash, butterfly, ball, compose, mirror }
