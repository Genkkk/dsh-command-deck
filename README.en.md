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

## Install

Requires DSH `>=0.2.2-rc.1 <0.3.0`. Ask the agent in Harness:

> Install `github:Genkkk/dsh-mission-control#v0.1.0` with plugin_manager install_bundle

Or from a terminal:

```bash
dsh plugin add github:Genkkk/dsh-mission-control#v0.1.0
```

Drop `#v0.1.0` to track the latest `main`; a local clone (absolute path) works too. Reload the page and a *Mission control* entry appears in the sidebar.

## What the Host side does

The Host half (`index.js`) registers two routes inside Harness's authenticated `/api` fence, reachable by the owner only:

- `POST /api/mission-control.git` — reads the Git status of a session's working directory and runs `git switch` / `git switch -c` to switch or create a branch (only when you do so from a cockpit window).
- `GET /api/mission-control.activity` — lists running subagents (including external ones) so parent sessions show as running.

Apart from the `git switch` you trigger from a cockpit window (which changes that working directory's checkout), it reads or writes no other files and makes no network requests.

## Development

```bash
npm install
npm run build    # writes dist/client.js
npm run watch
npm run check    # fails if the committed dist/client.js is stale (also run in CI)
```

Sources live in `src/client` (JSX, bundled by esbuild into DSH's client module format). Keep `dist/client.js` committed so installs straight from GitHub work.

## Release

```bash
npm run build && npm run check   # make sure dist/client.js is rebuilt and committed
npm version patch               # or minor / major; creates the vX.Y.Z tag
git push --follow-tags          # then bump the install tag in this README
```

## License

[MIT](LICENSE)
