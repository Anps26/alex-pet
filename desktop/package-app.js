// npm run package: a double-click Mac app and a Windows zip, written to ~/Documents (or the folder given as argument).
// Both hold the engine; the Windows zip also holds the terminal version, Alex's home. Needs macOS (ditto, plutil, codesign).
const { execFileSync } = require('child_process')
const fs = require('fs')
const os = require('os')
const path = require('path')

const HOME = path.join(__dirname, '..', 'mandiri')
const OUT = path.resolve(process.argv[2] ?? path.join(os.homedir(), 'Documents'))
const NODE_EXE = process.env.NODE_EXE ?? path.join(os.homedir(), 'Documents', 'Alex', 'node.exe') // the one already in Alex-Windows.zip
const { version } = require('./node_modules/electron/package.json')
const run = (command, ...args) => execFileSync(command, args, { stdio: ['ignore', 'pipe', 'inherit'] })
const work = fs.mkdtempSync(path.join(os.tmpdir(), 'alex-package-'))
const FILES = ['about.js', 'antics.js', 'blend.js', 'board.js', 'body.js', 'commute.js', 'engine.js', 'far.js', 'front.js', 'fullscreen.js', 'icons-mac.js', 'icons-windows.js', 'lib-path.js', 'main.js', 'mischief.js', 'motion.js', 'naps.js', 'needs.js', 'outing.js', 'package.json', 'panel.html', 'panel.js', 'pet.html', 'pet.js', 'poses.js', 'preload.js', 'rig.js', 'room.css', 'room.html', 'room.js', 'schedule.js', 'shared-store.js', 'style.css', 'tease.js', 'terminal-windows.js', 'toy.html', 'toys.js', 'wishes.js']

function putApp(dir) {
  fs.mkdirSync(dir, { recursive: true })
  for (const f of FILES) fs.copyFileSync(path.join(__dirname, f), path.join(dir, f))
  fs.cpSync(path.join(HOME, 'lib'), path.join(dir, 'lib'), { recursive: true })
}
const size = f => `${Math.round(Number(run('du', '-sk', f).toString().split('\t')[0]) / 1024)} MB`

function mac() {
  const target = path.join(OUT, 'Alex-desktop.app')
  const bundle = path.join(work, 'Alex.app')
  run('ditto', path.join(__dirname, 'node_modules', 'electron', 'dist', 'Electron.app'), bundle)
  putApp(path.join(bundle, 'Contents', 'Resources', 'app'))
  const plist = path.join(bundle, 'Contents', 'Info.plist')
  const set = (key, type, value) => run('plutil', '-replace', key, `-${type}`, value, plist)
  // Electron only counts as packaged (start at login needs that) when the program is not called Electron.
  fs.renameSync(path.join(bundle, 'Contents', 'MacOS', 'Electron'), path.join(bundle, 'Contents', 'MacOS', 'Alex'))
  set('CFBundleExecutable', 'string', 'Alex')
  set('CFBundleName', 'string', 'Alex')
  set('CFBundleDisplayName', 'string', 'Alex')
  set('CFBundleIdentifier', 'string', 'alex-pet.desktop')
  set('CFBundleShortVersionString', 'string', require('./package.json').version)
  set('NSAppleEventsUsageDescription', 'string', 'Alex suka iseng menggeser ikon di desktop. Hanya letaknya yang berubah, dan bisa dikembalikan. / Alex likes to nudge desktop icons. Only their position changes, and it can be put back.')
  set('LSUIElement', 'bool', 'YES') // no Dock icon
  run('codesign', '--force', '--deep', '--sign', '-', bundle) // ad hoc: not a real signature
  fs.rmSync(target, { recursive: true, force: true })
  run('ditto', bundle, target)
  console.log(target, size(target))
}

