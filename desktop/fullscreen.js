// Does something fill a screen: a film, a game, a presentation, also a borderless window as big as the screen?
// A small script that stays open lists the windows every two seconds, and covering() decides. Only the app's name, place and size
// are looked at, never a title or a picture, so macOS asks for no permission. When in doubt the answer is no: he stays.
// The Windows half is NOT TESTED on a real Windows machine yet.
const { spawn } = require('child_process')

const ROUNDS = 1800 // then the script starts afresh (an hour): what the system keeps for it would pile up
// One line per look: [process in front, [[process, name, layer, x, y, width, height, how solid 0..1, 1 = ordinary maximised window], ...]], front to back.
const MAC = `
ObjC.import('CoreGraphics')
ObjC.import('AppKit')
const out = $.NSFileHandle.fileHandleWithStandardOutput
for (let i = 0; i < ${ROUNDS}; i++) {
  const list = ObjC.deepUnwrap(ObjC.castRefToObject($.CGWindowListCopyWindowInfo($.kCGWindowListOptionOnScreenOnly | $.kCGWindowListExcludeDesktopElements, 0))) || []
  const front = $.NSWorkspace.sharedWorkspace.frontmostApplication.processIdentifier
  const rows = list.map(w => [w.kCGWindowOwnerPID, w.kCGWindowOwnerName || '', w.kCGWindowLayer, w.kCGWindowBounds.X, w.kCGWindowBounds.Y, w.kCGWindowBounds.Width, w.kCGWindowBounds.Height, w.kCGWindowAlpha, 0])
  out.writeData($(JSON.stringify([front, rows]) + '\\n').dataUsingEncoding(4))
  delay(2)
}`
// Left out: hidden, minimised and cloaked windows, tool windows, and overlays that let the mouse through.
const WINDOWS = `
Add-Type -TypeDefinition @'
using System; using System.Collections.Generic; using System.Runtime.InteropServices; using System.Text; using System.Threading;
public static class AlexScreens {
  [StructLayout(LayoutKind.Sequential)] public struct RECT { public int l, t, r, b; }
  delegate bool Each(IntPtr w, IntPtr p);
  [DllImport("user32.dll")] static extern bool EnumWindows(Each f, IntPtr p);
  [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr w);
  [DllImport("user32.dll")] static extern bool IsIconic(IntPtr w);
  [DllImport("user32.dll")] static extern bool IsZoomed(IntPtr w);
  [DllImport("user32.dll")] static extern bool GetWindowRect(IntPtr w, out RECT r);
  [DllImport("user32.dll")] static extern int GetWindowLong(IntPtr w, int i);
  [DllImport("user32.dll")] static extern IntPtr GetForegroundWindow();
  [DllImport("user32.dll")] static extern uint GetWindowThreadProcessId(IntPtr w, out uint pid);
  [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern int GetClassName(IntPtr w, StringBuilder s, int n);
  [DllImport("user32.dll")] static extern IntPtr SetThreadDpiAwarenessContext(IntPtr c);
  [DllImport("dwmapi.dll")] static extern int DwmGetWindowAttribute(IntPtr w, int a, out int v, int size);
  static uint Pid(IntPtr w) { uint pid; GetWindowThreadProcessId(w, out pid); return pid; }
  public static void Run() {
    try { SetThreadDpiAwarenessContext(new IntPtr(-4)); } catch (EntryPointNotFoundException) { }
    for (int i = 0; i < ${ROUNDS}; i++) {
      List<string> rows = new List<string>();
      EnumWindows(delegate(IntPtr w, IntPtr p) {
        int cloaked = 0; int ex = GetWindowLong(w, -20); RECT r;
        if (!IsWindowVisible(w) || IsIconic(w) || (ex & 0x080000A0) != 0 || !GetWindowRect(w, out r)) return true;
        DwmGetWindowAttribute(w, 14, out cloaked, 4);
        if (cloaked != 0) return true;
        StringBuilder name = new StringBuilder(80), safe = new StringBuilder(); GetClassName(w, name, 80);
        foreach (char c in name.ToString()) if (c < 128 && (Char.IsLetterOrDigit(c) || c == '.' || c == '_')) safe.Append(c);
        int framed = IsZoomed(w) && (GetWindowLong(w, -16) & 0x00C00000) == 0x00C00000 ? 1 : 0;
        rows.Add("[" + Pid(w) + ",\\"" + safe + "\\",0," + r.l + "," + r.t + "," + (r.r - r.l) + "," + (r.b - r.t) + ",1," + framed + "]");
        return true;
      }, IntPtr.Zero);
      Console.Out.Write("[" + Pid(GetForegroundWindow()) + ",[" + String.Join(",", rows.ToArray()) + "]]\\n"); Console.Out.Flush();
      Thread.Sleep(2000);
    }
  }
}
'@
[AlexScreens]::Run()`

