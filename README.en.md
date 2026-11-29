# Mission control · dsh-mission-control

[中文](README.md)

A DeepSeek Harness Web GUI plugin for running many projects at once: see what every agent is doing, how far along it is, and where you are needed — and talk to several projects in parallel without leaving the page.

## Features

- **Board** — one row per project, agents sorted into *Needs you / Running / New replies / Idle*; click a chip to jump to that session. Search (`/`), filters, a project rail, and a card layout when the container is narrow. Projects quiet for more than 5 days, with nothing waiting, fold into one group you expand on demand.
- **Project detail** — one card per active agent (goal, current todo, latest request/reply, progress); idle sessions collapsed, archived hidden by default; subagents as an indented tree with connector lines, loaded lazily on expand.
- **Cockpit** — a floating window per project that hosts the real conversation page (a same-origin instance of the Harness app, so the header, views, questions, right sidebar and every other plugin work as in the main view). Drag, resize from eight directions, edge-snap, double-click to maximize, undoable close (⌘Z); layout persists across reloads. A minimap strip shows every window's position and status. Each window shows the Git branch of its session's working directory and can switch to or create a branch.
- **Catch-up recap** — after more than 30 minutes away, a banner counts what changed, marks changed sessions, and offers one-click acknowledgement.
- **Preview** — every cockpit window can open a preview drawer without leaving the cockpit: *Web* keeps several addresses per project; *Files* browses the session's working directory with Harness's native file tree and shows text and images inline. Documents, PDF and Office files hand off to the native right sidebar.

UI state lives in `localStorage` under `dsh-mission-control:v1:`.

## Build

```bash
npm install && npm run build
```

MIT licensed.
