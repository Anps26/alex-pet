// The chat: shows what main.js sends and passes on what is typed. Older messages come a page at a time, on scrolling up.
// The same in the panel (small) and in a window of its own (room.html); main.js only ever talks to one of them.
const roomView = root => {
  root.innerHTML = `<header>
    <button type="button" class="icon back small"><canvas width="9" height="9" aria-hidden="true"></canvas></button>
    <canvas class="face" width="29" height="15" aria-hidden="true"></canvas>
    <div><b>Alex</b><span class="status" role="status"></span></div>
    <button type="button" class="icon wipe"><canvas width="9" height="9" aria-hidden="true"></canvas></button>
    <button type="button" class="icon grow small"><canvas width="9" height="9" aria-hidden="true"></canvas></button>
    <button type="button" class="icon shrink large"><canvas width="9" height="9" aria-hidden="true"></canvas></button>
    <button type="button" class="icon shut small"><canvas width="9" height="9" aria-hidden="true"></canvas></button>
  </header>
  <div class="sure" role="alertdialog" hidden><span></span><button type="button" class="yes"></button><button type="button" class="no"></button></div>
  <main class="log" role="log" tabindex="0"><div class="clip"><div class="thread"><div class="typing" aria-hidden="true" hidden><i></i><i></i><i></i></div></div></div></main>
  <footer><button type="button" class="call" hidden></button><input class="input" type="text" maxlength="300" autocomplete="off" aria-label="Alex"><small class="kept"></small></footer>`
  const [face, status, back, wipe, grow, shrink, shut, sure, yes, no, log, thread, dots, call, input, kept] = ['face', 'status', 'back', 'wipe', 'grow', 'shrink', 'shut', 'sure', 'yes', 'no', 'log', 'thread', 'typing', 'call', 'input', 'kept'].map(name => root.querySelector(`.${name}`))
  const ICONS = {
    back: ['.........', '.........', '.o.....o.', '.oo...oo.', '..oo.oo..', '...ooo...', '....o....', '.........', '.........'],
    wipe: ['...ooo...', '.ooooooo.', '.........', '..ooooo..', '..o.o.o..', '..o.o.o..', '..o.o.o..', '..ooooo..', '.........'],
    grow: ['....ooooo', '.......oo', '......o.o', '.....o..o', 'o...o...o', 'o..o.....', 'o.o......', 'oo.......', 'ooooo....'],
    shrink: ['.....o..o', '.....o.o.', '.....oo..', '.....oooo', '.........', 'oooo.....', '..oo.....', '.o.o.....', 'o..o.....'],
    shut: ['.........', '.o.....o.', '..o...o..', '...o.o...', '....o....', '...o.o...', '..o...o..', '.o.....o.', '.........'],
  }
  function draw(canvas, rows, color) {
    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    rows.forEach((row, y) => [...row].forEach((c, x) => {
      if (!color(c)) return
      ctx.fillStyle = color(c)
      ctx.fillRect(x, y, 1, 1)
    }))
  }
  for (const [button, rows] of [[back, ICONS.back], [wipe, ICONS.wipe], [grow, ICONS.grow], [shrink, ICONS.shrink], [shut, ICONS.shut]]) draw(button.firstChild, rows, c => (c === 'o' ? '#2f3236' : null))

  let colors = {}
  let words = {}
  let more = false // there are older ones on the disk
  let loading = false
  let writing = false // he is
  let left = false // what was typed here has gone to the other size
  alex.on('colors', list => { colors = list })

  const make = (tag, className, textContent) => Object.assign(document.createElement(tag), { className, textContent })
  const messages = () => [...thread.querySelectorAll('[data-t]')]
  const dayOf = t => new Date(t).toDateString()
  function dayName(t) {
    const ago = n => { const d = new Date(); d.setDate(d.getDate() - n); return d.toDateString() }
    if (dayOf(t) === ago(0)) return words.today
    if (dayOf(t) === ago(1)) return words.yesterday
    return new Date(t).toLocaleDateString(words.language === 'en' ? 'en-GB' : 'id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
  }
  function bubble({ t, who, text, list }) {
    const p = make('p', `${who === 'you' ? 'you' : 'alex'}${list ? ' list' : ''}`, text)
    p.dataset.t = t
    p.title = new Date(t).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    return p
  }
  // The name of a day stands above its first message.
  function nameDays() {
    let day = null
    for (const h of thread.querySelectorAll('h2')) h.remove()
    for (const p of messages()) {
      const t = Number(p.dataset.t)
      if (dayOf(t) !== day) p.before(make('h2', '', dayName(t)))
      day = dayOf(t)
    }
  }
  const atEnd = () => log.scrollHeight - log.scrollTop - log.clientHeight < 60
  const toEnd = () => { log.scrollTop = log.scrollHeight }
  // Changes something at the end. What was there slides up to make room.
  function change(job, follow = atEnd()) {
    const was = log.scrollTop
    job()
    if (!follow) return
    toEnd()
    motion.slide(thread, log.scrollTop - was)
  }
  function plain(text) {
    thread.querySelector('.plain')?.remove()
    if (text) dots.before(make('p', 'plain', text))
  }
  // The message at the top and where it stands, for the other size. null = at the end.
  function where() {
    if (atEnd()) return null
    const top = log.getBoundingClientRect().top
    const all = messages()
    const i = all.findIndex(p => p.getBoundingClientRect().bottom > top)
    return i < 0 ? null : { i, y: Math.round(all[i].getBoundingClientRect().top - top) }
  }

  alex.on('page', page => {
    const below = log.scrollHeight - log.scrollTop // what you are looking at stays where it is
    loading = false
    more = page.more
    if (page.first) {
      thread.replaceChildren(dots)
      if (page.draft !== undefined || left) input.value = page.draft ?? ''
      left = false
    }
    thread.prepend(...page.messages.map(bubble))
    nameDays()
    if (page.first) plain(page.messages.length ? '' : words.empty)
    if (!page.first) log.scrollTop = log.scrollHeight - below
    else {
      toEnd()
      const p = page.at && messages()[page.at.i]
      if (p) log.scrollTop += p.getBoundingClientRect().top - log.getBoundingClientRect().top - page.at.y
    }
    fill()
  })
  // Short messages in a tall window: there may be nothing to scroll yet.
  function fill() {
    if (!more || loading || !log.clientHeight || log.scrollTop > 120) return
    loading = true
    alex.send('older')
  }
  log.addEventListener('scroll', fill)
  // Growing or shrinking: the end stays the end.
  let ending = true
  log.addEventListener('scroll', () => { ending = atEnd() })
  new ResizeObserver(() => { if (ending) toEnd(); fill() }).observe(log)
  alex.on('message', m => {
    const p = bubble(m)
    change(() => {
      plain('')
      const last = messages().at(-1)
      if (!last || dayOf(Number(last.dataset.t)) !== dayOf(m.t)) dots.before(make('h2', '', dayName(m.t)))
      dots.before(p)
    }, m.who === 'you' || atEnd())
    motion.pop(p)
  })
  alex.on('typing', on => {
    writing = on
    if (dots.hidden === !on) return showStatus()
    change(() => { dots.hidden = !on })
    if (on) motion.pop(dots)
    showStatus()
  })
  const showStatus = () => { status.textContent = writing ? words.typing : words.status }

  alex.on('room', now => {
    words = now
    document.documentElement.lang = now.language
    input.placeholder = now.say
    input.hidden = now.away
    call.hidden = !now.away
    shrink.hidden = now.away // there is nobody to be next to
    for (const [box, text] of [[call, now.call], [kept, now.note], [sure.firstElementChild, now.sure], [yes, now.yes], [no, now.no]]) box.textContent = text
    for (const [button, text] of [[back, now.back], [wipe, now.wipe], [grow, now.grow], [shrink, now.shrink], [shut, now.shut]]) {
      button.title = text
      button.setAttribute('aria-label', text)
    }
    sure.setAttribute('aria-label', now.sure)
    showStatus()
    draw(face, now.face, c => colors[c])
  })

  // ---------- deleting ----------
  function askSure(on) {
    if (sure.hidden === !on) return
    sure.hidden = !on
    if (on) motion.slide(sure, -sure.offsetHeight, 300)
    ;(on ? no : input).focus()
  }
  wipe.addEventListener('click', () => askSure(sure.hidden))
  no.addEventListener('click', () => askSure(false))
  yes.addEventListener('click', () => { alex.send('wipe'); askSure(false) })
  alex.on('wiped', gone => {
    more = loading = false
    thread.replaceChildren(dots)
    plain(gone ? words.wiped : words.failed)
  })

  // ---------- typing and buttons ----------
  input.addEventListener('keydown', e => {
    if (e.key !== 'Enter' || e.isComposing || !input.value.trim()) return
    alex.send('say', input.value)
    input.value = ''
  })
  call.addEventListener('click', () => alex.send('act', 'call'))
  for (const button of [grow, shrink]) button.addEventListener('click', () => { left = true; alex.send('swap', { draft: input.value, at: where() }) })
  back.addEventListener('click', () => alex.send('act', 'fold'))
  shut.addEventListener('click', () => alex.send('close'))
  root.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || sure.hidden) return
    e.stopPropagation() // only the question, not the whole chat
    askSure(false)
  })
  return { focus: () => { if (sure.hidden) input.focus() } }
}
if (document.body.classList.contains('full')) {
  const view = roomView(document.getElementById('room'))
  addEventListener('focus', view.focus)
}
