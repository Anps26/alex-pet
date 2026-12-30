const [balloon, list, input, energy, board, buttons, state, hearts, fold, sign, tabs, about] = ['balloon', 'list', 'input', 'energy', 'board', 'buttons', 'state', 'hearts', 'fold', 'sign', 'tabs', 'about'].map(id => document.getElementById(id))
let lines = ''
let tail = 160 // where his head is

// He sometimes lies down on the upper edge, so main.js has to know where it is.
let edge = null
function tellEdge() {
  const top = board.hidden ? null : Math.round(board.getBoundingClientRect().top)
  if (top !== edge) alex.send('top', (edge = top))
}
addEventListener('resize', tellEdge)
new ResizeObserver(tellEdge).observe(document.getElementById('board'))
// Grows out of him, and shrinks back into him before it is gone (LEAVES in main.js waits for that).
const chat = roomView(document.getElementById('room'))
let mini = false
let closing = null
function shut() {
  setSolid(false)
  if (board.hidden || closing) return
  const done = () => { closing = null; board.hidden = true; tellEdge() }
  closing = motion.leave(board)
  if (!closing) return done()
  const move = closing
  move.onfinish = () => { done(); move.cancel() }
}
const sizeOf = () => ({ width: `${board.offsetWidth}px`, height: `${board.offsetHeight}px`, marginLeft: board.style.marginLeft })
alex.on('frame', ({ text, bar, list: page, chatting, mini: small, grown, board: now, meters }) => {
  const speaks = balloon.hidden
  balloon.textContent = text
  if (String(page) !== lines) fillList((lines = String(page)) && page ? page : [])
  if (bar) {
    energy.textContent = `${bar.isi}${bar.kosong} ${bar.persen}`
    energy.style.color = bar.warna
  }
  list.hidden = !page
  balloon.hidden = !text || !!page
  energy.hidden = !bar || !!page || !!now || !!meters // those show it already
  sign.hidden = !meters || !!page || !!now
  if (meters) fillMeters(sign, meters)
  if (speaks && !balloon.hidden) setTimeout(() => motion.pop(balloon, 0.7)) // once the window is there
  if (!chatting) {
    shut()
    resetForget()
    return follow()
  }
  const opens = board.hidden || !!closing
  if (closing) closing.onfinish = null
  closing?.cancel()
  closing = null
  const before = opens ? null : sizeOf()
  board.hidden = false
  mini = small
  board.classList.toggle('mini', mini)
  board.classList.toggle('bare', !now || !!page)
  board.classList.toggle('folded', !!now?.folded && !page) // only the input: serious talk, folded away, or the list is open
  fold.hidden = !now || !!page
  if (now) fillBoard(now)
  const you = !!now?.about && !now.folded && !page
  board.classList.toggle('you', you)
  about.hidden = !you
  if (you) fillAbout(now.about)
  else resetForget()
  follow()
  if (opens) return void (grown || setTimeout(() => motion.pop(board, 0.5, 420)))
  const after = sizeOf()
  if (before.height !== after.height || before.width !== after.width) motion.resize(board, before, after)
})
alex.on('tail', x => { tail = x; follow() })
alex.on('type', () => (mini ? chat : input).focus())

