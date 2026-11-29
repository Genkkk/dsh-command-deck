# 指挥台 · dsh-mission-control

[English](README.en.md)

DeepSeek Harness Web GUI 插件：在一个页面里同时管理多个开发项目——一眼看清每个 Agent 在做什么、进度如何、哪里需要你介入，并且不离开页面就能和多个项目并行对话。

## 设计原则

1. **围绕任务和子 Agent**：卡片展示目标、正在做的 todo、进度和子 Agent 树，不罗列工具调用。
2. **离开后快速恢复认知**：离开超过 30 分钟，回来时提示期间有多少会话更新，并标记变化。
3. **与 Harness 一致**：只使用宿主主题 token，自动适配明暗主题与中英文。

## 功能

| 区域 | 说明 |
| --- | --- |
| 看板 | 每个项目一行，Agent 按「需要你 / 进行中 / 新回复 / 空闲」分四列；点一格直接跳到会话。搜索（`/`）、筛选、左侧项目栏；容器变窄时自动退回卡片布局。超过 5 天没有更新且无待办的项目合并为一组，按需展开。 |
| 项目详情 | 每个活跃 Agent 一张卡（目标、正在做、最近请求/回复、todo 进度）；空闲折叠，归档默认隐藏；子 Agent 以带连接线的缩进树展示，展开才加载下级。 |
| 驾驶舱 | 每个项目一个浮动窗口，内嵌完整的原生对话页面（同一个 Harness 应用实例：标题、轨迹/统计、团队、模式、提问、右侧栏及其他插件全部生效）。拖动、八方向缩放、拖到边缘吸附半屏/最大化、双击标题最大化、关闭可撤销（⌘Z），布局跨刷新保存。上方缩略条显示所有窗口的位置与状态。窗口标题栏显示会话工作目录的 Git 分支，可搜索切换或新建分支。 |
| 回访回顾 | 页面不可见超过 30 分钟后回来，横幅汇总变化，变化会话带标记，可「只看变化」或「全部确认」。 |
| 预览 | 每个驾驶舱窗口可展开预览侧栏，不离开驾驶舱：「网页」可为项目配置多个地址；「文件」使用 Harness 原生文件树浏览会话工作目录，可直接查看文本与图片。文档/PDF/Office 等可一键交给原生右侧栏打开。 |

视图状态和窗口布局保存在浏览器 `localStorage`（键前缀 `dsh-mission-control:v1:`）。

## 安装

要求 DSH `>=0.2.2-rc.1 <0.3.0`。在 Harness 里对 Agent 说：

> 用 plugin_manager install_bundle 安装 `github:Genkkk/dsh-mission-control#v0.1.0`

或在终端执行：

```bash
dsh plugin add github:Genkkk/dsh-mission-control#v0.1.0
```

去掉 `#v0.1.0` 则安装 `main` 分支的最新版本；也可以安装本地克隆目录（绝对路径）。安装后刷新页面，侧边栏出现「指挥台」入口。

## Host 端做了什么

插件的 Host 部分（`index.js`）在 Harness 已鉴权的 `/api` 下注册两个路由，仅 owner 可访问：

- `POST /api/mission-control.git`：读取会话工作目录的 Git 状态，以及 `git switch` / `git switch -c` 切换或新建分支（只在你于驾驶舱中操作时调用）。
- `GET /api/mission-control.activity`：汇总正在运行的子 Agent（包括外部 subagent），用于把父会话标记为运行中。

除了你在驾驶舱里主动切换或新建分支时执行的 `git switch`（会改变该工作目录的检出内容），不读写其他文件，不访问网络。

## 开发

```bash
npm install
npm run build    # 生成 dist/client.js
npm run watch    # 监听源码变化
npm run check    # 校验已提交的 dist/client.js 与源码一致（CI 也会跑）
```

源码在 `src/client`（JSX，经 esbuild 打包为 DSH 客户端模块格式）。数据来自宿主的标准 slot hooks：`useWorkspaces`、`useSessions`、`useSessionStatus`；内嵌会话通过自声明的 session-scope slot 渲染 `conversation.content` 工厂。

`dist/client.js` 需要随源码一起提交，这样从 GitHub 直接安装也能用。

## 发布

```bash
npm run build && npm run check   # 确认 dist/client.js 已更新并提交
npm version patch               # 或 minor / major，生成 vX.Y.Z tag
git push --follow-tags          # 之后把 README 中的安装 tag 改为新版本
```

## 许可

[MIT](LICENSE)
