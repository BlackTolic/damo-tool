// 验证 winax 与大漠插件环境

function logAndExit(code, msg) {
  if (msg) console.log(msg);
  process.exit(code);
}

let winax = null;
try {
  winax = require('winax');
} catch (e) {
  console.error('未检测到 winax 模块：', e.message);
  console.error('请安装 VS C++ 构建工具并执行：npm install winax');
  console.error('参考：https://github.com/nodejs/node-gyp#on-windows');
  logAndExit(1);
}

try {
  const dm = new winax.Object('dm.dmsoft');
  console.log('winax 可用；大漠COM已创建。版本：', dm.Ver());
  logAndExit(0);
} catch (e) {
  console.error('winax 可用，但创建大漠COM失败：', e.message);
  console.error('请确认 dm.dll 已注册（管理员运行：regsvr32 dm.dll）');
  logAndExit(2);
}