// ---------- buttons ----------
// Drawn in the same dots and colours as he is.
const ICONS = {
  treat: ['............', '............', '...ooooo....', '.oobbbbboo.o', 'obbbbbbbbbob', 'obobbbbbbbbb', 'obbbbbbbbbbb', 'obbbbbbbbbob', '.oobbbbboo.o', '...ooooo....', '............', '............'],
  drink: ['.....oo.....', '.....oo.....', '....obbo....', '....obbo....', '...obbbbo...', '..obbbbbbo..', '..obwbbbbo..', '.obwbbbbbbo.', '.obwbbbbbbo.', '.obbbbbbbbo.', '..obbbbbbo..', '...oooooo...'],
  ball: ['............', '...oooooo...', '..orrrrrro..', '.orwwrrrrro.', '.orwrrrrrro.', '.orrrrrrrro.', '.orrrrrrrro.', '.orrrrrrrro.', '.orrrrrrrro.', '..orrrrrro..', '...oooooo...', '............'],
  laser: ['..r..r..r...', '...r.r.r....', '............', '.rr.rrr.rr..', '....rrr.....', '.rr.rrr.rr..', '.......oo...', '...r.r.oloo.', '..r..r..ollo', '.........olo', '..........oo', '............'],
  hide: ['............', '............', '..oo....oo..', '.oggo..oggo.', '.ogggoogggo.', '.oggggggggo.', '.ogyoggyogo.', '.ogyoggyogo.', 'oooooooooooo', 'occccccccceo', 'occccccccceo', 'oooooooooooo'],
  pet: ['............', '..ooo..ooo..', '.ommmoommmo.', 'ommwmmmmmmmo', 'omwmmmmmmmmo', 'ommmmmmmmmmo', '.ommmmmmmmo.', '..ommmmmmo..', '...ommmmo...', '....ommo....', '.....oo.....', '............'],
  room: ['............', '.oooooooo...', 'owwwwwwwwo..', 'owooowoowo..', 'owwwwwwwwo..', 'owoowooowo..', 'owwwwwwwwooo', '.ooowooobbbo', '...oo.obbbbo', '...o..obbbbo', '.......ooboo', '.........oo.'],
  doze: ['............', '......bbbbb.', '.........b..', '........b...', '.......b....', '......bbbbb.', '.bbbb.......', '...b........', '..b.........', '.bbbb.......', '............', '............'],
  still: ['............', '............', '..ooo..ooo..', '..olo..olo..', '..olo..olo..', '..olo..olo..', '..olo..olo..', '..olo..olo..', '..olo..olo..', '..ooo..ooo..', '............', '............'],
  smaller: ['............', '............', '............', '............', '...oo..oo...', '...oggggo...', '...oyggyo...', '...oggggo...', '....oooo....', '............', '............', '............'],
  bigger: ['oo........oo', 'ogo......ogo', 'oggooooooggo', 'oggggggggggo', 'oggggggggggo', 'ogyyoggoyygo', 'ogyyoggoyygo', 'oggggwwggggo', 'ogggwoowgggo', '.oggwwwwggo.', '..oooooooo..', '............'],
  home: ['.....oo.....', '....occo....', '...occcco...', '..occcccco..', '.occcccccco.', 'oooooooooooo', '.owwwwwwwwo.', '.owwooowwwo.', '.owweeowwwo.', '.owweeowwwo.', '.oooooooooo.', '............'],
}
const SIGNS = {
  energy: ['...yyy.', '..yyy..', '.yyy...', '.yyyyy.', '...yy..', '..yy...', '.yy....'],
  food: ['.......', '.sss..s', 'sssssss', 's.ssss.', 'sssssss', '.sss..s', '.......'],
  water: ['...b...', '...b...', '..bbb..', '.bbbbb.', '.bwbbb.', '.bbbbb.', '..bbb..'],
}
const ARROW = ['ooooooooo', '.ooooooo.', '..ooooo..', '...ooo...', '....o....']
const HEART = ['.m.m.', 'mmmmm', 'mmmmm', '.mmm.', '..m..']
let colors = {}
let shown = ''
let last = null
alex.on('colors', list => { colors = list; shown = ''; if (last) fillBoard(last) })
function dots(canvas, rows, left = 0, paint = c => colors[c]) {
  const ctx = canvas.getContext('2d')
  rows.forEach((row, y) => [...row].forEach((c, x) => {
    if (c === '.') return
    ctx.fillStyle = paint(c)
    ctx.fillRect(left + x, y, 1, 1)
  }))
}
// One small picture, a word and ten blocks for each. Only what changed is touched.
function fillMeters(parent, meters) {
  if (parent.querySelectorAll('.meter').length !== meters.length) {
    for (const { name } of [...meters].reverse()) {
      const meter = Object.assign(document.createElement('div'), { className: 'meter' })
      const icon = meter.appendChild(Object.assign(document.createElement('canvas'), { width: 7, height: 7 }))
      icon.setAttribute('aria-hidden', 'true')
      icon.dataset.name = name
      meter.append(document.createElement('b'), Object.assign(document.createElement('span'), { className: 'cells' }))
      meter.lastChild.append(...Array.from({ length: 10 }, () => document.createElement('i')))
      meter.setAttribute('role', 'img')
      parent.prepend(meter)
    }
  }
  meters.forEach(({ name, text, level }, i) => {
    const meter = parent.children[i]
    const [icon, word, cells] = meter.children
    dots(icon, SIGNS[name])
    word.textContent = text
    meter.title = `${text} ${level}%`
    meter.setAttribute('aria-label', meter.title)
    cells.className = `cells ${level > 50 ? 'good' : level >= 35 ? 'fair' : 'low'}`
    ;[...cells.children].forEach((cell, n) => { cell.className = n < Math.max(1, Math.round(level / 10)) ? 'full' : '' })
  })
}
function fillBoard(now) {
  last = now
  if (JSON.stringify(now) === shown) return
  shown = JSON.stringify(now)
  const { bond, words } = now
  fillMeters(state, now.meters)
  document.getElementById('bondWord').textContent = words.bond
  input.placeholder = words.say
  for (const tab of tabs.children) {
    tab.textContent = words[tab.dataset.tab]
    tab.setAttribute('aria-selected', String((tab.dataset.tab === 'about') === !!now.about))
  }
  fold.title = now.fold
  fold.setAttribute('aria-label', now.fold)
  fold.setAttribute('aria-expanded', String(!now.folded))
  fold.firstElementChild.getContext('2d').clearRect(0, 0, 9, 5)
  dots(fold.firstElementChild, now.folded ? [...ARROW].reverse() : ARROW)
  hearts.setAttribute('aria-label', `${words.bond} ${bond}/3`)
  hearts.title = `${bond}/3`
  hearts.getContext('2d').clearRect(0, 0, 23, 6)
  for (let i = 0; i < 3; i++) dots(hearts, HEART, i * 8, () => (i < bond ? '#c2455c' : '#cfc7b6'))
  // The buttons themselves stay, so the keyboard keeps its place.
  if (buttons.children.length !== now.buttons.length) buttons.replaceChildren(...now.buttons.map(({ name }) => {
    const button = document.createElement('button')
    const icon = button.appendChild(Object.assign(document.createElement('canvas'), { width: 12, height: 12 }))
    icon.setAttribute('aria-hidden', 'true')
    button.appendChild(document.createElement('span'))
    button.addEventListener('click', () => alex.send('act', name))
    return button
  }))
  now.buttons.forEach(({ name, text, title, on, off }, i) => {
    const button = buttons.children[i]
    dots(button.firstChild, ICONS[name])
    button.lastChild.textContent = text
    button.title = title
    button.setAttribute('aria-label', title)
    button.classList.toggle('on', on)
    button.disabled = off
  })
}

