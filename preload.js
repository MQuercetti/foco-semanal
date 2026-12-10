const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('focoDesktop', {
  lock: (on) => ipcRenderer.send('foco-lock', !!on),
  onLeave: (cb) => { ipcRenderer.on('foco-left', () => cb()); },
  win: (cmd) => { if (['min', 'max', 'close', 'state', 'show'].indexOf(cmd) >= 0) ipcRenderer.send('foco-win', cmd); },
  version: () => ipcRenderer.invoke('foco-version'),
  spotifyLogin: (url) => ipcRenderer.invoke('foco-spotify-login', String(url)),
  onSystemPause: (cb) => { ipcRenderer.on('foco-sys-pause', () => cb()); },
  onMax: (cb) => { ipcRenderer.on('foco-max', (e, v) => cb(!!v)); }
});
