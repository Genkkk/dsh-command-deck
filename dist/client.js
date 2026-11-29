window.__ModuleLoader__.load({id:"dsh-mission-control",factory:(require)=>{const module={exports:{}};const exports=module.exports;
var sn=Object.create;var Se=Object.defineProperty;var ln=Object.getOwnPropertyDescriptor;var cn=Object.getOwnPropertyNames;var dn=Object.getPrototypeOf,pn=Object.prototype.hasOwnProperty;var mn=(e,t)=>{for(var n in t)Se(e,n,{get:t[n],enumerable:!0})},st=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of cn(t))!pn.call(e,a)&&a!==n&&Se(e,a,{get:()=>t[a],enumerable:!(r=ln(t,a))||r.enumerable});return e};var B=(e,t,n)=>(n=e!=null?sn(dn(e)):{},st(t||!e||!e.__esModule?Se(n,"default",{value:e,enumerable:!0}):n,e)),un=e=>st(Se({},"__esModule",{value:!0}),e);var pa={};mn(pa,{apply:()=>da,inject:()=>ca});module.exports=un(pa);var on=B(require("react"),1);var Ue=B(require("react"),1),xe="mission-control",hn={panel:"指挥台",title:"指挥台","view.board":"看板","view.cockpit":"驾驶舱","search.placeholder":"搜索项目或会话","filter.all":"全部","filter.needs":"需要你","filter.running":"进行中","filter.unread":"新回复","filter.changed":"有变化","filter.only":"只看「{name}」","filter.clear":"清除筛选","filter.showing":"仅显示：{name}","col.needs":"需要你","col.running":"进行中","col.unread":"新回复","col.idle":"空闲","col.project":"项目","rail.all":"全部项目","rail.title":"项目","rail.collapse":"收起项目栏","rail.expand":"展开项目栏","rail.ungrouped":"未归属","empty.noProjects.title":"还没有项目","empty.noProjects.body":"在左侧边栏添加一个工作区，它就会出现在这里。","empty.noMatch":"没有匹配「{query}」的项目或会话","empty.filter":"当前筛选下没有会话","cell.more":"+{count}","cell.empty":"—","chip.open":"在主视图打开","chip.pop":"在驾驶舱打开","pending.approval":"等待审批","pending.question":"等你回答","pending.generic":"等待你处理","meta.running":"运行中","meta.subagents":"{count} 个子 Agent","meta.subagentsRunning":"{running}/{count} 个子 Agent 运行中","meta.replied":"{time}回复","meta.updated":"{time}更新","meta.changed":"离开期间有变化","time.justNow":"刚刚","time.minutes":"{n} 分钟前","time.hours":"{n} 小时前","time.days":"{n} 天前","time.weeks":"{n} 周前","dur.minutes":"{n} 分钟","dur.hours":"{n} 小时","dur.days":"{n} 天","project.back":"全部项目","project.active":"活跃","project.idle":"空闲 · {count}","project.archived":"已归档 · {count}","project.showArchived":"显示已归档","project.hideArchived":"隐藏已归档","project.noActive":"这个项目目前没有活跃的 Agent。","project.newSession":"新会话","project.openCockpit":"在驾驶舱打开","project.summary":"{sessions} 个会话 · 最近活动 {time}","card.goal":"目标","card.now":"正在做","card.lastAsk":"最近的请求","card.lastReply":"最近的回复","card.progress":"{done}/{total} 项","card.subagents":"子 Agent","card.loading":"正在读取进度…","card.preview":"预览","card.open":"主视图","card.cockpit":"在驾驶舱对话","tree.expand":"展开下级","tree.collapse":"收起下级","tree.loading":"加载中…","tree.none":"没有下级 Agent","tree.done":"已完成","tree.failed":"未正常结束","tree.running":"运行中","recap.welcome":"欢迎回来","recap.away":"你离开了 {duration}，期间 {count} 个会话有更新","recap.none":"你离开了 {duration}，期间没有新的变化","recap.needs":"{count} 个需要你","recap.unread":"{count} 个新回复","recap.running":"{count} 个仍在进行","recap.showChanged":"只看变化","recap.showAll":"显示全部","recap.ack":"全部确认","cockpit.empty.title":"驾驶舱是空的","cockpit.empty.body":"从看板里选择「在驾驶舱打开」，或点击上方缩略条中的项目，把它们放到画布上并行对话。","cockpit.add":"添加项目窗口","cockpit.tile":"平铺","cockpit.close":"关闭窗口","cockpit.maximize":"最大化","cockpit.restore":"还原","cockpit.closed":"已关闭「{project}」","cockpit.undo":"撤销","cockpit.pickSession":"切换会话","cockpit.noSession":"这个项目还没有会话","cockpit.startSession":"开始新会话","cockpit.newSession":"在此项目新建会话","cockpit.openFull":"在主视图打开","cockpit.preview":"在主视图打开并展开原生右侧栏（文档、终端等）","cockpit.loading":"正在连接会话…","cockpit.minimapHint":"点击定位窗口","cockpit.notOpen":"未打开","cockpit.openAll":"打开所有活跃项目","preview.title":"预览","preview.empty.title":"还没有预览地址","preview.empty.body":"添加本项目的本地或线上地址，比如 http://localhost:5173。","preview.add":"添加地址","preview.addPlaceholder":"http://localhost:3000","preview.save":"添加","preview.cancel":"取消","preview.remove":"移除此地址","preview.reload":"刷新","preview.openExternal":"在新标签页打开","preview.close":"关闭预览","preview.invalid":"请输入 http(s) 地址","preview.resize":"拖动调整预览宽度","preview.toggle":"预览（网页 / 文件）","drawer.web":"网页","drawer.files":"文件","files.title":"工作目录","files.back":"返回文件树","files.loading":"读取中…","files.unreadable":"无法在这里显示此文件。","files.truncated":"只显示前 {n} 行","files.native":"用 Harness 原生预览打开（文档、PDF、Office 等，会切到主视图）","files.nativeShort":"原生预览","dormant.title":"{count} 个项目超过 5 天没有更新","dormant.expand":"展开","dormant.collapse":"收起","dormant.rail":"5 天未更新 · {count}","git.branch":"当前分支","git.switch":"切换分支","git.search":"搜索或输入新分支名","git.create":"新建并切换到 “{name}”","git.none":"没有匹配的分支","git.switching":"切换中…","git.dirty":"{count} 个未提交改动","git.dirtyNote":"有 {count} 个未提交改动，切换时会一并带到目标分支；冲突时 Git 会拒绝切换。","git.busy":"Agent 正在运行，切换分支可能打断它正在进行的修改。","git.error.invalid-branch":"分支名不合法","git.error.invalid-cwd":"找不到该会话的工作目录","git.error.unavailable":"宿主未加载分支服务，请重启 DSH 后再试","git.error.network":"无法连接到宿主"},lt={panel:"Mission control",title:"Mission control","view.board":"Board","view.cockpit":"Cockpit","search.placeholder":"Search projects or sessions","filter.all":"All","filter.needs":"Needs you","filter.running":"Running","filter.unread":"New replies","filter.changed":"Changed","filter.only":"Show only “{name}”","filter.clear":"Clear filter","filter.showing":"Showing only: {name}","col.needs":"Needs you","col.running":"Running","col.unread":"New replies","col.idle":"Idle","col.project":"Project","rail.all":"All projects","rail.title":"Projects","rail.collapse":"Collapse project list","rail.expand":"Expand project list","rail.ungrouped":"Ungrouped","empty.noProjects.title":"No projects yet","empty.noProjects.body":"Add a workspace from the left sidebar and it will appear here.","empty.noMatch":"No project or session matches “{query}”","empty.filter":"No sessions match this filter","cell.more":"+{count}","cell.empty":"—","chip.open":"Open in main view","chip.pop":"Open in cockpit","pending.approval":"Awaiting approval","pending.question":"Waiting for your answer","pending.generic":"Waiting for you","meta.running":"Running","meta.subagents":"{count} subagents","meta.subagentsRunning":"{running}/{count} subagents running","meta.replied":"Replied {time}","meta.updated":"Updated {time}","meta.changed":"Changed while you were away","time.justNow":"just now","time.minutes":"{n}m ago","time.hours":"{n}h ago","time.days":"{n}d ago","time.weeks":"{n}w ago","dur.minutes":"{n} min","dur.hours":"{n} h","dur.days":"{n} days","project.back":"All projects","project.active":"Active","project.idle":"Idle · {count}","project.archived":"Archived · {count}","project.showArchived":"Show archived","project.hideArchived":"Hide archived","project.noActive":"No agent is active in this project right now.","project.newSession":"New session","project.openCockpit":"Open in cockpit","project.summary":"{sessions} sessions · last activity {time}","card.goal":"Goal","card.now":"Working on","card.lastAsk":"Latest request","card.lastReply":"Latest reply","card.progress":"{done}/{total} done","card.subagents":"Subagents","card.loading":"Reading progress…","card.preview":"Preview","card.open":"Main view","card.cockpit":"Talk in cockpit","tree.expand":"Expand children","tree.collapse":"Collapse children","tree.loading":"Loading…","tree.none":"No child agents","tree.done":"Done","tree.failed":"Ended abnormally","tree.running":"Running","recap.welcome":"Welcome back","recap.away":"You were away for {duration}; {count} sessions changed","recap.none":"You were away for {duration}; nothing changed","recap.needs":"{count} need you","recap.unread":"{count} new replies","recap.running":"{count} still running","recap.showChanged":"Show changes only","recap.showAll":"Show everything","recap.ack":"Mark all seen","cockpit.empty.title":"The cockpit is empty","cockpit.empty.body":"Choose “Open in cockpit” on the board, or click a project in the strip above, to put it on the canvas and talk to several projects at once.","cockpit.add":"Add a project window","cockpit.tile":"Tile","cockpit.close":"Close window","cockpit.maximize":"Maximize","cockpit.restore":"Restore","cockpit.closed":"Closed “{project}”","cockpit.undo":"Undo","cockpit.pickSession":"Switch session","cockpit.noSession":"This project has no session yet","cockpit.startSession":"Start a session","cockpit.newSession":"New session in this project","cockpit.openFull":"Open in main view","cockpit.preview":"Open in the main view with the native right sidebar (documents, terminal…)","cockpit.loading":"Connecting to the session…","cockpit.minimapHint":"Click to focus a window","cockpit.notOpen":"Not open","cockpit.openAll":"Open all active projects","preview.title":"Preview","preview.empty.title":"No preview address yet","preview.empty.body":"Add a local or deployed address for this project, such as http://localhost:5173.","preview.add":"Add address","preview.addPlaceholder":"http://localhost:3000","preview.save":"Add","preview.cancel":"Cancel","preview.remove":"Remove this address","preview.reload":"Reload","preview.openExternal":"Open in a new tab","preview.close":"Close preview","preview.invalid":"Enter an http(s) address","preview.resize":"Drag to resize the preview","preview.toggle":"Preview (web / files)","drawer.web":"Web","drawer.files":"Files","files.title":"Working directory","files.back":"Back to the file tree","files.loading":"Reading…","files.unreadable":"This file can’t be shown here.","files.truncated":"Showing the first {n} lines","files.native":"Open in Harness’s native preview (documents, PDF, Office…; switches to the main view)","files.nativeShort":"Native preview","dormant.title":"{count} projects with no update for over 5 days","dormant.expand":"Show","dormant.collapse":"Hide","dormant.rail":"Quiet for 5+ days · {count}","git.branch":"Current branch","git.switch":"Switch branch","git.search":"Search or type a new branch name","git.create":"Create and switch to “{name}”","git.none":"No matching branch","git.switching":"Switching…","git.dirty":"{count} uncommitted changes","git.dirtyNote":"{count} uncommitted changes will carry over to the target branch; Git refuses the switch if they conflict.","git.busy":"The agent is running; switching branches may disrupt the edits it is making.","git.error.invalid-branch":"Invalid branch name","git.error.invalid-cwd":"This session’s working directory was not found","git.error.unavailable":"The Host has not loaded the branch service yet; restart DSH and try again","git.error.network":"Cannot reach the Host"},ct={zh:hn,en:lt};function Fe(e,t){let n=lt[e]??e;return t?n.replace(/\{(\w+)\}/g,(r,a)=>t[a]??`{${a}}`):n}var Me=Ue.default.createContext(Fe);function T(){return Ue.default.useContext(Me)}var fn=B(require("react"),1),ve={ctx:void 0,panelId:"mission-control"};function re(e){let t=ve.ctx;if(t!==void 0)try{return t.get?.(e)??t[e]}catch{return}}function he(e){let t=re("sessions"),n=re("uiWorkspace");if(n===void 0)return;let r=t?.subagentAddress?.(e)??e;try{n.openSession(r)}catch(a){console.error("[mission-control] openSession failed",a)}}function ye(e,t){let n=re("sidebarRight");if(he(e),n===void 0)return;let r=()=>{try{t?n.openResource(t):n.isExpanded()||n.toggleExpanded()}catch(l){console.error("[mission-control] expand right sidebar failed",l)}},a=n.mounted;if(a?.getSnapshot?.()===e){window.requestAnimationFrame(r);return}let o=!1,i=()=>{},s=()=>{o||(o=!0,i(),window.clearTimeout(c))},c=window.setTimeout(s,5e3);i=a?.subscribe?.(()=>{a.getSnapshot()===e&&(s(),window.requestAnimationFrame(r))})??(()=>{})}function dt(e){let t=re("uiWorkspace");try{t?.startSession(e)}catch(n){console.error("[mission-control] startSession failed",n)}}async function pt(e){let t=re("uiWorkspace");if(t!==void 0)return t.connectWorkspace(e)}function mt(e){let t=re("sessions");return t===void 0?Promise.resolve():t.refreshProjections(e).catch(()=>{})}var ht=B(require("react"),1),He="dsh-mission-control:v1:";function ut(e,t){try{let n=window.localStorage.getItem(He+e);if(n===null)return t;let r=JSON.parse(n);return t!==null&&typeof t=="object"&&!Array.isArray(t)?{...t,...r}:r}catch{return t}}function ze(e,t){let n=ut(e,t),r=new Set,a=()=>r.forEach(i=>i()),o={get:()=>n,set(i){let s=typeof i=="function"?i(n):i;if(!Object.is(s,n)){n=s;try{window.localStorage.setItem(He+e,JSON.stringify(n))}catch{}a()}},patch(i){o.set(s=>({...s,...typeof i=="function"?i(s):i}))},subscribe(i){return r.add(i),()=>r.delete(i)},syncFromStorage(i){i.key===He+e&&(n=ut(e,t),a())}};return o}function G(e,t=n=>n){return ht.default.useSyncExternalStore(e.subscribe,()=>t(e.get()),()=>t(e.get()))}var U=ze("ui",{view:"board",railCollapsed:!1,filter:"all",project:null,showArchived:!1,dormantOpen:!1}),V=ze("cockpit",{windows:{},z:1}),Ce=ze("previews",{}),Z=ze("presence",{lastSeen:0,recap:null}),ft=[U,V,Ce,Z];var j=B(require("react"),1);var gt=`/* dsh-mission-control — every color is a host theme token; literals only for shadows' alpha. */
.mc-app {
  --mc-needs: var(--dsw-alias-state-warn-primary);
  --mc-running: var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary));
  --mc-unread: var(--dsw-alias-state-success-primary);
  --mc-idle: var(--dsw-alias-state-idle-primary, var(--dsw-alias-label-tertiary));
  --mc-accent: var(--dsw-alias-brand-primary);
  --mc-line: var(--dsw-alias-border-l2);
  --mc-line-soft: var(--dsw-alias-border-l1);
  --mc-surface: var(--dsw-alias-bg-layer-1);
  --mc-surface-2: var(--dsw-alias-bg-layer-2);
  --mc-hover: var(--dsw-alias-interactive-bg-hover);
  --mc-r-sm: var(--dsw-radius-sm, 6px);
  --mc-r-md: var(--dsw-radius-md, 8px);
  --mc-r-lg: var(--dsw-radius-lg, 12px);
  --mc-r-xl: var(--dsw-radius-xl, 16px);
  --mc-ease: cubic-bezier(.2, .8, .2, 1);
  position: relative;
  display: flex;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-base);
  font-family: var(--dsw-font-family, inherit);
  font-size: 13px;
  line-height: 1.5;
}
.mc-app *, .mc-app *::before, .mc-app *::after { box-sizing: border-box; }
:where(.mc-app) :where(button) { font: inherit; color: inherit; }
.mc-app :focus-visible { outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--mc-accent)); outline-offset: 1px; }
.mc-app[data-interacting] { user-select: none; }
.mc-app[data-interacting='move'] { cursor: grabbing; }

/* ───────────── shared controls ───────────── */
.mc-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  height: 28px; padding: 0 10px; border: 0; border-radius: 14px;
  background: transparent; color: var(--dsw-alias-label-secondary);
  cursor: pointer; white-space: nowrap; font-size: 13px;
  transition: background .12s, color .12s;
}
.mc-btn:hover { background: var(--mc-hover); color: var(--dsw-alias-label-primary); }
.mc-btn[aria-pressed='true'] { color: var(--dsw-alias-label-primary); background: var(--mc-hover); }
.mc-btn--solid { background: var(--dsw-alias-label-primary); color: var(--dsw-alias-bg-base); }
.mc-btn--solid:hover { background: var(--dsw-alias-label-primary); color: var(--dsw-alias-bg-base); opacity: .88; }
.mc-btn--outline { box-shadow: inset 0 0 0 .5px var(--dsw-alias-border-l3, var(--mc-line)); }
.mc-icon-btn {
  display: inline-flex; align-items: center; justify-content: center;
  width: 28px; height: 28px; padding: 0; border: 0; border-radius: var(--mc-r-md);
  background: transparent; color: var(--dsw-alias-label-tertiary); cursor: pointer; flex: none;
  transition: background .12s, color .12s;
}
.mc-icon-btn:hover { background: var(--mc-hover); color: var(--dsw-alias-label-primary); }
.mc-icon-btn[aria-pressed='true'] { color: var(--dsw-alias-label-primary); background: var(--mc-hover); }
.mc-icon-btn--sm { width: 24px; height: 24px; }
.mc-dot { width: 8px; height: 8px; border-radius: 50%; flex: none; background: var(--mc-idle); }
.mc-dot[data-status='needs'] { background: var(--mc-needs); box-shadow: 0 0 0 3px color-mix(in srgb, var(--mc-needs) 22%, transparent); }
.mc-dot[data-status='running'] { background: var(--mc-running); animation: mc-pulse 1.8s var(--mc-ease) infinite; }
.mc-dot[data-status='unread'] { background: var(--mc-unread); }
.mc-dot[data-status='idle'] { background: transparent; box-shadow: inset 0 0 0 1.5px var(--mc-idle); }
@keyframes mc-pulse {
  0% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--mc-running) 45%, transparent); }
  70% { box-shadow: 0 0 0 6px color-mix(in srgb, var(--mc-running) 0%, transparent); }
  100% { box-shadow: 0 0 0 0 transparent; }
}
.mc-kbd {
  display: inline-flex; align-items: center; justify-content: center; min-width: 18px; height: 18px; padding: 0 4px;
  border-radius: 4px; font-size: 11px; color: var(--dsw-alias-label-tertiary);
  box-shadow: inset 0 0 0 .5px var(--mc-line);
}
.mc-count { font-variant-numeric: tabular-nums; }
.mc-muted { color: var(--dsw-alias-label-tertiary); }
.mc-ellipsis { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.mc-scroll { overflow: auto; scrollbar-gutter: stable; --dsh-scrollbar-width: 9px; --dsh-scrollbar-thumb-border: 2px; }

/* ───────────── left project rail ───────────── */
.mc-rail {
  flex: none; width: 232px; min-height: 0; display: flex; flex-direction: column;
  border-right: .5px solid var(--mc-line);
  transition: width .2s var(--mc-ease);
}
.mc-rail[data-collapsed] { width: 52px; }
.mc-rail__head {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  height: 52px; padding: 0 10px 0 16px; flex: none;
}
[data-platform=darwin] .mc-rail__head { margin-top: var(--dsh-frame-top-clearance, 0px); }
.mc-rail[data-collapsed] .mc-rail__head { padding: 0 12px; justify-content: center; }
.mc-rail__title { font-size: 12px; font-weight: 500; color: var(--dsw-alias-label-tertiary); letter-spacing: .02em; }
.mc-rail__list { flex: 1; min-height: 0; padding: 2px 8px 16px; display: flex; flex-direction: column; gap: 1px; }
.mc-rail__item {
  position: relative; display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 2px 8px;
  width: 100%; padding: 7px 8px 7px 10px; border: 0; border-radius: var(--mc-r-md);
  background: transparent; text-align: left; cursor: pointer;
  transition: background .12s;
}
.mc-rail__item:hover { background: var(--mc-hover); }
.mc-rail__item[aria-current='true'] { background: var(--dsw-alias-interactive-bg-active, var(--mc-hover)); }
.mc-rail__name { font-size: 13px; font-weight: 500; color: var(--dsw-alias-label-primary); }
.mc-rail__sub { grid-column: 1 / -1; display: flex; align-items: center; gap: 6px; font-size: 11.5px; color: var(--dsw-alias-label-tertiary); min-width: 0; }
.mc-rail__pips { display: inline-flex; gap: 3px; align-items: center; }
.mc-pip { min-width: 16px; height: 16px; padding: 0 4px; border-radius: 8px; font-size: 10.5px; font-weight: 600; line-height: 16px; text-align: center; font-variant-numeric: tabular-nums; }
.mc-pip[data-status='needs'] { background: color-mix(in srgb, var(--mc-needs) 18%, transparent); color: var(--dsw-alias-state-warn-label, var(--mc-needs)); }
.mc-pip[data-status='running'] { background: color-mix(in srgb, var(--mc-running) 15%, transparent); color: var(--mc-running); }
.mc-pip[data-status='unread'] { background: color-mix(in srgb, var(--mc-unread) 15%, transparent); color: var(--mc-unread); }
.mc-rail__changed { position: absolute; left: 2px; top: 50%; width: 3px; height: 14px; margin-top: -7px; border-radius: 2px; background: var(--mc-accent); }
.mc-rail__mini { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 4px 0 16px; }
.mc-rail__mini-item {
  position: relative; width: 34px; height: 34px; border: 0; border-radius: var(--mc-r-md);
  background: var(--mc-surface-2); color: var(--dsw-alias-label-secondary); font-weight: 600; font-size: 12px; cursor: pointer;
}
.mc-rail__mini-item[aria-current='true'] { box-shadow: inset 0 0 0 1.5px var(--dsw-alias-label-primary); color: var(--dsw-alias-label-primary); }
.mc-rail__mini-item .mc-dot { position: absolute; right: -1px; top: -1px; width: 9px; height: 9px; box-shadow: 0 0 0 2px var(--dsw-alias-bg-base); }

/* ───────────── main column ───────────── */
.mc-main { flex: 1; min-width: 0; min-height: 0; display: flex; flex-direction: column; }
.mc-toolbar {
  flex: none; display: flex; align-items: center; gap: 12px; flex-wrap: wrap;
  min-height: 52px; padding: 10px 20px 8px;
}
[data-platform=darwin] .mc-toolbar { padding-top: calc(10px + var(--dsh-frame-top-clearance, 0px)); }
.mc-toolbar__title { font-size: 17px; font-weight: 600; letter-spacing: -.01em; margin: 0 4px 0 0; white-space: nowrap; }
.mc-seg {
  display: inline-flex; padding: 2px; gap: 2px; border-radius: 16px;
  background: var(--mc-surface-2); box-shadow: inset 0 0 0 .5px var(--mc-line-soft);
}
.mc-seg__btn {
  display: inline-flex; align-items: center; gap: 6px; height: 26px; padding: 0 11px; border: 0; border-radius: 13px;
  background: transparent; color: var(--dsw-alias-label-secondary); cursor: pointer; font-size: 13px;
  transition: background .15s, color .15s, box-shadow .15s;
}
.mc-seg__btn[aria-selected='true'] {
  background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary);
  box-shadow: 0 1px 2px rgba(0, 0, 0, .08), inset 0 0 0 .5px var(--mc-line);
}
.mc-search {
  position: relative; display: flex; align-items: center; flex: 1 1 200px; max-width: 320px; min-width: 160px;
}
.mc-search svg { position: absolute; left: 10px; color: var(--dsw-alias-label-tertiary); pointer-events: none; }
.mc-search input {
  width: 100%; height: 30px; padding: 0 34px 0 32px; border: 0; border-radius: 15px; outline: none;
  background: var(--mc-surface-2); color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px;
  box-shadow: inset 0 0 0 .5px var(--mc-line-soft); transition: box-shadow .15s;
}
.mc-search input::placeholder { color: var(--dsw-alias-label-tertiary); }
.mc-search input:focus { box-shadow: inset 0 0 0 1px var(--dsw-alias-border-l3, var(--mc-line)); }
.mc-search .mc-kbd { position: absolute; right: 8px; }
.mc-toolbar__spacer { flex: 1; }
.mc-filters { display: flex; align-items: center; gap: 4px; flex-wrap: wrap; }
.mc-filter {
  display: inline-flex; align-items: center; gap: 6px; height: 28px; padding: 0 10px; border: 0; border-radius: 14px;
  background: transparent; color: var(--dsw-alias-label-tertiary); cursor: pointer; font-size: 13px; white-space: nowrap;
  transition: background .12s, color .12s;
}
.mc-filter:hover { background: var(--mc-hover); color: var(--dsw-alias-label-secondary); }
.mc-filter[aria-pressed='true'] { background: var(--mc-hover); color: var(--dsw-alias-label-primary); }
.mc-filter .mc-count { color: var(--dsw-alias-label-tertiary); font-size: 12px; }
.mc-filter[data-status='needs'][data-hot] .mc-count { color: var(--dsw-alias-state-warn-label, var(--mc-needs)); font-weight: 600; }

.mc-stage { position: relative; flex: 1; min-height: 0; display: flex; flex-direction: column; }

/* ───────────── recap banner ───────────── */
.mc-recap {
  flex: none; margin: 2px 20px 10px; padding: 10px 10px 10px 14px; border-radius: var(--mc-r-lg);
  display: flex; align-items: center; gap: 12px; flex-wrap: wrap;
  background: color-mix(in srgb, var(--mc-accent) 7%, var(--dsw-alias-bg-base));
  box-shadow: inset 0 0 0 .5px color-mix(in srgb, var(--mc-accent) 30%, transparent);
  animation: mc-drop .35s var(--mc-ease);
}
@keyframes mc-drop { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
.mc-recap__icon {
  width: 28px; height: 28px; border-radius: 50%; display: grid; place-items: center; flex: none;
  background: color-mix(in srgb, var(--mc-accent) 16%, transparent); color: var(--mc-accent);
}
.mc-recap__text { flex: 1 1 260px; min-width: 0; display: flex; flex-direction: column; }
.mc-recap__title { font-weight: 600; }
.mc-recap__body { color: var(--dsw-alias-label-secondary); display: flex; flex-wrap: wrap; gap: 4px 10px; align-items: center; }
.mc-recap__stat { display: inline-flex; align-items: center; gap: 5px; }
.mc-recap__actions { display: flex; gap: 6px; flex: none; }

/* ───────────── overview board (matrix) ───────────── */
.mc-board { flex: 1; min-height: 0; padding: 0 20px 24px; display: flex; flex-direction: column; }
.mc-detail { display: flex; flex-direction: column; }
.mc-matrix {
  display: grid; align-items: stretch;
  grid-template-columns: minmax(170px, 1.05fr) minmax(150px, 1fr) minmax(170px, 1.25fr) minmax(150px, 1fr) minmax(130px, .85fr);
  border-radius: var(--mc-r-lg); box-shadow: inset 0 0 0 .5px var(--mc-line);
  background: var(--dsw-alias-bg-base);
}
.mc-matrix__head {
  position: sticky; top: 0; z-index: 2; display: flex; align-items: center; gap: 8px;
  height: 38px; padding: 0 12px; font-size: 12px; font-weight: 500; color: var(--dsw-alias-label-secondary);
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 88%, transparent); backdrop-filter: blur(8px);
  border-bottom: .5px solid var(--mc-line);
}
.mc-matrix__head:first-child { border-top-left-radius: var(--mc-r-lg); }
.mc-matrix__head:nth-child(5) { border-top-right-radius: var(--mc-r-lg); }
.mc-matrix__head .mc-count { margin-left: auto; color: var(--dsw-alias-label-tertiary); font-weight: 400; }
.mc-matrix__head[data-status='needs'][data-hot] { color: var(--dsw-alias-state-warn-label, var(--mc-needs)); }
.mc-matrix__head[data-status='needs'][data-hot] .mc-count { color: inherit; font-weight: 600; }
.mc-row { display: contents; }
.mc-row > * { border-bottom: .5px solid var(--mc-line-soft); }
.mc-row:last-child > * { border-bottom: 0; }
.mc-cell { min-width: 0; padding: 8px; display: flex; flex-direction: column; gap: 4px; border-left: .5px solid var(--mc-line-soft); transition: background .15s; }
.mc-cell[data-status='needs'][data-filled] { background: color-mix(in srgb, var(--mc-needs) 6%, transparent); }
.mc-cell__empty { color: var(--dsw-alias-label-dimmed, var(--dsw-alias-label-tertiary)); opacity: .5; padding: 6px 8px; font-size: 12px; }
.mc-row:hover > .mc-cell, .mc-row:hover > .mc-proj { background-color: color-mix(in srgb, var(--mc-hover) 40%, transparent); }
.mc-proj {
  min-width: 0; padding: 10px 12px; display: flex; flex-direction: column; gap: 3px; cursor: pointer;
  border: 0; background: transparent; text-align: left; position: relative;
}
.mc-proj__name { display: flex; align-items: center; gap: 6px; font-weight: 600; font-size: 13.5px; }
.mc-proj__name svg { color: var(--dsw-alias-label-tertiary); opacity: 0; transform: translateX(-3px); transition: opacity .15s, transform .15s; }
.mc-proj:hover .mc-proj__name svg { opacity: 1; transform: none; }
.mc-proj__path { font-size: 11.5px; color: var(--dsw-alias-label-tertiary); font-family: var(--dsw-font-mono, ui-monospace, monospace); }
.mc-proj__meta { font-size: 11.5px; color: var(--dsw-alias-label-tertiary); }
.mc-heat { display: flex; height: 3px; border-radius: 2px; overflow: hidden; margin-top: 4px; gap: 2px; max-width: 160px; }
.mc-heat > span { display: block; height: 100%; border-radius: 2px; }
.mc-heat > [data-status='needs'] { background: var(--mc-needs); }
.mc-heat > [data-status='running'] { background: var(--mc-running); }
.mc-heat > [data-status='unread'] { background: var(--mc-unread); }
.mc-heat > [data-status='idle'] { background: var(--dsw-alias-border-l3, var(--mc-line)); }

/* agent chip — the board's atom */
.mc-chip {
  position: relative; display: grid; grid-template-columns: auto 1fr auto; align-items: center; column-gap: 8px;
  width: 100%; min-height: 40px; padding: 6px 6px 6px 9px; border: 0; border-radius: var(--mc-r-md);
  background: var(--mc-surface); text-align: left; cursor: pointer;
  box-shadow: inset 0 0 0 .5px var(--mc-line-soft);
  transition: background .12s, box-shadow .12s, transform .12s;
}
.mc-chip:hover { background: var(--mc-surface-2); box-shadow: inset 0 0 0 .5px var(--mc-line); }
.mc-chip:active { transform: scale(.99); }
.mc-chip[data-status='needs'] { box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--mc-needs) 45%, transparent); }
.mc-chip__body { min-width: 0; display: flex; flex-direction: column; }
.mc-chip__title { font-size: 12.5px; font-weight: 500; color: var(--dsw-alias-label-primary); }
.mc-chip__meta { font-size: 11.5px; color: var(--dsw-alias-label-tertiary); }
.mc-chip[data-status='needs'] .mc-chip__meta { color: var(--dsw-alias-state-warn-label, var(--mc-needs)); }
.mc-chip__pop { opacity: 0; transition: opacity .12s; }
.mc-chip:hover .mc-chip__pop, .mc-chip:focus-within .mc-chip__pop { opacity: 1; }
.mc-chip[data-compact] { min-height: 30px; padding-block: 4px; }
.mc-chip[data-compact] .mc-chip__meta { display: none; }
.mc-changed {
  position: absolute; top: -3px; right: -3px; width: 8px; height: 8px; border-radius: 50%;
  background: var(--mc-accent); box-shadow: 0 0 0 2px var(--dsw-alias-bg-base);
}
.mc-more {
  align-self: flex-start; height: 24px; padding: 0 8px; border: 0; border-radius: 12px; background: transparent;
  color: var(--dsw-alias-label-tertiary); font-size: 12px; cursor: pointer;
}
.mc-more:hover { background: var(--mc-hover); color: var(--dsw-alias-label-primary); }

/* narrow fallback: project cards */
.mc-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 12px; }
.mc-pcard {
  border-radius: var(--mc-r-lg); background: var(--mc-surface); box-shadow: inset 0 0 0 .5px var(--mc-line);
  display: flex; flex-direction: column; overflow: hidden;
}
.mc-pcard .mc-proj { padding: 12px 14px 10px; }
.mc-pcard__group { display: flex; flex-direction: column; gap: 4px; padding: 0 10px 10px; }
.mc-pcard__label { display: flex; align-items: center; gap: 6px; font-size: 11.5px; color: var(--dsw-alias-label-tertiary); padding: 4px 2px 0; }
.mc-pcard__label .mc-count { margin-left: auto; }
.mc-pcard .mc-chip { background: var(--dsw-alias-bg-base); }

/* ───────────── project detail ───────────── */
.mc-detail { flex: 1; min-height: 0; padding: 0 20px 32px; }
.mc-detail__inner { max-width: 1180px; }
.mc-back {
  display: inline-flex; align-items: center; gap: 4px; height: 26px; padding: 0 8px 0 4px; margin-left: -4px; border: 0; border-radius: 13px;
  background: transparent; color: var(--dsw-alias-label-tertiary); cursor: pointer; font-size: 12.5px;
}
.mc-back:hover { background: var(--mc-hover); color: var(--dsw-alias-label-primary); }
.mc-detail__head { display: flex; align-items: flex-end; gap: 16px; flex-wrap: wrap; padding: 8px 0 18px; }
.mc-detail__title { margin: 0; font-size: 24px; font-weight: 600; letter-spacing: -.015em; line-height: 1.25; }
.mc-detail__path { font-family: var(--dsw-font-mono, ui-monospace, monospace); font-size: 12px; color: var(--dsw-alias-label-tertiary); }
.mc-detail__actions { margin-left: auto; display: flex; gap: 6px; }
.mc-stats { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 20px; }
.mc-stat {
  display: flex; align-items: center; gap: 10px; min-width: 120px; padding: 10px 14px; border-radius: var(--mc-r-lg);
  background: var(--mc-surface); box-shadow: inset 0 0 0 .5px var(--mc-line-soft);
}
.mc-stat__n { font-size: 20px; font-weight: 600; font-variant-numeric: tabular-nums; line-height: 1; }
.mc-stat__l { font-size: 12px; color: var(--dsw-alias-label-tertiary); }
.mc-section { margin-bottom: 22px; }
.mc-section__head {
  display: flex; align-items: center; gap: 8px; width: 100%; padding: 0; margin: 0 0 10px; border: 0; background: transparent;
  font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-tertiary); letter-spacing: .02em; text-align: left;
}
button.mc-section__head { cursor: pointer; }
button.mc-section__head:hover { color: var(--dsw-alias-label-primary); }
.mc-section__head svg { transition: transform .15s; }
.mc-section__head[aria-expanded='false'] svg { transform: rotate(-90deg); }
.mc-agents { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 12px; }
.mc-acard {
  position: relative; display: flex; flex-direction: column; gap: 10px; padding: 14px 14px 12px; border-radius: var(--mc-r-xl);
  background: var(--mc-surface); box-shadow: inset 0 0 0 .5px var(--mc-line);
  animation: mc-rise .3s var(--mc-ease) both;
}
@keyframes mc-rise { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
.mc-acard[data-status='needs'] { box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--mc-needs) 50%, transparent); }
.mc-acard__top { display: flex; align-items: center; gap: 8px; }
.mc-badge {
  display: inline-flex; align-items: center; gap: 6px; height: 22px; padding: 0 9px 0 7px; border-radius: 11px;
  font-size: 11.5px; font-weight: 500; white-space: nowrap;
  background: color-mix(in srgb, var(--mc-idle) 14%, transparent); color: var(--dsw-alias-label-secondary);
}
.mc-badge[data-status='needs'] { background: color-mix(in srgb, var(--mc-needs) 16%, transparent); color: var(--dsw-alias-state-warn-label, var(--mc-needs)); }
.mc-badge[data-status='running'] { background: color-mix(in srgb, var(--mc-running) 13%, transparent); color: var(--mc-running); }
.mc-badge[data-status='unread'] { background: color-mix(in srgb, var(--mc-unread) 13%, transparent); color: var(--mc-unread); }
.mc-badge .mc-dot { width: 6px; height: 6px; }
.mc-acard__time { margin-left: auto; font-size: 11.5px; color: var(--dsw-alias-label-tertiary); white-space: nowrap; }
.mc-acard__title { margin: 0; font-size: 15px; font-weight: 600; line-height: 1.35; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
.mc-facts { display: flex; flex-direction: column; gap: 8px; }
.mc-fact { display: grid; grid-template-columns: 68px 1fr; gap: 8px; font-size: 12.5px; }
.mc-fact__k { color: var(--dsw-alias-label-tertiary); font-size: 11.5px; padding-top: 1px; }
.mc-fact__v { color: var(--dsw-alias-label-secondary); min-width: 0; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow-wrap: anywhere; }
.mc-fact__v strong { color: var(--dsw-alias-label-primary); font-weight: 500; }
.mc-progress { display: flex; align-items: center; gap: 10px; font-size: 11.5px; color: var(--dsw-alias-label-tertiary); }
.mc-progress__bar { flex: 1; height: 4px; border-radius: 2px; background: var(--mc-surface-2); overflow: hidden; box-shadow: inset 0 0 0 .5px var(--mc-line-soft); }
.mc-progress__fill { height: 100%; border-radius: 2px; background: var(--mc-running); transition: width .4s var(--mc-ease); }
.mc-acard[data-status='unread'] .mc-progress__fill, .mc-acard[data-status='idle'] .mc-progress__fill { background: var(--mc-unread); }
.mc-acard__foot { display: flex; align-items: center; gap: 6px; padding-top: 2px; }
.mc-acard__foot .mc-btn:first-child { margin-left: -6px; }
.mc-acard__foot .mc-spacer { flex: 1; }
.mc-skeleton { height: 10px; border-radius: 5px; background: var(--dsw-alias-bg-skeleton, var(--mc-surface-2)); animation: mc-shimmer 1.4s ease-in-out infinite; }
@keyframes mc-shimmer { 50% { opacity: .5; } }
.mc-idle-list { display: flex; flex-direction: column; border-radius: var(--mc-r-lg); box-shadow: inset 0 0 0 .5px var(--mc-line-soft); overflow: hidden; }
.mc-idle-row {
  display: grid; grid-template-columns: auto 1fr auto auto; align-items: center; gap: 10px; padding: 8px 12px; border: 0;
  background: transparent; text-align: left; cursor: pointer; border-bottom: .5px solid var(--mc-line-soft);
}
.mc-idle-row:last-child { border-bottom: 0; }
.mc-idle-row:hover { background: var(--mc-hover); }
.mc-idle-row[data-archived] { color: var(--dsw-alias-label-tertiary); }
.mc-empty-note { padding: 18px; border-radius: var(--mc-r-lg); color: var(--dsw-alias-label-tertiary); background: var(--mc-surface); box-shadow: inset 0 0 0 .5px var(--mc-line-soft); }

/* subagent tree with connector lines */
.mc-tree { margin: 0; padding: 0; list-style: none; font-size: 12.5px; }
.mc-tree .mc-tree { margin-left: 11px; }
.mc-tree__node { position: relative; padding-left: 18px; }
.mc-tree__node::before { content: ''; position: absolute; left: 4px; top: 0; bottom: 0; border-left: 1px solid var(--mc-line); }
.mc-tree__node:last-child::before { bottom: auto; height: 15px; }
.mc-tree__node::after { content: ''; position: absolute; left: 4px; top: 15px; width: 10px; border-top: 1px solid var(--mc-line); }
.mc-tree__row { display: flex; align-items: center; gap: 6px; min-height: 30px; padding: 2px 4px 2px 2px; border-radius: var(--mc-r-sm); }
.mc-tree__row:hover { background: var(--mc-hover); }
.mc-tree__toggle {
  width: 18px; height: 18px; display: grid; place-items: center; padding: 0; border: 0; border-radius: 4px;
  background: transparent; color: var(--dsw-alias-label-tertiary); cursor: pointer; flex: none;
}
.mc-tree__toggle svg { transition: transform .15s; }
.mc-tree__toggle[aria-expanded='true'] svg { transform: rotate(90deg); }
.mc-tree__label { flex: 1; min-width: 0; border: 0; background: transparent; padding: 0; text-align: left; cursor: pointer; color: var(--dsw-alias-label-primary); }
.mc-tree__label:hover { text-decoration: underline; text-underline-offset: 2px; }
.mc-tree__meta { font-size: 11px; color: var(--dsw-alias-label-tertiary); white-space: nowrap; }
.mc-tree__mode { font-size: 10.5px; padding: 0 5px; border-radius: 4px; color: var(--dsw-alias-label-tertiary); box-shadow: inset 0 0 0 .5px var(--mc-line); }
.mc-tree__note { padding: 4px 0 6px 20px; font-size: 11.5px; color: var(--dsw-alias-label-tertiary); }

/* ───────────── empty states ───────────── */
.mc-empty { flex: 1; display: grid; place-items: center; padding: 40px 20px; text-align: center; }
.mc-empty__box { max-width: 380px; display: flex; flex-direction: column; align-items: center; gap: 8px; }
.mc-empty__art { width: 64px; height: 64px; border-radius: 18px; display: grid; place-items: center; background: var(--mc-surface-2); color: var(--dsw-alias-label-tertiary); margin-bottom: 6px; }
.mc-empty__title { font-size: 15px; font-weight: 600; }
.mc-empty__body { color: var(--dsw-alias-label-tertiary); }

/* ───────────── cockpit ───────────── */
.mc-cockpit { flex: 1; min-height: 0; display: flex; flex-direction: column; padding: 0 12px 12px; gap: 8px; }
.mc-strip {
  flex: none; display: flex; align-items: center; gap: 10px; min-height: 60px; padding: 6px 8px 6px 6px; border-radius: var(--mc-r-lg);
  background: var(--mc-surface); box-shadow: inset 0 0 0 .5px var(--mc-line-soft);
}
.mc-minimap {
  position: relative; flex: none; height: 48px; border-radius: var(--mc-r-sm); overflow: hidden; cursor: pointer;
  background: var(--dsw-alias-bg-base); box-shadow: inset 0 0 0 .5px var(--mc-line);
}
.mc-minimap__win { position: absolute; border-radius: 2px; background: color-mix(in srgb, var(--mc-idle) 28%, transparent); box-shadow: inset 0 0 0 1px var(--mc-idle); transition: left .25s var(--mc-ease), top .25s var(--mc-ease), width .25s var(--mc-ease), height .25s var(--mc-ease); }
.mc-minimap__win[data-status='needs'] { background: color-mix(in srgb, var(--mc-needs) 35%, transparent); box-shadow: inset 0 0 0 1px var(--mc-needs); }
.mc-minimap__win[data-status='running'] { background: color-mix(in srgb, var(--mc-running) 30%, transparent); box-shadow: inset 0 0 0 1px var(--mc-running); }
.mc-minimap__win[data-status='unread'] { background: color-mix(in srgb, var(--mc-unread) 30%, transparent); box-shadow: inset 0 0 0 1px var(--mc-unread); }
.mc-minimap__win[data-focused] { outline: 1.5px solid var(--dsw-alias-label-primary); outline-offset: 0; z-index: 1; }
.mc-strip__tabs { flex: 1; min-width: 0; display: flex; gap: 4px; overflow-x: auto; scrollbar-width: none; padding: 2px; }
.mc-strip__tabs::-webkit-scrollbar { display: none; }
.mc-wtab {
  position: relative; display: inline-flex; align-items: center; gap: 7px; height: 32px; padding: 0 10px; border: 0; border-radius: var(--mc-r-md);
  background: transparent; color: var(--dsw-alias-label-secondary); cursor: pointer; white-space: nowrap; max-width: 220px; flex: none;
  transition: background .12s, color .12s;
}
.mc-wtab:hover { background: var(--mc-hover); color: var(--dsw-alias-label-primary); }
.mc-wtab[aria-current='true'] { background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary); box-shadow: 0 1px 2px rgba(0,0,0,.06), inset 0 0 0 .5px var(--mc-line); }
.mc-wtab[data-closed] { color: var(--dsw-alias-label-tertiary); opacity: .75; }
.mc-wtab[data-closed]:hover { opacity: 1; }
.mc-wtab[data-closed] .mc-wtab__plus { color: var(--dsw-alias-label-tertiary); }
.mc-strip__actions { flex: none; display: flex; gap: 2px; padding-left: 6px; border-left: .5px solid var(--mc-line-soft); }

.mc-canvas {
  position: relative; flex: 1; min-height: 0; overflow: hidden; border-radius: var(--mc-r-lg);
  background-color: var(--dsw-alias-bg-base);
  background-image: radial-gradient(circle, var(--mc-line) 1px, transparent 1.2px);
  background-size: 22px 22px;
  box-shadow: inset 0 0 0 .5px var(--mc-line-soft);
}
.mc-canvas[data-interacting] .mc-win__body { pointer-events: none; }
.mc-win {
  position: absolute; display: flex; flex-direction: column; min-width: 0; min-height: 0;
  border-radius: var(--mc-r-lg); background: var(--dsw-alias-bg-base);
  box-shadow: 0 12px 32px -12px rgba(0,0,0,.28), 0 2px 6px rgba(0,0,0,.06), inset 0 0 0 .5px var(--dsw-alias-border-l3, var(--mc-line));
  transition: box-shadow .2s;
  animation: mc-pop .22s var(--mc-ease);

}
@keyframes mc-pop { from { opacity: 0; transform: scale(.97); } to { opacity: 1; transform: none; } }
.mc-win[data-focused] { box-shadow: 0 20px 48px -16px rgba(0,0,0,.36), 0 2px 8px rgba(0,0,0,.08), inset 0 0 0 .5px var(--dsw-alias-border-l3, var(--mc-line)); }
.mc-win[data-max] { border-radius: var(--mc-r-lg); }
.mc-win[data-animate] { transition: left .26s var(--mc-ease), top .26s var(--mc-ease), width .26s var(--mc-ease), height .26s var(--mc-ease), box-shadow .2s; }
.mc-win__head {
  flex: none; display: flex; align-items: center; gap: 8px; height: 38px; padding: 0 6px 0 12px;
  border-bottom: .5px solid var(--mc-line-soft); cursor: grab; touch-action: none;
  border-top-left-radius: inherit; border-top-right-radius: inherit;
  background: var(--mc-surface);
}
.mc-win[data-focused] .mc-win__head { background: var(--mc-surface-2); }
.mc-win__title { font-weight: 600; font-size: 13px; flex: none; max-width: 40%; }
.mc-win__sep { color: var(--dsw-alias-label-dimmed, var(--dsw-alias-label-tertiary)); }
.mc-win__session { position: relative; flex: 1; min-width: 0; display: flex; }
.mc-select {
  appearance: none; -webkit-appearance: none; max-width: 100%; height: 26px; padding: 0 24px 0 8px; border: 0; border-radius: var(--mc-r-sm);
  background: transparent; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 12.5px; cursor: pointer;
  text-overflow: ellipsis; white-space: nowrap; overflow: hidden;
}
.mc-select:hover { background: var(--mc-hover); color: var(--dsw-alias-label-primary); }
.mc-select-wrap { position: relative; display: inline-flex; min-width: 0; max-width: 100%; align-items: center; }
.mc-select-wrap > svg { position: absolute; right: 6px; pointer-events: none; color: var(--dsw-alias-label-tertiary); }
.mc-select option { color: initial; }
.mc-win__tools { display: flex; align-items: center; gap: 0; flex: none; }
.mc-win__body { flex: 1; min-height: 0; display: flex; border-bottom-left-radius: inherit; border-bottom-right-radius: inherit; overflow: hidden; position: relative; }
.mc-win__conv { width: 100%; min-width: 0; height: 100%; min-height: 0; display: flex; }
.mc-win__placeholder { flex: 1; display: grid; place-items: center; padding: 20px; text-align: center; color: var(--dsw-alias-label-tertiary); gap: 10px; align-content: center; }
.mc-handle { position: absolute; z-index: 3; touch-action: none; }
.mc-handle[data-dir='n'] { top: -4px; left: 10px; right: 10px; height: 8px; cursor: ns-resize; }
.mc-handle[data-dir='s'] { bottom: -4px; left: 10px; right: 10px; height: 8px; cursor: ns-resize; }
.mc-handle[data-dir='e'] { right: -4px; top: 10px; bottom: 10px; width: 8px; cursor: ew-resize; }
.mc-handle[data-dir='w'] { left: -4px; top: 10px; bottom: 10px; width: 8px; cursor: ew-resize; }
.mc-handle[data-dir='ne'] { right: -5px; top: -5px; width: 14px; height: 14px; cursor: nesw-resize; }
.mc-handle[data-dir='nw'] { left: -5px; top: -5px; width: 14px; height: 14px; cursor: nwse-resize; }
.mc-handle[data-dir='se'] { right: -5px; bottom: -5px; width: 14px; height: 14px; cursor: nwse-resize; }
.mc-handle[data-dir='sw'] { left: -5px; bottom: -5px; width: 14px; height: 14px; cursor: nesw-resize; }
.mc-win[data-max] .mc-handle { display: none; }
.mc-snap { position: absolute; pointer-events: none; border-radius: var(--mc-r-lg); background: color-mix(in srgb, var(--mc-accent) 10%, transparent); box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--mc-accent) 45%, transparent); transition: all .15s var(--mc-ease); z-index: 0; }

.mc-toast {
  position: absolute; left: 50%; bottom: 18px; transform: translateX(-50%); z-index: 9999;
  display: flex; align-items: center; gap: 12px; padding: 8px 8px 8px 14px; border-radius: 12px;
  background: var(--dsw-specific-menu, var(--dsw-alias-bg-overlay)); backdrop-filter: var(--dsw-menu-backdrop-filter, blur(12px));
  box-shadow: var(--dsw-elevation-prominent, 0 8px 24px rgba(0,0,0,.2)); animation: mc-toast .25s var(--mc-ease);
  white-space: nowrap;
}
@keyframes mc-toast { from { opacity: 0; transform: translate(-50%, 8px); } to { opacity: 1; transform: translate(-50%, 0); } }
.mc-toast__bar { position: absolute; left: 10px; right: 10px; bottom: 3px; height: 2px; border-radius: 1px; background: var(--mc-line); overflow: hidden; }
.mc-toast__bar > span { display: block; height: 100%; background: var(--dsw-alias-label-tertiary); animation: mc-countdown linear forwards; }
@keyframes mc-countdown { from { width: 100%; } to { width: 0; } }

/* git branch picker in the cockpit window header */
.mc-branch { position: relative; flex: none; display: inline-flex; min-width: 0; }
.mc-branch__btn {
  display: inline-flex; align-items: center; gap: 5px; max-width: 150px; height: 24px; padding: 0 8px; border: 0; border-radius: 12px;
  background: transparent; color: var(--dsw-alias-label-secondary); cursor: pointer; font-size: 12px;
  font-family: var(--dsw-font-mono, ui-monospace, monospace); box-shadow: inset 0 0 0 .5px var(--mc-line);
}
.mc-branch__btn:hover, .mc-branch__btn[aria-expanded='true'] { background: var(--mc-hover); color: var(--dsw-alias-label-primary); }
.mc-branch__btn svg { flex: none; color: var(--dsw-alias-label-tertiary); }
.mc-branch__dirty { width: 6px; height: 6px; border-radius: 50%; flex: none; background: var(--mc-needs); }
.mc-branch__pop {
  position: absolute; top: calc(100% + 6px); right: 0; z-index: 20; width: 300px; max-width: 80vw; padding: 6px;
  display: flex; flex-direction: column; gap: 4px; border-radius: var(--mc-r-lg); cursor: default;
  background: var(--dsw-specific-menu, var(--dsw-alias-bg-overlay)); backdrop-filter: var(--dsw-menu-backdrop-filter, blur(12px));
  box-shadow: var(--dsw-elevation-prominent, 0 8px 24px rgba(0,0,0,.2)); animation: mc-drop .16s var(--mc-ease);
}
.mc-branch__search {
  height: 30px; padding: 0 10px; border: 0; border-radius: var(--mc-r-md); outline: none; font: inherit; font-size: 12.5px;
  background: var(--mc-surface-2); color: var(--dsw-alias-label-primary); box-shadow: inset 0 0 0 .5px var(--mc-line);
}
.mc-branch__list { list-style: none; margin: 0; padding: 0; max-height: 260px; overflow-y: auto; }
.mc-branch__item {
  display: grid; grid-template-columns: 16px 1fr auto; align-items: center; gap: 6px; min-height: 30px; padding: 4px 8px;
  border-radius: var(--mc-r-md); cursor: pointer; font-size: 12.5px; font-family: var(--dsw-font-mono, ui-monospace, monospace);
}
.mc-branch__item[aria-selected='true'] { background: var(--mc-hover); }
.mc-branch__item[data-current] { font-weight: 600; }
.mc-branch__mark { display: grid; place-items: center; color: var(--dsw-alias-label-secondary); }
.mc-branch__time { font-size: 11px; color: var(--dsw-alias-label-tertiary); font-family: var(--dsw-font-family, inherit); white-space: nowrap; }
.mc-branch__empty { padding: 8px; color: var(--dsw-alias-label-tertiary); font-size: 12px; }
.mc-branch__note { padding: 6px 8px; border-radius: var(--mc-r-md); font-size: 11.5px; line-height: 1.45; color: var(--dsw-alias-label-secondary); background: var(--mc-surface-2); }
.mc-branch__note[data-tone='warn'] { color: var(--dsw-alias-state-warn-label, var(--mc-needs)); background: color-mix(in srgb, var(--mc-needs) 10%, transparent); }
.mc-branch__error { padding: 6px 8px; border-radius: var(--mc-r-md); font-size: 11.5px; white-space: pre-wrap; overflow-wrap: anywhere; color: var(--dsw-alias-state-error-primary); background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 9%, transparent); }

@media (prefers-reduced-motion: reduce) {
  .mc-app *, .mc-app *::before, .mc-app *::after { animation-duration: .001ms !important; animation-iteration-count: 1 !important; transition-duration: .001ms !important; }
}

/* per-window preview drawer */
.mc-win__main { flex: 1; min-width: 0; min-height: 0; display: flex; }
.mc-win__drawer { position: relative; flex: none; min-width: 220px; min-height: 0; display: flex; border-left: .5px solid var(--mc-line); }
.mc-drawer { position: relative; flex: 1; min-width: 0; min-height: 0; display: flex; flex-direction: column; background: var(--dsw-alias-bg-base); }
.mc-drawer__resize { pointer-events: auto; position: absolute; left: -4px; top: 0; bottom: 0; width: 8px; cursor: ew-resize; z-index: 4; touch-action: none; }
.mc-drawer__resize::after { content: ''; position: absolute; left: 3px; top: 0; bottom: 0; width: 2px; transition: background .15s; }
.mc-drawer__resize:hover::after { background: var(--mc-accent); }
.mc-drawer__head { flex: none; display: flex; align-items: center; gap: 4px; height: 38px; padding: 0 6px 0 8px; border-bottom: .5px solid var(--mc-line-soft); }
.mc-seg--sm .mc-seg__btn { height: 22px; padding: 0 8px; font-size: 12px; gap: 4px; }
.mc-drawer__body { flex: 1; min-height: 0; display: flex; flex-direction: column; }
.mc-drawer__bar { flex: none; display: flex; align-items: center; gap: 4px; min-height: 36px; padding: 4px 6px 4px 8px; }
.mc-drawer__tabs { flex: 1; min-width: 0; display: flex; align-items: center; gap: 4px; overflow-x: auto; scrollbar-width: none; }
.mc-drawer__path { flex: 1; min-width: 0; font-size: 12px; font-family: var(--dsw-font-mono, ui-monospace, monospace); }
.mc-drawer__frame { flex: 1; min-height: 0; margin: 0 8px 8px; border-radius: var(--mc-r-md); overflow: hidden; background: #fff; box-shadow: inset 0 0 0 .5px var(--mc-line); }
.mc-drawer__frame iframe { width: 100%; height: 100%; border: 0; display: block; background: #fff; }
.mc-drawer__frame[data-dragging] iframe { pointer-events: none; }
.mc-drawer__tree { flex: 1; min-height: 0; padding: 0 6px 8px; }
.mc-drawer__note { padding: 10px 12px; font-size: 12px; color: var(--dsw-alias-label-tertiary); }
.mc-drawer__note[data-tone='error'] { color: var(--dsw-alias-state-error-primary); overflow-wrap: anywhere; }
.mc-drawer .mc-empty { padding: 24px 16px; }
.mc-drawer .mc-urlform { padding: 0 8px 8px; }
.mc-file__code { flex: 1; min-height: 0; margin: 0 8px 8px; border-radius: var(--mc-r-md); background: var(--mc-surface); box-shadow: inset 0 0 0 .5px var(--mc-line-soft); }
.mc-file__code pre { margin: 0; padding: 8px 0; font-family: var(--dsw-font-mono, ui-monospace, monospace); font-size: 12px; line-height: 1.55; tab-size: 2; }
.mc-file__line { display: grid; grid-template-columns: 44px 1fr; padding-right: 12px; white-space: pre; }
.mc-file__ln { text-align: right; padding-right: 12px; color: var(--dsw-alias-label-dimmed, var(--dsw-alias-label-tertiary)); user-select: none; }
.mc-file__image { flex: 1; min-height: 0; display: grid; place-items: center; padding: 12px; overflow: auto; background-image: linear-gradient(45deg, var(--mc-surface-2) 25%, transparent 25%, transparent 75%, var(--mc-surface-2) 75%), linear-gradient(45deg, var(--mc-surface-2) 25%, transparent 25%, transparent 75%, var(--mc-surface-2) 75%); background-size: 16px 16px; background-position: 0 0, 8px 8px; }
.mc-file__image img { max-width: 100%; max-height: 100%; object-fit: contain; }
.mc-utab {
  display: inline-flex; align-items: center; gap: 4px; height: 24px; padding: 0 4px 0 9px; border: 0; border-radius: 12px;
  background: transparent; color: var(--dsw-alias-label-tertiary); font-size: 11.5px; cursor: pointer; white-space: nowrap; flex: none;
  font-family: var(--dsw-font-mono, ui-monospace, monospace);
}
.mc-utab:hover { background: var(--mc-hover); color: var(--dsw-alias-label-secondary); }
.mc-utab[aria-selected='true'] { background: var(--mc-surface-2); color: var(--dsw-alias-label-primary); box-shadow: inset 0 0 0 .5px var(--mc-line); }
.mc-utab__x { width: 16px; height: 16px; display: grid; place-items: center; border-radius: 8px; opacity: 0; }
.mc-utab:hover .mc-utab__x, .mc-utab[aria-selected='true'] .mc-utab__x { opacity: .7; }
.mc-utab__x:hover { opacity: 1; background: var(--mc-hover); }
.mc-urlform { display: flex; gap: 6px; }
.mc-urlform input {
  flex: 1; min-width: 0; height: 28px; padding: 0 10px; border: 0; border-radius: var(--mc-r-md); outline: none;
  background: var(--mc-surface-2); color: var(--dsw-alias-label-primary); font: inherit; font-size: 12px;
  font-family: var(--dsw-font-mono, ui-monospace, monospace); box-shadow: inset 0 0 0 .5px var(--mc-line);
}
.mc-urlform input[aria-invalid='true'] { box-shadow: inset 0 0 0 1px var(--dsw-alias-state-error-primary); }

/* projects quiet for 5+ days, folded into one group */
.mc-dormant { margin-top: 12px; border-radius: var(--mc-r-lg); box-shadow: inset 0 0 0 .5px var(--mc-line-soft); }
.mc-dormant__bar {
  display: flex; align-items: center; gap: 10px; width: 100%; min-height: 44px; padding: 8px 14px; border: 0; border-radius: var(--mc-r-lg);
  background: transparent; color: var(--dsw-alias-label-secondary); text-align: left; cursor: pointer; transition: background .12s;
}
.mc-dormant__bar:hover { background: var(--mc-hover); }
.mc-dormant__bar svg { flex: none; color: var(--dsw-alias-label-tertiary); transition: transform .15s; }
.mc-dormant__bar[aria-expanded='false'] svg { transform: rotate(-90deg); }
.mc-dormant__title { flex: none; font-weight: 500; }
.mc-dormant__names { flex: 1; color: var(--dsw-alias-label-tertiary); font-size: 12px; }
.mc-dormant__hint { flex: none; margin-left: auto; font-size: 12px; color: var(--dsw-alias-label-tertiary); }
.mc-dormant__body { padding: 0 8px 8px; animation: mc-drop .2s var(--mc-ease); }
.mc-dormant__body .mc-matrix { opacity: .85; }
.mc-rail__group {
  display: flex; align-items: center; gap: 6px; width: 100%; margin-top: 8px; padding: 6px 10px; border: 0; border-radius: var(--mc-r-md);
  background: transparent; color: var(--dsw-alias-label-tertiary); font-size: 12px; text-align: left; cursor: pointer;
}
.mc-rail__group:hover { background: var(--mc-hover); color: var(--dsw-alias-label-secondary); }
.mc-rail__group svg { transition: transform .15s; }
.mc-rail__group[aria-expanded='false'] svg { transform: rotate(-90deg); }

/* embedded conversation page */
.mc-win__conv { position: relative; }
.mc-win__frame { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; display: block; background: var(--dsw-alias-bg-base); opacity: 0; transition: opacity .2s; }
.mc-win__frame[data-loaded] { opacity: 1; }
.mc-win__loading { position: absolute; inset: 0; }

/* status filters live on the column labels */
.mc-colfilter {
  display: inline-flex; align-items: center; gap: 7px; width: 100%; height: 28px; margin: 0 -6px; padding: 0 6px; border: 0; border-radius: var(--mc-r-md);
  background: transparent; color: inherit; font: inherit; cursor: pointer; transition: background .12s, color .12s;
}
.mc-colfilter:hover { background: var(--mc-hover); color: var(--dsw-alias-label-primary); }
.mc-colfilter .mc-count { margin-left: auto; color: var(--dsw-alias-label-tertiary); font-weight: 400; }
.mc-colfilter svg { flex: none; color: var(--dsw-alias-label-tertiary); }
.mc-colfilter[aria-pressed='true'] { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-interactive-bg-active, var(--mc-hover)); box-shadow: inset 0 0 0 .5px var(--mc-line); }
.mc-colfilter[data-status='needs'][aria-pressed='true'] { background: color-mix(in srgb, var(--mc-needs) 14%, transparent); }
.mc-colfilter[data-status='running'][aria-pressed='true'] { background: color-mix(in srgb, var(--mc-running) 12%, transparent); }
.mc-colfilter[data-status='unread'][aria-pressed='true'] { background: color-mix(in srgb, var(--mc-unread) 12%, transparent); }
.mc-matrix__head:has(.mc-colfilter) { padding: 0 12px; }
.mc-filterbar { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px; }
.mc-filterbar .mc-colfilter { width: auto; margin: 0; padding: 0 10px; height: 30px; border-radius: 15px; box-shadow: inset 0 0 0 .5px var(--mc-line-soft); }
button.mc-stat { border: 0; font: inherit; color: inherit; text-align: left; cursor: pointer; transition: background .12s, box-shadow .12s; }
button.mc-stat:hover { background: var(--mc-surface-2); }
button.mc-stat[aria-pressed='true'] { box-shadow: inset 0 0 0 1.5px var(--dsw-alias-label-primary); }

/* cockpit stays mounted (and warm) while the board is shown */
.mc-stage { position: relative; }
.mc-cockpit-layer { position: absolute; inset: 0; display: flex; flex-direction: column; visibility: hidden; pointer-events: none; }
.mc-cockpit-layer[data-active] { visibility: visible; pointer-events: auto; }

/* skeleton shown until the embedded page reports its conversation is painted */
.mc-skel { position: absolute; inset: 0; z-index: 1; display: flex; flex-direction: column; gap: 14px; padding: 14px 18px; background: var(--dsw-alias-bg-base); }
.mc-skel__head { display: flex; align-items: center; gap: 10px; padding-bottom: 12px; border-bottom: .5px solid var(--mc-line-soft); }
.mc-skel__body { flex: 1; display: flex; flex-direction: column; gap: 10px; max-width: 760px; width: 100%; margin: 6px auto 0; }
.mc-skel__bubble { align-self: flex-end; height: 30px; border-radius: 14px; margin: 8px 0 4px; }
.mc-skel__composer { height: 92px; border-radius: 18px; max-width: 760px; width: 100%; margin: 0 auto; }
.mc-win__frame { transition: opacity .25s var(--mc-ease); }

/* breathing status light: window border and cockpit project list; idle has none */
@keyframes mc-breathe { 0%, 100% { opacity: .35; } 50% { opacity: 1; } }
.mc-win::after {
  content: ''; position: absolute; inset: -1px; border-radius: inherit; pointer-events: none; z-index: 5; opacity: 0;
  box-shadow: 0 0 0 1.5px var(--mc-glow, transparent), 0 0 18px 1px color-mix(in srgb, var(--mc-glow, transparent) 40%, transparent);
}
.mc-win[data-status='needs'] { --mc-glow: var(--mc-needs); }
.mc-win[data-status='running'] { --mc-glow: var(--mc-running); }
.mc-win[data-status='unread'] { --mc-glow: var(--mc-unread); }
.mc-win:is([data-status='needs'], [data-status='running'], [data-status='unread'])::after { animation: mc-breathe 2.6s ease-in-out infinite; }
.mc-win[data-status='needs']::after { animation-duration: 1.6s; }
.mc-win[data-max]::after { inset: 0; }

.mc-rail__item[data-glow='needs'] { --mc-glow: var(--mc-needs); }
.mc-rail__item[data-glow='running'] { --mc-glow: var(--mc-running); }
.mc-rail__item[data-glow='unread'] { --mc-glow: var(--mc-unread); }
.mc-rail__item[data-open]::before {
  content: ''; position: absolute; left: 2px; top: 50%; width: 3px; height: 18px; margin-top: -9px; border-radius: 2px;
  background: var(--mc-glow, var(--dsw-alias-border-l3, var(--mc-line)));
}
.mc-rail__item[data-open]:is([data-glow='needs'], [data-glow='running'], [data-glow='unread'])::before {
  box-shadow: 0 0 8px 1px var(--mc-glow); animation: mc-breathe 2.6s ease-in-out infinite;
}
.mc-rail__item[data-glow='needs']::before { animation-duration: 1.6s; }
.mc-rail__item[data-open] .mc-rail__changed { display: none; }
.mc-rail__mini-item[data-glow='needs'] { --mc-glow: var(--mc-needs); }
.mc-rail__mini-item[data-glow='running'] { --mc-glow: var(--mc-running); }
.mc-rail__mini-item[data-glow='unread'] { --mc-glow: var(--mc-unread); }
.mc-rail__mini-item:is([data-glow='needs'], [data-glow='running'], [data-glow='unread'])::after {
  content: ''; position: absolute; inset: -2px; border-radius: inherit; pointer-events: none;
  box-shadow: 0 0 0 1.5px var(--mc-glow), 0 0 10px var(--mc-glow); animation: mc-breathe 2.6s ease-in-out infinite;
}
.mc-activefilter {
  display: inline-flex; align-items: center; gap: 6px; height: 28px; padding: 0 8px 0 10px; border: 0; border-radius: 14px; cursor: pointer;
  background: var(--dsw-alias-interactive-bg-active, var(--mc-hover)); color: var(--dsw-alias-label-primary); font: inherit; font-size: 12.5px;
  box-shadow: inset 0 0 0 .5px var(--mc-line); animation: mc-drop .2s var(--mc-ease);
}
.mc-activefilter svg { color: var(--dsw-alias-label-tertiary); }
.mc-activefilter:hover svg { color: var(--dsw-alias-label-primary); }
`;var Pe=B(require("react"),1);var wt=B(require("react"),1),bn="api/mission-control.activity",wn=4e3,xn=Object.freeze({runs:[],runningIds:new Set,descendants:new Map}),Ae=xn,_e=new Set,bt,Be;function vn(e){let t=new Set,n=new Map;for(let r of e){t.add(r.id);for(let a of r.chain??[])n.set(a,(n.get(a)??0)+1)}return{runs:e,runningIds:t,descendants:n}}async function Ee(){if(!(Be||document.visibilityState!=="visible")){Be=!0;try{let e=await fetch(bn,{credentials:"same-origin",cache:"no-store"});if(!e.ok)return;let t=await e.json();if(!t?.ok||!Array.isArray(t.runs))return;let n=JSON.stringify(t.runs.map(r=>[r.id,r.chain]));if(n===Ae.key)return;Ae={...vn(t.runs),key:n},_e.forEach(r=>r())}catch{}finally{Be=!1}}}function yn(e){return _e.add(e),_e.size===1&&(Ee(),bt=window.setInterval(Ee,wn),document.addEventListener("visibilitychange",Ee)),()=>{_e.delete(e),_e.size===0&&(window.clearInterval(bt),document.removeEventListener("visibilitychange",Ee))}}function je(){return wt.default.useSyncExternalStore(yn,()=>Ae,()=>Ae)}var R=["needs","running","unread","idle"],xt={needs:0,running:1,unread:2,idle:3},fe="__ungrouped__",_n=7200*60*1e3;function yt(e,t){return t?.pendingInteraction?"needs":t?.running??e?.running?"running":t?.completionUnread?"unread":"idle"}function kn(e){return e?.origin==="subagent"||e?.parentId!==void 0&&e?.parentId!==null}function Nn(e,t,n,r){let a=e?.projectionValues?.subagentCatalog;if(!Array.isArray(a))return{children:[],running:0};let o=0;return{children:a.map(s=>{let c=t[s.id],l=n?.get?.(s.id),b=yt(c,l);return b!=="needs"&&(r?.runningIds.has(s.id)||(r?.descendants.get(s.id)??0)>0)&&(b="running"),b==="running"&&(o+=1),{id:s.id,label:s.label||c?.projectionValues?.subagent?.label||c?.displayTitle||s.id.slice(0,8),mode:s.mode,createdAt:s.createdAt,status:b}}),running:o}}function Sn(e,t,n,r,a){let o=n?.get?.(e),i=yt(t,o),{children:s,running:c}=Nn(t,r,n,a.activity),l=a.activity?.descendants.get(e)??0;i!=="needs"&&l>0&&(i="running");let b=t.projectionValues?.goal;return{id:e,title:t.displayTitle||t.title||e.slice(0,8),status:i,pending:o?.pendingInteraction?.kind,updatedAt:t.updatedAt||0,cwd:t.cwd,archived:a.archived.has(e),pinned:a.pinned.has(e),changed:a.since>0&&(t.updatedAt||0)>a.since,goal:b?.goal?.objective??b?.goal?.text??void 0,children:s,childRunning:Math.max(c,l),background:l}}function Mn(e,t){return xt[e.status]-xt[t.status]||(t.pinned?1:0)-(e.pinned?1:0)||t.updatedAt-e.updatedAt}function vt(){return{needs:0,running:0,unread:0,idle:0}}function zn(e){if(!e)return"";let t=String(e).split(/[\\/]+/).filter(Boolean);return t[t.length-1]||e}function Cn(e,t,n,r,a,o){let i=t?.byId??{},s={archived:new Set(e?.archivedSessionIds??[]),pinned:new Set(e?.pinnedSessionIds??[]),since:r??0,activity:o},c=new Set,l=[],b=(k,C,A,_)=>{let D=[],W=[],v=vt(),O=0,$=0;for(let x of _){let E=i[x];if(c.add(x),E===void 0||kn(E)||E.blank)continue;let K=Sn(x,E,n,i,s);if(K.archived){W.push(K);continue}D.push(K),v[K.status]+=1,K.changed&&($+=1),K.updatedAt>O&&(O=K.updatedAt)}return D.sort(Mn),W.sort((x,E)=>E.updatedAt-x.updatedAt),{id:k,title:C,path:A,agents:D,archived:W,counts:v,lastActivity:O,changed:$}};for(let k of e?.items??[])l.push(b(k.workspaceId,k.title||zn(k.path),k.path,k.sessionIds??[]));let m=(t?.ids??[]).filter(k=>!c.has(k));if(m.length>0){let k=b(fe,a,"",m);k.agents.length+k.archived.length>0&&l.push(k)}let h=Date.now();for(let k of l){let C=k.counts.needs+k.counts.running+k.counts.unread>0;k.dormant=!C&&h-k.lastActivity>_n}let f=vt(),y=0;for(let k of l){for(let C of R)f[C]+=k.counts[C];y+=k.changed}let w=new Map;for(let k of l)for(let C of k.agents)w.set(C.id,{agent:C,project:k});return{projects:l,totals:f,changed:y,byAgentId:w,ready:e?.phase==="ready"||(e?.items?.length??0)>0}}var Ge=e=>e;function _t(e,t){let n=e.useWorkspaces(Ge),r=e.useSessions(Ge),a=e.useSessionStatus(Ge),o=G(Z,s=>s.recap?.since??0),i=je();return Pe.default.useMemo(()=>Cn(n,r,a,o,t,i),[n,r,a,o,t,i])}function ke(e,t,n){if(!n)return!0;let r=n.toLowerCase();return e.title.toLowerCase().includes(r)||(e.path||"").toLowerCase().includes(r)?!0:t===void 0?e.agents.some(a=>a.title.toLowerCase().includes(r)):t.title.toLowerCase().includes(r)||(t.goal||"").toLowerCase().includes(r)}function Le(e,t){return t==="all"?!0:t==="changed"?e.changed:e.status===t}function kt(e=3e4){let[t,n]=Pe.default.useState(()=>Date.now());return Pe.default.useEffect(()=>{let r=window.setInterval(()=>n(Date.now()),e);return()=>window.clearInterval(r)},[e]),t}function Q(e,t,n=Date.now()){if(!t)return"";let r=Math.max(0,n-t),a=Math.floor(r/6e4);if(a<1)return e("time.justNow");if(a<60)return e("time.minutes",{n:a});let o=Math.floor(a/60);if(o<24)return e("time.hours",{n:o});let i=Math.floor(o/24);return i<14?e("time.days",{n:i}):e("time.weeks",{n:Math.floor(i/7)})}function Nt(e,t){let n=Math.max(1,Math.round(t/6e4));if(n<60)return e("dur.minutes",{n});let r=Math.round(n/60);return r<48?e("dur.hours",{n:r}):e("dur.days",{n:Math.round(r/24)})}function Te(e,t){return e(t==="approval"?"pending.approval":t==="question"?"pending.question":"pending.generic")}var ge=340,be=260,F=12,ee={width:1100,height:680};function De(e,t=ee){let n=Math.max(ge,Math.min(e.w,t.width)),r=Math.max(be,Math.min(e.h,t.height)),a=Math.max(0,Math.min(e.x,t.width-Math.min(n,t.width))),o=Math.max(0,Math.min(e.y,t.height-Math.min(r,t.height)));return{x:a,y:o,w:n,h:r}}function En(e){let t=Object.keys(e.windows).length,n=Math.min(560,Math.max(ge,Math.round(ee.width*.46))),r=Math.min(640,Math.max(be,ee.height-40)),a=28,o=(F+t*a)%Math.max(1,ee.width-n),i=(F+t*a)%Math.max(1,ee.height-r);return{x:o,y:i,w:n,h:r}}function ae(e,t,n,r={}){V.set(a=>{let o=a.z+1,i=a.windows[e],s=i?{...i,z:o,sessionId:t??i.sessionId,sessionLabel:t?n:i.sessionLabel}:{...En(a),z:o,max:!1,sessionId:t,sessionLabel:n};return r.drawerOpen&&(s.drawer={tab:"web",ratio:.45,...s.drawer??{},open:!0}),{...a,z:o,windows:{...a.windows,[e]:s}}})}function we(e){V.set(t=>{let n=t.windows[e];if(!n)return t;let r=Math.max(0,...Object.values(t.windows).map(o=>o.z));if(n.z===r)return t;let a=t.z+1;return{...t,z:a,windows:{...t.windows,[e]:{...n,z:a}}}})}function te(e,t){V.set(n=>{let r=n.windows[e];return r?{...n,windows:{...n.windows,[e]:{...r,...t}}}:n})}function St(e){let t=V.get().windows[e];return V.set(n=>{let{[e]:r,...a}=n.windows;return{...n,windows:a}}),t}function Ve(e,t){V.set(n=>({...n,z:n.z+1,windows:{...n.windows,[e]:{...t,z:n.z+1}}}))}function Ye(e){let t=e.filter(l=>V.get().windows[l]),n=t.length;if(n===0)return;let{width:r,height:a}=ee,o=Math.max(1,Math.round(Math.sqrt(n*r/Math.max(1,a)/1.2)));for(o=Math.min(o,n);o>1&&(r-F*(o+1))/o<ge;)o-=1;let i=Math.ceil(n/o),s=Math.floor((r-F*(o+1))/o),c=Math.max(be,Math.floor((a-F*(i+1))/i));V.set(l=>{let b={...l.windows};return t.forEach((m,h)=>{let f=h%o,y=Math.floor(h/o);b[m]={...b[m],max:!1,x:F+f*(s+F),y:F+y*(c+F),w:s,h:c}}),{...l,windows:b}})}function Mt(e,t){let n=new Map;for(let r of e){let a=t[r.id];if(!a)continue;let i=(r.agents.find(s=>s.id===a.sessionId)??r.agents[0])?.status;if(!i){for(let s of["needs","running","unread"])if(r.counts[s]>0){i=s;break}}n.set(r.id,i??"idle")}return n}var N=B(require("react"),1);var I=B(require("react"),1);var ie=B(require("react"),1),An={board:"M3 4.5h4v11H3zM8.5 4.5h4v7h-4zM14 4.5h3v4.5h-3z",cockpit:"M3 4h9v7H3zM8 9h9v7H8z",search:"M9 15a6 6 0 1 1 0-12 6 6 0 0 1 0 12zM13.5 13.5 17 17",preview:"M3 4.5h14v11H3zM3 7.5h14M5.5 6h.01M7.5 6h.01",sidebar:"M3 4h14v12H3zM7.5 4v12",close:"M5.5 5.5l9 9M14.5 5.5l-9 9",plus:"M10 4.5v11M4.5 10h11",chevronRight:"M8 5l5 5-5 5",chevronDown:"M5 8l5 5 5-5",chevronLeft:"M12 5l-5 5 5 5",external:"M11 4h5v5M16 4l-7 7M14 11.5V16H4V6h4.5",reload:"M15.5 10a5.5 5.5 0 1 1-1.7-4M15.5 4v3.5H12",maximize:"M4 8V4h4M16 8V4h-4M4 12v4h4M16 12v4h-4",restore:"M8 4v4H4M12 4v4h4M8 16v-4H4M12 16v-4h4",arrowUpRight:"M6 14L14 6M7 6h7v7",tile:"M3.5 3.5h5.5v5.5H3.5zM11 3.5h5.5v5.5H11zM3.5 11h5.5v5.5H3.5zM11 11h5.5v5.5H11z",check:"M4.5 10.5l3.5 3.5 7.5-8",archive:"M3.5 4.5h13v3h-13zM4.5 7.5v8h11v-8M8 10.5h4",folder:"M3 5.5h5l1.5 1.5H17v8.5H3z",spark:"M10 3v4M10 13v4M3 10h4M13 10h4",trash:"M4.5 6h11M8 6V4.5h4V6M6 6l.7 9.5h6.6L14 6",dots:"M5 10h.01M10 10h.01M15 10h.01",sessions:"M4 5h12M4 10h12M4 15h7",branch:"M6 4v8.5M6 12.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM14 7.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM14 7.5c0 3-3 3.5-8 5",grip:"M7.5 5h.01M12.5 5h.01M7.5 10h.01M12.5 10h.01M7.5 15h.01M12.5 15h.01"};function S({name:e,size:t=16,className:n,strokeWidth:r=1.5}){let a=An[e];return ie.default.createElement("svg",{className:n,width:t,height:t,viewBox:"0 0 20 20",fill:"none",stroke:"currentColor",strokeWidth:r,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false"},ie.default.createElement("path",{d:a}))}function zt({size:e=16,active:t}){return ie.default.createElement("svg",{width:e,height:e,viewBox:"0 0 20 20",fill:"none","aria-hidden":"true",focusable:"false"},ie.default.createElement("rect",{x:"3",y:"3.5",width:"6",height:"5.5",rx:"1.6",stroke:"currentColor",strokeWidth:"1.5"}),ie.default.createElement("rect",{x:"11",y:"3.5",width:"6",height:"5.5",rx:"1.6",stroke:"currentColor",strokeWidth:"1.5"}),ie.default.createElement("rect",{x:"3",y:"11",width:"6",height:"5.5",rx:"1.6",stroke:"currentColor",strokeWidth:"1.5"}),ie.default.createElement("rect",{x:"11",y:"11",width:"6",height:"5.5",rx:"1.6",fill:t?"currentColor":"none",stroke:"currentColor",strokeWidth:"1.5"}))}function Ct(e){let[t,n]=I.default.useState(0);return I.default.useLayoutEffect(()=>{let r=e.current;if(!r)return;n(r.getBoundingClientRect().width);let a=new ResizeObserver(o=>{for(let i of o)n(i.contentRect.width)});return a.observe(r),()=>a.disconnect()},[e]),t}function H({status:e}){return I.default.createElement("span",{className:"mc-dot","data-status":e})}function jn(e,t,n){return t.status==="needs"?Te(e,t.pending):t.status==="running"?t.childRunning>0?e("meta.subagentsRunning",{running:t.childRunning,count:Math.max(t.children.length,t.childRunning)}):e("meta.running"):t.status==="unread"?e("meta.replied",{time:Q(e,t.updatedAt,n)}):Q(e,t.updatedAt,n)}function Ke({agent:e,now:t,onOpen:n,onFull:r,compact:a}){let o=T(),i=jn(o,e,t);return I.default.createElement("div",{className:"mc-chip",role:"button",tabIndex:0,"data-status":e.status,"data-compact":a?"":void 0,title:`${e.title}
${i}${e.changed?`
${o("meta.changed")}`:""}`,onClick:()=>n(e),onKeyDown:s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),n(e))}},I.default.createElement(H,{status:e.status}),I.default.createElement("span",{className:"mc-chip__body"},I.default.createElement("span",{className:"mc-chip__title mc-ellipsis"},e.title),I.default.createElement("span",{className:"mc-chip__meta mc-ellipsis"},i)),r?I.default.createElement("button",{type:"button",className:"mc-icon-btn mc-icon-btn--sm mc-chip__pop","aria-label":o("chip.open"),title:o("chip.open"),onClick:s=>{s.stopPropagation(),r(e)}},I.default.createElement(S,{name:"arrowUpRight",size:14})):I.default.createElement("span",null),e.changed?I.default.createElement("span",{className:"mc-changed","aria-label":o("meta.changed")}):null)}function ne({icon:e="board",title:t,body:n,children:r}){return I.default.createElement("div",{className:"mc-empty"},I.default.createElement("div",{className:"mc-empty__box"},I.default.createElement("div",{className:"mc-empty__art"},I.default.createElement(S,{name:e,size:26,strokeWidth:1.3})),t?I.default.createElement("div",{className:"mc-empty__title"},t):null,n?I.default.createElement("div",{className:"mc-empty__body"},n):null,r))}function Et({counts:e}){return e.needs+e.running+e.unread+e.idle===0?null:I.default.createElement("div",{className:"mc-heat","aria-hidden":"true"},["needs","running","unread","idle"].map(n=>e[n]>0?I.default.createElement("span",{key:n,"data-status":n,style:{flex:e[n]}}):null))}function qe({value:e,onChange:t,children:n,label:r,className:a}){return I.default.createElement("span",{className:`mc-select-wrap ${a??""}`},I.default.createElement("select",{className:"mc-select","aria-label":r,value:e,onChange:o=>t(o.target.value)},n),I.default.createElement(S,{name:"chevronDown",size:12}))}var Pn=2,At=4,Ln=760;function Tn(e,t,n){return N.default.useMemo(()=>{let r=[];for(let a of e.projects){let o=t?ke(a,void 0,t):!0,i=t?a.title.toLowerCase().includes(t.toLowerCase())||(a.path||"").toLowerCase().includes(t.toLowerCase()):!0,s=a.agents.filter(l=>Le(l,n)&&(!t||i||ke(a,l,t)));if(!o||n!=="all"&&s.length===0)continue;let c={needs:[],running:[],unread:[],idle:[]};for(let l of s)c[l.status].push(l);r.push({project:a,groups:c,agents:s})}return r},[e,t,n])}function Dn({status:e,agents:t,now:n,actions:r,project:a}){let o=T(),[i,s]=N.default.useState(!1),c=e==="idle"?Pn:At,l=i?t:t.slice(0,c),b=t.length-l.length;return N.default.createElement("div",{className:"mc-cell","data-status":e,"data-filled":t.length>0?"":void 0},t.length===0?N.default.createElement("span",{className:"mc-cell__empty"},o("cell.empty")):null,l.map(m=>N.default.createElement(Ke,{key:m.id,agent:m,now:n,compact:e==="idle",onOpen:h=>r.open(h,a),onFull:r.openFull})),b>0?N.default.createElement("button",{type:"button",className:"mc-more",onClick:()=>e==="idle"?r.selectProject(a.id):s(!0)},o("cell.more",{count:b})):null)}function jt({project:e,now:t,onSelect:n}){let r=T();return N.default.createElement("button",{type:"button",className:"mc-proj",onClick:()=>n(e.id),title:e.path||e.title},N.default.createElement("span",{className:"mc-proj__name"},N.default.createElement("span",{className:"mc-ellipsis"},e.title),N.default.createElement(S,{name:"chevronRight",size:13})),e.path?N.default.createElement("span",{className:"mc-proj__path mc-ellipsis"},Xe(e.path)):null,N.default.createElement("span",{className:"mc-proj__meta mc-ellipsis"},e.lastActivity?Q(r,e.lastActivity,t):""),N.default.createElement(Et,{counts:e.counts}))}function Xe(e){if(!e)return"";let t=e.match(/^\/(Users|home)\/[^/]+/);return t?`~${e.slice(t[0].length)}`:e}function On({rows:e,totals:t,now:n,actions:r,head:a=!0,filter:o,setFilter:i}){let s=T();return N.default.createElement("div",{className:"mc-matrix",role:"table"},a?N.default.createElement("div",{className:"mc-matrix__head",role:"columnheader"},s("col.project")):null,a&&R.map(c=>N.default.createElement("div",{key:c,className:"mc-matrix__head",role:"columnheader","data-status":c,"data-hot":c==="needs"&&t.needs>0?"":void 0},N.default.createElement(Pt,{status:c,count:t[c],filter:o,setFilter:i}))),e.map(({project:c,groups:l})=>N.default.createElement("div",{key:c.id,className:"mc-row",role:"row"},N.default.createElement(jt,{project:c,now:n,onSelect:r.selectProject}),R.map(b=>N.default.createElement(Dn,{key:b,status:b,agents:l[b],now:n,actions:r,project:c})))))}function Pt({status:e,count:t,filter:n,setFilter:r}){let a=T(),o=n===e;return N.default.createElement("button",{type:"button",className:"mc-colfilter","data-status":e,"aria-pressed":o,title:o?a("filter.clear"):a("filter.only",{name:a(`col.${e}`)}),onClick:()=>r?.(o?"all":e)},N.default.createElement(H,{status:e}),N.default.createElement("span",null,a(`col.${e}`)),N.default.createElement("span",{className:"mc-count"},t),o?N.default.createElement(S,{name:"close",size:11}):null)}function In({rows:e,now:t,actions:n}){let r=T();return N.default.createElement("div",{className:"mc-cards"},e.map(({project:a,groups:o})=>N.default.createElement("div",{key:a.id,className:"mc-pcard"},N.default.createElement(jt,{project:a,now:t,onSelect:n.selectProject}),R.map(i=>{let s=o[i];if(s.length===0)return null;let c=i==="idle"?[]:s.slice(0,At);return N.default.createElement("div",{key:i,className:"mc-pcard__group"},N.default.createElement("div",{className:"mc-pcard__label"},N.default.createElement(H,{status:i}),r(`col.${i}`),N.default.createElement("span",{className:"mc-count"},s.length)),c.map(l=>N.default.createElement(Ke,{key:l.id,agent:l,now:t,onOpen:b=>n.open(b,a),onFull:n.openFull})),s.length>c.length&&i!=="idle"?N.default.createElement("button",{type:"button",className:"mc-more",onClick:()=>n.selectProject(a.id)},r("cell.more",{count:s.length-c.length})):null)}))))}function Lt({model:e,query:t,filter:n,now:r,actions:a,setFilter:o}){let i=T(),s=N.default.useRef(null),c=Ct(s),l=Tn(e,t,n),b=e.totals,m=!t&&n==="all",h=m?l.filter(_=>!_.project.dormant):l,f=m?l.filter(_=>_.project.dormant):[],y=G(U,_=>_.dormantOpen),w=c>0&&c<Ln,k=(_,D)=>w?N.default.createElement(In,{rows:_,now:r,actions:a}):N.default.createElement(On,{rows:_,totals:b,now:r,actions:a,head:D,filter:n,setFilter:o}),C=(w||l.length===0||h.length===0)&&e.projects.length>0?N.default.createElement("div",{className:"mc-filterbar",role:"group"},R.map(_=>N.default.createElement(Pt,{key:_,status:_,count:e.totals[_],filter:n,setFilter:o}))):null,A;return e.projects.length===0?A=N.default.createElement(ne,{icon:"folder",title:i("empty.noProjects.title"),body:i("empty.noProjects.body")}):l.length===0?A=N.default.createElement(ne,{icon:"search",title:t?i("empty.noMatch",{query:t}):i("empty.filter")}):A=N.default.createElement(N.default.Fragment,null,h.length>0?k(h,!0):null,f.length>0?N.default.createElement("section",{className:"mc-dormant","data-open":y?"":void 0},N.default.createElement("button",{type:"button",className:"mc-dormant__bar","aria-expanded":y,onClick:()=>U.patch({dormantOpen:!y})},N.default.createElement(S,{name:"chevronDown",size:14}),N.default.createElement("span",{className:"mc-dormant__title"},i("dormant.title",{count:f.length})),y?null:N.default.createElement("span",{className:"mc-dormant__names mc-ellipsis"},f.map(_=>_.project.title).join(" · ")),N.default.createElement("span",{className:"mc-dormant__hint"},i(y?"dormant.collapse":"dormant.expand"))),y?N.default.createElement("div",{className:"mc-dormant__body"},k(f,h.length===0)):null):null),N.default.createElement("div",{ref:s,className:"mc-board mc-scroll"},C,A)}var d=B(require("react"),1);var Tt="mc-embed",Je="dsh-mission-control:embed-ready";function Ze(e){return`#${Tt}=${encodeURIComponent(e??"")}`}function Dt(e){return`${window.location.pathname}${window.location.search}${Ze(e)}`}function Qe(){let e=window.location.hash.match(new RegExp(`${Tt}=([^&]*)`));return e?decodeURIComponent(e[1]):void 0}function Ot(){try{return window.self!==window.top&&Qe()!==void 0&&window.top.location.origin===window.location.origin}catch{return!1}}function Oe(e,t){try{return e.get?.(t)??e[t]}catch{return}}function It(e){let t,n=!1,r=new Set,a=(c,l=0)=>{if(n||!c)return;let b=Oe(e,"sessions"),m=Oe(e,"uiWorkspace"),h=b?.list?.getSnapshot?.()?.phase==="ready";if((!m||!h)&&l<60){let f=window.setTimeout(()=>{r.delete(f),a(c,l+1)},150);r.add(f);return}t=c;try{let f=b?.subagentAddress?.(c)??c;m?.openSession(f),Oe(e,"layout")?.selectPanel(null)}catch(f){console.error("[mission-control] embedded open failed",f)}o(c)},o=c=>{let l=Date.now(),b=()=>{if(n||t!==c)return;if(document.querySelector(`[data-conversation-session="${CSS.escape(c)}"]`)||Date.now()-l>12e3){window.requestAnimationFrame(()=>window.parent.postMessage({type:Je,sessionId:c},window.location.origin));return}let h=window.setTimeout(()=>{r.delete(h),b()},80);r.add(h)};b()},i=Oe(e,"layout");if(window.innerWidth>=1024)try{i?.toggleSidebar()}catch{}document.documentElement.setAttribute("data-mission-control-embed",""),a(Qe());let s=()=>{let c=Qe();c&&c!==t&&a(c)};return window.addEventListener("hashchange",s),()=>{n=!0,r.forEach(c=>window.clearTimeout(c)),window.removeEventListener("hashchange",s),document.documentElement.removeAttribute("data-mission-control-embed")}}var L=B(require("react"),1);var Wn="api/mission-control.git";async function Wt(e,t){let n;try{n=await fetch(Wn,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(e),credentials:"same-origin",signal:t})}catch(r){if(t?.aborted)throw r;return{ok:!1,error:"network"}}if(n.status===404)return{ok:!1,error:"unavailable"};try{return await n.json()}catch{return{ok:!1,error:`http-${n.status}`}}}function $t(e,t){return Wt({op:"status",cwd:e},t)}function Ut(e,t,n,r){return Wt({op:"switch",cwd:e,branch:t,create:!!n},r)}var $n=2e4;function Ft({cwd:e,busy:t}){let n=T(),[r,a]=L.default.useState(null),[o,i]=L.default.useState(!1),[s,c]=L.default.useState(""),[l,b]=L.default.useState(null),[m,h]=L.default.useState(null),[f,y]=L.default.useState(0),w=L.default.useRef(null),k=L.default.useRef(null),C=L.default.useCallback(async x=>{if(e)try{let E=await $t(e,x);x?.aborted||a(E)}catch{}},[e]);if(L.default.useEffect(()=>{a(null);let x=new AbortController;C(x.signal);let E=window.setInterval(()=>{document.visibilityState==="visible"&&C(x.signal)},$n);return()=>{x.abort(),window.clearInterval(E)}},[C]),L.default.useEffect(()=>{if(!o)return;C(),c(""),h(null),y(0),window.requestAnimationFrame(()=>k.current?.focus());let x=E=>{w.current?.contains(E.target)||i(!1)};return document.addEventListener("pointerdown",x,!0),()=>document.removeEventListener("pointerdown",x,!0)},[o,C]),!e||r===null||!r.ok||!r.repo)return null;let A=r.branch??(r.head?`@${r.head}`:"?"),_=s.trim(),D=(r.branches??[]).filter(x=>!_||x.name.toLowerCase().includes(_.toLowerCase())),W=(r.branches??[]).some(x=>x.name===_),v=D.map(x=>({kind:"switch",name:x.name,committedAt:x.committedAt}));_&&!W&&v.push({kind:"create",name:_});let O=async x=>{if(!x||l)return;if(x.kind==="switch"&&x.name===r.branch){i(!1);return}b(x.name),h(null);let E=await Ut(e,x.name,x.kind==="create");b(null),E.repo&&a({...E,ok:!0}),E.ok?i(!1):h(E.message||n(`git.error.${E.error}`)||E.error)},$=x=>{x.key==="Escape"?(x.preventDefault(),i(!1)):x.key==="ArrowDown"?(x.preventDefault(),y(E=>Math.min(v.length-1,E+1))):x.key==="ArrowUp"?(x.preventDefault(),y(E=>Math.max(0,E-1))):x.key==="Enter"&&(x.preventDefault(),O(v[f]))};return L.default.createElement("span",{className:"mc-branch",ref:w},L.default.createElement("button",{type:"button",className:"mc-branch__btn","aria-haspopup":"listbox","aria-expanded":o,title:`${n("git.branch")}: ${A}${r.dirty?` · ${n("git.dirty",{count:r.dirty})}`:""}`,onClick:()=>i(x=>!x)},L.default.createElement(S,{name:"branch",size:13}),L.default.createElement("span",{className:"mc-ellipsis"},A),r.dirty?L.default.createElement("span",{className:"mc-branch__dirty","aria-label":n("git.dirty",{count:r.dirty})}):null),o?L.default.createElement("div",{className:"mc-branch__pop",role:"dialog","aria-label":n("git.switch")},L.default.createElement("input",{ref:k,className:"mc-branch__search",value:s,placeholder:n("git.search"),"aria-label":n("git.search"),onChange:x=>{c(x.target.value),y(0),h(null)},onKeyDown:$}),t?L.default.createElement("div",{className:"mc-branch__note","data-tone":"warn"},n("git.busy")):null,r.dirty?L.default.createElement("div",{className:"mc-branch__note"},n("git.dirtyNote",{count:r.dirty})):null,L.default.createElement("ul",{className:"mc-branch__list",role:"listbox"},v.length===0?L.default.createElement("li",{className:"mc-branch__empty"},n("git.none")):null,v.map((x,E)=>L.default.createElement("li",{key:`${x.kind}:${x.name}`,role:"option","aria-selected":E===f,className:"mc-branch__item","data-current":x.kind==="switch"&&x.name===r.branch?"":void 0,onPointerEnter:()=>y(E),onClick:()=>O(x)},L.default.createElement("span",{className:"mc-branch__mark"},x.kind==="create"?L.default.createElement(S,{name:"plus",size:12}):x.name===r.branch?L.default.createElement(S,{name:"check",size:12}):null),L.default.createElement("span",{className:"mc-ellipsis"},x.kind==="create"?n("git.create",{name:x.name}):x.name),L.default.createElement("span",{className:"mc-branch__time"},l===x.name?n("git.switching"):x.committedAt?Q(n,x.committedAt):"")))),m?L.default.createElement("div",{className:"mc-branch__error",role:"alert"},m):null):null)}var g=B(require("react"),1);var Un={fallback:null},Fn=/\.(png|jpe?g|gif|webp|svg|avif|bmp|ico)$/i,Hn=/\.(md|markdown|pdf|docx?|xlsx?|pptx?|ipynb|html?|csv)$/i,Ht=2e3;function Bn(e){let t=e.trim();if(!t)return null;/^(localhost|127\.|0\.0\.0\.0|\[::1\])/i.test(t)||/^[\w.-]+:\d+/.test(t)?t=`http://${t}`:/^https?:\/\//i.test(t)||(t=`https://${t}`);try{let n=new URL(t);return n.protocol==="http:"||n.protocol==="https:"?n.toString():null}catch{return null}}function Bt(e){try{let t=new URL(e);return`${t.host}${t.pathname==="/"?"":t.pathname}`}catch{return e}}function Gt(){return re("remote")?.workspaceFiles}function Gn({projectId:e,dragging:t}){let n=T(),r=G(Ce,A=>A[e]),a=r?.urls??[],o=Math.min(r?.active??0,Math.max(0,a.length-1)),[i,s]=g.default.useState(!1),[c,l]=g.default.useState(""),[b,m]=g.default.useState(!1),[h,f]=g.default.useState(0),y=A=>Ce.set(_=>({..._,[e]:A(_[e]??{urls:[],active:0})})),w=A=>{A.preventDefault();let _=Bn(c);if(!_)return m(!0);y(D=>{let W=D.urls.indexOf(_);return W>=0?{...D,active:W}:{urls:[...D.urls,_],active:D.urls.length}}),l(""),s(!1)},k=A=>y(_=>{let D=_.urls.filter((W,v)=>v!==A);return{urls:D,active:Math.max(0,Math.min(_.active,D.length-1))}}),C=a[o];return g.default.createElement(g.default.Fragment,null,g.default.createElement("div",{className:"mc-drawer__bar"},g.default.createElement("div",{className:"mc-drawer__tabs",role:"tablist"},a.map((A,_)=>g.default.createElement("button",{key:A,type:"button",role:"tab",className:"mc-utab","aria-selected":_===o,title:A,onClick:()=>y(D=>({...D,active:_}))},Bt(A),g.default.createElement("span",{className:"mc-utab__x",role:"button","aria-label":n("preview.remove"),title:n("preview.remove"),onClick:D=>{D.stopPropagation(),k(_)}},g.default.createElement(S,{name:"close",size:11})))),a.length>0&&!i?g.default.createElement("button",{type:"button",className:"mc-icon-btn mc-icon-btn--sm",title:n("preview.add"),"aria-label":n("preview.add"),onClick:()=>s(!0)},g.default.createElement(S,{name:"plus",size:13})):null),C?g.default.createElement(g.default.Fragment,null,g.default.createElement("button",{type:"button",className:"mc-icon-btn mc-icon-btn--sm",title:n("preview.reload"),"aria-label":n("preview.reload"),onClick:()=>f(A=>A+1)},g.default.createElement(S,{name:"reload",size:14})),g.default.createElement("a",{className:"mc-icon-btn mc-icon-btn--sm",href:C,target:"_blank",rel:"noreferrer",title:n("preview.openExternal"),"aria-label":n("preview.openExternal")},g.default.createElement(S,{name:"external",size:14}))):null),i||a.length===0?g.default.createElement("form",{className:"mc-urlform",onSubmit:w},g.default.createElement("input",{autoFocus:i,value:c,"aria-invalid":b,"aria-label":n("preview.add"),placeholder:n("preview.addPlaceholder"),title:b?n("preview.invalid"):void 0,onChange:A=>{l(A.target.value),m(!1)},onKeyDown:A=>{A.key==="Escape"&&s(!1)}}),g.default.createElement("button",{type:"submit",className:"mc-btn mc-btn--solid"},n("preview.save")),a.length>0?g.default.createElement("button",{type:"button",className:"mc-btn",onClick:()=>s(!1)},n("preview.cancel")):null):null,C?g.default.createElement("div",{className:"mc-drawer__frame","data-dragging":t?"":void 0},g.default.createElement("iframe",{key:`${C}#${h}`,src:C,title:Bt(C),sandbox:"allow-scripts allow-same-origin allow-forms allow-popups allow-modals allow-downloads",allow:"clipboard-read; clipboard-write; fullscreen"})):g.default.createElement(ne,{icon:"preview",title:n("preview.empty.title"),body:n("preview.empty.body")}))}function Vn(e){let[t,n]=g.default.useState({}),[r,a]=g.default.useState([]),[o,i]=g.default.useState({}),s=g.default.useCallback(async m=>{let h=Gt();if(!h||!e){i(f=>({...f,[m]:{failure:"unavailable"}}));return}i(f=>({...f,[m]:{loading:!0}}));try{let f=await h.list(e,m||".");if(f?.ok){let y=f.value;n(w=>({...w,[m]:y.entries})),i(w=>{let{[m]:k,...C}=w;return y.truncated?{...C,[m]:{truncated:!0}}:C})}else i(y=>({...y,[m]:{failure:f?.error?.message||f?.error?.code||"error"}}))}catch(f){i(y=>({...y,[m]:{failure:String(f?.message??f)}}))}},[e]);return g.default.useEffect(()=>{n({}),a([]),i({}),s("")},[s]),{entries:g.default.useMemo(()=>{let m=[];for(let[h,f]of Object.entries(t))for(let y of f){let w=h?`${h}/${y.name}`:y.name;m.push({path:w,name:y.name,meta:{kind:y.type,hidden:y.name.startsWith("."),size:y.size}})}return m},[t]),expanded:r,directories:o,toggle:(m,h)=>{a(f=>h?[...f,m.path]:f.filter(y=>y!==m.path&&!y.startsWith(`${m.path}/`))),h&&!t[m.path]&&s(m.path)},reload:()=>{let m=["",...r];n({}),m.forEach(h=>s(h))}}}function Yn({sessionId:e,path:t}){let n=T(),[r,a]=g.default.useState({status:"loading"});if(g.default.useEffect(()=>{let i=Gt(),s=new AbortController,c;return a({status:"loading"}),(async()=>{try{if(Fn.test(t)){let l=await i.readBytes(e,t,{},s.signal);if(!l?.ok)throw new Error(l?.error?.message||l?.error?.code);let b=/\.svg$/i.test(t)?"image/svg+xml":void 0;c=URL.createObjectURL(new Blob([l.value.data],b?{type:b}:void 0)),a({status:"image",url:c})}else{let l=await i.read(e,t,{offset:1,limit:Ht},s.signal);if(!l?.ok)throw new Error(l?.error?.message||l?.error?.code);a({status:"text",text:l.value.text,eof:l.value.eof,lines:l.value.lines})}}catch(l){s.signal.aborted||a({status:"error",message:String(l?.message??l)})}})(),()=>{s.abort(),c&&URL.revokeObjectURL(c)}},[e,t]),r.status==="loading")return g.default.createElement("div",{className:"mc-drawer__note"},n("files.loading"));if(r.status==="error")return g.default.createElement("div",{className:"mc-drawer__note","data-tone":"error"},n("files.unreadable"),g.default.createElement("br",null),r.message);if(r.status==="image")return g.default.createElement("div",{className:"mc-file__image"},g.default.createElement("img",{src:r.url,alt:t}));let o=r.text.split(`
`);return g.default.createElement("div",{className:"mc-file__code mc-scroll"},g.default.createElement("pre",null,o.map((i,s)=>g.default.createElement("div",{key:s,className:"mc-file__line"},g.default.createElement("span",{className:"mc-file__ln"},s+1),g.default.createElement("span",null,i||" ")))),r.eof?null:g.default.createElement("div",{className:"mc-drawer__note"},n("files.truncated",{n:Ht})))}function Kn({sessionId:e,file:t,setFile:n,renderFactorySlot:r}){let a=T(),o=Vn(e),i=s=>ye(e,`dsh-resource://file/session/${encodeURIComponent(e)}/${s.split("/").map(encodeURIComponent).join("/")}`);return e?g.default.createElement(g.default.Fragment,null,g.default.createElement("div",{className:"mc-drawer__bar"},t?g.default.createElement(g.default.Fragment,null,g.default.createElement("button",{type:"button",className:"mc-icon-btn mc-icon-btn--sm",title:a("files.back"),"aria-label":a("files.back"),onClick:()=>n(null)},g.default.createElement(S,{name:"chevronLeft",size:14})),g.default.createElement("span",{className:"mc-drawer__path mc-ellipsis",title:t},t),g.default.createElement("button",{type:"button",className:"mc-btn",title:a("files.native"),onClick:()=>i(t),"data-rich":Hn.test(t)?"":void 0},g.default.createElement(S,{name:"arrowUpRight",size:13}),a("files.nativeShort"))):g.default.createElement(g.default.Fragment,null,g.default.createElement("span",{className:"mc-drawer__path mc-muted"},a("files.title")),g.default.createElement("button",{type:"button",className:"mc-icon-btn mc-icon-btn--sm",title:a("preview.reload"),"aria-label":a("preview.reload"),onClick:o.reload},g.default.createElement(S,{name:"reload",size:14})))),t?g.default.createElement(Yn,{sessionId:e,path:t}):g.default.createElement("div",{className:"mc-drawer__tree mc-scroll"},r?r("sidebar.files.tree",{root:"",entries:o.entries,expanded:o.expanded,directories:o.directories,current:t??void 0,onToggle:o.toggle,onOpen:s=>n(s.path)},Un):null)):g.default.createElement(ne,{icon:"folder",body:a("cockpit.noSession")})}function Vt({projectId:e,sessionId:t,state:n,onChange:r,renderFactorySlot:a,dragging:o,onResizeStart:i}){let s=T(),c=n.tab==="files"?"files":"web";return g.default.createElement("aside",{className:"mc-drawer","aria-label":s("preview.title")},g.default.createElement("span",{className:"mc-drawer__resize",role:"separator","aria-orientation":"vertical",title:s("preview.resize"),onPointerDown:i}),g.default.createElement("div",{className:"mc-drawer__head"},g.default.createElement("div",{className:"mc-seg mc-seg--sm",role:"tablist"},["web","files"].map(l=>g.default.createElement("button",{key:l,type:"button",role:"tab",className:"mc-seg__btn","aria-selected":c===l,onClick:()=>r({tab:l})},g.default.createElement(S,{name:l==="web"?"preview":"folder",size:13}),s(`drawer.${l}`)))),g.default.createElement("span",{className:"mc-toolbar__spacer"}),t?g.default.createElement("button",{type:"button",className:"mc-icon-btn mc-icon-btn--sm",title:s("cockpit.preview"),"aria-label":s("cockpit.preview"),onClick:()=>ye(t)},g.default.createElement(S,{name:"sidebar",size:14})):null,g.default.createElement("button",{type:"button",className:"mc-icon-btn mc-icon-btn--sm",title:s("preview.close"),"aria-label":s("preview.close"),onClick:()=>r({open:!1})},g.default.createElement(S,{name:"close",size:14}))),g.default.createElement("div",{className:"mc-drawer__body"},c==="web"?g.default.createElement(Gn,{projectId:e,dragging:o}):g.default.createElement(Kn,{sessionId:t,file:n.file??null,setFile:l=>r({file:l}),renderFactorySlot:a})))}var Yt=6e3,Re=18,qt={needs:"◆",running:"●",unread:"◉",idle:"○"};function ce(e){for(let t of R)if(e.counts[t]>0&&t!=="idle")return t;return"idle"}var qn=d.default.memo(function({sessionId:t,onFocus:n,allowed:r,onReady:a}){let o=T(),i=d.default.useRef(null),[s,c]=d.default.useState(!1),[l,b]=d.default.useState(()=>r?t:void 0);return d.default.useEffect(()=>{r&&l===void 0&&b(t)},[r,l,t]),d.default.useEffect(()=>{let m=i.current;if(!(!m||!s))try{let h=Ze(t);m.contentWindow&&m.contentWindow.location.hash!==h&&(m.contentWindow.location.hash=h)}catch{}},[t,s]),d.default.useEffect(()=>{let m=h=>{h.source!==i.current?.contentWindow||h.data?.type!==Je||(c(!0),a())};return window.addEventListener("message",m),()=>window.removeEventListener("message",m)},[a]),d.default.useEffect(()=>{let m=()=>window.setTimeout(()=>{document.activeElement===i.current&&n()},0);return window.addEventListener("blur",m),()=>window.removeEventListener("blur",m)},[n]),d.default.createElement("div",{className:"mc-win__conv"},s?null:d.default.createElement(Xn,{label:o("cockpit.loading")}),l!==void 0?d.default.createElement("iframe",{ref:i,className:"mc-win__frame",src:Dt(l),title:t,"data-loaded":s?"":void 0,allow:"clipboard-read; clipboard-write; fullscreen; microphone"}):null)});function Xn({label:e}){return d.default.createElement("div",{className:"mc-skel",role:"status","aria-label":e},d.default.createElement("div",{className:"mc-skel__head"},d.default.createElement("span",{className:"mc-skeleton",style:{width:140}}),d.default.createElement("span",{className:"mc-skeleton",style:{width:64,marginLeft:"auto"}})),d.default.createElement("div",{className:"mc-skel__body"},d.default.createElement("span",{className:"mc-skel__bubble mc-skeleton",style:{width:"46%"}}),d.default.createElement("span",{className:"mc-skeleton",style:{width:"88%"}}),d.default.createElement("span",{className:"mc-skeleton",style:{width:"72%"}}),d.default.createElement("span",{className:"mc-skeleton",style:{width:"80%"}}),d.default.createElement("span",{className:"mc-skel__bubble mc-skeleton",style:{width:"38%"}}),d.default.createElement("span",{className:"mc-skeleton",style:{width:"64%"}})),d.default.createElement("div",{className:"mc-skel__composer mc-skeleton"}))}function Qn(e,t,n,r,a){let{x:o,y:i,w:s,h:c}=t;if(e.includes("e")&&(s=Math.max(ge,Math.min(t.w+n,a.width-t.x))),e.includes("s")&&(c=Math.max(be,Math.min(t.h+r,a.height-t.y))),e.includes("w")){let l=Math.max(0,Math.min(t.x+n,t.x+t.w-ge));s=t.w+(t.x-l),o=l}if(e.includes("n")){let l=Math.max(0,Math.min(t.y+r,t.y+t.h-be));c=t.h+(t.y-l),i=l}return{x:o,y:i,w:s,h:c}}function Kt(e,t){return e==="left"?{x:F,y:F,w:Math.floor(t.width/2-F*1.5),h:t.height-F*2}:e==="right"?{x:Math.ceil(t.width/2+F/2),y:F,w:Math.floor(t.width/2-F*1.5),h:t.height-F*2}:null}var Jn=["n","s","e","w","ne","nw","se","sw"];function Zn({project:e,win:t,bounds:n,focused:r,kit:a,onClose:o,setInteracting:i,setSnap:s,status:c,allowed:l,onReady:b}){let m=T(),[h,f]=d.default.useState(null),[y,w]=d.default.useState(!1),[k,C]=d.default.useState(null),A=d.default.useRef(null),_={open:!1,tab:"web",ratio:.45,...t.drawer??{}},D=M=>te(e.id,{drawer:{..._,...M}}),W=e.agents,v=t.sessionId??W[0]?.id,O=v&&!W.some(M=>M.id===v)?e.archived.find(M=>M.id===v)?.title??t.sessionLabel??v.slice(0,8):void 0,$=W.find(M=>M.id===v),x=c??$?.status??ce(e),E=t.max?{x:0,y:0,w:n.width,h:n.height}:h??De(t,n),K=()=>{w(!0),window.setTimeout(()=>w(!1),300)},u=(M,J)=>{if(M.button!==0)return;M.preventDefault(),M.stopPropagation(),we(e.id);let q={...E},pe={x:M.clientX,y:M.clientY},se=M.currentTarget.closest(".mc-canvas").getBoundingClientRect(),X=M.currentTarget;X.setPointerCapture?.(M.pointerId);let le=q,me=null,Ie=!1,at=!1;i(J==="move"?"move":"resize");let rt=ue=>{let We=ue.clientX-pe.x,$e=ue.clientY-pe.y;if(!(!Ie&&Math.abs(We)+Math.abs($e)<3)){if(Ie=!0,J==="move"){if(t.max){let ot=Math.min(t.w,n.width);le={x:Math.max(0,ue.clientX-se.left-ot/2),y:Math.max(0,ue.clientY-se.top-18),w:ot,h:Math.min(t.h,n.height)},at||(at=!0,te(e.id,{max:!1}))}else le=De({...q,x:q.x+We,y:q.y+$e},n);let it=ue.clientX-se.left;me=ue.clientY-se.top<Re/2?"max":it<Re?"left":it>n.width-Re?"right":null,s(me==="max"?{x:0,y:0,w:n.width,h:n.height}:Kt(me,n))}else le=Qn(J,q,We,$e,n);f(le)}},Ne=()=>{X.removeEventListener("pointermove",rt),X.removeEventListener("pointerup",Ne),X.removeEventListener("pointercancel",Ne),i(null),s(null),Ie&&(me==="max"?te(e.id,{max:!0}):me?(K(),te(e.id,{...Kt(me,n),max:!1})):te(e.id,{...le})),f(null)};X.addEventListener("pointermove",rt),X.addEventListener("pointerup",Ne),X.addEventListener("pointercancel",Ne)},P=()=>{K(),te(e.id,{max:!t.max})},Y=d.default.useCallback(()=>we(e.id),[e.id]),de=()=>{if(_.open)return D({open:!1});let M={drawer:{..._,open:!0}};if(!t.max&&E.w<760){let J=Math.min(n.width,E.w+420);M.w=J,M.x=Math.max(0,Math.min(E.x,n.width-J)),K()}te(e.id,M)},oe=M=>{if(M.button!==0)return;M.preventDefault(),M.stopPropagation();let J=A.current.getBoundingClientRect(),q=M.currentTarget;q.setPointerCapture?.(M.pointerId),i("resize");let pe=_.ratio,se=le=>{pe=Math.max(.22,Math.min(.78,(J.right-le.clientX)/J.width)),C(pe)},X=()=>{q.removeEventListener("pointermove",se),q.removeEventListener("pointerup",X),q.removeEventListener("pointercancel",X),i(null),C(null),D({ratio:pe})};q.addEventListener("pointermove",se),q.addEventListener("pointerup",X),q.addEventListener("pointercancel",X)},nt=async()=>{try{let M=await pt(e.id);M&&te(e.id,{sessionId:M,sessionLabel:m("project.newSession")})}catch(M){console.error("[mission-control] connectWorkspace failed",M)}};return d.default.createElement("section",{className:"mc-win","data-focused":r?"":void 0,"data-status":x,"data-max":t.max?"":void 0,"data-animate":y?"":void 0,style:{left:E.x,top:E.y,width:E.w,height:E.h,zIndex:t.z},onPointerDownCapture:()=>we(e.id),"aria-label":e.title},d.default.createElement("header",{className:"mc-win__head",onPointerDown:M=>{M.target.closest("button, select, a, input, .mc-branch")||u(M,"move")},onDoubleClick:M=>{M.target.closest("button, select, .mc-branch")||P()}},d.default.createElement(H,{status:x}),d.default.createElement("span",{className:"mc-win__title mc-ellipsis",title:e.path||e.title},e.title),d.default.createElement("span",{className:"mc-win__sep"},"/"),d.default.createElement("span",{className:"mc-win__session"},W.length>0||O?d.default.createElement(qe,{label:m("cockpit.pickSession"),value:v??"",onChange:M=>te(e.id,{sessionId:M,sessionLabel:void 0})},O?d.default.createElement("option",{value:v},`↳ ${O}`):null,W.map(M=>d.default.createElement("option",{key:M.id,value:M.id},`${qt[M.status]} ${M.title}`))):d.default.createElement("span",{className:"mc-muted mc-ellipsis"},m("cockpit.noSession"))),d.default.createElement(Ft,{cwd:$?.cwd||e.path||void 0,busy:x==="running"}),d.default.createElement("span",{className:"mc-win__tools"},e.id!==fe?d.default.createElement("button",{type:"button",className:"mc-icon-btn",title:m("cockpit.newSession"),"aria-label":m("cockpit.newSession"),onClick:nt},d.default.createElement(S,{name:"plus",size:15})):null,d.default.createElement("button",{type:"button",className:"mc-icon-btn","aria-pressed":_.open,title:m("preview.toggle"),"aria-label":m("preview.toggle"),onClick:de},d.default.createElement(S,{name:"preview",size:15})),v?d.default.createElement("button",{type:"button",className:"mc-icon-btn",title:m("cockpit.openFull"),"aria-label":m("cockpit.openFull"),onClick:()=>he(v)},d.default.createElement(S,{name:"arrowUpRight",size:15})):null,d.default.createElement("button",{type:"button",className:"mc-icon-btn",title:t.max?m("cockpit.restore"):m("cockpit.maximize"),"aria-label":t.max?m("cockpit.restore"):m("cockpit.maximize"),onClick:P},d.default.createElement(S,{name:t.max?"restore":"maximize",size:15})),d.default.createElement("button",{type:"button",className:"mc-icon-btn",title:m("cockpit.close"),"aria-label":m("cockpit.close"),onClick:()=>o(e)},d.default.createElement(S,{name:"close",size:15})))),d.default.createElement("div",{className:"mc-win__body",ref:A},d.default.createElement("div",{className:"mc-win__main"},v?d.default.createElement(qn,{sessionId:v,onFocus:Y,allowed:l,onReady:b}):d.default.createElement("div",{className:"mc-win__placeholder"},d.default.createElement("span",null,m("cockpit.noSession")),e.id!==fe?d.default.createElement("button",{type:"button",className:"mc-btn mc-btn--solid",onClick:nt},m("cockpit.startSession")):null)),_.open?d.default.createElement("div",{className:"mc-win__drawer",style:{width:`${(k??_.ratio)*100}%`}},d.default.createElement(Vt,{projectId:e.id,sessionId:v,state:_,onChange:D,renderFactorySlot:a.renderFactorySlot,dragging:k!==null,onResizeStart:oe})):null),Jn.map(M=>d.default.createElement("span",{key:M,className:"mc-handle","data-dir":M,onPointerDown:J=>u(J,M)})))}function Rn({entries:e,bounds:t,focusedId:n}){let a=48/Math.max(1,t.height),o=Math.max(48,Math.min(180,Math.round(t.width*a))),i=o/Math.max(1,t.width);return d.default.createElement("div",{className:"mc-minimap",style:{width:o,height:48},"aria-hidden":"true"},e.map(({project:s,win:c,status:l})=>{let b=c.max?{x:0,y:0,w:t.width,h:t.height}:De(c,t);return d.default.createElement("span",{key:s.id,className:"mc-minimap__win","data-status":l,"data-focused":s.id===n?"":void 0,title:s.title,style:{left:b.x*i,top:b.y*a,width:Math.max(4,b.w*i),height:Math.max(4,b.h*a),zIndex:c.z},onClick:()=>we(s.id)})}))}function Xt({model:e,kit:t,active:n=!0,statuses:r}){let a=T(),o=G(V),i=d.default.useRef(null),[s,c]=d.default.useState({width:ee.width,height:ee.height}),[l,b]=d.default.useState(null),[m,h]=d.default.useState(null),[f,y]=d.default.useState(null);d.default.useLayoutEffect(()=>{let u=i.current;if(!u)return;let P=()=>{let de=u.getBoundingClientRect(),oe={width:Math.round(de.width),height:Math.round(de.height)};ee.width=oe.width,ee.height=oe.height,c(oe)};P();let Y=new ResizeObserver(P);return Y.observe(u),()=>Y.disconnect()},[]),d.default.useEffect(()=>{if(!f)return;let u=window.setTimeout(()=>y(null),Yt);return()=>window.clearTimeout(u)},[f]),d.default.useEffect(()=>{let u=i.current?.closest(".mc-app");u&&(l?u.setAttribute("data-interacting",l):u.removeAttribute("data-interacting"))},[l]);let w=d.default.useMemo(()=>new Map(e.projects.map(u=>[u.id,u])),[e.projects]),k=Object.entries(o.windows).map(([u,P])=>{let Y=w.get(u);if(!Y)return null;let de=Y.agents.find(oe=>oe.id===P.sessionId)??Y.agents[0];return{project:Y,win:P,status:r?.get(u)??de?.status??ce(Y)}}).filter(Boolean),C=k.reduce((u,P)=>u===null||P.win.z>u.win.z?P:u,null)?.project.id,A=e.projects.filter(u=>!o.windows[u.id]),_=A.filter(u=>u.counts.needs+u.counts.running+u.counts.unread>0),[D,W]=d.default.useState(()=>new Set),v=k.slice().sort((u,P)=>P.win.z-u.win.z).map(u=>u.project.id),O=new Set,$=2;for(let u of v)D.has(u)?O.add(u):$>0&&(O.add(u),$-=1);let x=d.default.useRef(new Map),E=u=>{let P=x.current.get(u);return P||(P=()=>W(Y=>Y.has(u)?Y:new Set(Y).add(u)),x.current.set(u,P)),P},K=u=>{let P=St(u.id);P&&y({project:u,win:P,key:Date.now()})};return d.default.useEffect(()=>{let u=P=>{!f||!n||(P.metaKey||P.ctrlKey)&&P.key.toLowerCase()==="z"&&!P.target.closest?.("input, textarea, [contenteditable]")&&(P.preventDefault(),Ve(f.project.id,f.win),y(null))};return window.addEventListener("keydown",u),()=>window.removeEventListener("keydown",u)},[f,n]),d.default.createElement("div",{className:"mc-cockpit"},d.default.createElement("div",{className:"mc-strip"},d.default.createElement(Rn,{entries:k,bounds:s,focusedId:C}),d.default.createElement("div",{className:"mc-strip__tabs",role:"tablist"},k.slice().sort((u,P)=>e.projects.indexOf(u.project)-e.projects.indexOf(P.project)).map(({project:u,status:P})=>d.default.createElement("button",{key:u.id,type:"button",role:"tab",className:"mc-wtab","aria-current":u.id===C,onClick:()=>we(u.id),title:a("cockpit.minimapHint")},d.default.createElement(H,{status:P}),d.default.createElement("span",{className:"mc-ellipsis"},u.title),u.counts.needs>0?d.default.createElement("span",{className:"mc-pip","data-status":"needs"},u.counts.needs):null)),_.map(u=>d.default.createElement("button",{key:u.id,type:"button",className:"mc-wtab","data-closed":"",onClick:()=>ae(u.id),title:a("cockpit.notOpen")},d.default.createElement(S,{name:"plus",size:12}),d.default.createElement(H,{status:ce(u)}),d.default.createElement("span",{className:"mc-ellipsis"},u.title)))),d.default.createElement("div",{className:"mc-strip__actions"},A.length>0?d.default.createElement(qe,{label:a("cockpit.add"),value:"",onChange:u=>u&&ae(u)},d.default.createElement("option",{value:""},a("cockpit.add")),A.map(u=>d.default.createElement("option",{key:u.id,value:u.id},`${qt[ce(u)]} ${u.title}`))):null,d.default.createElement("button",{type:"button",className:"mc-icon-btn",title:a("cockpit.tile"),"aria-label":a("cockpit.tile"),disabled:k.length===0,onClick:()=>Ye(k.map(u=>u.project.id))},d.default.createElement(S,{name:"tile",size:15})))),d.default.createElement("div",{className:"mc-canvas",ref:i,"data-interacting":l?"":void 0},m?d.default.createElement("div",{className:"mc-snap",style:{left:m.x,top:m.y,width:m.w,height:m.h}}):null,k.length===0?d.default.createElement(ne,{icon:"cockpit",title:a("cockpit.empty.title"),body:a("cockpit.empty.body")},_.length>0?d.default.createElement("button",{type:"button",className:"mc-btn mc-btn--solid",style:{marginTop:8},onClick:()=>{_.forEach(u=>ae(u.id)),window.requestAnimationFrame(()=>Ye(_.map(u=>u.id)))}},a("cockpit.openAll")):null):null,k.map(({project:u,win:P})=>d.default.createElement(Zn,{key:u.id,project:u,win:P,bounds:s,focused:u.id===C,kit:t,onClose:K,setInteracting:b,setSnap:h,status:r?.get(u.id),allowed:O.has(u.id),onReady:E(u.id)})),f?d.default.createElement("div",{className:"mc-toast",role:"status",key:f.key},d.default.createElement("span",null,a("cockpit.closed",{project:f.project.title})),d.default.createElement("button",{type:"button",className:"mc-btn mc-btn--outline",onClick:()=>{Ve(f.project.id,f.win),y(null)}},a("cockpit.undo")," ",d.default.createElement("span",{className:"mc-kbd"},"⌘Z")),d.default.createElement("span",{className:"mc-toast__bar"},d.default.createElement("span",{style:{animationDuration:`${Yt}ms`}}))):null))}var p=B(require("react"),1);var et=Object.freeze({});function Jt(e,t,n=!0){let r=e(s=>s.projectionsBySession?.[t]?.values??et),a=e(s=>s.projectionsBySession?.[t]?.state??"idle"),o=e(s=>s.byId?.[t]?.projectionValues??et);return p.default.useEffect(()=>{n&&t&&mt(t)},[t,n]),{values:p.default.useMemo(()=>({...r,...o}),[r,o]),loading:n&&(a==="idle"||a==="loading")&&r===et}}function ea(e){if(Array.isArray(e)){for(let t=e.length-1;t>=0;t-=1)if(e[t].prompt)return e[t].prompt}}function ta(e){if(Array.isArray(e)){for(let t=e.length-1;t>=0;t-=1)if(e[t].response)return e[t].response}}function Zt({node:e,project:t,useSessions:n,statusOfChild:r,actions:a,depth:o}){let i=T(),[s,c]=p.default.useState(!1),{values:l,loading:b}=Jt(n,e.id,s),m=l.subagentTiming,h=Array.isArray(l.subagentCatalog)?l.subagentCatalog:[],f=r(e.id,e.status),y="";return f==="running"?y=i("tree.running"):m?.lastTurnCompleted===!1?y=i("tree.failed"):m?.lastTurnCompleted===!0&&(y=i("tree.done")),p.default.createElement("li",{className:"mc-tree__node"},p.default.createElement("div",{className:"mc-tree__row"},p.default.createElement("button",{type:"button",className:"mc-tree__toggle","aria-expanded":s,"aria-label":i(s?"tree.collapse":"tree.expand"),title:i(s?"tree.collapse":"tree.expand"),onClick:()=>c(w=>!w)},p.default.createElement(S,{name:"chevronRight",size:12})),p.default.createElement(H,{status:f}),p.default.createElement("button",{type:"button",className:"mc-tree__label mc-ellipsis",title:e.label,onClick:()=>a.open({id:e.id,label:e.label},t)},e.label),e.mode&&e.mode!=="unknown"?p.default.createElement("span",{className:"mc-tree__mode"},e.mode):null,y?p.default.createElement("span",{className:"mc-tree__meta"},y):null),s?b?p.default.createElement("div",{className:"mc-tree__note"},i("tree.loading")):h.length===0?p.default.createElement("div",{className:"mc-tree__note"},i("tree.none")):p.default.createElement("ul",{className:"mc-tree"},h.map(w=>p.default.createElement(Zt,{key:w.id,node:{id:w.id,label:w.label||w.id.slice(0,8),mode:w.mode,status:"idle"},project:t,useSessions:n,statusOfChild:r,actions:a,depth:o+1}))):null)}function na({agent:e,project:t,useSessions:n,useSessionStatus:r,actions:a}){let o=r(l=>l),i=n(l=>l.byId),s=je(),c=p.default.useCallback((l,b)=>{let m=o?.get?.(l);return m?.pendingInteraction?"needs":(m?.running??i?.[l]?.running)||s.runningIds.has(l)||(s.descendants.get(l)??0)>0?"running":m?.completionUnread?"unread":b==="running"?"idle":b},[o,i,s]);return p.default.createElement("ul",{className:"mc-tree"},e.children.map(l=>p.default.createElement(Zt,{key:l.id,node:l,project:t,useSessions:n,statusOfChild:c,actions:a,depth:0})))}function aa({agent:e,project:t,now:n,props:r,actions:a}){let o=T(),{values:i,loading:s}=Jt(r.useSessions,e.id),c=Array.isArray(i.todos)?i.todos:[],l=c.filter(C=>C.status==="completed").length,b=c.find(C=>C.status==="in_progress"),m=i.turnOutline,h=ea(m),f=ta(m),y=i.goal?.goal?.objective??e.goal,w=e.status,k=w==="needs"?Te(o,e.pending):o(`col.${w}`);return p.default.createElement("article",{className:"mc-acard","data-status":w},p.default.createElement("div",{className:"mc-acard__top"},p.default.createElement("span",{className:"mc-badge","data-status":w},p.default.createElement(H,{status:w}),k),e.changed?p.default.createElement("span",{className:"mc-badge",style:{color:"var(--mc-accent)"}},o("filter.changed")):null,p.default.createElement("span",{className:"mc-acard__time"},Q(o,e.updatedAt,n))),p.default.createElement("h3",{className:"mc-acard__title",title:e.title},e.title),p.default.createElement("div",{className:"mc-facts"},y?p.default.createElement("div",{className:"mc-fact"},p.default.createElement("span",{className:"mc-fact__k"},o("card.goal")),p.default.createElement("span",{className:"mc-fact__v"},p.default.createElement("strong",null,y))):null,b?p.default.createElement("div",{className:"mc-fact"},p.default.createElement("span",{className:"mc-fact__k"},o("card.now")),p.default.createElement("span",{className:"mc-fact__v"},p.default.createElement("strong",null,b.content))):null,!b&&h?p.default.createElement("div",{className:"mc-fact"},p.default.createElement("span",{className:"mc-fact__k"},o("card.lastAsk")),p.default.createElement("span",{className:"mc-fact__v"},h)):null,f&&w!=="running"?p.default.createElement("div",{className:"mc-fact"},p.default.createElement("span",{className:"mc-fact__k"},o("card.lastReply")),p.default.createElement("span",{className:"mc-fact__v"},f)):null,s&&!y&&!h?p.default.createElement("div",{style:{display:"grid",gap:6},"aria-label":o("card.loading")},p.default.createElement("div",{className:"mc-skeleton",style:{width:"80%"}}),p.default.createElement("div",{className:"mc-skeleton",style:{width:"55%"}})):null),c.length>0?p.default.createElement("div",{className:"mc-progress"},p.default.createElement("div",{className:"mc-progress__bar"},p.default.createElement("div",{className:"mc-progress__fill",style:{width:`${l/c.length*100}%`}})),p.default.createElement("span",{className:"mc-count"},o("card.progress",{done:l,total:c.length}))):null,e.children.length>0?p.default.createElement("div",null,p.default.createElement("div",{className:"mc-section__head",style:{marginBottom:4}},o("card.subagents"),p.default.createElement("span",{className:"mc-count"},e.children.length)),p.default.createElement(na,{agent:e,project:t,useSessions:r.useSessions,useSessionStatus:r.useSessionStatus,actions:a})):null,p.default.createElement("div",{className:"mc-acard__foot"},p.default.createElement("button",{type:"button",className:"mc-btn",onClick:()=>a.open(e,t)},p.default.createElement(S,{name:"cockpit",size:14}),o("card.cockpit")),p.default.createElement("button",{type:"button",className:"mc-btn",onClick:()=>a.preview(e,t),title:o("preview.toggle")},p.default.createElement(S,{name:"preview",size:14}),o("card.preview")),p.default.createElement("button",{type:"button",className:"mc-btn",onClick:()=>a.openFull(e)},p.default.createElement(S,{name:"arrowUpRight",size:14}),o("card.open"))))}function Qt({agent:e,project:t,now:n,onOpen:r,archived:a}){let o=T();return p.default.createElement("button",{type:"button",className:"mc-idle-row","data-archived":a?"":void 0,onClick:()=>r(e,t)},p.default.createElement(H,{status:e.status}),p.default.createElement("span",{className:"mc-ellipsis"},e.title),e.children.length>0?p.default.createElement("span",{className:"mc-muted mc-count"},"↳ ",e.children.length):p.default.createElement("span",null),p.default.createElement("span",{className:"mc-muted"},Q(o,e.updatedAt,n)))}function Rt({project:e,props:t,now:n,query:r,filter:a,setFilter:o,actions:i,showArchived:s,setShowArchived:c}){let l=T(),[b,m]=p.default.useState(!1),h=e.agents.filter(w=>Le(w,a)&&ke(e,w,r)),f=h.filter(w=>w.status!=="idle"),y=h.filter(w=>w.status==="idle");return p.default.createElement("div",{className:"mc-detail mc-scroll"},p.default.createElement("div",{className:"mc-detail__inner"},p.default.createElement("button",{type:"button",className:"mc-back",onClick:()=>i.selectProject(null)},p.default.createElement(S,{name:"chevronLeft",size:14}),l("project.back")),p.default.createElement("header",{className:"mc-detail__head"},p.default.createElement("div",{style:{minWidth:0}},p.default.createElement("h2",{className:"mc-detail__title mc-ellipsis"},e.title),e.path?p.default.createElement("div",{className:"mc-detail__path mc-ellipsis",title:e.path},Xe(e.path)):null),p.default.createElement("div",{className:"mc-detail__actions"},e.id!=="__ungrouped__"?p.default.createElement("button",{type:"button",className:"mc-btn mc-btn--outline",onClick:()=>i.newSession(e)},p.default.createElement(S,{name:"plus",size:14}),l("project.newSession")):null,p.default.createElement("button",{type:"button",className:"mc-btn mc-btn--solid",onClick:()=>i.pop(e)},p.default.createElement(S,{name:"cockpit",size:14}),l("project.openCockpit")))),p.default.createElement("div",{className:"mc-stats"},["needs","running","unread","idle"].map(w=>p.default.createElement("button",{key:w,type:"button",className:"mc-stat","data-status":w,"aria-pressed":a===w,title:a===w?l("filter.clear"):l("filter.only",{name:l(`col.${w}`)}),onClick:()=>o(a===w?"all":w)},p.default.createElement(H,{status:w}),p.default.createElement("div",null,p.default.createElement("div",{className:"mc-stat__n"},e.counts[w]),p.default.createElement("div",{className:"mc-stat__l"},l(`col.${w}`)))))),p.default.createElement("section",{className:"mc-section"},p.default.createElement("div",{className:"mc-section__head"},l("project.active"),p.default.createElement("span",{className:"mc-count"},f.length)),f.length===0?p.default.createElement("div",{className:"mc-empty-note"},l("project.noActive")):p.default.createElement("div",{className:"mc-agents"},f.map(w=>p.default.createElement(aa,{key:w.id,agent:w,project:e,now:n,props:t,actions:i})))),y.length>0?p.default.createElement("section",{className:"mc-section"},p.default.createElement("button",{type:"button",className:"mc-section__head","aria-expanded":b,onClick:()=>m(w=>!w)},p.default.createElement(S,{name:"chevronDown",size:13}),l("project.idle",{count:y.length})),b?p.default.createElement("div",{className:"mc-idle-list"},y.map(w=>p.default.createElement(Qt,{key:w.id,agent:w,project:e,now:n,onOpen:i.open}))):null):null,e.archived.length>0?p.default.createElement("section",{className:"mc-section"},p.default.createElement("button",{type:"button",className:"mc-section__head","aria-expanded":s,onClick:()=>c(!s)},p.default.createElement(S,{name:"chevronDown",size:13}),l("project.archived",{count:e.archived.length})),s?p.default.createElement("div",{className:"mc-idle-list"},e.archived.map(w=>p.default.createElement(Qt,{key:w.id,agent:w,project:e,now:n,onOpen:i.open,archived:!0}))):null):null,e.agents.length===0&&e.archived.length===0?p.default.createElement(ne,{icon:"sessions",title:l("cockpit.noSession")},p.default.createElement("button",{type:"button",className:"mc-btn mc-btn--solid",onClick:()=>i.newSession(e)},l("cockpit.startSession"))):null))}var z=B(require("react"),1);function tn({model:e,selected:t,onSelect:n,collapsed:r,now:a,glow:o}){let i=T(),s=G(U,h=>h.dormantOpen),c=e.projects.filter(h=>!h.dormant||h.id===t),l=e.projects.filter(h=>h.dormant&&h.id!==t),b=()=>U.patch(h=>({railCollapsed:!h.railCollapsed}));if(r)return z.default.createElement("nav",{className:"mc-rail","data-collapsed":"","aria-label":i("rail.title")},z.default.createElement("div",{className:"mc-rail__head"},z.default.createElement("button",{type:"button",className:"mc-icon-btn",onClick:b,title:i("rail.expand"),"aria-label":i("rail.expand")},z.default.createElement(S,{name:"sidebar",size:16}))),z.default.createElement("div",{className:"mc-rail__mini mc-scroll"},(s?e.projects:c).map(h=>z.default.createElement("button",{key:h.id,type:"button",className:"mc-rail__mini-item","data-glow":o?.get(h.id)??void 0,"aria-current":t===h.id,title:h.title,onClick:()=>n(t===h.id?null:h.id)},(h.title.trim()[0]||"?").toUpperCase(),ce(h)!=="idle"?z.default.createElement(H,{status:ce(h)}):null))));let m=h=>z.default.createElement(z.default.Fragment,null,h.map(f=>z.default.createElement("button",{key:f.id,type:"button",className:"mc-rail__item","data-glow":o?.get(f.id)??void 0,"data-open":o?.has(f.id)?"":void 0,"aria-current":t===f.id,onClick:()=>n(f.id),title:f.path||f.title},f.changed>0?z.default.createElement("span",{className:"mc-rail__changed"}):null,z.default.createElement("span",{className:"mc-rail__name mc-ellipsis"},f.title),z.default.createElement(en,{counts:f.counts}),z.default.createElement("span",{className:"mc-rail__sub"},z.default.createElement("span",{className:"mc-ellipsis"},f.agents.length>0?Q(i,f.lastActivity,a):"—")))));return z.default.createElement("nav",{className:"mc-rail","aria-label":i("rail.title")},z.default.createElement("div",{className:"mc-rail__head"},z.default.createElement("span",{className:"mc-rail__title"},i("rail.title")),z.default.createElement("button",{type:"button",className:"mc-icon-btn",onClick:b,title:i("rail.collapse"),"aria-label":i("rail.collapse")},z.default.createElement(S,{name:"sidebar",size:16}))),z.default.createElement("div",{className:"mc-rail__list mc-scroll"},z.default.createElement("button",{type:"button",className:"mc-rail__item","aria-current":t===null,onClick:()=>n(null)},z.default.createElement("span",{className:"mc-rail__name"},i("rail.all")),z.default.createElement(en,{counts:e.totals})),m(c),l.length>0?z.default.createElement(z.default.Fragment,null,z.default.createElement("button",{type:"button",className:"mc-rail__group","aria-expanded":s,onClick:()=>U.patch({dormantOpen:!s})},z.default.createElement(S,{name:"chevronDown",size:12}),i("dormant.rail",{count:l.length})),s?m(l):null):null))}function en({counts:e}){return z.default.createElement("span",{className:"mc-rail__pips"},["needs","running","unread"].map(t=>e[t]>0?z.default.createElement("span",{key:t,className:"mc-pip","data-status":t},e[t]):null))}function nn({model:e,recap:t,filter:n,setFilter:r}){let a=T();if(!t)return null;let o=[];for(let l of e.projects)for(let b of l.agents)b.changed&&o.push(b);let i={needs:0,running:0,unread:0};for(let l of o)i[l.status]!==void 0&&(i[l.status]+=1);let s=Nt(a,(t.at??Date.now())-t.since),c=()=>{Z.patch({recap:null}),n==="changed"&&r("all")};return z.default.createElement("div",{className:"mc-recap",role:"status"},z.default.createElement("span",{className:"mc-recap__icon"},z.default.createElement(S,{name:"spark",size:15})),z.default.createElement("div",{className:"mc-recap__text"},z.default.createElement("span",{className:"mc-recap__title"},a("recap.welcome")),z.default.createElement("span",{className:"mc-recap__body"},z.default.createElement("span",null,o.length>0?a("recap.away",{duration:s,count:o.length}):a("recap.none",{duration:s})),["needs","unread","running"].map(l=>i[l]>0?z.default.createElement("span",{key:l,className:"mc-recap__stat"},z.default.createElement(H,{status:l}),a(`recap.${l}`,{count:i[l]})):null))),z.default.createElement("div",{className:"mc-recap__actions"},o.length>0?z.default.createElement("button",{type:"button",className:"mc-btn mc-btn--outline","aria-pressed":n==="changed",onClick:()=>r(n==="changed"?"all":"changed")},a(n==="changed"?"recap.showAll":"recap.showChanged")):null,z.default.createElement("button",{type:"button",className:"mc-btn mc-btn--solid",onClick:c},z.default.createElement(S,{name:"check",size:14}),a("recap.ack"))))}function ra(e){return j.default.useCallback((t,n)=>{let r;try{r=typeof e=="function"?e(t,n):void 0}catch{r=void 0}return(typeof r!="string"||r===t)&&(r=Fe(t)),n&&r.includes("{")&&(r=r.replace(/\{(\w+)\}/g,(a,o)=>n[o]!==void 0?String(n[o]):a)),r},[e])}function ia({view:e,setView:t,query:n,setQuery:r,filter:a,setFilter:o}){let i=j.default.useContext(Me),s=j.default.useRef(null);return j.default.useEffect(()=>{let c=l=>{let b=l.target.closest?.("input, textarea, select, [contenteditable]");l.key==="/"&&!b&&s.current?.closest(".mc-app")?.isConnected&&(l.preventDefault(),s.current.focus())};return window.addEventListener("keydown",c),()=>window.removeEventListener("keydown",c)},[]),j.default.createElement("div",{className:"mc-toolbar"},j.default.createElement("h1",{className:"mc-toolbar__title"},i("title")),j.default.createElement("div",{className:"mc-seg",role:"tablist","aria-label":i("title")},["board","cockpit"].map(c=>j.default.createElement("button",{key:c,type:"button",role:"tab",className:"mc-seg__btn","aria-selected":e===c,onClick:()=>t(c)},j.default.createElement(S,{name:c,size:14}),i(`view.${c}`)))),j.default.createElement("label",{className:"mc-search"},j.default.createElement(S,{name:"search",size:14}),j.default.createElement("input",{ref:s,type:"search",value:n,placeholder:i("search.placeholder"),"aria-label":i("search.placeholder"),onChange:c=>r(c.target.value),onKeyDown:c=>{c.key==="Escape"&&(r(""),c.currentTarget.blur())}}),n?null:j.default.createElement("span",{className:"mc-kbd"},"/")),e==="board"&&a!=="all"?j.default.createElement("button",{type:"button",className:"mc-activefilter","data-status":a,onClick:()=>o("all"),title:i("filter.clear")},R.includes(a)?j.default.createElement("span",{className:"mc-dot","data-status":a}):null,i("filter.showing",{name:R.includes(a)?i(`col.${a}`):i(`filter.${a}`)}),j.default.createElement(S,{name:"close",size:12})):null)}function an(e){let t=ra(e.t),n=G(U),r=G(Z,v=>v.recap),a=_t(e,t("rail.ungrouped")),o=kt(),[i,s]=j.default.useState(""),c=n.view==="cockpit"?"cockpit":"board",l=n.filter==="changed"&&!r?"all":n.filter,b=a.projects.find(v=>v.id===n.project)??null,m=G(V,v=>{let O=null;for(let[$,x]of Object.entries(v.windows))(O===null||x.z>O.z)&&(O={id:$,z:x.z});return O?.id??null}),h=G(V,v=>v.windows),f=j.default.useMemo(()=>Mt(a.projects,h),[a.projects,h]),[y,w]=j.default.useState(c==="cockpit");j.default.useEffect(()=>{if(c==="cockpit")return w(!0);if(y||Object.keys(h).length===0)return;let v=window.requestIdleCallback??(E=>window.setTimeout(E,1)),O=window.cancelIdleCallback??window.clearTimeout,$,x=window.setTimeout(()=>{$=v(()=>w(!0))},1200);return()=>{window.clearTimeout(x),$!==void 0&&O($)}},[c,y,h]);let k=a.byAgentId,C=j.default.useMemo(()=>({open:(v,O)=>{let $=O??k.get(v.id)?.project;if(!$){he(v.id);return}ae($.id,v.id,v.label??v.title),U.patch({view:"cockpit"})},openFull:v=>he(v.id),preview:(v,O)=>{let $=O??k.get(v.id)?.project;if(!$)return ye(v.id);ae($.id,v.id,v.title,{drawerOpen:!0}),U.patch({view:"cockpit"})},selectProject:v=>U.patch({project:v}),pop:(v,O)=>{ae(v.id,O?.id),U.patch({view:"cockpit"})},newSession:v=>dt(v.id===fe?void 0:v.id)}),[k]),A=j.default.useMemo(()=>({SessionProvider:e.SessionProvider,renderSlot:e.renderSlot,renderFactorySlot:e.renderFactorySlot}),[e.SessionProvider,e.renderSlot,e.renderFactorySlot]),_=v=>U.patch({filter:v}),D=v=>{if(c==="cockpit"&&v!==null){ae(v);return}U.patch({project:v})},W=null;return c==="cockpit"?W=null:b?W=j.default.createElement(Rt,{key:b.id,project:b,props:e,now:o,query:i,filter:l,setFilter:_,actions:C,showArchived:n.showArchived,setShowArchived:v=>U.patch({showArchived:v})}):W=j.default.createElement(Lt,{model:a,query:i,filter:l,now:o,actions:C,setFilter:_}),j.default.createElement(Me.Provider,{value:t},j.default.createElement("div",{className:"mc-app","data-view":c},j.default.createElement("style",null,gt),j.default.createElement(tn,{model:a,selected:c==="cockpit"?m:b?.id??null,onSelect:D,collapsed:n.railCollapsed,now:o,glow:c==="cockpit"?f:void 0}),j.default.createElement("main",{className:"mc-main"},j.default.createElement(ia,{view:c,setView:v=>U.patch({view:v}),query:i,setQuery:s,filter:l,setFilter:_}),j.default.createElement(nn,{model:a,recap:r,filter:l,setFilter:v=>U.patch({filter:v})}),j.default.createElement("div",{className:"mc-stage"},W,y?j.default.createElement("div",{className:"mc-cockpit-layer","data-active":c==="cockpit"?"":void 0,"aria-hidden":c!=="cockpit"},j.default.createElement(Xt,{model:a,kit:A,active:c==="cockpit",statuses:f})):null))))}var rn="mission-control",oa=1800*1e3,sa=60*1e3;function la({size:e=16,active:t}){return on.default.createElement(zt,{size:e,active:t})}function tt(){if(typeof document<"u"&&document.visibilityState!=="visible")return;let e=Date.now(),{lastSeen:t,recap:n}=Z.get();t>0&&e-t>oa?Z.patch({lastSeen:e,recap:{since:n?.since??t,at:e}}):Z.patch({lastSeen:e})}var ca=["slots","locale","sessions","uiWorkspace"];function da(e){if(ve.ctx=e,e.effect(()=>()=>{ve.ctx===e&&(ve.ctx=void 0)},"mission-control: runtime"),e.effect(()=>e.locale.register(xe,ct),"mission-control: locale"),Ot()){e.effect(()=>It(e),"mission-control: embedded window");return}U.patch({filter:"all"}),e.effect(()=>{tt();let t=()=>tt(),n=a=>ft.forEach(o=>o.syncFromStorage(a)),r=window.setInterval(tt,sa);return document.addEventListener("visibilitychange",t),window.addEventListener("storage",n),()=>{window.clearInterval(r),document.removeEventListener("visibilitychange",t),window.removeEventListener("storage",n)}},"mission-control: presence"),e.slots.inject("main",()=>e.slots.register({name:"main",key:rn,locale:xe},an)),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:rn,order:4,locale:xe,label:()=>e.locale.bind(xe)("panel")},la))}
return module.exports}})
