require('dotenv').config();
const { isWinaxAvailable, createDm, findWindow, bindWindow, unbindWindow } = require('./damo');

function main() {
  if (!isWinaxAvailable()) {
    console.error('未检测到 winax 模块，请先安装：npm install winax（需VS C++构建工具）。');
    process.exit(1);
  }
  const dm = createDm();
  if (!dm) {
    console.error('未检测到大漠插件，请先注册 dm.dll（以管理员身份运行：regsvr32 dm.dll）。');
    process.exit(1);
  }

  try {
    console.log('大漠插件版本:', dm.Ver());
  } catch (e) {
    console.error('读取大漠版本失败:', e.message);
  }

  const title = process.env.TARGET_WINDOW_TITLE || '';
  const cls = process.env.TARGET_WINDOW_CLASS || '';

  const hwnd = findWindow(dm, cls, title);
  if (hwnd <= 0) {
    console.error('未找到目标游戏窗口，请检查标题/类名。');
    process.exit(1);
  }

  const display = process.env.DM_DISPLAY || 'gdi';
  const mouse = process.env.DM_MOUSE || 'windows';
  const keypad = process.env.DM_KEYPAD || 'windows';
  const mode = Number(process.env.DM_MODE || 0);

  const ret = bindWindow(dm, hwnd, display, mouse, keypad, mode);
  if (ret !== 1) {
    console.error('绑定窗口失败，返回值:', ret);
    process.exit(1);
  }

  console.log('绑定成功，开始自动打怪（示例为每秒按A键）...');

  let running = true;
  const interval = Number(process.env.ATTACK_INTERVAL_MS || 1000);

  const loop = setInterval(() => {
    if (!running) return;
    try {
      dm.KeyPressChar('A');
    } catch (e) {
      console.error('按键失败:', e.message);
    }
  }, interval);

  const cleanup = () => {
    running = false;
    clearInterval(loop);
    try {
      unbindWindow(dm);
    } catch (e) {}
    console.log('已解除绑定，退出。');
    process.exit(0);
  };

  process.on('SIGINT', cleanup);
  process.on('SIGTERM', cleanup);
}

main();