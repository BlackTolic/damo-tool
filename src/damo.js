let winax = null;
try {
  winax = require('winax');
} catch (e) {
  winax = null;
}

function isWinaxAvailable() {
  return !!winax;
}

function createDm() {
  if (!winax) return null;
  try {
    const dm = new winax.Object('dm.dmsoft');
    return dm;
  } catch (e) {
    return null;
  }
}

function findWindow(dm, className, title) {
  return dm.FindWindow(className || '', title || '');
}

function bindWindow(dm, hwnd, display = 'gdi', mouse = 'windows', keypad = 'windows', mode = 0) {
  return dm.BindWindow(hwnd, display, mouse, keypad, mode);
}

function unbindWindow(dm) {
  try {
    return dm.UnBindWindow();
  } catch (e) {
    return 0;
  }
}

module.exports = { isWinaxAvailable, createDm, findWindow, bindWindow, unbindWindow };