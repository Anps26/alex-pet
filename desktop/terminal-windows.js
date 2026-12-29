// Windows package: opening Alex.exe opens his home too, the terminal version in the folder next to it, in a big window of its own.
// NOT TESTED on a real Windows machine yet.
const { spawn } = require('child_process')
const fs = require('fs')
const path = require('path')

const LOGIN = '--login' // how Windows starts him at login: then no terminal pops up

// Only for someone who opens the app: not at login, and not when a terminal is alive (also the one that started this app).
const wantsTerminal = ({ windows, packaged, argv, alive }) => windows && packaged && !argv.includes(LOGIN) && !alive

// `start` gives it its own console, which stays when this app closes. The folder only goes in as the working directory,
// never in the command itself, so spaces and signs in its name cannot break anything. false = no terminal version here.
function openTerminal({ folder = path.join(path.dirname(process.execPath), 'terminal'), run = spawn, exists = fs.existsSync, env = process.env } = {}) {
  if (!['node.exe', 'alex.js'].every(f => exists(path.join(folder, f)))) return false
  const child = run(env.ComSpec || 'cmd.exe', ['/d', '/s', '/c', '"start "Alex" /max .\\node.exe alex.js"'], {
    cwd: folder, env, detached: true, stdio: 'ignore', windowsHide: true, windowsVerbatimArguments: true,
  })
  child.on('error', () => {})
  child.unref()
  return true
}

module.exports = { LOGIN, openTerminal, wantsTerminal }