// Calls onList({ front, windows }) every two seconds until stop(). A script that fails is tried again after a minute.
function watchWindows(onList, { platform = process.platform, start = spawn } = {}) {
  let child, timer
  let stopped = false
  const run = () => {
    const began = Date.now()
    let text = ''
    let over = false
    const again = () => {
      if (over || stopped) return
      over = true
      timer = setTimeout(run, Date.now() - began > 5 * 60_000 ? 0 : 60_000)
    }
    child = platform === 'darwin'
      ? start('/usr/bin/osascript', ['-l', 'JavaScript', '-e', MAC], { stdio: ['ignore', 'pipe', 'ignore'] })
      : start('powershell.exe', ['-NoProfile', '-EncodedCommand', Buffer.from(WINDOWS, 'utf16le').toString('base64')], { stdio: ['ignore', 'pipe', 'ignore'], windowsHide: true })
    child.on('error', again)
    child.on('close', again)
    child.stdout.setEncoding('utf8')
    child.stdout.on('data', data => {
      const lines = (text + data).split('\n')
      text = lines.pop()
      const list = lines.length ? readList(lines.at(-1)) : null
      if (list && !stopped) onList(list)
    })
  }
  if (platform === 'darwin' || platform === 'win32') run()
  return { stop() { stopped = true; clearTimeout(timer); child?.kill() } }
}
function readList(line) {
  try {
    const [front, rows] = JSON.parse(line)
    return { front, windows: rows.map(([pid, name, layer, x, y, width, height, solid, framed]) => ({ pid, name, layer, x, y, width, height, solid, framed: !!framed })) }
  } catch { return null }
}

// The system's own: never a film. Progman and WorkerW are the Windows desktop, CoreWindow its start menu.
const SYSTEM = ['Dock', 'Window Server', 'loginwindow', 'ScreenSaverEngine', 'Screenshot', 'screencaptureui', 'Progman', 'WorkerW', 'Shell_TrayWnd', 'Shell_SecondaryTrayWnd', 'Windows.UI.Core.CoreWindow', 'XamlExplorerHostIslandWindow', 'MultitaskingViewFrame', 'ForegroundStaging']
const NOTCH = 40 // on a Mac with a camera in the screen a fullscreen window starts below it

// The ids of the displays something fills. displays: [{ id, bounds, bar }], bar = the Mac menu bar normally sits on it.
// Without that bar a maximised window looks just like a fullscreen one, so there it only counts when it lies above all others.
function covering({ front, windows }, displays, { mac = process.platform === 'darwin', me = process.pid } = {}) {
  return displays.filter(({ bounds: s, bar }) => {
    const on = w => w.x < s.x + s.width && w.x + w.width > s.x && w.y < s.y + s.height && w.y + w.height > s.y
    const here = windows.filter(on)
    const theirs = here.filter(w => w.pid !== me && !SYSTEM.includes(w.name) && w.solid > 0.1 && (w.layer === 0 || (w.layer > 0 && w.pid === front)))
    const noBar = mac && bar && !here.some(w => w.name === 'Window Server' && w.layer === 24)
    const fills = w => !w.framed && w.x <= s.x + 1 && w.x + w.width >= s.x + s.width - 1 && w.y + w.height >= s.y + s.height - 1 &&
      (w.y <= s.y + 1 ? !mac || bar || w.layer > 0 : noBar && w.y <= s.y + NOTCH)
    // With another app's window in front of it, someone is working there.
    const top = theirs.find(w => w.width >= 300 && w.height >= 200)
    return !!top && theirs.some(w => w.pid === top.pid && fills(w))
  }).map(d => d.id)
}

module.exports = { covering, readList, watchWindows }
