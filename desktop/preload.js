const { contextBridge, ipcRenderer } = require('electron')

const SEND = ['hover', 'grab', 'release', 'menu', 'say', 'close', 'solid', 'scroll', 'act', 'about', 'top', 'older', 'wipe', 'swap']
const RECEIVE = ['colors', 'picture', 'frame', 'tail', 'type', 'room', 'page', 'message', 'typing', 'wiped']
contextBridge.exposeInMainWorld('alex', {
  send: (name, value) => { if (SEND.includes(name)) ipcRenderer.send(name, value) },
  on: (name, f) => { if (RECEIVE.includes(name)) ipcRenderer.on(name, (_, value) => f(value)) },
})