async function windows() {
  const { downloadArtifact } = await import('@electron/get')
  const zip = await downloadArtifact({ version, artifactName: 'electron', platform: 'win32', arch: 'x64' }) // checks the SHA-256
  const dir = path.join(work, 'win', 'Alex')
  fs.mkdirSync(dir, { recursive: true })
  run('ditto', '-x', '-k', zip, dir)
  fs.renameSync(path.join(dir, 'electron.exe'), path.join(dir, 'Alex.exe'))
  fs.rmSync(path.join(dir, 'resources', 'default_app.asar'), { force: true })
  for (const f of fs.readdirSync(path.join(dir, 'locales'))) if (!/^(?:en-US|id)\.pak$/.test(f)) fs.rmSync(path.join(dir, 'locales', f))
  putApp(path.join(dir, 'resources', 'app'))

  // His home: same as Alex-Windows.zip. With its own node.exe, because a real console program is needed for the keyboard there.
  const home = path.join(dir, 'terminal')
  fs.mkdirSync(home)
  for (const f of ['alex.js', 'package.json', 'LICENSE']) fs.copyFileSync(path.join(HOME, f), path.join(home, f))
  fs.cpSync(path.join(HOME, 'lib'), path.join(home, 'lib'), { recursive: true })
  if (!fs.existsSync(NODE_EXE)) throw new Error(`node.exe for Windows not found at ${NODE_EXE}; set NODE_EXE`)
  fs.copyFileSync(NODE_EXE, path.join(home, 'node.exe'))
  const license = path.join(path.dirname(NODE_EXE), 'LISENSI-NODEJS.txt')
  if (fs.existsSync(license)) fs.copyFileSync(license, path.join(home, 'LISENSI-NODEJS.txt'))
  const crlf = s => s.replace(/\n/g, '\r\n')
  fs.writeFileSync(path.join(dir, 'Alex di Terminal.bat'), crlf(`@echo off
rem Rumahnya Alex: versi terminal.
cd /d "%~dp0terminal"
if not exist node.exe (echo Ekstrak dulu file zip-nya: klik kanan, lalu "Extract All". & pause & exit /b 1)
node.exe alex.js
if errorlevel 1 pause
`))
  fs.writeFileSync(path.join(dir, 'BACA-DULU.txt'), crlf(`CARA MEMANGGIL ALEX KE DESKTOP (Windows 10 atau lebih baru)

Tidak perlu memasang apa pun.

1. Klik kanan file zip-nya, pilih "Extract All", lalu "Extract".
2. Buka folder "Alex", lalu klik dua kali "Alex" (Alex.exe).
   Kalau muncul "Windows protected your PC", klik "More info",
   lalu "Run anyway". Cukup sekali.

Dua hal terbuka sekaligus:
  - jendela hitam yang besar: rumahnya Alex (versi terminal);
  - Alex di desktop, tanpa jendela, dengan ikon muka di pojok kanan bawah.

Alex mulai di rumahnya. Dia hanya ada di satu tempat pada satu waktu.
Ketik "ayo main ke desktop" di rumahnya supaya dia keluar ke layar, dan
"pulang" supaya dia kembali. Kalau jendela rumahnya ditutup, Alex tetap ada
di desktop. Klik dua kali "Alex" lagi untuk membuka rumahnya kembali.

Kalau disetel menyala otomatis, hanya Alex di desktop yang muncul.

Versi Windows ini BELUM PERNAH DICOBA di komputer Windows sungguhan. Kalau
rumahnya tidak terbuka, klik dua kali "Alex di Terminal".

Di desktop:
  Klik dia           mengobrol (ketik, lalu Enter; "list" = semua yang dia bisa)
  Tahan dan geser    mengangkat dan memindahkan dia
  main bola          juga: petak umpet, main laser, nih ikan buat lu
  gedein / kecilin   mengubah ukurannya (juga: ukuran normal)
  Klik kanan         menu: diem dulu, sembunyikan, nyala otomatis, keluar

Menu yang sama ada di ikon mukanya, di pojok kanan bawah layar
(klik tanda panah ^ kalau tidak kelihatan).

"Alex di Terminal" membuka rumahnya saja, dengan ingatan yang sama.
`))
  const target = path.join(OUT, 'Alex-Windows-desktop.zip')
  fs.rmSync(target, { force: true })
  execFileSync('zip', ['-qrX', target, 'Alex'], { cwd: path.dirname(dir) })
  console.log(target, size(target), `(unpacked ${size(dir)})`)
}

fs.mkdirSync(OUT, { recursive: true })
mac()
windows()
  .catch(e => { console.error(e.message); process.exitCode = 1 })
  .finally(() => fs.rmSync(work, { recursive: true, force: true }))
