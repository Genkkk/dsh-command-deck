window.__ModuleLoader__.load({id:"dsh-mission-control",factory:(require)=>{const module={exports:{}};const exports=module.exports;
var Lt=Object.create;var be=Object.defineProperty;var It=Object.getOwnPropertyDescriptor;var Tt=Object.getOwnPropertyNames;var Dt=Object.getPrototypeOf,Wt=Object.prototype.hasOwnProperty;var Ot=(e,t)=>{for(var n in t)be(e,n,{get:t[n],enumerable:!0})},Be=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of Tt(t))!Wt.call(e,a)&&a!==n&&be(e,a,{get:()=>t[a],enumerable:!(r=It(t,a))||r.enumerable});return e};var B=(e,t,n)=>(n=e!=null?Lt(Dt(e)):{},Be(t||!e||!e.__esModule?be(n,"default",{value:e,enumerable:!0}):n,e)),$t=e=>Be(be({},"__esModule",{value:!0}),e);var Sn={};Ot(Sn,{apply:()=>Nn,inject:()=>kn});module.exports=$t(Sn);var Et=B(require("react"),1);var ze=B(require("react"),1),ce="mission-control",Ht={panel:"指挥台",title:"指挥台","view.board":"看板","view.cockpit":"驾驶舱","search.placeholder":"搜索项目或会话","filter.all":"全部","filter.needs":"需要你","filter.running":"进行中","filter.unread":"新回复","filter.changed":"有变化","col.needs":"需要你","col.running":"进行中","col.unread":"新回复","col.idle":"空闲","col.project":"项目","rail.all":"全部项目","rail.title":"项目","rail.collapse":"收起项目栏","rail.expand":"展开项目栏","rail.ungrouped":"未归属","preview.toggle":"应用预览","preview.title":"应用预览","preview.empty.title":"还没有预览地址","preview.empty.body":"为「{project}」添加一个本地或线上地址，比如 http://localhost:5173。","preview.noProject":"在左侧选择一个项目，即可预览它的网页。","preview.add":"添加地址","preview.addPlaceholder":"http://localhost:3000","preview.save":"添加","preview.cancel":"取消","preview.remove":"移除此地址","preview.reload":"刷新","preview.openExternal":"在新标签页打开","preview.close":"关闭预览","preview.invalid":"请输入 http(s) 地址","preview.resize":"拖动调整预览宽度","empty.noProjects.title":"还没有项目","empty.noProjects.body":"在左侧边栏添加一个工作区，它就会出现在这里。","empty.noMatch":"没有匹配「{query}」的项目或会话","empty.filter":"当前筛选下没有会话","cell.more":"+{count}","cell.empty":"—","chip.open":"在主视图打开","chip.pop":"在驾驶舱打开","pending.approval":"等待审批","pending.question":"等你回答","pending.generic":"等待你处理","meta.running":"运行中","meta.subagents":"{count} 个子 Agent","meta.subagentsRunning":"{running}/{count} 个子 Agent 运行中","meta.replied":"{time}回复","meta.updated":"{time}更新","meta.changed":"离开期间有变化","time.justNow":"刚刚","time.minutes":"{n} 分钟前","time.hours":"{n} 小时前","time.days":"{n} 天前","time.weeks":"{n} 周前","dur.minutes":"{n} 分钟","dur.hours":"{n} 小时","dur.days":"{n} 天","project.back":"全部项目","project.active":"活跃","project.idle":"空闲 · {count}","project.archived":"已归档 · {count}","project.showArchived":"显示已归档","project.hideArchived":"隐藏已归档","project.noActive":"这个项目目前没有活跃的 Agent。","project.newSession":"新会话","project.openCockpit":"在驾驶舱打开","project.summary":"{sessions} 个会话 · 最近活动 {time}","card.goal":"目标","card.now":"正在做","card.lastAsk":"最近的请求","card.lastReply":"最近的回复","card.progress":"{done}/{total} 项","card.subagents":"子 Agent","card.loading":"正在读取进度…","card.open":"主视图","card.cockpit":"在驾驶舱对话","tree.expand":"展开下级","tree.collapse":"收起下级","tree.loading":"加载中…","tree.none":"没有下级 Agent","tree.done":"已完成","tree.failed":"未正常结束","tree.running":"运行中","recap.welcome":"欢迎回来","recap.away":"你离开了 {duration}，期间 {count} 个会话有更新","recap.none":"你离开了 {duration}，期间没有新的变化","recap.needs":"{count} 个需要你","recap.unread":"{count} 个新回复","recap.running":"{count} 个仍在进行","recap.showChanged":"只看变化","recap.showAll":"显示全部","recap.ack":"全部确认","cockpit.empty.title":"驾驶舱是空的","cockpit.empty.body":"从看板里选择「在驾驶舱打开」，或点击上方缩略条中的项目，把它们放到画布上并行对话。","cockpit.add":"添加项目窗口","cockpit.tile":"平铺","cockpit.close":"关闭窗口","cockpit.maximize":"最大化","cockpit.restore":"还原","cockpit.closed":"已关闭「{project}」","cockpit.undo":"撤销","cockpit.pickSession":"切换会话","cockpit.noSession":"这个项目还没有会话","cockpit.startSession":"开始新会话","cockpit.newSession":"在此项目新建会话","cockpit.openFull":"在主视图打开","cockpit.loading":"正在连接会话…","cockpit.minimapHint":"点击定位窗口","cockpit.notOpen":"未打开","cockpit.openAll":"打开所有活跃项目","git.branch":"当前分支","git.switch":"切换分支","git.search":"搜索或输入新分支名","git.create":"新建并切换到 “{name}”","git.none":"没有匹配的分支","git.switching":"切换中…","git.dirty":"{count} 个未提交改动","git.dirtyNote":"有 {count} 个未提交改动，切换时会一并带到目标分支；冲突时 Git 会拒绝切换。","git.busy":"Agent 正在运行，切换分支可能打断它正在进行的修改。","git.error.invalid-branch":"分支名不合法","git.error.invalid-cwd":"找不到该会话的工作目录","git.error.unavailable":"宿主未加载分支服务，请重启 DSH 后再试","git.error.network":"无法连接到宿主"},Fe={panel:"Mission control",title:"Mission control","view.board":"Board","view.cockpit":"Cockpit","search.placeholder":"Search projects or sessions","filter.all":"All","filter.needs":"Needs you","filter.running":"Running","filter.unread":"New replies","filter.changed":"Changed","col.needs":"Needs you","col.running":"Running","col.unread":"New replies","col.idle":"Idle","col.project":"Project","rail.all":"All projects","rail.title":"Projects","rail.collapse":"Collapse project list","rail.expand":"Expand project list","rail.ungrouped":"Ungrouped","preview.toggle":"App preview","preview.title":"App preview","preview.empty.title":"No preview address yet","preview.empty.body":"Add a local or deployed address for “{project}”, such as http://localhost:5173.","preview.noProject":"Select a project on the left to preview its web app.","preview.add":"Add address","preview.addPlaceholder":"http://localhost:3000","preview.save":"Add","preview.cancel":"Cancel","preview.remove":"Remove this address","preview.reload":"Reload","preview.openExternal":"Open in a new tab","preview.close":"Close preview","preview.invalid":"Enter an http(s) address","preview.resize":"Drag to resize the preview","empty.noProjects.title":"No projects yet","empty.noProjects.body":"Add a workspace from the left sidebar and it will appear here.","empty.noMatch":"No project or session matches “{query}”","empty.filter":"No sessions match this filter","cell.more":"+{count}","cell.empty":"—","chip.open":"Open in main view","chip.pop":"Open in cockpit","pending.approval":"Awaiting approval","pending.question":"Waiting for your answer","pending.generic":"Waiting for you","meta.running":"Running","meta.subagents":"{count} subagents","meta.subagentsRunning":"{running}/{count} subagents running","meta.replied":"Replied {time}","meta.updated":"Updated {time}","meta.changed":"Changed while you were away","time.justNow":"just now","time.minutes":"{n}m ago","time.hours":"{n}h ago","time.days":"{n}d ago","time.weeks":"{n}w ago","dur.minutes":"{n} min","dur.hours":"{n} h","dur.days":"{n} days","project.back":"All projects","project.active":"Active","project.idle":"Idle · {count}","project.archived":"Archived · {count}","project.showArchived":"Show archived","project.hideArchived":"Hide archived","project.noActive":"No agent is active in this project right now.","project.newSession":"New session","project.openCockpit":"Open in cockpit","project.summary":"{sessions} sessions · last activity {time}","card.goal":"Goal","card.now":"Working on","card.lastAsk":"Latest request","card.lastReply":"Latest reply","card.progress":"{done}/{total} done","card.subagents":"Subagents","card.loading":"Reading progress…","card.open":"Main view","card.cockpit":"Talk in cockpit","tree.expand":"Expand children","tree.collapse":"Collapse children","tree.loading":"Loading…","tree.none":"No child agents","tree.done":"Done","tree.failed":"Ended abnormally","tree.running":"Running","recap.welcome":"Welcome back","recap.away":"You were away for {duration}; {count} sessions changed","recap.none":"You were away for {duration}; nothing changed","recap.needs":"{count} need you","recap.unread":"{count} new replies","recap.running":"{count} still running","recap.showChanged":"Show changes only","recap.showAll":"Show everything","recap.ack":"Mark all seen","cockpit.empty.title":"The cockpit is empty","cockpit.empty.body":"Choose “Open in cockpit” on the board, or click a project in the strip above, to put it on the canvas and talk to several projects at once.","cockpit.add":"Add a project window","cockpit.tile":"Tile","cockpit.close":"Close window","cockpit.maximize":"Maximize","cockpit.restore":"Restore","cockpit.closed":"Closed “{project}”","cockpit.undo":"Undo","cockpit.pickSession":"Switch session","cockpit.noSession":"This project has no session yet","cockpit.startSession":"Start a session","cockpit.newSession":"New session in this project","cockpit.openFull":"Open in main view","cockpit.loading":"Connecting to the session…","cockpit.minimapHint":"Click to focus a window","cockpit.notOpen":"Not open","cockpit.openAll":"Open all active projects","git.branch":"Current branch","git.switch":"Switch branch","git.search":"Search or type a new branch name","git.create":"Create and switch to “{name}”","git.none":"No matching branch","git.switching":"Switching…","git.dirty":"{count} uncommitted changes","git.dirtyNote":"{count} uncommitted changes will carry over to the target branch; Git refuses the switch if they conflict.","git.busy":"The agent is running; switching branches may disrupt the edits it is making.","git.error.invalid-branch":"Invalid branch name","git.error.invalid-cwd":"This session’s working directory was not found","git.error.unavailable":"The Host has not loaded the branch service yet; restart DSH and try again","git.error.network":"Cannot reach the Host"},Ge={zh:Ht,en:Fe};function Ce(e,t){let n=Fe[e]??e;return t?n.replace(/\{(\w+)\}/g,(r,a)=>t[a]??`{${a}}`):n}var xe=ze.default.createContext(Ce);function L(){return ze.default.useContext(xe)}var Ae=B(require("react"),1),le={ctx:void 0,panelId:"mission-control"},Ut="missionControl";function ie(e){let t=le.ctx;if(t!==void 0)try{return t[e]??t.get?.(e)}catch{return}}function de(e){let t=ie("sessions"),n=ie("uiWorkspace");if(n===void 0)return;let r=t?.subagentAddress?.(e)??e;try{n.openSession(r)}catch(a){console.error("[mission-control] openSession failed",a)}}function Ve(e){let t=ie("uiWorkspace");try{t?.startSession(e)}catch(n){console.error("[mission-control] startSession failed",n)}}async function Ke(e){let t=ie("uiWorkspace");if(t!==void 0)return t.connectWorkspace(e)}function Ye(e){let t=ie("sessions");return t===void 0?Promise.resolve():t.refreshProjections(e).catch(()=>{})}function Xe(e){let[t,n]=Ae.default.useState(void 0);return Ae.default.useEffect(()=>{if(e===void 0){n(void 0);return}let r=ie("sessions");if(r===void 0)return;let a;try{let i=r.subagentAddress?.(e)??e;a=r.retain(i,{source:Ut})}catch(i){console.error("[mission-control] retain failed",i),n(void 0);return}return n(a),()=>{n(void 0),a.release()}},[e]),t}var Qe=B(require("react"),1),je="dsh-mission-control:v1:";function qe(e,t){try{let n=window.localStorage.getItem(je+e);if(n===null)return t;let r=JSON.parse(n);return t!==null&&typeof t=="object"&&!Array.isArray(t)?{...t,...r}:r}catch{return t}}function ve(e,t){let n=qe(e,t),r=new Set,a=()=>r.forEach(o=>o()),i={get:()=>n,set(o){let s=typeof o=="function"?o(n):o;if(!Object.is(s,n)){n=s;try{window.localStorage.setItem(je+e,JSON.stringify(n))}catch{}a()}},patch(o){i.set(s=>({...s,...typeof o=="function"?o(s):o}))},subscribe(o){return r.add(o),()=>r.delete(o)},syncFromStorage(o){o.key===je+e&&(n=qe(e,t),a())}};return i}function V(e,t=n=>n){return Qe.default.useSyncExternalStore(e.subscribe,()=>t(e.get()),()=>t(e.get()))}var $=ve("ui",{view:"board",railCollapsed:!1,preview:{board:!0,cockpit:!1},previewWidth:420,filter:"all",project:null,showArchived:!1}),F=ve("cockpit",{windows:{},z:1}),we=ve("previews",{}),K=ve("presence",{lastSeen:0,recap:null}),Je=[$,F,we,K];var z=B(require("react"),1);var Ze=`/* dsh-mission-control — every color is a host theme token; literals only for shadows' alpha. */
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
  contain: layout paint;
}
@keyframes mc-pop { from { opacity: 0; transform: scale(.97); } to { opacity: 1; transform: none; } }
.mc-win[data-focused] { box-shadow: 0 20px 48px -16px rgba(0,0,0,.36), 0 2px 8px rgba(0,0,0,.08), inset 0 0 0 .5px var(--dsw-alias-border-l3, var(--mc-line)); }
.mc-win[data-status='needs'] { box-shadow: 0 12px 32px -12px rgba(0,0,0,.28), 0 0 0 1.5px color-mix(in srgb, var(--mc-needs) 70%, transparent); }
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

/* ───────────── preview pane ───────────── */
.mc-preview {
  position: relative; flex: none; min-width: 300px; max-width: 70%; min-height: 0; display: flex; flex-direction: column;
  border-left: .5px solid var(--mc-line); background: var(--dsw-alias-bg-base);
}
.mc-preview__resize { position: absolute; left: -4px; top: 0; bottom: 0; width: 8px; cursor: ew-resize; z-index: 5; touch-action: none; }
.mc-preview__resize::after { content: ''; position: absolute; left: 3px; top: 0; bottom: 0; width: 2px; background: transparent; transition: background .15s; }
.mc-preview__resize:hover::after, .mc-preview__resize[data-active]::after { background: var(--mc-accent); }
.mc-preview__head { flex: none; display: flex; align-items: center; gap: 6px; height: 52px; padding: 0 8px 0 14px; }
[data-platform=darwin] .mc-preview__head { margin-top: var(--dsh-frame-top-clearance, 0px); }
.mc-preview__head .mc-select-wrap { flex: 1; min-width: 0; }
.mc-preview__head .mc-select { font-weight: 600; color: var(--dsw-alias-label-primary); font-size: 13px; }
.mc-preview__tabs { flex: none; display: flex; align-items: center; gap: 4px; padding: 0 10px 8px; overflow-x: auto; scrollbar-width: none; }
.mc-utab {
  display: inline-flex; align-items: center; gap: 4px; height: 26px; padding: 0 4px 0 10px; border: 0; border-radius: 13px;
  background: transparent; color: var(--dsw-alias-label-tertiary); font-size: 12px; cursor: pointer; white-space: nowrap; flex: none;
  font-family: var(--dsw-font-mono, ui-monospace, monospace);
}
.mc-utab:hover { background: var(--mc-hover); color: var(--dsw-alias-label-secondary); }
.mc-utab[aria-selected='true'] { background: var(--mc-surface-2); color: var(--dsw-alias-label-primary); box-shadow: inset 0 0 0 .5px var(--mc-line); }
.mc-utab__x { width: 18px; height: 18px; display: grid; place-items: center; border-radius: 9px; opacity: 0; }
.mc-utab:hover .mc-utab__x, .mc-utab[aria-selected='true'] .mc-utab__x { opacity: .7; }
.mc-utab__x:hover { opacity: 1; background: var(--mc-hover); }
.mc-urlform { display: flex; gap: 6px; padding: 0 10px 10px; }
.mc-urlform input {
  flex: 1; min-width: 0; height: 30px; padding: 0 10px; border: 0; border-radius: var(--mc-r-md); outline: none;
  background: var(--mc-surface-2); color: var(--dsw-alias-label-primary); font: inherit; font-size: 12.5px;
  font-family: var(--dsw-font-mono, ui-monospace, monospace); box-shadow: inset 0 0 0 .5px var(--mc-line);
}
.mc-urlform input[aria-invalid='true'] { box-shadow: inset 0 0 0 1px var(--dsw-alias-state-error-primary); }
.mc-preview__frame { flex: 1; min-height: 0; margin: 0 10px 10px; border-radius: var(--mc-r-lg); overflow: hidden; background: #fff; box-shadow: inset 0 0 0 .5px var(--mc-line); position: relative; }
.mc-preview__frame iframe { width: 100%; height: 100%; border: 0; display: block; background: #fff; }
.mc-preview__frame[data-dragging] iframe { pointer-events: none; }
.mc-preview .mc-empty { background: var(--dsw-alias-bg-base); }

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
`;var ye=B(require("react"),1);var X=["needs","running","unread","idle"],Re={needs:0,running:1,unread:2,idle:3},ne="__ungrouped__";function tt(e,t){return t?.pendingInteraction?"needs":t?.running??e?.running?"running":t?.completionUnread?"unread":"idle"}function Ft(e){return e?.origin==="subagent"||e?.parentId!==void 0&&e?.parentId!==null}function Gt(e,t,n){let r=e?.projectionValues?.subagentCatalog;if(!Array.isArray(r))return{children:[],running:0};let a=0;return{children:r.map(o=>{let s=t[o.id],l=n?.get?.(o.id),m=tt(s,l);return m==="running"&&(a+=1),{id:o.id,label:o.label||s?.projectionValues?.subagent?.label||s?.displayTitle||o.id.slice(0,8),mode:o.mode,createdAt:o.createdAt,status:m}}),running:a}}function Vt(e,t,n,r,a){let i=n?.get?.(e),o=tt(t,i),{children:s,running:l}=Gt(t,r,n),m=t.projectionValues?.goal;return{id:e,title:t.displayTitle||t.title||e.slice(0,8),status:o,pending:i?.pendingInteraction?.kind,updatedAt:t.updatedAt||0,cwd:t.cwd,archived:a.archived.has(e),pinned:a.pinned.has(e),changed:a.since>0&&(t.updatedAt||0)>a.since,goal:m?.goal?.objective??m?.goal?.text??void 0,children:s,childRunning:l}}function Kt(e,t){return Re[e.status]-Re[t.status]||(t.pinned?1:0)-(e.pinned?1:0)||t.updatedAt-e.updatedAt}function et(){return{needs:0,running:0,unread:0,idle:0}}function Yt(e){if(!e)return"";let t=String(e).split(/[\\/]+/).filter(Boolean);return t[t.length-1]||e}function Xt(e,t,n,r,a){let i=t?.byId??{},o={archived:new Set(e?.archivedSessionIds??[]),pinned:new Set(e?.pinnedSessionIds??[]),since:r??0},s=new Set,l=[],m=(c,w,D,j)=>{let T=[],u=[],C=et(),E=0,b=0;for(let f of j){let P=i[f];if(s.add(f),P===void 0||Ft(P)||P.blank)continue;let p=Vt(f,P,n,i,o);if(p.archived){u.push(p);continue}T.push(p),C[p.status]+=1,p.changed&&(b+=1),p.updatedAt>E&&(E=p.updatedAt)}return T.sort(Kt),u.sort((f,P)=>P.updatedAt-f.updatedAt),{id:c,title:w,path:D,agents:T,archived:u,counts:C,lastActivity:E,changed:b}};for(let c of e?.items??[])l.push(m(c.workspaceId,c.title||Yt(c.path),c.path,c.sessionIds??[]));let g=(t?.ids??[]).filter(c=>!s.has(c));if(g.length>0){let c=m(ne,a,"",g);c.agents.length+c.archived.length>0&&l.push(c)}let x=et(),v=0;for(let c of l){for(let w of X)x[w]+=c.counts[w];v+=c.changed}let _=new Map;for(let c of l)for(let w of c.agents)_.set(w.id,{agent:w,project:c});return{projects:l,totals:x,changed:v,byAgentId:_,ready:e?.phase==="ready"||(e?.items?.length??0)>0}}var Pe=e=>e;function nt(e,t){let n=e.useWorkspaces(Pe),r=e.useSessions(Pe),a=e.useSessionStatus(Pe),i=V(K,o=>o.recap?.since??0);return ye.default.useMemo(()=>Xt(n,r,a,i,t),[n,r,a,i,t])}function pe(e,t,n){if(!n)return!0;let r=n.toLowerCase();return e.title.toLowerCase().includes(r)||(e.path||"").toLowerCase().includes(r)?!0:t===void 0?e.agents.some(a=>a.title.toLowerCase().includes(r)):t.title.toLowerCase().includes(r)||(t.goal||"").toLowerCase().includes(r)}function _e(e,t){return t==="all"?!0:t==="changed"?e.changed:e.status===t}function at(e=3e4){let[t,n]=ye.default.useState(()=>Date.now());return ye.default.useEffect(()=>{let r=window.setInterval(()=>n(Date.now()),e);return()=>window.clearInterval(r)},[e]),t}function G(e,t,n=Date.now()){if(!t)return"";let r=Math.max(0,n-t),a=Math.floor(r/6e4);if(a<1)return e("time.justNow");if(a<60)return e("time.minutes",{n:a});let i=Math.floor(a/60);if(i<24)return e("time.hours",{n:i});let o=Math.floor(i/24);return o<14?e("time.days",{n:o}):e("time.weeks",{n:Math.floor(o/7)})}function rt(e,t){let n=Math.max(1,Math.round(t/6e4));if(n<60)return e("dur.minutes",{n});let r=Math.round(n/60);return r<48?e("dur.hours",{n:r}):e("dur.days",{n:Math.round(r/24)})}function ke(e,t){return e(t==="approval"?"pending.approval":t==="question"?"pending.question":"pending.generic")}var oe=340,se=260,H=12,Y={width:1100,height:680};function Ne(e,t=Y){let n=Math.max(oe,Math.min(e.w,t.width)),r=Math.max(se,Math.min(e.h,t.height)),a=Math.max(0,Math.min(e.x,t.width-Math.min(n,t.width))),i=Math.max(0,Math.min(e.y,t.height-Math.min(r,t.height)));return{x:a,y:i,w:n,h:r}}function qt(e){let t=Object.keys(e.windows).length,n=Math.min(560,Math.max(oe,Math.round(Y.width*.46))),r=Math.min(640,Math.max(se,Y.height-40)),a=28,i=(H+t*a)%Math.max(1,Y.width-n),o=(H+t*a)%Math.max(1,Y.height-r);return{x:i,y:o,w:n,h:r}}function R(e,t,n){F.set(r=>{let a=r.z+1,i=r.windows[e],o=i?{...i,z:a,sessionId:t??i.sessionId,sessionLabel:t?n:i.sessionLabel}:{...qt(r),z:a,max:!1,sessionId:t,sessionLabel:n};return{...r,z:a,windows:{...r.windows,[e]:o}}})}function me(e){F.set(t=>{let n=t.windows[e];if(!n)return t;let r=Math.max(0,...Object.values(t.windows).map(i=>i.z));if(n.z===r)return t;let a=t.z+1;return{...t,z:a,windows:{...t.windows,[e]:{...n,z:a}}}})}function ee(e,t){F.set(n=>{let r=n.windows[e];return r?{...n,windows:{...n.windows,[e]:{...r,...t}}}:n})}function it(e){let t=F.get().windows[e];return F.set(n=>{let{[e]:r,...a}=n.windows;return{...n,windows:a}}),t}function Ee(e,t){F.set(n=>({...n,z:n.z+1,windows:{...n.windows,[e]:{...t,z:n.z+1}}}))}function Le(e){let t=e.filter(m=>F.get().windows[m]),n=t.length;if(n===0)return;let{width:r,height:a}=Y,i=Math.max(1,Math.round(Math.sqrt(n*r/Math.max(1,a)/1.2)));for(i=Math.min(i,n);i>1&&(r-H*(i+1))/i<oe;)i-=1;let o=Math.ceil(n/i),s=Math.floor((r-H*(i+1))/i),l=Math.max(se,Math.floor((a-H*(o+1))/o));F.set(m=>{let g={...m.windows};return t.forEach((x,v)=>{let _=v%i,c=Math.floor(v/i);g[x]={...g[x],max:!1,x:H+_*(s+H),y:H+c*(l+H),w:s,h:l}}),{...m,windows:g}})}var N=B(require("react"),1);var I=B(require("react"),1);var te=B(require("react"),1),Qt={board:"M3 4.5h4v11H3zM8.5 4.5h4v7h-4zM14 4.5h3v4.5h-3z",cockpit:"M3 4h9v7H3zM8 9h9v7H8z",search:"M9 15a6 6 0 1 1 0-12 6 6 0 0 1 0 12zM13.5 13.5 17 17",preview:"M3 4.5h14v11H3zM3 7.5h14M5.5 6h.01M7.5 6h.01",sidebar:"M3 4h14v12H3zM7.5 4v12",close:"M5.5 5.5l9 9M14.5 5.5l-9 9",plus:"M10 4.5v11M4.5 10h11",chevronRight:"M8 5l5 5-5 5",chevronDown:"M5 8l5 5 5-5",chevronLeft:"M12 5l-5 5 5 5",external:"M11 4h5v5M16 4l-7 7M14 11.5V16H4V6h4.5",reload:"M15.5 10a5.5 5.5 0 1 1-1.7-4M15.5 4v3.5H12",maximize:"M4 8V4h4M16 8V4h-4M4 12v4h4M16 12v4h-4",restore:"M8 4v4H4M12 4v4h4M8 16v-4H4M12 16v-4h4",arrowUpRight:"M6 14L14 6M7 6h7v7",tile:"M3.5 3.5h5.5v5.5H3.5zM11 3.5h5.5v5.5H11zM3.5 11h5.5v5.5H3.5zM11 11h5.5v5.5H11z",check:"M4.5 10.5l3.5 3.5 7.5-8",archive:"M3.5 4.5h13v3h-13zM4.5 7.5v8h11v-8M8 10.5h4",folder:"M3 5.5h5l1.5 1.5H17v8.5H3z",spark:"M10 3v4M10 13v4M3 10h4M13 10h4",trash:"M4.5 6h11M8 6V4.5h4V6M6 6l.7 9.5h6.6L14 6",dots:"M5 10h.01M10 10h.01M15 10h.01",sessions:"M4 5h12M4 10h12M4 15h7",branch:"M6 4v8.5M6 12.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM14 7.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM14 7.5c0 3-3 3.5-8 5",grip:"M7.5 5h.01M12.5 5h.01M7.5 10h.01M12.5 10h.01M7.5 15h.01M12.5 15h.01"};function y({name:e,size:t=16,className:n,strokeWidth:r=1.5}){let a=Qt[e];return te.default.createElement("svg",{className:n,width:t,height:t,viewBox:"0 0 20 20",fill:"none",stroke:"currentColor",strokeWidth:r,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false"},te.default.createElement("path",{d:a}))}function ot({size:e=16,active:t}){return te.default.createElement("svg",{width:e,height:e,viewBox:"0 0 20 20",fill:"none","aria-hidden":"true",focusable:"false"},te.default.createElement("rect",{x:"3",y:"3.5",width:"6",height:"5.5",rx:"1.6",stroke:"currentColor",strokeWidth:"1.5"}),te.default.createElement("rect",{x:"11",y:"3.5",width:"6",height:"5.5",rx:"1.6",stroke:"currentColor",strokeWidth:"1.5"}),te.default.createElement("rect",{x:"3",y:"11",width:"6",height:"5.5",rx:"1.6",stroke:"currentColor",strokeWidth:"1.5"}),te.default.createElement("rect",{x:"11",y:"11",width:"6",height:"5.5",rx:"1.6",fill:t?"currentColor":"none",stroke:"currentColor",strokeWidth:"1.5"}))}function st(e){let[t,n]=I.default.useState(0);return I.default.useLayoutEffect(()=>{let r=e.current;if(!r)return;n(r.getBoundingClientRect().width);let a=new ResizeObserver(i=>{for(let o of i)n(o.contentRect.width)});return a.observe(r),()=>a.disconnect()},[e]),t}function U({status:e}){return I.default.createElement("span",{className:"mc-dot","data-status":e})}function Jt(e,t,n){return t.status==="needs"?ke(e,t.pending):t.status==="running"?t.children.length>0&&t.childRunning>0?e("meta.subagentsRunning",{running:t.childRunning,count:t.children.length}):e("meta.running"):t.status==="unread"?e("meta.replied",{time:G(e,t.updatedAt,n)}):G(e,t.updatedAt,n)}function Ie({agent:e,now:t,onOpen:n,onFull:r,compact:a}){let i=L(),o=Jt(i,e,t);return I.default.createElement("div",{className:"mc-chip",role:"button",tabIndex:0,"data-status":e.status,"data-compact":a?"":void 0,title:`${e.title}
${o}${e.changed?`
${i("meta.changed")}`:""}`,onClick:()=>n(e),onKeyDown:s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),n(e))}},I.default.createElement(U,{status:e.status}),I.default.createElement("span",{className:"mc-chip__body"},I.default.createElement("span",{className:"mc-chip__title mc-ellipsis"},e.title),I.default.createElement("span",{className:"mc-chip__meta mc-ellipsis"},o)),r?I.default.createElement("button",{type:"button",className:"mc-icon-btn mc-icon-btn--sm mc-chip__pop","aria-label":i("chip.open"),title:i("chip.open"),onClick:s=>{s.stopPropagation(),r(e)}},I.default.createElement(y,{name:"arrowUpRight",size:14})):I.default.createElement("span",null),e.changed?I.default.createElement("span",{className:"mc-changed","aria-label":i("meta.changed")}):null)}function q({icon:e="board",title:t,body:n,children:r}){return I.default.createElement("div",{className:"mc-empty"},I.default.createElement("div",{className:"mc-empty__box"},I.default.createElement("div",{className:"mc-empty__art"},I.default.createElement(y,{name:e,size:26,strokeWidth:1.3})),t?I.default.createElement("div",{className:"mc-empty__title"},t):null,n?I.default.createElement("div",{className:"mc-empty__body"},n):null,r))}function ct({counts:e}){return e.needs+e.running+e.unread+e.idle===0?null:I.default.createElement("div",{className:"mc-heat","aria-hidden":"true"},["needs","running","unread","idle"].map(n=>e[n]>0?I.default.createElement("span",{key:n,"data-status":n,style:{flex:e[n]}}):null))}function ue({value:e,onChange:t,children:n,label:r,className:a}){return I.default.createElement("span",{className:`mc-select-wrap ${a??""}`},I.default.createElement("select",{className:"mc-select","aria-label":r,value:e,onChange:i=>t(i.target.value)},n),I.default.createElement(y,{name:"chevronDown",size:12}))}var Zt=2,lt=4,Rt=760;function en(e,t,n){return N.default.useMemo(()=>{let r=[];for(let a of e.projects){let i=t?pe(a,void 0,t):!0,o=t?a.title.toLowerCase().includes(t.toLowerCase())||(a.path||"").toLowerCase().includes(t.toLowerCase()):!0,s=a.agents.filter(m=>_e(m,n)&&(!t||o||pe(a,m,t)));if(!i||n!=="all"&&s.length===0)continue;let l={needs:[],running:[],unread:[],idle:[]};for(let m of s)l[m.status].push(m);r.push({project:a,groups:l,agents:s})}return r},[e,t,n])}function tn({status:e,agents:t,now:n,actions:r,project:a}){let i=L(),[o,s]=N.default.useState(!1),l=e==="idle"?Zt:lt,m=o?t:t.slice(0,l),g=t.length-m.length;return N.default.createElement("div",{className:"mc-cell","data-status":e,"data-filled":t.length>0?"":void 0},t.length===0?N.default.createElement("span",{className:"mc-cell__empty"},i("cell.empty")):null,m.map(x=>N.default.createElement(Ie,{key:x.id,agent:x,now:n,compact:e==="idle",onOpen:v=>r.open(v,a),onFull:r.openFull})),g>0?N.default.createElement("button",{type:"button",className:"mc-more",onClick:()=>e==="idle"?r.selectProject(a.id):s(!0)},i("cell.more",{count:g})):null)}function dt({project:e,now:t,onSelect:n}){let r=L();return N.default.createElement("button",{type:"button",className:"mc-proj",onClick:()=>n(e.id),title:e.path||e.title},N.default.createElement("span",{className:"mc-proj__name"},N.default.createElement("span",{className:"mc-ellipsis"},e.title),N.default.createElement(y,{name:"chevronRight",size:13})),e.path?N.default.createElement("span",{className:"mc-proj__path mc-ellipsis"},Te(e.path)):null,N.default.createElement("span",{className:"mc-proj__meta mc-ellipsis"},e.lastActivity?G(r,e.lastActivity,t):""),N.default.createElement(ct,{counts:e.counts}))}function Te(e){if(!e)return"";let t=e.match(/^\/(Users|home)\/[^/]+/);return t?`~${e.slice(t[0].length)}`:e}function nn({rows:e,totals:t,now:n,actions:r}){let a=L();return N.default.createElement("div",{className:"mc-matrix",role:"table"},N.default.createElement("div",{className:"mc-matrix__head",role:"columnheader"},a("col.project")),X.map(i=>N.default.createElement("div",{key:i,className:"mc-matrix__head",role:"columnheader","data-status":i,"data-hot":i==="needs"&&t.needs>0?"":void 0},N.default.createElement(U,{status:i}),a(`col.${i}`),N.default.createElement("span",{className:"mc-count"},t[i]))),e.map(({project:i,groups:o})=>N.default.createElement("div",{key:i.id,className:"mc-row",role:"row"},N.default.createElement(dt,{project:i,now:n,onSelect:r.selectProject}),X.map(s=>N.default.createElement(tn,{key:s,status:s,agents:o[s],now:n,actions:r,project:i})))))}function an({rows:e,now:t,actions:n}){let r=L();return N.default.createElement("div",{className:"mc-cards"},e.map(({project:a,groups:i})=>N.default.createElement("div",{key:a.id,className:"mc-pcard"},N.default.createElement(dt,{project:a,now:t,onSelect:n.selectProject}),X.map(o=>{let s=i[o];if(s.length===0)return null;let l=o==="idle"?[]:s.slice(0,lt);return N.default.createElement("div",{key:o,className:"mc-pcard__group"},N.default.createElement("div",{className:"mc-pcard__label"},N.default.createElement(U,{status:o}),r(`col.${o}`),N.default.createElement("span",{className:"mc-count"},s.length)),l.map(m=>N.default.createElement(Ie,{key:m.id,agent:m,now:t,onOpen:g=>n.open(g,a),onFull:n.openFull})),s.length>l.length&&o!=="idle"?N.default.createElement("button",{type:"button",className:"mc-more",onClick:()=>n.selectProject(a.id)},r("cell.more",{count:s.length-l.length})):null)}))))}function pt({model:e,query:t,filter:n,now:r,actions:a}){let i=L(),o=N.default.useRef(null),s=st(o),l=en(e,t,n),m=N.default.useMemo(()=>{let x={needs:0,running:0,unread:0,idle:0};for(let v of l)for(let _ of X)x[_]+=v.groups[_].length;return x},[l]),g;return e.projects.length===0?g=N.default.createElement(q,{icon:"folder",title:i("empty.noProjects.title"),body:i("empty.noProjects.body")}):l.length===0?g=N.default.createElement(q,{icon:"search",title:t?i("empty.noMatch",{query:t}):i("empty.filter")}):s>0&&s<Rt?g=N.default.createElement(an,{rows:l,now:r,actions:a}):g=N.default.createElement(nn,{rows:l,totals:m,now:r,actions:a}),N.default.createElement("div",{ref:o,className:"mc-board mc-scroll"},g)}var h=B(require("react"),1);var A=B(require("react"),1);var rn="api/mission-control.git";async function mt(e,t){let n;try{n=await fetch(rn,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(e),credentials:"same-origin",signal:t})}catch(r){if(t?.aborted)throw r;return{ok:!1,error:"network"}}if(n.status===404)return{ok:!1,error:"unavailable"};try{return await n.json()}catch{return{ok:!1,error:`http-${n.status}`}}}function ut(e,t){return mt({op:"status",cwd:e},t)}function ht(e,t,n,r){return mt({op:"switch",cwd:e,branch:t,create:!!n},r)}var on=2e4;function gt({cwd:e,busy:t}){let n=L(),[r,a]=A.default.useState(null),[i,o]=A.default.useState(!1),[s,l]=A.default.useState(""),[m,g]=A.default.useState(null),[x,v]=A.default.useState(null),[_,c]=A.default.useState(0),w=A.default.useRef(null),D=A.default.useRef(null),j=A.default.useCallback(async p=>{if(e)try{let k=await ut(e,p);p?.aborted||a(k)}catch{}},[e]);if(A.default.useEffect(()=>{a(null);let p=new AbortController;j(p.signal);let k=window.setInterval(()=>{document.visibilityState==="visible"&&j(p.signal)},on);return()=>{p.abort(),window.clearInterval(k)}},[j]),A.default.useEffect(()=>{if(!i)return;j(),l(""),v(null),c(0),window.requestAnimationFrame(()=>D.current?.focus());let p=k=>{w.current?.contains(k.target)||o(!1)};return document.addEventListener("pointerdown",p,!0),()=>document.removeEventListener("pointerdown",p,!0)},[i,j]),!e||r===null||!r.ok||!r.repo)return null;let T=r.branch??(r.head?`@${r.head}`:"?"),u=s.trim(),C=(r.branches??[]).filter(p=>!u||p.name.toLowerCase().includes(u.toLowerCase())),E=(r.branches??[]).some(p=>p.name===u),b=C.map(p=>({kind:"switch",name:p.name,committedAt:p.committedAt}));u&&!E&&b.push({kind:"create",name:u});let f=async p=>{if(!p||m)return;if(p.kind==="switch"&&p.name===r.branch){o(!1);return}g(p.name),v(null);let k=await ht(e,p.name,p.kind==="create");g(null),k.repo&&a({...k,ok:!0}),k.ok?o(!1):v(k.message||n(`git.error.${k.error}`)||k.error)},P=p=>{p.key==="Escape"?(p.preventDefault(),o(!1)):p.key==="ArrowDown"?(p.preventDefault(),c(k=>Math.min(b.length-1,k+1))):p.key==="ArrowUp"?(p.preventDefault(),c(k=>Math.max(0,k-1))):p.key==="Enter"&&(p.preventDefault(),f(b[_]))};return A.default.createElement("span",{className:"mc-branch",ref:w},A.default.createElement("button",{type:"button",className:"mc-branch__btn","aria-haspopup":"listbox","aria-expanded":i,title:`${n("git.branch")}: ${T}${r.dirty?` · ${n("git.dirty",{count:r.dirty})}`:""}`,onClick:()=>o(p=>!p)},A.default.createElement(y,{name:"branch",size:13}),A.default.createElement("span",{className:"mc-ellipsis"},T),r.dirty?A.default.createElement("span",{className:"mc-branch__dirty","aria-label":n("git.dirty",{count:r.dirty})}):null),i?A.default.createElement("div",{className:"mc-branch__pop",role:"dialog","aria-label":n("git.switch")},A.default.createElement("input",{ref:D,className:"mc-branch__search",value:s,placeholder:n("git.search"),"aria-label":n("git.search"),onChange:p=>{l(p.target.value),c(0),v(null)},onKeyDown:P}),t?A.default.createElement("div",{className:"mc-branch__note","data-tone":"warn"},n("git.busy")):null,r.dirty?A.default.createElement("div",{className:"mc-branch__note"},n("git.dirtyNote",{count:r.dirty})):null,A.default.createElement("ul",{className:"mc-branch__list",role:"listbox"},b.length===0?A.default.createElement("li",{className:"mc-branch__empty"},n("git.none")):null,b.map((p,k)=>A.default.createElement("li",{key:`${p.kind}:${p.name}`,role:"option","aria-selected":k===_,className:"mc-branch__item","data-current":p.kind==="switch"&&p.name===r.branch?"":void 0,onPointerEnter:()=>c(k),onClick:()=>f(p)},A.default.createElement("span",{className:"mc-branch__mark"},p.kind==="create"?A.default.createElement(y,{name:"plus",size:12}):p.name===r.branch?A.default.createElement(y,{name:"check",size:12}):null),A.default.createElement("span",{className:"mc-ellipsis"},p.kind==="create"?n("git.create",{name:p.name}):p.name),A.default.createElement("span",{className:"mc-branch__time"},m===p.name?n("git.switching"):p.committedAt?G(n,p.committedAt):"")))),x?A.default.createElement("div",{className:"mc-branch__error",role:"alert"},x):null):null)}var he="mission-control.window",ft=6e3,De=18,xt={needs:"◆",running:"●",unread:"◉",idle:"○"};function ae(e){for(let t of X)if(e.counts[t]>0&&t!=="idle")return t;return"idle"}var sn=h.default.memo(function({sessionId:t,kit:n}){let r=L(),a=Xe(t);return a===void 0||!n.SessionProvider?h.default.createElement("div",{className:"mc-win__placeholder"},r("cockpit.loading")):h.default.createElement("div",{className:"mc-win__conv"},h.default.createElement(n.SessionProvider,{session:a},n.renderSlot(he,{})))});function cn(e,t,n,r,a){let{x:i,y:o,w:s,h:l}=t;if(e.includes("e")&&(s=Math.max(oe,Math.min(t.w+n,a.width-t.x))),e.includes("s")&&(l=Math.max(se,Math.min(t.h+r,a.height-t.y))),e.includes("w")){let m=Math.max(0,Math.min(t.x+n,t.x+t.w-oe));s=t.w+(t.x-m),i=m}if(e.includes("n")){let m=Math.max(0,Math.min(t.y+r,t.y+t.h-se));l=t.h+(t.y-m),o=m}return{x:i,y:o,w:s,h:l}}function bt(e,t){return e==="left"?{x:H,y:H,w:Math.floor(t.width/2-H*1.5),h:t.height-H*2}:e==="right"?{x:Math.ceil(t.width/2+H/2),y:H,w:Math.floor(t.width/2-H*1.5),h:t.height-H*2}:null}var ln=["n","s","e","w","ne","nw","se","sw"];function dn({project:e,win:t,bounds:n,focused:r,kit:a,onClose:i,setInteracting:o,setSnap:s}){let l=L(),[m,g]=h.default.useState(null),[x,v]=h.default.useState(!1),_=e.agents,c=t.sessionId??_[0]?.id,w=c&&!_.some(f=>f.id===c)?e.archived.find(f=>f.id===c)?.title??t.sessionLabel??c.slice(0,8):void 0,D=_.find(f=>f.id===c),j=D?.status??ae(e),T=t.max?{x:0,y:0,w:n.width,h:n.height}:m??Ne(t,n),u=()=>{v(!0),window.setTimeout(()=>v(!1),300)},C=(f,P)=>{if(f.button!==0)return;f.preventDefault(),f.stopPropagation(),me(e.id);let p={...T},k={x:f.clientX,y:f.clientY},O=f.currentTarget.closest(".mc-canvas").getBoundingClientRect(),W=f.currentTarget;W.setPointerCapture?.(f.pointerId);let Q=p,J=null,Z=!1,ge=!1;o(P==="move"?"move":"resize");let $e=re=>{let Se=re.clientX-k.x,Me=re.clientY-k.y;if(!(!Z&&Math.abs(Se)+Math.abs(Me)<3)){if(Z=!0,P==="move"){if(t.max){let Ue=Math.min(t.w,n.width);Q={x:Math.max(0,re.clientX-O.left-Ue/2),y:Math.max(0,re.clientY-O.top-18),w:Ue,h:Math.min(t.h,n.height)},ge||(ge=!0,ee(e.id,{max:!1}))}else Q=Ne({...p,x:p.x+Se,y:p.y+Me},n);let He=re.clientX-O.left;J=re.clientY-O.top<De/2?"max":He<De?"left":He>n.width-De?"right":null,s(J==="max"?{x:0,y:0,w:n.width,h:n.height}:bt(J,n))}else Q=cn(P,p,Se,Me,n);g(Q)}},fe=()=>{W.removeEventListener("pointermove",$e),W.removeEventListener("pointerup",fe),W.removeEventListener("pointercancel",fe),o(null),s(null),Z&&(J==="max"?ee(e.id,{max:!0}):J?(u(),ee(e.id,{...bt(J,n),max:!1})):ee(e.id,{...Q})),g(null)};W.addEventListener("pointermove",$e),W.addEventListener("pointerup",fe),W.addEventListener("pointercancel",fe)},E=()=>{u(),ee(e.id,{max:!t.max})},b=async()=>{try{let f=await Ke(e.id);f&&ee(e.id,{sessionId:f,sessionLabel:l("project.newSession")})}catch(f){console.error("[mission-control] connectWorkspace failed",f)}};return h.default.createElement("section",{className:"mc-win","data-focused":r?"":void 0,"data-status":j,"data-max":t.max?"":void 0,"data-animate":x?"":void 0,style:{left:T.x,top:T.y,width:T.w,height:T.h,zIndex:t.z},onPointerDownCapture:()=>me(e.id),"aria-label":e.title},h.default.createElement("header",{className:"mc-win__head",onPointerDown:f=>{f.target.closest("button, select, a, input, .mc-branch")||C(f,"move")},onDoubleClick:f=>{f.target.closest("button, select, .mc-branch")||E()}},h.default.createElement(U,{status:j}),h.default.createElement("span",{className:"mc-win__title mc-ellipsis",title:e.path||e.title},e.title),h.default.createElement("span",{className:"mc-win__sep"},"/"),h.default.createElement("span",{className:"mc-win__session"},_.length>0||w?h.default.createElement(ue,{label:l("cockpit.pickSession"),value:c??"",onChange:f=>ee(e.id,{sessionId:f,sessionLabel:void 0})},w?h.default.createElement("option",{value:c},`↳ ${w}`):null,_.map(f=>h.default.createElement("option",{key:f.id,value:f.id},`${xt[f.status]} ${f.title}`))):h.default.createElement("span",{className:"mc-muted mc-ellipsis"},l("cockpit.noSession"))),h.default.createElement(gt,{cwd:D?.cwd||e.path||void 0,busy:j==="running"}),h.default.createElement("span",{className:"mc-win__tools"},e.id!==ne?h.default.createElement("button",{type:"button",className:"mc-icon-btn",title:l("cockpit.newSession"),"aria-label":l("cockpit.newSession"),onClick:b},h.default.createElement(y,{name:"plus",size:15})):null,c?h.default.createElement("button",{type:"button",className:"mc-icon-btn",title:l("cockpit.openFull"),"aria-label":l("cockpit.openFull"),onClick:()=>de(c)},h.default.createElement(y,{name:"arrowUpRight",size:15})):null,h.default.createElement("button",{type:"button",className:"mc-icon-btn",title:t.max?l("cockpit.restore"):l("cockpit.maximize"),"aria-label":t.max?l("cockpit.restore"):l("cockpit.maximize"),onClick:E},h.default.createElement(y,{name:t.max?"restore":"maximize",size:15})),h.default.createElement("button",{type:"button",className:"mc-icon-btn",title:l("cockpit.close"),"aria-label":l("cockpit.close"),onClick:()=>i(e)},h.default.createElement(y,{name:"close",size:15})))),h.default.createElement("div",{className:"mc-win__body"},c?h.default.createElement(sn,{sessionId:c,kit:a}):h.default.createElement("div",{className:"mc-win__placeholder"},h.default.createElement("span",null,l("cockpit.noSession")),e.id!==ne?h.default.createElement("button",{type:"button",className:"mc-btn mc-btn--solid",onClick:b},l("cockpit.startSession")):null)),ln.map(f=>h.default.createElement("span",{key:f,className:"mc-handle","data-dir":f,onPointerDown:P=>C(P,f)})))}function pn({entries:e,bounds:t,focusedId:n}){let a=48/Math.max(1,t.height),i=Math.max(48,Math.min(180,Math.round(t.width*a))),o=i/Math.max(1,t.width);return h.default.createElement("div",{className:"mc-minimap",style:{width:i,height:48},"aria-hidden":"true"},e.map(({project:s,win:l,status:m})=>{let g=l.max?{x:0,y:0,w:t.width,h:t.height}:Ne(l,t);return h.default.createElement("span",{key:s.id,className:"mc-minimap__win","data-status":m,"data-focused":s.id===n?"":void 0,title:s.title,style:{left:g.x*o,top:g.y*a,width:Math.max(4,g.w*o),height:Math.max(4,g.h*a),zIndex:l.z},onClick:()=>me(s.id)})}))}function vt({model:e,kit:t}){let n=L(),r=V(F),a=h.default.useRef(null),[i,o]=h.default.useState({width:Y.width,height:Y.height}),[s,l]=h.default.useState(null),[m,g]=h.default.useState(null),[x,v]=h.default.useState(null);h.default.useLayoutEffect(()=>{let u=a.current;if(!u)return;let C=()=>{let b=u.getBoundingClientRect(),f={width:Math.round(b.width),height:Math.round(b.height)};Y.width=f.width,Y.height=f.height,o(f)};C();let E=new ResizeObserver(C);return E.observe(u),()=>E.disconnect()},[]),h.default.useEffect(()=>{if(!x)return;let u=window.setTimeout(()=>v(null),ft);return()=>window.clearTimeout(u)},[x]),h.default.useEffect(()=>{let u=a.current?.closest(".mc-app");u&&(s?u.setAttribute("data-interacting",s):u.removeAttribute("data-interacting"))},[s]);let _=h.default.useMemo(()=>new Map(e.projects.map(u=>[u.id,u])),[e.projects]),c=Object.entries(r.windows).map(([u,C])=>{let E=_.get(u);if(!E)return null;let b=E.agents.find(f=>f.id===C.sessionId)??E.agents[0];return{project:E,win:C,status:b?.status??ae(E)}}).filter(Boolean),w=c.reduce((u,C)=>u===null||C.win.z>u.win.z?C:u,null)?.project.id,D=e.projects.filter(u=>!r.windows[u.id]),j=D.filter(u=>u.counts.needs+u.counts.running+u.counts.unread>0),T=u=>{let C=it(u.id);C&&v({project:u,win:C,key:Date.now()})};return h.default.useEffect(()=>{let u=C=>{x&&(C.metaKey||C.ctrlKey)&&C.key.toLowerCase()==="z"&&!C.target.closest?.("input, textarea, [contenteditable]")&&(C.preventDefault(),Ee(x.project.id,x.win),v(null))};return window.addEventListener("keydown",u),()=>window.removeEventListener("keydown",u)},[x]),h.default.createElement("div",{className:"mc-cockpit"},h.default.createElement("div",{className:"mc-strip"},h.default.createElement(pn,{entries:c,bounds:i,focusedId:w}),h.default.createElement("div",{className:"mc-strip__tabs",role:"tablist"},c.slice().sort((u,C)=>e.projects.indexOf(u.project)-e.projects.indexOf(C.project)).map(({project:u,status:C})=>h.default.createElement("button",{key:u.id,type:"button",role:"tab",className:"mc-wtab","aria-current":u.id===w,onClick:()=>me(u.id),title:n("cockpit.minimapHint")},h.default.createElement(U,{status:C}),h.default.createElement("span",{className:"mc-ellipsis"},u.title),u.counts.needs>0?h.default.createElement("span",{className:"mc-pip","data-status":"needs"},u.counts.needs):null)),j.map(u=>h.default.createElement("button",{key:u.id,type:"button",className:"mc-wtab","data-closed":"",onClick:()=>R(u.id),title:n("cockpit.notOpen")},h.default.createElement(y,{name:"plus",size:12}),h.default.createElement(U,{status:ae(u)}),h.default.createElement("span",{className:"mc-ellipsis"},u.title)))),h.default.createElement("div",{className:"mc-strip__actions"},D.length>0?h.default.createElement(ue,{label:n("cockpit.add"),value:"",onChange:u=>u&&R(u)},h.default.createElement("option",{value:""},n("cockpit.add")),D.map(u=>h.default.createElement("option",{key:u.id,value:u.id},`${xt[ae(u)]} ${u.title}`))):null,h.default.createElement("button",{type:"button",className:"mc-icon-btn",title:n("cockpit.tile"),"aria-label":n("cockpit.tile"),disabled:c.length===0,onClick:()=>Le(c.map(u=>u.project.id))},h.default.createElement(y,{name:"tile",size:15})))),h.default.createElement("div",{className:"mc-canvas",ref:a,"data-interacting":s?"":void 0},m?h.default.createElement("div",{className:"mc-snap",style:{left:m.x,top:m.y,width:m.w,height:m.h}}):null,c.length===0?h.default.createElement(q,{icon:"cockpit",title:n("cockpit.empty.title"),body:n("cockpit.empty.body")},j.length>0?h.default.createElement("button",{type:"button",className:"mc-btn mc-btn--solid",style:{marginTop:8},onClick:()=>{j.forEach(u=>R(u.id)),window.requestAnimationFrame(()=>Le(j.map(u=>u.id)))}},n("cockpit.openAll")):null):null,c.map(({project:u,win:C})=>h.default.createElement(dn,{key:u.id,project:u,win:C,bounds:i,focused:u.id===w,kit:t,onClose:T,setInteracting:l,setSnap:g})),x?h.default.createElement("div",{className:"mc-toast",role:"status",key:x.key},h.default.createElement("span",null,n("cockpit.closed",{project:x.project.title})),h.default.createElement("button",{type:"button",className:"mc-btn mc-btn--outline",onClick:()=>{Ee(x.project.id,x.win),v(null)}},n("cockpit.undo")," ",h.default.createElement("span",{className:"mc-kbd"},"⌘Z")),h.default.createElement("span",{className:"mc-toast__bar"},h.default.createElement("span",{style:{animationDuration:`${ft}ms`}}))):null))}function mn(e){return e.renderSlot("conversation.session",{view:"chat"})}function wt({sessionId:e,useSession:t,useConversation:n,useSessions:r,renderFactorySlot:a}){let i=t(v=>v),o=n(v=>v.activeTargets?.size??0),s=r(v=>v.byId[e]?.blank),l=o>0||!i.blank&&!i.awaitingFirstTurn||i.running?"active":i.promptAttempted?"engaging":"blank",m=i.subagent?.address?.mode==="continuable"&&i.subagent.parentAvailable===void 0,g=l==="blank"&&i.openState==="loading"&&s!==!0||m,x=l==="blank"&&(i.openState==="open"||s===!0);return a("conversation.content",{variant:"embedded",phase:g?"settling":x?"hero":"active",hero:x},{slots:{views:mn}})}var d=B(require("react"),1);var We=Object.freeze({});function _t(e,t,n=!0){let r=e(s=>s.projectionsBySession?.[t]?.values??We),a=e(s=>s.projectionsBySession?.[t]?.state??"idle"),i=e(s=>s.byId?.[t]?.projectionValues??We);return d.default.useEffect(()=>{n&&t&&Ye(t)},[t,n]),{values:d.default.useMemo(()=>({...r,...i}),[r,i]),loading:n&&(a==="idle"||a==="loading")&&r===We}}function un(e){if(Array.isArray(e)){for(let t=e.length-1;t>=0;t-=1)if(e[t].prompt)return e[t].prompt}}function hn(e){if(Array.isArray(e)){for(let t=e.length-1;t>=0;t-=1)if(e[t].response)return e[t].response}}function kt({node:e,project:t,useSessions:n,statusOfChild:r,actions:a,depth:i}){let o=L(),[s,l]=d.default.useState(!1),{values:m,loading:g}=_t(n,e.id,s),x=m.subagentTiming,v=Array.isArray(m.subagentCatalog)?m.subagentCatalog:[],_=r(e.id,e.status),c="";return _==="running"?c=o("tree.running"):x?.lastTurnCompleted===!1?c=o("tree.failed"):x?.lastTurnCompleted===!0&&(c=o("tree.done")),d.default.createElement("li",{className:"mc-tree__node"},d.default.createElement("div",{className:"mc-tree__row"},d.default.createElement("button",{type:"button",className:"mc-tree__toggle","aria-expanded":s,"aria-label":o(s?"tree.collapse":"tree.expand"),title:o(s?"tree.collapse":"tree.expand"),onClick:()=>l(w=>!w)},d.default.createElement(y,{name:"chevronRight",size:12})),d.default.createElement(U,{status:_}),d.default.createElement("button",{type:"button",className:"mc-tree__label mc-ellipsis",title:e.label,onClick:()=>a.open({id:e.id,label:e.label},t)},e.label),e.mode&&e.mode!=="unknown"?d.default.createElement("span",{className:"mc-tree__mode"},e.mode):null,c?d.default.createElement("span",{className:"mc-tree__meta"},c):null),s?g?d.default.createElement("div",{className:"mc-tree__note"},o("tree.loading")):v.length===0?d.default.createElement("div",{className:"mc-tree__note"},o("tree.none")):d.default.createElement("ul",{className:"mc-tree"},v.map(w=>d.default.createElement(kt,{key:w.id,node:{id:w.id,label:w.label||w.id.slice(0,8),mode:w.mode,status:"idle"},project:t,useSessions:n,statusOfChild:r,actions:a,depth:i+1}))):null)}function gn({agent:e,project:t,useSessions:n,useSessionStatus:r,actions:a}){let i=r(l=>l),o=n(l=>l.byId),s=d.default.useCallback((l,m)=>{let g=i?.get?.(l);return g?.pendingInteraction?"needs":g?.running??o?.[l]?.running?"running":g?.completionUnread?"unread":m==="running"?"idle":m},[i,o]);return d.default.createElement("ul",{className:"mc-tree"},e.children.map(l=>d.default.createElement(kt,{key:l.id,node:l,project:t,useSessions:n,statusOfChild:s,actions:a,depth:0})))}function fn({agent:e,project:t,now:n,props:r,actions:a}){let i=L(),{values:o,loading:s}=_t(r.useSessions,e.id),l=Array.isArray(o.todos)?o.todos:[],m=l.filter(j=>j.status==="completed").length,g=l.find(j=>j.status==="in_progress"),x=o.turnOutline,v=un(x),_=hn(x),c=o.goal?.goal?.objective??e.goal,w=e.status,D=w==="needs"?ke(i,e.pending):i(`col.${w}`);return d.default.createElement("article",{className:"mc-acard","data-status":w},d.default.createElement("div",{className:"mc-acard__top"},d.default.createElement("span",{className:"mc-badge","data-status":w},d.default.createElement(U,{status:w}),D),e.changed?d.default.createElement("span",{className:"mc-badge",style:{color:"var(--mc-accent)"}},i("filter.changed")):null,d.default.createElement("span",{className:"mc-acard__time"},G(i,e.updatedAt,n))),d.default.createElement("h3",{className:"mc-acard__title",title:e.title},e.title),d.default.createElement("div",{className:"mc-facts"},c?d.default.createElement("div",{className:"mc-fact"},d.default.createElement("span",{className:"mc-fact__k"},i("card.goal")),d.default.createElement("span",{className:"mc-fact__v"},d.default.createElement("strong",null,c))):null,g?d.default.createElement("div",{className:"mc-fact"},d.default.createElement("span",{className:"mc-fact__k"},i("card.now")),d.default.createElement("span",{className:"mc-fact__v"},d.default.createElement("strong",null,g.content))):null,!g&&v?d.default.createElement("div",{className:"mc-fact"},d.default.createElement("span",{className:"mc-fact__k"},i("card.lastAsk")),d.default.createElement("span",{className:"mc-fact__v"},v)):null,_&&w!=="running"?d.default.createElement("div",{className:"mc-fact"},d.default.createElement("span",{className:"mc-fact__k"},i("card.lastReply")),d.default.createElement("span",{className:"mc-fact__v"},_)):null,s&&!c&&!v?d.default.createElement("div",{style:{display:"grid",gap:6},"aria-label":i("card.loading")},d.default.createElement("div",{className:"mc-skeleton",style:{width:"80%"}}),d.default.createElement("div",{className:"mc-skeleton",style:{width:"55%"}})):null),l.length>0?d.default.createElement("div",{className:"mc-progress"},d.default.createElement("div",{className:"mc-progress__bar"},d.default.createElement("div",{className:"mc-progress__fill",style:{width:`${m/l.length*100}%`}})),d.default.createElement("span",{className:"mc-count"},i("card.progress",{done:m,total:l.length}))):null,e.children.length>0?d.default.createElement("div",null,d.default.createElement("div",{className:"mc-section__head",style:{marginBottom:4}},i("card.subagents"),d.default.createElement("span",{className:"mc-count"},e.children.length)),d.default.createElement(gn,{agent:e,project:t,useSessions:r.useSessions,useSessionStatus:r.useSessionStatus,actions:a})):null,d.default.createElement("div",{className:"mc-acard__foot"},d.default.createElement("button",{type:"button",className:"mc-btn",onClick:()=>a.open(e,t)},d.default.createElement(y,{name:"cockpit",size:14}),i("card.cockpit")),d.default.createElement("button",{type:"button",className:"mc-btn",onClick:()=>a.openFull(e)},d.default.createElement(y,{name:"arrowUpRight",size:14}),i("card.open"))))}function yt({agent:e,project:t,now:n,onOpen:r,archived:a}){let i=L();return d.default.createElement("button",{type:"button",className:"mc-idle-row","data-archived":a?"":void 0,onClick:()=>r(e,t)},d.default.createElement(U,{status:e.status}),d.default.createElement("span",{className:"mc-ellipsis"},e.title),e.children.length>0?d.default.createElement("span",{className:"mc-muted mc-count"},"↳ ",e.children.length):d.default.createElement("span",null),d.default.createElement("span",{className:"mc-muted"},G(i,e.updatedAt,n)))}function Nt({project:e,props:t,now:n,query:r,filter:a,actions:i,showArchived:o,setShowArchived:s}){let l=L(),[m,g]=d.default.useState(!1),x=e.agents.filter(c=>_e(c,a)&&pe(e,c,r)),v=x.filter(c=>c.status!=="idle"),_=x.filter(c=>c.status==="idle");return d.default.createElement("div",{className:"mc-detail mc-scroll"},d.default.createElement("div",{className:"mc-detail__inner"},d.default.createElement("button",{type:"button",className:"mc-back",onClick:()=>i.selectProject(null)},d.default.createElement(y,{name:"chevronLeft",size:14}),l("project.back")),d.default.createElement("header",{className:"mc-detail__head"},d.default.createElement("div",{style:{minWidth:0}},d.default.createElement("h2",{className:"mc-detail__title mc-ellipsis"},e.title),e.path?d.default.createElement("div",{className:"mc-detail__path mc-ellipsis",title:e.path},Te(e.path)):null),d.default.createElement("div",{className:"mc-detail__actions"},e.id!=="__ungrouped__"?d.default.createElement("button",{type:"button",className:"mc-btn mc-btn--outline",onClick:()=>i.newSession(e)},d.default.createElement(y,{name:"plus",size:14}),l("project.newSession")):null,d.default.createElement("button",{type:"button",className:"mc-btn mc-btn--solid",onClick:()=>i.pop(e)},d.default.createElement(y,{name:"cockpit",size:14}),l("project.openCockpit")))),d.default.createElement("div",{className:"mc-stats"},["needs","running","unread","idle"].map(c=>d.default.createElement("div",{key:c,className:"mc-stat"},d.default.createElement(U,{status:c}),d.default.createElement("div",null,d.default.createElement("div",{className:"mc-stat__n"},e.counts[c]),d.default.createElement("div",{className:"mc-stat__l"},l(`col.${c}`)))))),d.default.createElement("section",{className:"mc-section"},d.default.createElement("div",{className:"mc-section__head"},l("project.active"),d.default.createElement("span",{className:"mc-count"},v.length)),v.length===0?d.default.createElement("div",{className:"mc-empty-note"},l("project.noActive")):d.default.createElement("div",{className:"mc-agents"},v.map(c=>d.default.createElement(fn,{key:c.id,agent:c,project:e,now:n,props:t,actions:i})))),_.length>0?d.default.createElement("section",{className:"mc-section"},d.default.createElement("button",{type:"button",className:"mc-section__head","aria-expanded":m,onClick:()=>g(c=>!c)},d.default.createElement(y,{name:"chevronDown",size:13}),l("project.idle",{count:_.length})),m?d.default.createElement("div",{className:"mc-idle-list"},_.map(c=>d.default.createElement(yt,{key:c.id,agent:c,project:e,now:n,onOpen:i.open}))):null):null,e.archived.length>0?d.default.createElement("section",{className:"mc-section"},d.default.createElement("button",{type:"button",className:"mc-section__head","aria-expanded":o,onClick:()=>s(!o)},d.default.createElement(y,{name:"chevronDown",size:13}),l("project.archived",{count:e.archived.length})),o?d.default.createElement("div",{className:"mc-idle-list"},e.archived.map(c=>d.default.createElement(yt,{key:c.id,agent:c,project:e,now:n,onOpen:i.open,archived:!0}))):null):null,e.agents.length===0&&e.archived.length===0?d.default.createElement(q,{icon:"sessions",title:l("cockpit.noSession")},d.default.createElement("button",{type:"button",className:"mc-btn mc-btn--solid",onClick:()=>i.newSession(e)},l("cockpit.startSession"))):null))}var S=B(require("react"),1);function bn(e){let t=e.trim();if(!t)return null;/^(localhost|127\.|0\.0\.0\.0|\[::1\])/i.test(t)||/^[\w.-]+:\d+/.test(t)?t=`http://${t}`:/^https?:\/\//i.test(t)||(t=`https://${t}`);try{let n=new URL(t);return n.protocol!=="http:"&&n.protocol!=="https:"?null:n.toString()}catch{return null}}function St(e){try{let t=new URL(e),n=t.pathname==="/"?"":t.pathname;return`${t.host}${n}`}catch{return e}}function Mt({model:e,projectId:t,setProjectId:n,onClose:r}){let a=L(),i=V($,p=>p.previewWidth),o=V(we,p=>t?p[t]:void 0),s=o?.urls??[],l=Math.min(o?.active??0,Math.max(0,s.length-1)),[m,g]=S.default.useState(!1),[x,v]=S.default.useState(""),[_,c]=S.default.useState(!1),[w,D]=S.default.useState(0),[j,T]=S.default.useState(!1),u=e.projects.find(p=>p.id===t);S.default.useEffect(()=>{g(!1),v(""),c(!1)},[t]);let C=p=>we.set(k=>({...k,[t]:p(k[t]??{urls:[],active:0})})),E=p=>{p.preventDefault();let k=bn(x);if(!k){c(!0);return}C(O=>{let W=O.urls.indexOf(k);return W>=0?{...O,active:W}:{urls:[...O.urls,k],active:O.urls.length}}),v(""),g(!1)},b=p=>C(k=>{let O=k.urls.filter((W,Q)=>Q!==p);return{urls:O,active:Math.max(0,Math.min(k.active,O.length-1))}}),f=p=>{p.preventDefault();let k=p.clientX,O=i,W=p.currentTarget;W.setPointerCapture?.(p.pointerId),T(!0);let Q=Math.max(320,window.innerWidth*.7),J=ge=>$.patch({previewWidth:Math.round(Math.max(300,Math.min(Q,O+(k-ge.clientX))))}),Z=()=>{W.removeEventListener("pointermove",J),W.removeEventListener("pointerup",Z),W.removeEventListener("pointercancel",Z),T(!1)};W.addEventListener("pointermove",J),W.addEventListener("pointerup",Z),W.addEventListener("pointercancel",Z)},P=s[l];return S.default.createElement("aside",{className:"mc-preview",style:{width:i},"aria-label":a("preview.title")},S.default.createElement("span",{className:"mc-preview__resize","data-active":j?"":void 0,role:"separator","aria-orientation":"vertical","aria-label":a("preview.resize"),title:a("preview.resize"),onPointerDown:f}),S.default.createElement("div",{className:"mc-preview__head"},S.default.createElement(y,{name:"preview",size:16}),S.default.createElement(ue,{label:a("preview.title"),value:t??"",onChange:p=>n(p||null)},u?null:S.default.createElement("option",{value:""},a("preview.title")),e.projects.map(p=>S.default.createElement("option",{key:p.id,value:p.id},p.title))),P?S.default.createElement(S.default.Fragment,null,S.default.createElement("button",{type:"button",className:"mc-icon-btn",title:a("preview.reload"),"aria-label":a("preview.reload"),onClick:()=>D(p=>p+1)},S.default.createElement(y,{name:"reload",size:15})),S.default.createElement("a",{className:"mc-icon-btn",href:P,target:"_blank",rel:"noreferrer",title:a("preview.openExternal"),"aria-label":a("preview.openExternal")},S.default.createElement(y,{name:"external",size:15}))):null,S.default.createElement("button",{type:"button",className:"mc-icon-btn",title:a("preview.close"),"aria-label":a("preview.close"),onClick:r},S.default.createElement(y,{name:"close",size:15}))),u?S.default.createElement(S.default.Fragment,null,S.default.createElement("div",{className:"mc-preview__tabs",role:"tablist"},s.map((p,k)=>S.default.createElement("button",{key:p,type:"button",role:"tab",className:"mc-utab","aria-selected":k===l,title:p,onClick:()=>C(O=>({...O,active:k}))},St(p),S.default.createElement("span",{className:"mc-utab__x",role:"button","aria-label":a("preview.remove"),title:a("preview.remove"),onClick:O=>{O.stopPropagation(),b(k)}},S.default.createElement(y,{name:"close",size:11})))),s.length>0&&!m?S.default.createElement("button",{type:"button",className:"mc-icon-btn mc-icon-btn--sm",title:a("preview.add"),"aria-label":a("preview.add"),onClick:()=>g(!0)},S.default.createElement(y,{name:"plus",size:14})):null),m||s.length===0?S.default.createElement("form",{className:"mc-urlform",onSubmit:E},S.default.createElement("input",{autoFocus:m,value:x,"aria-invalid":_,"aria-label":a("preview.add"),placeholder:a("preview.addPlaceholder"),title:_?a("preview.invalid"):void 0,onChange:p=>{v(p.target.value),c(!1)},onKeyDown:p=>{p.key==="Escape"&&g(!1)}}),S.default.createElement("button",{type:"submit",className:"mc-btn mc-btn--solid"},a("preview.save")),s.length>0?S.default.createElement("button",{type:"button",className:"mc-btn",onClick:()=>g(!1)},a("preview.cancel")):null):null,P?S.default.createElement("div",{className:"mc-preview__frame","data-dragging":j?"":void 0},S.default.createElement("iframe",{key:`${P}#${w}`,src:P,title:St(P),sandbox:"allow-scripts allow-same-origin allow-forms allow-popups allow-modals allow-downloads",allow:"clipboard-read; clipboard-write; fullscreen"})):S.default.createElement(q,{icon:"preview",title:a("preview.empty.title"),body:a("preview.empty.body",{project:u.title})})):S.default.createElement(q,{icon:"preview",body:a("preview.noProject")}))}var M=B(require("react"),1);function Ct({model:e,selected:t,onSelect:n,collapsed:r,now:a}){let i=L(),o=()=>$.patch(s=>({railCollapsed:!s.railCollapsed}));return r?M.default.createElement("nav",{className:"mc-rail","data-collapsed":"","aria-label":i("rail.title")},M.default.createElement("div",{className:"mc-rail__head"},M.default.createElement("button",{type:"button",className:"mc-icon-btn",onClick:o,title:i("rail.expand"),"aria-label":i("rail.expand")},M.default.createElement(y,{name:"sidebar",size:16}))),M.default.createElement("div",{className:"mc-rail__mini mc-scroll"},e.projects.map(s=>M.default.createElement("button",{key:s.id,type:"button",className:"mc-rail__mini-item","aria-current":t===s.id,title:s.title,onClick:()=>n(t===s.id?null:s.id)},(s.title.trim()[0]||"?").toUpperCase(),ae(s)!=="idle"?M.default.createElement(U,{status:ae(s)}):null)))):M.default.createElement("nav",{className:"mc-rail","aria-label":i("rail.title")},M.default.createElement("div",{className:"mc-rail__head"},M.default.createElement("span",{className:"mc-rail__title"},i("rail.title")),M.default.createElement("button",{type:"button",className:"mc-icon-btn",onClick:o,title:i("rail.collapse"),"aria-label":i("rail.collapse")},M.default.createElement(y,{name:"sidebar",size:16}))),M.default.createElement("div",{className:"mc-rail__list mc-scroll"},M.default.createElement("button",{type:"button",className:"mc-rail__item","aria-current":t===null,onClick:()=>n(null)},M.default.createElement("span",{className:"mc-rail__name"},i("rail.all")),M.default.createElement(zt,{counts:e.totals})),e.projects.map(s=>M.default.createElement("button",{key:s.id,type:"button",className:"mc-rail__item","aria-current":t===s.id,onClick:()=>n(s.id),title:s.path||s.title},s.changed>0?M.default.createElement("span",{className:"mc-rail__changed"}):null,M.default.createElement("span",{className:"mc-rail__name mc-ellipsis"},s.title),M.default.createElement(zt,{counts:s.counts}),M.default.createElement("span",{className:"mc-rail__sub"},M.default.createElement("span",{className:"mc-ellipsis"},s.agents.length>0?G(i,s.lastActivity,a):"—"))))))}function zt({counts:e}){return M.default.createElement("span",{className:"mc-rail__pips"},["needs","running","unread"].map(t=>e[t]>0?M.default.createElement("span",{key:t,className:"mc-pip","data-status":t},e[t]):null))}function At({model:e,recap:t,filter:n,setFilter:r}){let a=L();if(!t)return null;let i=[];for(let m of e.projects)for(let g of m.agents)g.changed&&i.push(g);let o={needs:0,running:0,unread:0};for(let m of i)o[m.status]!==void 0&&(o[m.status]+=1);let s=rt(a,(t.at??Date.now())-t.since),l=()=>{K.patch({recap:null}),n==="changed"&&r("all")};return M.default.createElement("div",{className:"mc-recap",role:"status"},M.default.createElement("span",{className:"mc-recap__icon"},M.default.createElement(y,{name:"spark",size:15})),M.default.createElement("div",{className:"mc-recap__text"},M.default.createElement("span",{className:"mc-recap__title"},a("recap.welcome")),M.default.createElement("span",{className:"mc-recap__body"},M.default.createElement("span",null,i.length>0?a("recap.away",{duration:s,count:i.length}):a("recap.none",{duration:s})),["needs","unread","running"].map(m=>o[m]>0?M.default.createElement("span",{key:m,className:"mc-recap__stat"},M.default.createElement(U,{status:m}),a(`recap.${m}`,{count:o[m]})):null))),M.default.createElement("div",{className:"mc-recap__actions"},i.length>0?M.default.createElement("button",{type:"button",className:"mc-btn mc-btn--outline","aria-pressed":n==="changed",onClick:()=>r(n==="changed"?"all":"changed")},a(n==="changed"?"recap.showAll":"recap.showChanged")):null,M.default.createElement("button",{type:"button",className:"mc-btn mc-btn--solid",onClick:l},M.default.createElement(y,{name:"check",size:14}),a("recap.ack"))))}function xn(e){return z.default.useCallback((t,n)=>{let r;try{r=typeof e=="function"?e(t,n):void 0}catch{r=void 0}return(typeof r!="string"||r===t)&&(r=Ce(t)),n&&r.includes("{")&&(r=r.replace(/\{(\w+)\}/g,(a,i)=>n[i]!==void 0?String(n[i]):a)),r},[e])}function vn({view:e,setView:t,query:n,setQuery:r,filter:a,setFilter:i,model:o,previewOpen:s,togglePreview:l,recap:m}){let g=z.default.useContext(xe),x=z.default.useRef(null);z.default.useEffect(()=>{let c=w=>{let D=w.target.closest?.("input, textarea, select, [contenteditable]");w.key==="/"&&!D&&x.current?.closest(".mc-app")?.isConnected&&(w.preventDefault(),x.current.focus())};return window.addEventListener("keydown",c),()=>window.removeEventListener("keydown",c)},[]);let v=["all","needs","running","unread"];m&&v.push("changed");let _=c=>c==="all"?null:c==="changed"?o.changed:o.totals[c];return z.default.createElement("div",{className:"mc-toolbar"},z.default.createElement("h1",{className:"mc-toolbar__title"},g("title")),z.default.createElement("div",{className:"mc-seg",role:"tablist","aria-label":g("title")},["board","cockpit"].map(c=>z.default.createElement("button",{key:c,type:"button",role:"tab",className:"mc-seg__btn","aria-selected":e===c,onClick:()=>t(c)},z.default.createElement(y,{name:c,size:14}),g(`view.${c}`)))),z.default.createElement("label",{className:"mc-search"},z.default.createElement(y,{name:"search",size:14}),z.default.createElement("input",{ref:x,type:"search",value:n,placeholder:g("search.placeholder"),"aria-label":g("search.placeholder"),onChange:c=>r(c.target.value),onKeyDown:c=>{c.key==="Escape"&&(r(""),c.currentTarget.blur())}}),n?null:z.default.createElement("span",{className:"mc-kbd"},"/")),z.default.createElement("div",{className:"mc-filters",role:"group"},v.map(c=>z.default.createElement("button",{key:c,type:"button",className:"mc-filter","data-status":c,"data-hot":c==="needs"&&o.totals.needs>0?"":void 0,"aria-pressed":a===c,onClick:()=>i(c)},X.includes(c)?z.default.createElement("span",{className:"mc-dot","data-status":c}):null,g(`filter.${c}`),_(c)!==null?z.default.createElement("span",{className:"mc-count"},_(c)):null))),z.default.createElement("span",{className:"mc-toolbar__spacer"}),z.default.createElement("button",{type:"button",className:"mc-icon-btn","aria-pressed":s,title:g("preview.toggle"),"aria-label":g("preview.toggle"),onClick:l},z.default.createElement(y,{name:"preview",size:16})))}function jt(e){let t=xn(e.t),n=V($),r=V(K,b=>b.recap),a=nt(e,t("rail.ungrouped")),i=at(),[o,s]=z.default.useState(""),l=n.view==="cockpit"?"cockpit":"board",m=n.filter==="changed"&&!r?"all":n.filter,g=a.projects.find(b=>b.id===n.project)??null,x=n.preview?.[l]??l==="board",v=V(F,b=>{let f=null;for(let[P,p]of Object.entries(b.windows))(f===null||p.z>f.z)&&(f={id:P,z:p.z});return f?.id??null}),[_,c]=z.default.useState(null),w=l==="cockpit"?v:g?.id;z.default.useEffect(()=>{w&&c(w)},[w]);let D=_&&a.projects.some(b=>b.id===_)?_:w??a.projects.find(b=>b.id!==ne)?.id??null,j=a.byAgentId,T=z.default.useMemo(()=>({open:(b,f)=>{let P=f??j.get(b.id)?.project;if(!P){de(b.id);return}R(P.id,b.id,b.label??b.title),$.patch({view:"cockpit"})},openFull:b=>de(b.id),selectProject:b=>$.patch({project:b}),pop:(b,f)=>{R(b.id,f?.id),$.patch({view:"cockpit"})},newSession:b=>Ve(b.id===ne?void 0:b.id)}),[j]),u=z.default.useMemo(()=>({SessionProvider:e.SessionProvider,renderSlot:e.renderSlot}),[e.SessionProvider,e.renderSlot]),C=b=>{if(l==="cockpit"&&b!==null){R(b),c(b);return}$.patch({project:b})},E;return l==="cockpit"?E=z.default.createElement(vt,{model:a,kit:u}):g?E=z.default.createElement(Nt,{key:g.id,project:g,props:e,now:i,query:o,filter:m,actions:T,showArchived:n.showArchived,setShowArchived:b=>$.patch({showArchived:b})}):E=z.default.createElement(pt,{model:a,query:o,filter:m,now:i,actions:T}),z.default.createElement(xe.Provider,{value:t},z.default.createElement("div",{className:"mc-app","data-view":l},z.default.createElement("style",null,Ze),z.default.createElement(Ct,{model:a,selected:l==="cockpit"?v:g?.id??null,onSelect:C,collapsed:n.railCollapsed,now:i}),z.default.createElement("main",{className:"mc-main"},z.default.createElement(vn,{view:l,setView:b=>$.patch({view:b}),query:o,setQuery:s,filter:m,setFilter:b=>$.patch({filter:b}),model:a,previewOpen:x,togglePreview:()=>$.patch(b=>({preview:{...b.preview,[l]:!x}})),recap:r}),z.default.createElement(At,{model:a,recap:r,filter:m,setFilter:b=>$.patch({filter:b})}),z.default.createElement("div",{className:"mc-stage"},E)),x?z.default.createElement(Mt,{model:a,projectId:D,setProjectId:c,onClose:()=>$.patch(b=>({preview:{...b.preview,[l]:!1}}))}):null))}var Pt="mission-control",wn=1800*1e3,yn=60*1e3;function _n({size:e=16,active:t}){return Et.default.createElement(ot,{size:e,active:t})}function Oe(){if(typeof document<"u"&&document.visibilityState!=="visible")return;let e=Date.now(),{lastSeen:t,recap:n}=K.get();t>0&&e-t>wn?K.patch({lastSeen:e,recap:{since:n?.since??t,at:e}}):K.patch({lastSeen:e})}var kn=["slots","locale","sessions","uiWorkspace"];function Nn(e){le.ctx=e,e.effect(()=>()=>{le.ctx===e&&(le.ctx=void 0)},"mission-control: runtime"),e.effect(()=>e.locale.register(ce,Ge),"mission-control: locale"),e.effect(()=>{Oe();let t=()=>Oe(),n=a=>Je.forEach(i=>i.syncFromStorage(a)),r=window.setInterval(Oe,yn);return document.addEventListener("visibilitychange",t),window.addEventListener("storage",n),()=>{window.clearInterval(r),document.removeEventListener("visibilitychange",t),window.removeEventListener("storage",n)}},"mission-control: presence"),e.slots.inject("main",()=>e.slots.register({name:"main",key:Pt,locale:ce,children:{[he]:{kind:"single",scope:"session"}}},jt)),e.slots.inject(he,()=>e.slots.register({name:he},wt)),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:Pt,order:4,locale:ce,label:()=>e.locale.bind(ce)("panel")},_n))}
return module.exports}})
