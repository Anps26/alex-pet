// Desktop icons on the Mac, through Finder. The only two things it can do: read positions, and set the position of one icon.
// macOS asks once whether Alex may control Finder. "No" is final here: nothing is retried or worked around.
const { execFile, spawn } = require('child_process')

const LIST = `
on run
  tell application "Finder"
    if (arrangement of icon view options of window of desktop) is not in {not arranged, snap to grid} then return "arranged"
    set out to ""
    repeat with i in (get items of desktop)
      set p to desktop position of i
      set out to out & (item 1 of p) & tab & (item 2 of p) & tab & (name of i) & linefeed
    end repeat
    return out
  end tell
end run`
const MOVE = `
on run {iconName, newX, newY}
  tell application "Finder" to set desktop position of item iconName of desktop to {newX as integer, newY as integer}
end run`
// Stays running while he has the icon: starting a script for every little step would take longer than the step.
// Says where the icon is, then reads "x<tab>y" lines and answers each one when Finder is done. Input closed: says where it ended up.
const HOLD = `
use framework "Foundation"
use scripting additions
on say(p)
  set t to ((item 1 of p) as integer as text) & tab & ((item 2 of p) as integer as text) & linefeed
  current application's NSFileHandle's fileHandleWithStandardOutput()'s writeData:((current application's NSString's stringWithString:t)'s dataUsingEncoding:4)
end say
on run {iconName}
  set source to current application's NSFileHandle's fileHandleWithStandardInput()
  tell application "Finder" to set theIcon to item iconName of desktop
  tell application "Finder" to set p to desktop position of theIcon
  say(p)
  repeat
    set chunk to source's availableData()
    if (chunk's |length|()) as integer is 0 then exit repeat
    set t to (current application's NSString's alloc()'s initWithData:chunk encoding:4) as text
    set AppleScript's text item delimiters to tab
    set {newX, newY} to text items of (paragraph 1 of t)
    set AppleScript's text item delimiters to ""
    set p to {newX as integer, newY as integer}
    tell application "Finder" to set desktop position of theIcon to p
    say(p)
  end repeat
  tell application "Finder" to set p to desktop position of theIcon
  say(p)
end run`
const SLOW = 5000 // no answer for this long: give up
async function hold(name, start) {
  const script = start('/usr/bin/osascript', ['-e', HOLD, name], { stdio: ['pipe', 'pipe', 'ignore'] })
  let text = ''
  let waiting = null
  let ended = false
  const told = f => { const w = waiting; waiting = null; if (w) { clearTimeout(w.timer); f(w) } }
  const end = () => { ended = true; told(w => w.fail(new Error('Finder is gone'))) }
  script.on('error', end)
  script.on('close', end)
  script.stdin.on('error', () => {})
  script.stdout.on('data', data => {
    text += data
    const line = text.indexOf('\n')
    if (line < 0) return
    const [x, y] = text.slice(0, line).split('\t').map(Number)
    text = text.slice(line + 1)
    told(w => w.done({ x, y }))
  })
  const answer = () => new Promise((done, fail) => {
    if (ended) return fail(new Error('Finder is gone'))
    waiting = { done, fail, timer: setTimeout(() => { end(); script.kill() }, SLOW) }
  })
  const at = await answer()
  return {
    at,
    to(x, y) {
      const done = answer()
      script.stdin.write(`${Math.round(x)}\t${Math.round(y)}\n`)
      return done
    },
    letGo() {
      const last = answer()
      script.stdin.end()
      return last
    },
  }
}

function osascript(script, args = [], run = execFile) {
  return new Promise((done, fail) => run('/usr/bin/osascript', ['-e', script, ...args], { timeout: 120_000 }, (e, out, err) => (e ? fail(Object.assign(e, { said: String(err) })) : done(String(out)))))
}
const quiet = (file, args, run = execFile) => new Promise(done => run(file, args, { timeout: 10_000 }, (e, out) => done(e ? '' : String(out))))

function macIcons(run = execFile, start = spawn) {
  let size
  return {
    size: () => size,
    hold: name => hold(name, start),
    async list() {
      // Stacks: Finder decides the places itself.
      const settings = await quiet('/usr/bin/defaults', ['read', 'com.apple.finder', 'DesktopViewSettings'], run)
      size = Number(settings.match(/iconSize = "?(\d+)/)?.[1]) || undefined
      const group = settings.match(/GroupBy = "?([^";\n]+)/)?.[1]
      if (group && group !== 'None') return { blocked: 'arranged' }
      let out
      try { out = await osascript(LIST, [], run) } catch (e) {
        if (/-1743|not authori[sz]ed/i.test(e.said)) return { blocked: 'denied' }
        return { error: String(e.said || e.message).trim().slice(-200) }
      }
      if (out.trim() === 'arranged') return { blocked: 'arranged' }
      return out.split('\n').map(l => l.split('\t')).filter(l => l.length === 3 && l.every(Boolean)).map(([x, y, name]) => ({ name, x: Number(x), y: Number(y) }))
    },
    async move(name, x, y) {
      await osascript(MOVE, [name, String(Math.round(x)), String(Math.round(y))], run)
      return true
    },
  }
}

// Some app fills a whole screen (a film, a presentation, a call): not the moment. Needs no permission.
const FULL = `
ObjC.import('CoreGraphics')
const list = ObjC.deepUnwrap(ObjC.castRefToObject($.CGWindowListCopyWindowInfo($.kCGWindowListOptionOnScreenOnly | $.kCGWindowListExcludeDesktopElements, 0)))
const screens = SCREENS
list.some(w => w.kCGWindowLayer >= 0 && !['Dock', 'Window Server', 'Finder', 'Alex', 'Electron', 'SystemUIServer', 'Control Center', 'Notification Center'].includes(w.kCGWindowOwnerName)
  && screens.some(s => w.kCGWindowBounds.X <= s.x && w.kCGWindowBounds.Y <= s.y && w.kCGWindowBounds.Width >= s.width && w.kCGWindowBounds.Height >= s.height))`
async function macFullscreen(bounds, run = execFile) {
  const screens = bounds.map(({ x, y, width, height }) => ({ x, y, width, height }))
  const out = await quiet('/usr/bin/osascript', ['-l', 'JavaScript', '-e', FULL.replace('SCREENS', JSON.stringify(screens))], run)
  return out.trim() !== 'false' // not sure = do not disturb
}

module.exports = { macIcons, macFullscreen }
