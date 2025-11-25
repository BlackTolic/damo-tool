# 10DAMO: 基于 Node 的游戏自动打怪项目（大漠插件）

## 简介
使用 Node.js 结合大漠插件（dm.dll）实现基础自动化示例：绑定游戏窗口、按键触发（默认每秒按一次 `A` 键）。本仓库提供最小可运行的脚手架，便于后续扩展自动战斗逻辑（找图、寻路、识别血量等）。

## 环境准备
- Node.js 16+（推荐）
- Windows 系统，已注册大漠插件 `dm.dll`
  - 以管理员身份运行：`regsvr32 dm.dll`
  - 或在插件安装器中完成注册
- 安装 winax 原生模块需要本机有 C++ 构建环境：
  - 安装 Visual Studio（或 VS Build Tools），勾选“Desktop development with C++”工作负载
  - 参考文档：https://github.com/nodejs/node-gyp#on-windows

## 初始化与安装
```bash
npm install
# 若 winax 安装失败，请先按上文安装 VS C++ 构建环境后再次执行：
npm install winax
```
当前已安装 `dotenv`（纯JS，无需编译）；`winax` 安装依赖本机 C++ 工具链。

## 配置
复制 `.env.example` 为 `.env` 并填写：
```
TARGET_WINDOW_TITLE=你的游戏窗口标题
TARGET_WINDOW_CLASS=你的游戏窗口类名
DM_DISPLAY=gdi
DM_MOUSE=windows
DM_KEYPAD=windows
DM_MODE=0
ATTACK_INTERVAL_MS=1000
```
- 标题/类名获取方式：按需使用系统工具或大漠接口（后续可在代码中扩展）。
- 绑定方案参数可根据具体游戏调整（`gdi/dx`、`windows/raw` 等）。

## 运行
```bash
npm start
```
- 启动后将尝试查找并绑定指定窗口。
- 绑定成功后，每秒按一次 `A` 键作为自动打怪示例。
- 终止程序（Ctrl+C）会自动解除绑定。

## 目录结构
```
src/
  damo.js       # 大漠封装：实例化、查找窗口、绑定/解绑
  index.js      # 入口：读取配置、绑定窗口、按键示例
.env.example    # 配置示例
```

## 后续扩展建议
- 加入找图：`FindPic`/`FindPicEx`，根据坐标进行点击
- 识别血量/蓝量：图色识别或OCR（按需）
- 路径规划与状态机：基于坐标与事件驱动
- 错误处理与日志：统一返回值检查与日志记录

## 常见问题
- `winax` 安装报错：请先安装 Visual Studio C++ 工作负载，再执行 `npm install winax`
- 大漠实例化失败：确认 `dm.dll` 已注册（管理员运行 `regsvr32 dm.dll`），以及进程有权限
- 找不到窗口：检查 `.env` 中标题/类名是否填写正确；某些游戏需使用特殊绑定模式（如 `dx`）