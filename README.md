> **仓库状态**：本仓库刚完成创建，项目骨架与文档已就位；完整的 `src/` 与 `src-tauri/src/` 源码树由作者本机仓库推送（本机执行 `git push -u origin main --tags` 后该提示会被移除）。可执行文件见 Releases。

# BiliAudio · B 站纯音频播放器

Windows 上的纯音频音乐播放器：登录本人 B 站账号后，把**搜索 / 收藏夹 / 稍后再看 / 最近 / UP 主投稿 / 批量链接**变成歌单来听。
无视频、无下载、无导出、音频不落盘；登录态只用于请求本人有权的内容与音质。

技术栈：**Tauri 2 + Rust 核心 + Vue 3 / TypeScript + WebView2**
当前版本：**0.3.0** · 开源协议：**MIT**（见 [LICENSE](./LICENSE)）

---

## 功能总览

| 模块 | 说明 |
|---|---|
| 登录 | 官方 passport 二维码 → 轮询 → Cookie 仅存 Rust 侧 → DPAPI 加密；**Cookie 导入**兜底（`SESSDATA` + `DedeUserID`，先 `nav` 校验再保存）；启动时刷新权益，-101 自动失效 |
| 搜索 | 视频搜索（WBI 签名，分页加载更多）、UP 主搜索 |
| 收藏夹 / 稍后再看 / 最近 / 投稿 | 均可整列表当歌单播放，并支持本地关键词过滤；历史记录游标分页「加载更早」；投稿被风控时自动降级为合集接口并标注 |
| 批量解析 | 粘贴一段含多个 B 站链接的文本（多行 / 短链 / BV 号 / av 号 / `?p=`）→ 去重后成歌单（最多 50 首），可替换队列或追加 |
| 剪切板监听 | 每 1.6 s 读取剪贴板文本，命中多个 B 站链接一次性解析，顶部 toast 确认后加入队列播放；可开关 |
| 队列与会话 | 多 P 自动展开为分 P 连播；`bvid + 分 P` 去重；队列、当前曲目、进度节流落盘，重启恢复为暂停快照；单曲进度记忆 |
| 音质 | AAC 64K / 132K / 192K、杜比全景声 30250（E-AC-3 JOC，WebView2 MSE 解码，滑动窗口 + 自动回退）、Hi-Res FLAC 30251；`账号权益 ∧ 内容支持 ∧ 本机可解码` 三重门 |
| 流健壮性 | 主地址 + `backupUrl` 备用 CDN 重试；出错自动重取流一次；播放满 100 分钟自动换新 URL |
| 歌词 | 视频 CC 字幕（优先中文）作为时间轴歌词，当前句高亮滚动、点击跳转 |
| 主题与代理 | 深色 / 浅色 / 跟随系统；代理三模式（跟随系统 / 直连 / 手动） |
| 本地控制（彩蛋） | 仅监听 `127.0.0.1` 随机端口的 **MCP（JSON-RPC 2.0 over HTTP）** 接口 + `/state` 快照，11 个工具 |
| 系统集成 | 系统托盘、全局快捷键（`Ctrl+Alt+Space/←/→`）、SMTC 媒体键、迷你窗、窗口位置尺寸记忆、单实例 |

## 从源码构建

环境：Node 20+、Rust（stable，MSVC 工具链）、WebView2 Runtime（Win11 自带）。

```powershell
npm install
npm run build                     # 前端产物 -> dist/（prebuild 会在图标缺失时用 app-icon.svg 自动重建图标）
npx tauri build --no-bundle       # 产物 -> <target-dir>/release/bili-audio-player.exe
```

## 许可

MIT License，Copyright (c) 2026 BiliAudio contributors。功能思路参考 [stanzhai/bilidown](https://github.com/stanzhai/bilidown)（GPL-3.0，仅借鉴交互与接口思路，未复制代码）。完整说明见作者本机仓库中的 README（推送后即为本文件）。