// ---------- about you ----------
const [level, fields, told, note, forget] = ['level', 'fields', 'told', 'note', 'forget'].map(id => document.getElementById(id))
const [ask, no] = forget.querySelectorAll('button')
let words = null
let noted = null
for (const tab of tabs.children) tab.addEventListener('click', () => { saveAll(); alex.send('about', { do: 'tab', tab: tab.dataset.tab }) })
about.addEventListener('submit', e => e.preventDefault())

function fillAbout(a) {
  words = a.words
  const [title, days, bar, next] = level.children
  title.textContent = a.bond.title
  days.textContent = a.bond.days
  bar.firstElementChild.style.width = `${a.bond.percent}%`
  bar.setAttribute('role', 'img')
  bar.setAttribute('aria-label', `${a.bond.percent}%`)
  next.textContent = a.bond.next
  if (!fields.children.length) fields.append(...a.fields.map(({ name }) => makeField(name)))
  if (a.said?.n !== noted) {
    noted = a.said?.n
    note.textContent = a.said?.text ?? a.words.local
    note.className = !a.said || a.said.ok ? '' : 'wrong'
    const box = a.said?.field && fields.querySelector(`[data-name="${a.said.field}"]`)
    box?.setAttribute('aria-invalid', String(!a.said.ok))
  }
  a.fields.forEach(({ label, hint, max, value }, i) => {
    const box = fields.children[i].querySelector('input')
    const clear = fields.children[i].querySelector('button')
    fields.children[i].querySelector('span').textContent = label
    box.placeholder = hint
    box.maxLength = max
    // Never while it is being typed in, and what was refused stays to be corrected.
    if (box.getAttribute('aria-invalid') !== 'true' && box.value.trim() === box.dataset.saved) box.value = value
    box.dataset.saved = value
    clear.hidden = !box.value
    clear.setAttribute('aria-label', `${a.words.forget}: ${label}`)
  })
  told.firstElementChild.textContent = a.words.heard + (a.more ? ` (+${a.more})` : '')
  told.lastElementChild.replaceChildren(...(a.told.length ? a.told.map(({ t, text }) => {
    const row = document.createElement('p')
    const drop = Object.assign(document.createElement('button'), { type: 'button', textContent: '\u00d7', title: a.words.forget })
    drop.setAttribute('aria-label', `${a.words.forget}: ${text}`)
    drop.addEventListener('click', () => alex.send('about', { do: 'forget', t }))
    row.append(Object.assign(document.createElement('span'), { textContent: text, title: text }), drop)
    return row
  }) : [Object.assign(document.createElement('p'), { textContent: a.words.nothing })]))
  forget.firstElementChild.textContent = no.hidden ? '' : a.words.sure
  ask.textContent = no.hidden ? a.words.all : a.words.yes
  no.textContent = a.words.no
}
function makeField(name) {
  const label = document.createElement('label')
  const box = Object.assign(document.createElement('input'), { type: 'text', spellcheck: false })
  const clear = Object.assign(document.createElement('button'), { type: 'button', textContent: '\u00d7', hidden: true })
  box.dataset.name = name
  box.dataset.saved = ''
  box.addEventListener('input', () => {
    clear.hidden = !box.value
    box.removeAttribute('aria-invalid')
  })
  box.addEventListener('change', () => saveField(box))
  box.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) saveField(box) })
  clear.addEventListener('click', () => { box.value = ''; saveField(box); box.focus() })
  label.append(document.createElement('span'), box, clear)
  return label
}
// Saved when he leaves the field, presses Enter, or the panel closes.
const saveAll = () => fields.querySelectorAll('input').forEach(saveField)
function saveField(box) {
  if (box.getAttribute('aria-invalid') === 'true' || box.value.trim() === box.dataset.saved) return
  box.dataset.saved = box.value.trim()
  alex.send('about', { do: 'set', field: box.dataset.name, value: box.value })
}
function resetForget() {
  if (no.hidden) return
  no.hidden = true
  forget.firstElementChild.textContent = ''
  ask.textContent = words?.all ?? ''
  ask.classList.remove('sure')
}
ask.addEventListener('click', () => {
  if (!no.hidden) {
    resetForget()
    return alex.send('about', { do: 'forgetAll' })
  }
  no.hidden = false
  ask.classList.add('sure')
  ask.textContent = words.yes
  forget.firstElementChild.textContent = words.sure
})
no.addEventListener('click', resetForget)

