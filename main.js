const { app, BrowserWindow, session } = require('electron');

app.whenReady().then(() => {
  session.defaultSession.setPermissionRequestHandler((wc, perm, cb) => cb(true));
  const win = new BrowserWindow({
    width: 1000,
    height: 700,
    title: 'Oilaviy Aloqa',
    autoHideMenuBar: true
  });
  win.loadURL('https://' + 'azizisakov27031980-svg.github.io/Aloqa/');
});

app.on('window-all-closed', () => app.quit());