function fillList(rows) {
  list.replaceChildren(...rows.map((row, i) => {
    const p = document.createElement('p')
    if (!row.startsWith('  ')) {
      p.textContent = row
      if (i < rows.length - 1) p.className = 'head'
      return p
    }
    // "  what to type (padded to 31)what he does"
    for (const [tag, text] of [['b', row.slice(2, 33).trim()], ['span', row.slice(33)]]) p.appendChild(document.createElement(tag)).textContent = text
    return p
  }))
}
// Everything sits above his head, but never past the window.
function follow() {
  for (const box of [balloon, energy, sign, board]) {
    if (box.hidden) continue
    const left = Math.round(Math.max(6, Math.min(innerWidth - 6 - box.offsetWidth, tail - box.offsetWidth / 2)))
    box.style.marginLeft = `${left}px`
    if (box === board) box.style.transformOrigin = `${tail - left}px 100%`
    if (box === balloon) box.style.setProperty('--tail', `${Math.max(16, Math.min(box.offsetWidth - 20, tail - left))}px`)
  }
}

document.getElementById('shut').addEventListener('click', () => { saveAll(); alex.send('close') })
fold.addEventListener('click', () => { alex.send('act', 'fold'); input.focus() })
input.addEventListener('keydown', e => {
  if (e.isComposing) return
  if (e.key !== 'Enter') return
  alex.send('say', input.value) // empty = next page of the list
  input.value = ''
})
addEventListener('keydown', e => { if (e.key === 'Escape' && !e.isComposing) { saveAll(); alex.send('close') } })
addEventListener('blur', () => { if (!board.hidden && !closing && !mini) { saveAll(); alex.send('close', 'blur') } }) // a click anywhere else; what was typed stays for next time
list.addEventListener('click', () => alex.send('say', ''))

// Only the panel and the list catch the mouse.
let solid = false
function setSolid(on) {
  if (on !== solid) alex.send('solid', (solid = on))
}
addEventListener('mousemove', e => setSolid((!closing && board.contains(e.target)) || list.contains(e.target)))
document.addEventListener('mouseleave', () => setSolid(false))
