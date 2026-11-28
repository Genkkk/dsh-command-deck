window.__ModuleLoader__.load({id:"dsh-mission-control",factory:(require)=>{const module={exports:{}};const exports=module.exports;
var Ct=Object.create;var ge=Object.defineProperty;var At=Object.getOwnPropertyDescriptor;var jt=Object.getOwnPropertyNames;var Pt=Object.getPrototypeOf,Et=Object.prototype.hasOwnProperty;var Lt=(e,t)=>{for(var n in t)ge(e,n,{get:t[n],enumerable:!0})},$e=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of jt(t))!Et.call(e,a)&&a!==n&&ge(e,a,{get:()=>t[a],enumerable:!(r=At(t,a))||r.enumerable});return e};var B=(e,t,n)=>(n=e!=null?Ct(Pt(e)):{},$e(t||!e||!e.__esModule?ge(n,"default",{value:e,enumerable:!0}):n,e)),It=e=>$e(ge({},"__esModule",{value:!0}),e);var vn={};Lt(vn,{apply:()=>xn,inject:()=>gn});module.exports=It(vn);var zt=B(require("react"),1);var Me=B(require("react"),1),se="mission-control",Tt={panel:"指挥台",title:"指挥台","view.board":"看板","view.cockpit":"驾驶舱","search.placeholder":"搜索项目或会话","filter.all":"全部","filter.needs":"需要你","filter.running":"进行中","filter.unread":"新回复","filter.changed":"有变化","col.needs":"需要你","col.running":"进行中","col.unread":"新回复","col.idle":"空闲","col.project":"项目","rail.all":"全部项目","rail.title":"项目","rail.collapse":"收起项目栏","rail.expand":"展开项目栏","rail.ungrouped":"未归属","preview.toggle":"应用预览","preview.title":"应用预览","preview.empty.title":"还没有预览地址","preview.empty.body":"为「{project}」添加一个本地或线上地址，比如 http://localhost:5173。","preview.noProject":"在左侧选择一个项目，即可预览它的网页。","preview.add":"添加地址","preview.addPlaceholder":"http://localhost:3000","preview.save":"添加","preview.cancel":"取消","preview.remove":"移除此地址","preview.reload":"刷新","preview.openExternal":"在新标签页打开","preview.close":"关闭预览","preview.invalid":"请输入 http(s) 地址","preview.resize":"拖动调整预览宽度","empty.noProjects.title":"还没有项目","empty.noProjects.body":"在左侧边栏添加一个工作区，它就会出现在这里。","empty.noMatch":"没有匹配「{query}」的项目或会话","empty.filter":"当前筛选下没有会话","cell.more":"+{count}","cell.empty":"—","chip.open":"在主视图打开","chip.pop":"在驾驶舱打开","pending.approval":"等待审批","pending.question":"等你回答","pending.generic":"等待你处理","meta.running":"运行中","meta.subagents":"{count} 个子 Agent","meta.subagentsRunning":"{running}/{count} 个子 Agent 运行中","meta.replied":"{time}回复","meta.updated":"{time}更新","meta.changed":"离开期间有变化","time.justNow":"刚刚","time.minutes":"{n} 分钟前","time.hours":"{n} 小时前","time.days":"{n} 天前","time.weeks":"{n} 周前","dur.minutes":"{n} 分钟","dur.hours":"{n} 小时","dur.days":"{n} 天","project.back":"全部项目","project.active":"活跃","project.idle":"空闲 · {count}","project.archived":"已归档 · {count}","project.showArchived":"显示已归档","project.hideArchived":"隐藏已归档","project.noActive":"这个项目目前没有活跃的 Agent。","project.newSession":"新会话","project.openCockpit":"在驾驶舱打开","project.summary":"{sessions} 个会话 · 最近活动 {time}","card.goal":"目标","card.now":"正在做","card.lastAsk":"最近的请求","card.lastReply":"最近的回复","card.progress":"{done}/{total} 项","card.subagents":"子 Agent","card.loading":"正在读取进度…","card.open":"主视图","card.cockpit":"在驾驶舱对话","tree.expand":"展开下级","tree.collapse":"收起下级","tree.loading":"加载中…","tree.none":"没有下级 Agent","tree.done":"已完成","tree.failed":"未正常结束","tree.running":"运行中","recap.welcome":"欢迎回来","recap.away":"你离开了 {duration}，期间 {count} 个会话有更新","recap.none":"你离开了 {duration}，期间没有新的变化","recap.needs":"{count} 个需要你","recap.unread":"{count} 个新回复","recap.running":"{count} 个仍在进行","recap.showChanged":"只看变化","recap.showAll":"显示全部","recap.ack":"全部确认","cockpit.empty.title":"驾驶舱是空的","cockpit.empty.body":"从看板里选择「在驾驶舱打开」，或点击上方缩略条中的项目，把它们放到画布上并行对话。","cockpit.add":"添加项目窗口","cockpit.tile":"平铺","cockpit.close":"关闭窗口","cockpit.maximize":"最大化","cockpit.restore":"还原","cockpit.closed":"已关闭「{project}」","cockpit.undo":"撤销","cockpit.pickSession":"切换会话","cockpit.noSession":"这个项目还没有会话","cockpit.startSession":"开始新会话","cockpit.newSession":"在此项目新建会话","cockpit.openFull":"在主视图打开","cockpit.loading":"正在连接会话…","cockpit.minimapHint":"点击定位窗口","cockpit.notOpen":"未打开","cockpit.openAll":"打开所有活跃项目"},Be={panel:"Mission control",title:"Mission control","view.board":"Board","view.cockpit":"Cockpit","search.placeholder":"Search projects or sessions","filter.all":"All","filter.needs":"Needs you","filter.running":"Running","filter.unread":"New replies","filter.changed":"Changed","col.needs":"Needs you","col.running":"Running","col.unread":"New replies","col.idle":"Idle","col.project":"Project","rail.all":"All projects","rail.title":"Projects","rail.collapse":"Collapse project list","rail.expand":"Expand project list","rail.ungrouped":"Ungrouped","preview.toggle":"App preview","preview.title":"App preview","preview.empty.title":"No preview address yet","preview.empty.body":"Add a local or deployed address for “{project}”, such as http://localhost:5173.","preview.noProject":"Select a project on the left to preview its web app.","preview.add":"Add address","preview.addPlaceholder":"http://localhost:3000","preview.save":"Add","preview.cancel":"Cancel","preview.remove":"Remove this address","preview.reload":"Reload","preview.openExternal":"Open in a new tab","preview.close":"Close preview","preview.invalid":"Enter an http(s) address","preview.resize":"Drag to resize the preview","empty.noProjects.title":"No projects yet","empty.noProjects.body":"Add a workspace from the left sidebar and it will appear here.","empty.noMatch":"No project or session matches “{query}”","empty.filter":"No sessions match this filter","cell.more":"+{count}","cell.empty":"—","chip.open":"Open in main view","chip.pop":"Open in cockpit","pending.approval":"Awaiting approval","pending.question":"Waiting for your answer","pending.generic":"Waiting for you","meta.running":"Running","meta.subagents":"{count} subagents","meta.subagentsRunning":"{running}/{count} subagents running","meta.replied":"Replied {time}","meta.updated":"Updated {time}","meta.changed":"Changed while you were away","time.justNow":"just now","time.minutes":"{n}m ago","time.hours":"{n}h ago","time.days":"{n}d ago","time.weeks":"{n}w ago","dur.minutes":"{n} min","dur.hours":"{n} h","dur.days":"{n} days","project.back":"All projects","project.active":"Active","project.idle":"Idle · {count}","project.archived":"Archived · {count}","project.showArchived":"Show archived","project.hideArchived":"Hide archived","project.noActive":"No agent is active in this project right now.","project.newSession":"New session","project.openCockpit":"Open in cockpit","project.summary":"{sessions} sessions · last activity {time}","card.goal":"Goal","card.now":"Working on","card.lastAsk":"Latest request","card.lastReply":"Latest reply","card.progress":"{done}/{total} done","card.subagents":"Subagents","card.loading":"Reading progress…","card.open":"Main view","card.cockpit":"Talk in cockpit","tree.expand":"Expand children","tree.collapse":"Collapse children","tree.loading":"Loading…","tree.none":"No child agents","tree.done":"Done","tree.failed":"Ended abnormally","tree.running":"Running","recap.welcome":"Welcome back","recap.away":"You were away for {duration}; {count} sessions changed","recap.none":"You were away for {duration}; nothing changed","recap.needs":"{count} need you","recap.unread":"{count} new replies","recap.running":"{count} still running","recap.showChanged":"Show changes only","recap.showAll":"Show everything","recap.ack":"Mark all seen","cockpit.empty.title":"The cockpit is empty","cockpit.empty.body":"Choose “Open in cockpit” on the board, or click a project in the strip above, to put it on the canvas and talk to several projects at once.","cockpit.add":"Add a project window","cockpit.tile":"Tile","cockpit.close":"Close window","cockpit.maximize":"Maximize","cockpit.restore":"Restore","cockpit.closed":"Closed “{project}”","cockpit.undo":"Undo","cockpit.pickSession":"Switch session","cockpit.noSession":"This project has no session yet","cockpit.startSession":"Start a session","cockpit.newSession":"New session in this project","cockpit.openFull":"Open in main view","cockpit.loading":"Connecting to the session…","cockpit.minimapHint":"Click to focus a window","cockpit.notOpen":"Not open","cockpit.openAll":"Open all active projects"},Fe={zh:Tt,en:Be};function ze(e,t){let n=Be[e]??e;return t?n.replace(/\{(\w+)\}/g,(r,a)=>t[a]??`{${a}}`):n}var xe=Me.default.createContext(ze);function P(){return Me.default.useContext(xe)}var Ce=B(require("react"),1),le={ctx:void 0,panelId:"mission-control"},Wt="missionControl";function ie(e){let t=le.ctx;if(t!==void 0)try{return t[e]??t.get?.(e)}catch{return}}function ce(e){let t=ie("sessions"),n=ie("uiWorkspace");if(n===void 0)return;let r=t?.subagentAddress?.(e)??e;try{n.openSession(r)}catch(a){console.error("[mission-control] openSession failed",a)}}function Ve(e){let t=ie("uiWorkspace");try{t?.startSession(e)}catch(n){console.error("[mission-control] startSession failed",n)}}async function Ge(e){let t=ie("uiWorkspace");if(t!==void 0)return t.connectWorkspace(e)}function Ye(e){let t=ie("sessions");return t===void 0?Promise.resolve():t.refreshProjections(e).catch(()=>{})}function Xe(e){let[t,n]=Ce.default.useState(void 0);return Ce.default.useEffect(()=>{if(e===void 0){n(void 0);return}let r=ie("sessions");if(r===void 0)return;let a;try{let i=r.subagentAddress?.(e)??e;a=r.retain(i,{source:Wt})}catch(i){console.error("[mission-control] retain failed",i),n(void 0);return}return n(a),()=>{n(void 0),a.release()}},[e]),t}var Qe=B(require("react"),1),Ae="dsh-mission-control:v1:";function Ke(e,t){try{let n=window.localStorage.getItem(Ae+e);if(n===null)return t;let r=JSON.parse(n);return t!==null&&typeof t=="object"&&!Array.isArray(t)?{...t,...r}:r}catch{return t}}function ve(e,t){let n=Ke(e,t),r=new Set,a=()=>r.forEach(s=>s()),i={get:()=>n,set(s){let o=typeof s=="function"?s(n):s;if(!Object.is(o,n)){n=o;try{window.localStorage.setItem(Ae+e,JSON.stringify(n))}catch{}a()}},patch(s){i.set(o=>({...o,...typeof s=="function"?s(o):s}))},subscribe(s){return r.add(s),()=>r.delete(s)},syncFromStorage(s){s.key===Ae+e&&(n=Ke(e,t),a())}};return i}function F(e,t=n=>n){return Qe.default.useSyncExternalStore(e.subscribe,()=>t(e.get()),()=>t(e.get()))}var W=ve("ui",{view:"board",railCollapsed:!1,preview:{board:!0,cockpit:!1},previewWidth:420,filter:"all",project:null,showArchived:!1}),$=ve("cockpit",{windows:{},z:1}),be=ve("previews",{}),V=ve("presence",{lastSeen:0,recap:null}),qe=[W,$,be,V];var S=B(require("react"),1);var Je=`/* dsh-mission-control — every color is a host theme token; literals only for shadows' alpha. */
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

@media (prefers-reduced-motion: reduce) {
  .mc-app *, .mc-app *::before, .mc-app *::after { animation-duration: .001ms !important; animation-iteration-count: 1 !important; transition-duration: .001ms !important; }
}
`;var we=B(require("react"),1);var Y=["needs","running","unread","idle"],Ze={needs:0,running:1,unread:2,idle:3},te="__ungrouped__";function et(e,t){return t?.pendingInteraction?"needs":t?.running??e?.running?"running":t?.completionUnread?"unread":"idle"}function Ot(e){return e?.origin==="subagent"||e?.parentId!==void 0&&e?.parentId!==null}function Ut(e,t,n){let r=e?.projectionValues?.subagentCatalog;if(!Array.isArray(r))return{children:[],running:0};let a=0;return{children:r.map(s=>{let o=t[s.id],c=n?.get?.(s.id),p=et(o,c);return p==="running"&&(a+=1),{id:s.id,label:s.label||o?.projectionValues?.subagent?.label||o?.displayTitle||s.id.slice(0,8),mode:s.mode,createdAt:s.createdAt,status:p}}),running:a}}function Ht(e,t,n,r,a){let i=n?.get?.(e),s=et(t,i),{children:o,running:c}=Ut(t,r,n),p=t.projectionValues?.goal;return{id:e,title:t.displayTitle||t.title||e.slice(0,8),status:s,pending:i?.pendingInteraction?.kind,updatedAt:t.updatedAt||0,cwd:t.cwd,archived:a.archived.has(e),pinned:a.pinned.has(e),changed:a.since>0&&(t.updatedAt||0)>a.since,goal:p?.goal?.objective??p?.goal?.text??void 0,children:o,childRunning:c}}function $t(e,t){return Ze[e.status]-Ze[t.status]||(t.pinned?1:0)-(e.pinned?1:0)||t.updatedAt-e.updatedAt}function Re(){return{needs:0,running:0,unread:0,idle:0}}function Bt(e){if(!e)return"";let t=String(e).split(/[\\/]+/).filter(Boolean);return t[t.length-1]||e}function Ft(e,t,n,r,a){let i=t?.byId??{},s={archived:new Set(e?.archivedSessionIds??[]),pinned:new Set(e?.pinnedSessionIds??[]),since:r??0},o=new Set,c=[],p=(l,w,H,E)=>{let O=[],m=[],z=Re(),j=0,g=0;for(let f of E){let C=i[f];if(o.add(f),C===void 0||Ot(C)||C.blank)continue;let x=Ht(f,C,n,i,s);if(x.archived){m.push(x);continue}O.push(x),z[x.status]+=1,x.changed&&(g+=1),x.updatedAt>j&&(j=x.updatedAt)}return O.sort($t),m.sort((f,C)=>C.updatedAt-f.updatedAt),{id:l,title:w,path:H,agents:O,archived:m,counts:z,lastActivity:j,changed:g}};for(let l of e?.items??[])c.push(p(l.workspaceId,l.title||Bt(l.path),l.path,l.sessionIds??[]));let h=(t?.ids??[]).filter(l=>!o.has(l));if(h.length>0){let l=p(te,a,"",h);l.agents.length+l.archived.length>0&&c.push(l)}let v=Re(),b=0;for(let l of c){for(let w of Y)v[w]+=l.counts[w];b+=l.changed}let M=new Map;for(let l of c)for(let w of l.agents)M.set(w.id,{agent:w,project:l});return{projects:c,totals:v,changed:b,byAgentId:M,ready:e?.phase==="ready"||(e?.items?.length??0)>0}}var je=e=>e;function tt(e,t){let n=e.useWorkspaces(je),r=e.useSessions(je),a=e.useSessionStatus(je),i=F(V,s=>s.recap?.since??0);return we.default.useMemo(()=>Ft(n,r,a,i,t),[n,r,a,i,t])}function de(e,t,n){if(!n)return!0;let r=n.toLowerCase();return e.title.toLowerCase().includes(r)||(e.path||"").toLowerCase().includes(r)?!0:t===void 0?e.agents.some(a=>a.title.toLowerCase().includes(r)):t.title.toLowerCase().includes(r)||(t.goal||"").toLowerCase().includes(r)}function ye(e,t){return t==="all"?!0:t==="changed"?e.changed:e.status===t}function nt(e=3e4){let[t,n]=we.default.useState(()=>Date.now());return we.default.useEffect(()=>{let r=window.setInterval(()=>n(Date.now()),e);return()=>window.clearInterval(r)},[e]),t}function X(e,t,n=Date.now()){if(!t)return"";let r=Math.max(0,n-t),a=Math.floor(r/6e4);if(a<1)return e("time.justNow");if(a<60)return e("time.minutes",{n:a});let i=Math.floor(a/60);if(i<24)return e("time.hours",{n:i});let s=Math.floor(i/24);return s<14?e("time.days",{n:s}):e("time.weeks",{n:Math.floor(s/7)})}function at(e,t){let n=Math.max(1,Math.round(t/6e4));if(n<60)return e("dur.minutes",{n});let r=Math.round(n/60);return r<48?e("dur.hours",{n:r}):e("dur.days",{n:Math.round(r/24)})}function _e(e,t){return e(t==="approval"?"pending.approval":t==="question"?"pending.question":"pending.generic")}var re=340,oe=260,D=12,G={width:1100,height:680};function ke(e,t=G){let n=Math.max(re,Math.min(e.w,t.width)),r=Math.max(oe,Math.min(e.h,t.height)),a=Math.max(0,Math.min(e.x,t.width-Math.min(n,t.width))),i=Math.max(0,Math.min(e.y,t.height-Math.min(r,t.height)));return{x:a,y:i,w:n,h:r}}function Vt(e){let t=Object.keys(e.windows).length,n=Math.min(560,Math.max(re,Math.round(G.width*.46))),r=Math.min(640,Math.max(oe,G.height-40)),a=28,i=(D+t*a)%Math.max(1,G.width-n),s=(D+t*a)%Math.max(1,G.height-r);return{x:i,y:s,w:n,h:r}}function Z(e,t,n){$.set(r=>{let a=r.z+1,i=r.windows[e],s=i?{...i,z:a,sessionId:t??i.sessionId,sessionLabel:t?n:i.sessionLabel}:{...Vt(r),z:a,max:!1,sessionId:t,sessionLabel:n};return{...r,z:a,windows:{...r.windows,[e]:s}}})}function pe(e){$.set(t=>{let n=t.windows[e];if(!n)return t;let r=Math.max(0,...Object.values(t.windows).map(i=>i.z));if(n.z===r)return t;let a=t.z+1;return{...t,z:a,windows:{...t.windows,[e]:{...n,z:a}}}})}function R(e,t){$.set(n=>{let r=n.windows[e];return r?{...n,windows:{...n.windows,[e]:{...r,...t}}}:n})}function it(e){let t=$.get().windows[e];return $.set(n=>{let{[e]:r,...a}=n.windows;return{...n,windows:a}}),t}function Pe(e,t){$.set(n=>({...n,z:n.z+1,windows:{...n.windows,[e]:{...t,z:n.z+1}}}))}function Ee(e){let t=e.filter(p=>$.get().windows[p]),n=t.length;if(n===0)return;let{width:r,height:a}=G,i=Math.max(1,Math.round(Math.sqrt(n*r/Math.max(1,a)/1.2)));for(i=Math.min(i,n);i>1&&(r-D*(i+1))/i<re;)i-=1;let s=Math.ceil(n/i),o=Math.floor((r-D*(i+1))/i),c=Math.max(oe,Math.floor((a-D*(s+1))/s));$.set(p=>{let h={...p.windows};return t.forEach((v,b)=>{let M=b%i,l=Math.floor(b/i);h[v]={...h[v],max:!1,x:D+M*(o+D),y:D+l*(c+D),w:o,h:c}}),{...p,windows:h}})}var _=B(require("react"),1);var A=B(require("react"),1);var ee=B(require("react"),1),Gt={board:"M3 4.5h4v11H3zM8.5 4.5h4v7h-4zM14 4.5h3v4.5h-3z",cockpit:"M3 4h9v7H3zM8 9h9v7H8z",search:"M9 15a6 6 0 1 1 0-12 6 6 0 0 1 0 12zM13.5 13.5 17 17",preview:"M3 4.5h14v11H3zM3 7.5h14M5.5 6h.01M7.5 6h.01",sidebar:"M3 4h14v12H3zM7.5 4v12",close:"M5.5 5.5l9 9M14.5 5.5l-9 9",plus:"M10 4.5v11M4.5 10h11",chevronRight:"M8 5l5 5-5 5",chevronDown:"M5 8l5 5 5-5",chevronLeft:"M12 5l-5 5 5 5",external:"M11 4h5v5M16 4l-7 7M14 11.5V16H4V6h4.5",reload:"M15.5 10a5.5 5.5 0 1 1-1.7-4M15.5 4v3.5H12",maximize:"M4 8V4h4M16 8V4h-4M4 12v4h4M16 12v4h-4",restore:"M8 4v4H4M12 4v4h4M8 16v-4H4M12 16v-4h4",arrowUpRight:"M6 14L14 6M7 6h7v7",tile:"M3.5 3.5h5.5v5.5H3.5zM11 3.5h5.5v5.5H11zM3.5 11h5.5v5.5H3.5zM11 11h5.5v5.5H11z",check:"M4.5 10.5l3.5 3.5 7.5-8",archive:"M3.5 4.5h13v3h-13zM4.5 7.5v8h11v-8M8 10.5h4",folder:"M3 5.5h5l1.5 1.5H17v8.5H3z",spark:"M10 3v4M10 13v4M3 10h4M13 10h4",trash:"M4.5 6h11M8 6V4.5h4V6M6 6l.7 9.5h6.6L14 6",dots:"M5 10h.01M10 10h.01M15 10h.01",sessions:"M4 5h12M4 10h12M4 15h7",grip:"M7.5 5h.01M12.5 5h.01M7.5 10h.01M12.5 10h.01M7.5 15h.01M12.5 15h.01"};function y({name:e,size:t=16,className:n,strokeWidth:r=1.5}){let a=Gt[e];return ee.default.createElement("svg",{className:n,width:t,height:t,viewBox:"0 0 20 20",fill:"none",stroke:"currentColor",strokeWidth:r,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false"},ee.default.createElement("path",{d:a}))}function rt({size:e=16,active:t}){return ee.default.createElement("svg",{width:e,height:e,viewBox:"0 0 20 20",fill:"none","aria-hidden":"true",focusable:"false"},ee.default.createElement("rect",{x:"3",y:"3.5",width:"6",height:"5.5",rx:"1.6",stroke:"currentColor",strokeWidth:"1.5"}),ee.default.createElement("rect",{x:"11",y:"3.5",width:"6",height:"5.5",rx:"1.6",stroke:"currentColor",strokeWidth:"1.5"}),ee.default.createElement("rect",{x:"3",y:"11",width:"6",height:"5.5",rx:"1.6",stroke:"currentColor",strokeWidth:"1.5"}),ee.default.createElement("rect",{x:"11",y:"11",width:"6",height:"5.5",rx:"1.6",fill:t?"currentColor":"none",stroke:"currentColor",strokeWidth:"1.5"}))}function ot(e){let[t,n]=A.default.useState(0);return A.default.useLayoutEffect(()=>{let r=e.current;if(!r)return;n(r.getBoundingClientRect().width);let a=new ResizeObserver(i=>{for(let s of i)n(s.contentRect.width)});return a.observe(r),()=>a.disconnect()},[e]),t}function U({status:e}){return A.default.createElement("span",{className:"mc-dot","data-status":e})}function Yt(e,t,n){return t.status==="needs"?_e(e,t.pending):t.status==="running"?t.children.length>0&&t.childRunning>0?e("meta.subagentsRunning",{running:t.childRunning,count:t.children.length}):e("meta.running"):t.status==="unread"?e("meta.replied",{time:X(e,t.updatedAt,n)}):X(e,t.updatedAt,n)}function Le({agent:e,now:t,onOpen:n,onFull:r,compact:a}){let i=P(),s=Yt(i,e,t);return A.default.createElement("div",{className:"mc-chip",role:"button",tabIndex:0,"data-status":e.status,"data-compact":a?"":void 0,title:`${e.title}
${s}${e.changed?`
${i("meta.changed")}`:""}`,onClick:()=>n(e),onKeyDown:o=>{(o.key==="Enter"||o.key===" ")&&(o.preventDefault(),n(e))}},A.default.createElement(U,{status:e.status}),A.default.createElement("span",{className:"mc-chip__body"},A.default.createElement("span",{className:"mc-chip__title mc-ellipsis"},e.title),A.default.createElement("span",{className:"mc-chip__meta mc-ellipsis"},s)),r?A.default.createElement("button",{type:"button",className:"mc-icon-btn mc-icon-btn--sm mc-chip__pop","aria-label":i("chip.open"),title:i("chip.open"),onClick:o=>{o.stopPropagation(),r(e)}},A.default.createElement(y,{name:"arrowUpRight",size:14})):A.default.createElement("span",null),e.changed?A.default.createElement("span",{className:"mc-changed","aria-label":i("meta.changed")}):null)}function K({icon:e="board",title:t,body:n,children:r}){return A.default.createElement("div",{className:"mc-empty"},A.default.createElement("div",{className:"mc-empty__box"},A.default.createElement("div",{className:"mc-empty__art"},A.default.createElement(y,{name:e,size:26,strokeWidth:1.3})),t?A.default.createElement("div",{className:"mc-empty__title"},t):null,n?A.default.createElement("div",{className:"mc-empty__body"},n):null,r))}function st({counts:e}){return e.needs+e.running+e.unread+e.idle===0?null:A.default.createElement("div",{className:"mc-heat","aria-hidden":"true"},["needs","running","unread","idle"].map(n=>e[n]>0?A.default.createElement("span",{key:n,"data-status":n,style:{flex:e[n]}}):null))}function me({value:e,onChange:t,children:n,label:r,className:a}){return A.default.createElement("span",{className:`mc-select-wrap ${a??""}`},A.default.createElement("select",{className:"mc-select","aria-label":r,value:e,onChange:i=>t(i.target.value)},n),A.default.createElement(y,{name:"chevronDown",size:12}))}var Xt=2,lt=4,Kt=760;function Qt(e,t,n){return _.default.useMemo(()=>{let r=[];for(let a of e.projects){let i=t?de(a,void 0,t):!0,s=t?a.title.toLowerCase().includes(t.toLowerCase())||(a.path||"").toLowerCase().includes(t.toLowerCase()):!0,o=a.agents.filter(p=>ye(p,n)&&(!t||s||de(a,p,t)));if(!i||n!=="all"&&o.length===0)continue;let c={needs:[],running:[],unread:[],idle:[]};for(let p of o)c[p.status].push(p);r.push({project:a,groups:c,agents:o})}return r},[e,t,n])}function qt({status:e,agents:t,now:n,actions:r,project:a}){let i=P(),[s,o]=_.default.useState(!1),c=e==="idle"?Xt:lt,p=s?t:t.slice(0,c),h=t.length-p.length;return _.default.createElement("div",{className:"mc-cell","data-status":e,"data-filled":t.length>0?"":void 0},t.length===0?_.default.createElement("span",{className:"mc-cell__empty"},i("cell.empty")):null,p.map(v=>_.default.createElement(Le,{key:v.id,agent:v,now:n,compact:e==="idle",onOpen:b=>r.open(b,a),onFull:r.openFull})),h>0?_.default.createElement("button",{type:"button",className:"mc-more",onClick:()=>e==="idle"?r.selectProject(a.id):o(!0)},i("cell.more",{count:h})):null)}function ct({project:e,now:t,onSelect:n}){let r=P();return _.default.createElement("button",{type:"button",className:"mc-proj",onClick:()=>n(e.id),title:e.path||e.title},_.default.createElement("span",{className:"mc-proj__name"},_.default.createElement("span",{className:"mc-ellipsis"},e.title),_.default.createElement(y,{name:"chevronRight",size:13})),e.path?_.default.createElement("span",{className:"mc-proj__path mc-ellipsis"},Ie(e.path)):null,_.default.createElement("span",{className:"mc-proj__meta mc-ellipsis"},e.lastActivity?X(r,e.lastActivity,t):""),_.default.createElement(st,{counts:e.counts}))}function Ie(e){if(!e)return"";let t=e.match(/^\/(Users|home)\/[^/]+/);return t?`~${e.slice(t[0].length)}`:e}function Jt({rows:e,totals:t,now:n,actions:r}){let a=P();return _.default.createElement("div",{className:"mc-matrix",role:"table"},_.default.createElement("div",{className:"mc-matrix__head",role:"columnheader"},a("col.project")),Y.map(i=>_.default.createElement("div",{key:i,className:"mc-matrix__head",role:"columnheader","data-status":i,"data-hot":i==="needs"&&t.needs>0?"":void 0},_.default.createElement(U,{status:i}),a(`col.${i}`),_.default.createElement("span",{className:"mc-count"},t[i]))),e.map(({project:i,groups:s})=>_.default.createElement("div",{key:i.id,className:"mc-row",role:"row"},_.default.createElement(ct,{project:i,now:n,onSelect:r.selectProject}),Y.map(o=>_.default.createElement(qt,{key:o,status:o,agents:s[o],now:n,actions:r,project:i})))))}function Zt({rows:e,now:t,actions:n}){let r=P();return _.default.createElement("div",{className:"mc-cards"},e.map(({project:a,groups:i})=>_.default.createElement("div",{key:a.id,className:"mc-pcard"},_.default.createElement(ct,{project:a,now:t,onSelect:n.selectProject}),Y.map(s=>{let o=i[s];if(o.length===0)return null;let c=s==="idle"?[]:o.slice(0,lt);return _.default.createElement("div",{key:s,className:"mc-pcard__group"},_.default.createElement("div",{className:"mc-pcard__label"},_.default.createElement(U,{status:s}),r(`col.${s}`),_.default.createElement("span",{className:"mc-count"},o.length)),c.map(p=>_.default.createElement(Le,{key:p.id,agent:p,now:t,onOpen:h=>n.open(h,a),onFull:n.openFull})),o.length>c.length&&s!=="idle"?_.default.createElement("button",{type:"button",className:"mc-more",onClick:()=>n.selectProject(a.id)},r("cell.more",{count:o.length-c.length})):null)}))))}function dt({model:e,query:t,filter:n,now:r,actions:a}){let i=P(),s=_.default.useRef(null),o=ot(s),c=Qt(e,t,n),p=_.default.useMemo(()=>{let v={needs:0,running:0,unread:0,idle:0};for(let b of c)for(let M of Y)v[M]+=b.groups[M].length;return v},[c]),h;return e.projects.length===0?h=_.default.createElement(K,{icon:"folder",title:i("empty.noProjects.title"),body:i("empty.noProjects.body")}):c.length===0?h=_.default.createElement(K,{icon:"search",title:t?i("empty.noMatch",{query:t}):i("empty.filter")}):o>0&&o<Kt?h=_.default.createElement(Zt,{rows:c,now:r,actions:a}):h=_.default.createElement(Jt,{rows:c,totals:p,now:r,actions:a}),_.default.createElement("div",{ref:s,className:"mc-board mc-scroll"},h)}var u=B(require("react"),1);var ue="mission-control.window",pt=6e3,Te=18,ut={needs:"◆",running:"●",unread:"◉",idle:"○"};function ne(e){for(let t of Y)if(e.counts[t]>0&&t!=="idle")return t;return"idle"}var Rt=u.default.memo(function({sessionId:t,kit:n}){let r=P(),a=Xe(t);return a===void 0||!n.SessionProvider?u.default.createElement("div",{className:"mc-win__placeholder"},r("cockpit.loading")):u.default.createElement("div",{className:"mc-win__conv"},u.default.createElement(n.SessionProvider,{session:a},n.renderSlot(ue,{})))});function en(e,t,n,r,a){let{x:i,y:s,w:o,h:c}=t;if(e.includes("e")&&(o=Math.max(re,Math.min(t.w+n,a.width-t.x))),e.includes("s")&&(c=Math.max(oe,Math.min(t.h+r,a.height-t.y))),e.includes("w")){let p=Math.max(0,Math.min(t.x+n,t.x+t.w-re));o=t.w+(t.x-p),i=p}if(e.includes("n")){let p=Math.max(0,Math.min(t.y+r,t.y+t.h-oe));c=t.h+(t.y-p),s=p}return{x:i,y:s,w:o,h:c}}function mt(e,t){return e==="left"?{x:D,y:D,w:Math.floor(t.width/2-D*1.5),h:t.height-D*2}:e==="right"?{x:Math.ceil(t.width/2+D/2),y:D,w:Math.floor(t.width/2-D*1.5),h:t.height-D*2}:null}var tn=["n","s","e","w","ne","nw","se","sw"];function nn({project:e,win:t,bounds:n,focused:r,kit:a,onClose:i,setInteracting:s,setSnap:o}){let c=P(),[p,h]=u.default.useState(null),[v,b]=u.default.useState(!1),M=e.agents,l=t.sessionId??M[0]?.id,w=l&&!M.some(f=>f.id===l)?e.archived.find(f=>f.id===l)?.title??t.sessionLabel??l.slice(0,8):void 0,E=M.find(f=>f.id===l)?.status??ne(e),O=t.max?{x:0,y:0,w:n.width,h:n.height}:p??ke(t,n),m=()=>{b(!0),window.setTimeout(()=>b(!1),300)},z=(f,C)=>{if(f.button!==0)return;f.preventDefault(),f.stopPropagation(),pe(e.id);let x={...O},I={x:f.clientX,y:f.clientY},T=f.currentTarget.closest(".mc-canvas").getBoundingClientRect(),L=f.currentTarget;L.setPointerCapture?.(f.pointerId);let Q=x,q=null,J=!1,he=!1;s(C==="move"?"move":"resize");let Oe=ae=>{let Ne=ae.clientX-I.x,Se=ae.clientY-I.y;if(!(!J&&Math.abs(Ne)+Math.abs(Se)<3)){if(J=!0,C==="move"){if(t.max){let He=Math.min(t.w,n.width);Q={x:Math.max(0,ae.clientX-T.left-He/2),y:Math.max(0,ae.clientY-T.top-18),w:He,h:Math.min(t.h,n.height)},he||(he=!0,R(e.id,{max:!1}))}else Q=ke({...x,x:x.x+Ne,y:x.y+Se},n);let Ue=ae.clientX-T.left;q=ae.clientY-T.top<Te/2?"max":Ue<Te?"left":Ue>n.width-Te?"right":null,o(q==="max"?{x:0,y:0,w:n.width,h:n.height}:mt(q,n))}else Q=en(C,x,Ne,Se,n);h(Q)}},fe=()=>{L.removeEventListener("pointermove",Oe),L.removeEventListener("pointerup",fe),L.removeEventListener("pointercancel",fe),s(null),o(null),J&&(q==="max"?R(e.id,{max:!0}):q?(m(),R(e.id,{...mt(q,n),max:!1})):R(e.id,{...Q})),h(null)};L.addEventListener("pointermove",Oe),L.addEventListener("pointerup",fe),L.addEventListener("pointercancel",fe)},j=()=>{m(),R(e.id,{max:!t.max})},g=async()=>{try{let f=await Ge(e.id);f&&R(e.id,{sessionId:f,sessionLabel:c("project.newSession")})}catch(f){console.error("[mission-control] connectWorkspace failed",f)}};return u.default.createElement("section",{className:"mc-win","data-focused":r?"":void 0,"data-status":E,"data-max":t.max?"":void 0,"data-animate":v?"":void 0,style:{left:O.x,top:O.y,width:O.w,height:O.h,zIndex:t.z},onPointerDownCapture:()=>pe(e.id),"aria-label":e.title},u.default.createElement("header",{className:"mc-win__head",onPointerDown:f=>{f.target.closest("button, select, a, input")||z(f,"move")},onDoubleClick:f=>{f.target.closest("button, select")||j()}},u.default.createElement(U,{status:E}),u.default.createElement("span",{className:"mc-win__title mc-ellipsis",title:e.path||e.title},e.title),u.default.createElement("span",{className:"mc-win__sep"},"/"),u.default.createElement("span",{className:"mc-win__session"},M.length>0||w?u.default.createElement(me,{label:c("cockpit.pickSession"),value:l??"",onChange:f=>R(e.id,{sessionId:f,sessionLabel:void 0})},w?u.default.createElement("option",{value:l},`↳ ${w}`):null,M.map(f=>u.default.createElement("option",{key:f.id,value:f.id},`${ut[f.status]} ${f.title}`))):u.default.createElement("span",{className:"mc-muted mc-ellipsis"},c("cockpit.noSession"))),u.default.createElement("span",{className:"mc-win__tools"},e.id!==te?u.default.createElement("button",{type:"button",className:"mc-icon-btn",title:c("cockpit.newSession"),"aria-label":c("cockpit.newSession"),onClick:g},u.default.createElement(y,{name:"plus",size:15})):null,l?u.default.createElement("button",{type:"button",className:"mc-icon-btn",title:c("cockpit.openFull"),"aria-label":c("cockpit.openFull"),onClick:()=>ce(l)},u.default.createElement(y,{name:"arrowUpRight",size:15})):null,u.default.createElement("button",{type:"button",className:"mc-icon-btn",title:t.max?c("cockpit.restore"):c("cockpit.maximize"),"aria-label":t.max?c("cockpit.restore"):c("cockpit.maximize"),onClick:j},u.default.createElement(y,{name:t.max?"restore":"maximize",size:15})),u.default.createElement("button",{type:"button",className:"mc-icon-btn",title:c("cockpit.close"),"aria-label":c("cockpit.close"),onClick:()=>i(e)},u.default.createElement(y,{name:"close",size:15})))),u.default.createElement("div",{className:"mc-win__body"},l?u.default.createElement(Rt,{sessionId:l,kit:a}):u.default.createElement("div",{className:"mc-win__placeholder"},u.default.createElement("span",null,c("cockpit.noSession")),e.id!==te?u.default.createElement("button",{type:"button",className:"mc-btn mc-btn--solid",onClick:g},c("cockpit.startSession")):null)),tn.map(f=>u.default.createElement("span",{key:f,className:"mc-handle","data-dir":f,onPointerDown:C=>z(C,f)})))}function an({entries:e,bounds:t,focusedId:n}){let a=48/Math.max(1,t.height),i=Math.max(48,Math.min(180,Math.round(t.width*a))),s=i/Math.max(1,t.width);return u.default.createElement("div",{className:"mc-minimap",style:{width:i,height:48},"aria-hidden":"true"},e.map(({project:o,win:c,status:p})=>{let h=c.max?{x:0,y:0,w:t.width,h:t.height}:ke(c,t);return u.default.createElement("span",{key:o.id,className:"mc-minimap__win","data-status":p,"data-focused":o.id===n?"":void 0,title:o.title,style:{left:h.x*s,top:h.y*a,width:Math.max(4,h.w*s),height:Math.max(4,h.h*a),zIndex:c.z},onClick:()=>pe(o.id)})}))}function ht({model:e,kit:t}){let n=P(),r=F($),a=u.default.useRef(null),[i,s]=u.default.useState({width:G.width,height:G.height}),[o,c]=u.default.useState(null),[p,h]=u.default.useState(null),[v,b]=u.default.useState(null);u.default.useLayoutEffect(()=>{let m=a.current;if(!m)return;let z=()=>{let g=m.getBoundingClientRect(),f={width:Math.round(g.width),height:Math.round(g.height)};G.width=f.width,G.height=f.height,s(f)};z();let j=new ResizeObserver(z);return j.observe(m),()=>j.disconnect()},[]),u.default.useEffect(()=>{if(!v)return;let m=window.setTimeout(()=>b(null),pt);return()=>window.clearTimeout(m)},[v]),u.default.useEffect(()=>{let m=a.current?.closest(".mc-app");m&&(o?m.setAttribute("data-interacting",o):m.removeAttribute("data-interacting"))},[o]);let M=u.default.useMemo(()=>new Map(e.projects.map(m=>[m.id,m])),[e.projects]),l=Object.entries(r.windows).map(([m,z])=>{let j=M.get(m);if(!j)return null;let g=j.agents.find(f=>f.id===z.sessionId)??j.agents[0];return{project:j,win:z,status:g?.status??ne(j)}}).filter(Boolean),w=l.reduce((m,z)=>m===null||z.win.z>m.win.z?z:m,null)?.project.id,H=e.projects.filter(m=>!r.windows[m.id]),E=H.filter(m=>m.counts.needs+m.counts.running+m.counts.unread>0),O=m=>{let z=it(m.id);z&&b({project:m,win:z,key:Date.now()})};return u.default.useEffect(()=>{let m=z=>{v&&(z.metaKey||z.ctrlKey)&&z.key.toLowerCase()==="z"&&!z.target.closest?.("input, textarea, [contenteditable]")&&(z.preventDefault(),Pe(v.project.id,v.win),b(null))};return window.addEventListener("keydown",m),()=>window.removeEventListener("keydown",m)},[v]),u.default.createElement("div",{className:"mc-cockpit"},u.default.createElement("div",{className:"mc-strip"},u.default.createElement(an,{entries:l,bounds:i,focusedId:w}),u.default.createElement("div",{className:"mc-strip__tabs",role:"tablist"},l.slice().sort((m,z)=>e.projects.indexOf(m.project)-e.projects.indexOf(z.project)).map(({project:m,status:z})=>u.default.createElement("button",{key:m.id,type:"button",role:"tab",className:"mc-wtab","aria-current":m.id===w,onClick:()=>pe(m.id),title:n("cockpit.minimapHint")},u.default.createElement(U,{status:z}),u.default.createElement("span",{className:"mc-ellipsis"},m.title),m.counts.needs>0?u.default.createElement("span",{className:"mc-pip","data-status":"needs"},m.counts.needs):null)),E.map(m=>u.default.createElement("button",{key:m.id,type:"button",className:"mc-wtab","data-closed":"",onClick:()=>Z(m.id),title:n("cockpit.notOpen")},u.default.createElement(y,{name:"plus",size:12}),u.default.createElement(U,{status:ne(m)}),u.default.createElement("span",{className:"mc-ellipsis"},m.title)))),u.default.createElement("div",{className:"mc-strip__actions"},H.length>0?u.default.createElement(me,{label:n("cockpit.add"),value:"",onChange:m=>m&&Z(m)},u.default.createElement("option",{value:""},n("cockpit.add")),H.map(m=>u.default.createElement("option",{key:m.id,value:m.id},`${ut[ne(m)]} ${m.title}`))):null,u.default.createElement("button",{type:"button",className:"mc-icon-btn",title:n("cockpit.tile"),"aria-label":n("cockpit.tile"),disabled:l.length===0,onClick:()=>Ee(l.map(m=>m.project.id))},u.default.createElement(y,{name:"tile",size:15})))),u.default.createElement("div",{className:"mc-canvas",ref:a,"data-interacting":o?"":void 0},p?u.default.createElement("div",{className:"mc-snap",style:{left:p.x,top:p.y,width:p.w,height:p.h}}):null,l.length===0?u.default.createElement(K,{icon:"cockpit",title:n("cockpit.empty.title"),body:n("cockpit.empty.body")},E.length>0?u.default.createElement("button",{type:"button",className:"mc-btn mc-btn--solid",style:{marginTop:8},onClick:()=>{E.forEach(m=>Z(m.id)),window.requestAnimationFrame(()=>Ee(E.map(m=>m.id)))}},n("cockpit.openAll")):null):null,l.map(({project:m,win:z})=>u.default.createElement(nn,{key:m.id,project:m,win:z,bounds:i,focused:m.id===w,kit:t,onClose:O,setInteracting:c,setSnap:h})),v?u.default.createElement("div",{className:"mc-toast",role:"status",key:v.key},u.default.createElement("span",null,n("cockpit.closed",{project:v.project.title})),u.default.createElement("button",{type:"button",className:"mc-btn mc-btn--outline",onClick:()=>{Pe(v.project.id,v.win),b(null)}},n("cockpit.undo")," ",u.default.createElement("span",{className:"mc-kbd"},"⌘Z")),u.default.createElement("span",{className:"mc-toast__bar"},u.default.createElement("span",{style:{animationDuration:`${pt}ms`}}))):null))}function rn(e){return e.renderSlot("conversation.session",{view:"chat"})}function ft({sessionId:e,useSession:t,useConversation:n,useSessions:r,renderFactorySlot:a}){let i=t(b=>b),s=n(b=>b.activeTargets?.size??0),o=r(b=>b.byId[e]?.blank),c=s>0||!i.blank&&!i.awaitingFirstTurn||i.running?"active":i.promptAttempted?"engaging":"blank",p=i.subagent?.address?.mode==="continuable"&&i.subagent.parentAvailable===void 0,h=c==="blank"&&i.openState==="loading"&&o!==!0||p,v=c==="blank"&&(i.openState==="open"||o===!0);return a("conversation.content",{variant:"embedded",phase:h?"settling":v?"hero":"active",hero:v},{slots:{views:rn}})}var d=B(require("react"),1);var We=Object.freeze({});function xt(e,t,n=!0){let r=e(o=>o.projectionsBySession?.[t]?.values??We),a=e(o=>o.projectionsBySession?.[t]?.state??"idle"),i=e(o=>o.byId?.[t]?.projectionValues??We);return d.default.useEffect(()=>{n&&t&&Ye(t)},[t,n]),{values:d.default.useMemo(()=>({...r,...i}),[r,i]),loading:n&&(a==="idle"||a==="loading")&&r===We}}function on(e){if(Array.isArray(e)){for(let t=e.length-1;t>=0;t-=1)if(e[t].prompt)return e[t].prompt}}function sn(e){if(Array.isArray(e)){for(let t=e.length-1;t>=0;t-=1)if(e[t].response)return e[t].response}}function vt({node:e,project:t,useSessions:n,statusOfChild:r,actions:a,depth:i}){let s=P(),[o,c]=d.default.useState(!1),{values:p,loading:h}=xt(n,e.id,o),v=p.subagentTiming,b=Array.isArray(p.subagentCatalog)?p.subagentCatalog:[],M=r(e.id,e.status),l="";return M==="running"?l=s("tree.running"):v?.lastTurnCompleted===!1?l=s("tree.failed"):v?.lastTurnCompleted===!0&&(l=s("tree.done")),d.default.createElement("li",{className:"mc-tree__node"},d.default.createElement("div",{className:"mc-tree__row"},d.default.createElement("button",{type:"button",className:"mc-tree__toggle","aria-expanded":o,"aria-label":s(o?"tree.collapse":"tree.expand"),title:s(o?"tree.collapse":"tree.expand"),onClick:()=>c(w=>!w)},d.default.createElement(y,{name:"chevronRight",size:12})),d.default.createElement(U,{status:M}),d.default.createElement("button",{type:"button",className:"mc-tree__label mc-ellipsis",title:e.label,onClick:()=>a.open({id:e.id,label:e.label},t)},e.label),e.mode&&e.mode!=="unknown"?d.default.createElement("span",{className:"mc-tree__mode"},e.mode):null,l?d.default.createElement("span",{className:"mc-tree__meta"},l):null),o?h?d.default.createElement("div",{className:"mc-tree__note"},s("tree.loading")):b.length===0?d.default.createElement("div",{className:"mc-tree__note"},s("tree.none")):d.default.createElement("ul",{className:"mc-tree"},b.map(w=>d.default.createElement(vt,{key:w.id,node:{id:w.id,label:w.label||w.id.slice(0,8),mode:w.mode,status:"idle"},project:t,useSessions:n,statusOfChild:r,actions:a,depth:i+1}))):null)}function ln({agent:e,project:t,useSessions:n,useSessionStatus:r,actions:a}){let i=r(c=>c),s=n(c=>c.byId),o=d.default.useCallback((c,p)=>{let h=i?.get?.(c);return h?.pendingInteraction?"needs":h?.running??s?.[c]?.running?"running":h?.completionUnread?"unread":p==="running"?"idle":p},[i,s]);return d.default.createElement("ul",{className:"mc-tree"},e.children.map(c=>d.default.createElement(vt,{key:c.id,node:c,project:t,useSessions:n,statusOfChild:o,actions:a,depth:0})))}function cn({agent:e,project:t,now:n,props:r,actions:a}){let i=P(),{values:s,loading:o}=xt(r.useSessions,e.id),c=Array.isArray(s.todos)?s.todos:[],p=c.filter(E=>E.status==="completed").length,h=c.find(E=>E.status==="in_progress"),v=s.turnOutline,b=on(v),M=sn(v),l=s.goal?.goal?.objective??e.goal,w=e.status,H=w==="needs"?_e(i,e.pending):i(`col.${w}`);return d.default.createElement("article",{className:"mc-acard","data-status":w},d.default.createElement("div",{className:"mc-acard__top"},d.default.createElement("span",{className:"mc-badge","data-status":w},d.default.createElement(U,{status:w}),H),e.changed?d.default.createElement("span",{className:"mc-badge",style:{color:"var(--mc-accent)"}},i("filter.changed")):null,d.default.createElement("span",{className:"mc-acard__time"},X(i,e.updatedAt,n))),d.default.createElement("h3",{className:"mc-acard__title",title:e.title},e.title),d.default.createElement("div",{className:"mc-facts"},l?d.default.createElement("div",{className:"mc-fact"},d.default.createElement("span",{className:"mc-fact__k"},i("card.goal")),d.default.createElement("span",{className:"mc-fact__v"},d.default.createElement("strong",null,l))):null,h?d.default.createElement("div",{className:"mc-fact"},d.default.createElement("span",{className:"mc-fact__k"},i("card.now")),d.default.createElement("span",{className:"mc-fact__v"},d.default.createElement("strong",null,h.content))):null,!h&&b?d.default.createElement("div",{className:"mc-fact"},d.default.createElement("span",{className:"mc-fact__k"},i("card.lastAsk")),d.default.createElement("span",{className:"mc-fact__v"},b)):null,M&&w!=="running"?d.default.createElement("div",{className:"mc-fact"},d.default.createElement("span",{className:"mc-fact__k"},i("card.lastReply")),d.default.createElement("span",{className:"mc-fact__v"},M)):null,o&&!l&&!b?d.default.createElement("div",{style:{display:"grid",gap:6},"aria-label":i("card.loading")},d.default.createElement("div",{className:"mc-skeleton",style:{width:"80%"}}),d.default.createElement("div",{className:"mc-skeleton",style:{width:"55%"}})):null),c.length>0?d.default.createElement("div",{className:"mc-progress"},d.default.createElement("div",{className:"mc-progress__bar"},d.default.createElement("div",{className:"mc-progress__fill",style:{width:`${p/c.length*100}%`}})),d.default.createElement("span",{className:"mc-count"},i("card.progress",{done:p,total:c.length}))):null,e.children.length>0?d.default.createElement("div",null,d.default.createElement("div",{className:"mc-section__head",style:{marginBottom:4}},i("card.subagents"),d.default.createElement("span",{className:"mc-count"},e.children.length)),d.default.createElement(ln,{agent:e,project:t,useSessions:r.useSessions,useSessionStatus:r.useSessionStatus,actions:a})):null,d.default.createElement("div",{className:"mc-acard__foot"},d.default.createElement("button",{type:"button",className:"mc-btn",onClick:()=>a.open(e,t)},d.default.createElement(y,{name:"cockpit",size:14}),i("card.cockpit")),d.default.createElement("button",{type:"button",className:"mc-btn",onClick:()=>a.openFull(e)},d.default.createElement(y,{name:"arrowUpRight",size:14}),i("card.open"))))}function gt({agent:e,project:t,now:n,onOpen:r,archived:a}){let i=P();return d.default.createElement("button",{type:"button",className:"mc-idle-row","data-archived":a?"":void 0,onClick:()=>r(e,t)},d.default.createElement(U,{status:e.status}),d.default.createElement("span",{className:"mc-ellipsis"},e.title),e.children.length>0?d.default.createElement("span",{className:"mc-muted mc-count"},"↳ ",e.children.length):d.default.createElement("span",null),d.default.createElement("span",{className:"mc-muted"},X(i,e.updatedAt,n)))}function bt({project:e,props:t,now:n,query:r,filter:a,actions:i,showArchived:s,setShowArchived:o}){let c=P(),[p,h]=d.default.useState(!1),v=e.agents.filter(l=>ye(l,a)&&de(e,l,r)),b=v.filter(l=>l.status!=="idle"),M=v.filter(l=>l.status==="idle");return d.default.createElement("div",{className:"mc-detail mc-scroll"},d.default.createElement("div",{className:"mc-detail__inner"},d.default.createElement("button",{type:"button",className:"mc-back",onClick:()=>i.selectProject(null)},d.default.createElement(y,{name:"chevronLeft",size:14}),c("project.back")),d.default.createElement("header",{className:"mc-detail__head"},d.default.createElement("div",{style:{minWidth:0}},d.default.createElement("h2",{className:"mc-detail__title mc-ellipsis"},e.title),e.path?d.default.createElement("div",{className:"mc-detail__path mc-ellipsis",title:e.path},Ie(e.path)):null),d.default.createElement("div",{className:"mc-detail__actions"},e.id!=="__ungrouped__"?d.default.createElement("button",{type:"button",className:"mc-btn mc-btn--outline",onClick:()=>i.newSession(e)},d.default.createElement(y,{name:"plus",size:14}),c("project.newSession")):null,d.default.createElement("button",{type:"button",className:"mc-btn mc-btn--solid",onClick:()=>i.pop(e)},d.default.createElement(y,{name:"cockpit",size:14}),c("project.openCockpit")))),d.default.createElement("div",{className:"mc-stats"},["needs","running","unread","idle"].map(l=>d.default.createElement("div",{key:l,className:"mc-stat"},d.default.createElement(U,{status:l}),d.default.createElement("div",null,d.default.createElement("div",{className:"mc-stat__n"},e.counts[l]),d.default.createElement("div",{className:"mc-stat__l"},c(`col.${l}`)))))),d.default.createElement("section",{className:"mc-section"},d.default.createElement("div",{className:"mc-section__head"},c("project.active"),d.default.createElement("span",{className:"mc-count"},b.length)),b.length===0?d.default.createElement("div",{className:"mc-empty-note"},c("project.noActive")):d.default.createElement("div",{className:"mc-agents"},b.map(l=>d.default.createElement(cn,{key:l.id,agent:l,project:e,now:n,props:t,actions:i})))),M.length>0?d.default.createElement("section",{className:"mc-section"},d.default.createElement("button",{type:"button",className:"mc-section__head","aria-expanded":p,onClick:()=>h(l=>!l)},d.default.createElement(y,{name:"chevronDown",size:13}),c("project.idle",{count:M.length})),p?d.default.createElement("div",{className:"mc-idle-list"},M.map(l=>d.default.createElement(gt,{key:l.id,agent:l,project:e,now:n,onOpen:i.open}))):null):null,e.archived.length>0?d.default.createElement("section",{className:"mc-section"},d.default.createElement("button",{type:"button",className:"mc-section__head","aria-expanded":s,onClick:()=>o(!s)},d.default.createElement(y,{name:"chevronDown",size:13}),c("project.archived",{count:e.archived.length})),s?d.default.createElement("div",{className:"mc-idle-list"},e.archived.map(l=>d.default.createElement(gt,{key:l.id,agent:l,project:e,now:n,onOpen:i.open,archived:!0}))):null):null,e.agents.length===0&&e.archived.length===0?d.default.createElement(K,{icon:"sessions",title:c("cockpit.noSession")},d.default.createElement("button",{type:"button",className:"mc-btn mc-btn--solid",onClick:()=>i.newSession(e)},c("cockpit.startSession"))):null))}var k=B(require("react"),1);function dn(e){let t=e.trim();if(!t)return null;/^(localhost|127\.|0\.0\.0\.0|\[::1\])/i.test(t)||/^[\w.-]+:\d+/.test(t)?t=`http://${t}`:/^https?:\/\//i.test(t)||(t=`https://${t}`);try{let n=new URL(t);return n.protocol!=="http:"&&n.protocol!=="https:"?null:n.toString()}catch{return null}}function wt(e){try{let t=new URL(e),n=t.pathname==="/"?"":t.pathname;return`${t.host}${n}`}catch{return e}}function yt({model:e,projectId:t,setProjectId:n,onClose:r}){let a=P(),i=F(W,x=>x.previewWidth),s=F(be,x=>t?x[t]:void 0),o=s?.urls??[],c=Math.min(s?.active??0,Math.max(0,o.length-1)),[p,h]=k.default.useState(!1),[v,b]=k.default.useState(""),[M,l]=k.default.useState(!1),[w,H]=k.default.useState(0),[E,O]=k.default.useState(!1),m=e.projects.find(x=>x.id===t);k.default.useEffect(()=>{h(!1),b(""),l(!1)},[t]);let z=x=>be.set(I=>({...I,[t]:x(I[t]??{urls:[],active:0})})),j=x=>{x.preventDefault();let I=dn(v);if(!I){l(!0);return}z(T=>{let L=T.urls.indexOf(I);return L>=0?{...T,active:L}:{urls:[...T.urls,I],active:T.urls.length}}),b(""),h(!1)},g=x=>z(I=>{let T=I.urls.filter((L,Q)=>Q!==x);return{urls:T,active:Math.max(0,Math.min(I.active,T.length-1))}}),f=x=>{x.preventDefault();let I=x.clientX,T=i,L=x.currentTarget;L.setPointerCapture?.(x.pointerId),O(!0);let Q=Math.max(320,window.innerWidth*.7),q=he=>W.patch({previewWidth:Math.round(Math.max(300,Math.min(Q,T+(I-he.clientX))))}),J=()=>{L.removeEventListener("pointermove",q),L.removeEventListener("pointerup",J),L.removeEventListener("pointercancel",J),O(!1)};L.addEventListener("pointermove",q),L.addEventListener("pointerup",J),L.addEventListener("pointercancel",J)},C=o[c];return k.default.createElement("aside",{className:"mc-preview",style:{width:i},"aria-label":a("preview.title")},k.default.createElement("span",{className:"mc-preview__resize","data-active":E?"":void 0,role:"separator","aria-orientation":"vertical","aria-label":a("preview.resize"),title:a("preview.resize"),onPointerDown:f}),k.default.createElement("div",{className:"mc-preview__head"},k.default.createElement(y,{name:"preview",size:16}),k.default.createElement(me,{label:a("preview.title"),value:t??"",onChange:x=>n(x||null)},m?null:k.default.createElement("option",{value:""},a("preview.title")),e.projects.map(x=>k.default.createElement("option",{key:x.id,value:x.id},x.title))),C?k.default.createElement(k.default.Fragment,null,k.default.createElement("button",{type:"button",className:"mc-icon-btn",title:a("preview.reload"),"aria-label":a("preview.reload"),onClick:()=>H(x=>x+1)},k.default.createElement(y,{name:"reload",size:15})),k.default.createElement("a",{className:"mc-icon-btn",href:C,target:"_blank",rel:"noreferrer",title:a("preview.openExternal"),"aria-label":a("preview.openExternal")},k.default.createElement(y,{name:"external",size:15}))):null,k.default.createElement("button",{type:"button",className:"mc-icon-btn",title:a("preview.close"),"aria-label":a("preview.close"),onClick:r},k.default.createElement(y,{name:"close",size:15}))),m?k.default.createElement(k.default.Fragment,null,k.default.createElement("div",{className:"mc-preview__tabs",role:"tablist"},o.map((x,I)=>k.default.createElement("button",{key:x,type:"button",role:"tab",className:"mc-utab","aria-selected":I===c,title:x,onClick:()=>z(T=>({...T,active:I}))},wt(x),k.default.createElement("span",{className:"mc-utab__x",role:"button","aria-label":a("preview.remove"),title:a("preview.remove"),onClick:T=>{T.stopPropagation(),g(I)}},k.default.createElement(y,{name:"close",size:11})))),o.length>0&&!p?k.default.createElement("button",{type:"button",className:"mc-icon-btn mc-icon-btn--sm",title:a("preview.add"),"aria-label":a("preview.add"),onClick:()=>h(!0)},k.default.createElement(y,{name:"plus",size:14})):null),p||o.length===0?k.default.createElement("form",{className:"mc-urlform",onSubmit:j},k.default.createElement("input",{autoFocus:p,value:v,"aria-invalid":M,"aria-label":a("preview.add"),placeholder:a("preview.addPlaceholder"),title:M?a("preview.invalid"):void 0,onChange:x=>{b(x.target.value),l(!1)},onKeyDown:x=>{x.key==="Escape"&&h(!1)}}),k.default.createElement("button",{type:"submit",className:"mc-btn mc-btn--solid"},a("preview.save")),o.length>0?k.default.createElement("button",{type:"button",className:"mc-btn",onClick:()=>h(!1)},a("preview.cancel")):null):null,C?k.default.createElement("div",{className:"mc-preview__frame","data-dragging":E?"":void 0},k.default.createElement("iframe",{key:`${C}#${w}`,src:C,title:wt(C),sandbox:"allow-scripts allow-same-origin allow-forms allow-popups allow-modals allow-downloads",allow:"clipboard-read; clipboard-write; fullscreen"})):k.default.createElement(K,{icon:"preview",title:a("preview.empty.title"),body:a("preview.empty.body",{project:m.title})})):k.default.createElement(K,{icon:"preview",body:a("preview.noProject")}))}var N=B(require("react"),1);function kt({model:e,selected:t,onSelect:n,collapsed:r,now:a}){let i=P(),s=()=>W.patch(o=>({railCollapsed:!o.railCollapsed}));return r?N.default.createElement("nav",{className:"mc-rail","data-collapsed":"","aria-label":i("rail.title")},N.default.createElement("div",{className:"mc-rail__head"},N.default.createElement("button",{type:"button",className:"mc-icon-btn",onClick:s,title:i("rail.expand"),"aria-label":i("rail.expand")},N.default.createElement(y,{name:"sidebar",size:16}))),N.default.createElement("div",{className:"mc-rail__mini mc-scroll"},e.projects.map(o=>N.default.createElement("button",{key:o.id,type:"button",className:"mc-rail__mini-item","aria-current":t===o.id,title:o.title,onClick:()=>n(t===o.id?null:o.id)},(o.title.trim()[0]||"?").toUpperCase(),ne(o)!=="idle"?N.default.createElement(U,{status:ne(o)}):null)))):N.default.createElement("nav",{className:"mc-rail","aria-label":i("rail.title")},N.default.createElement("div",{className:"mc-rail__head"},N.default.createElement("span",{className:"mc-rail__title"},i("rail.title")),N.default.createElement("button",{type:"button",className:"mc-icon-btn",onClick:s,title:i("rail.collapse"),"aria-label":i("rail.collapse")},N.default.createElement(y,{name:"sidebar",size:16}))),N.default.createElement("div",{className:"mc-rail__list mc-scroll"},N.default.createElement("button",{type:"button",className:"mc-rail__item","aria-current":t===null,onClick:()=>n(null)},N.default.createElement("span",{className:"mc-rail__name"},i("rail.all")),N.default.createElement(_t,{counts:e.totals})),e.projects.map(o=>N.default.createElement("button",{key:o.id,type:"button",className:"mc-rail__item","aria-current":t===o.id,onClick:()=>n(o.id),title:o.path||o.title},o.changed>0?N.default.createElement("span",{className:"mc-rail__changed"}):null,N.default.createElement("span",{className:"mc-rail__name mc-ellipsis"},o.title),N.default.createElement(_t,{counts:o.counts}),N.default.createElement("span",{className:"mc-rail__sub"},N.default.createElement("span",{className:"mc-ellipsis"},o.agents.length>0?X(i,o.lastActivity,a):"—"))))))}function _t({counts:e}){return N.default.createElement("span",{className:"mc-rail__pips"},["needs","running","unread"].map(t=>e[t]>0?N.default.createElement("span",{key:t,className:"mc-pip","data-status":t},e[t]):null))}function Nt({model:e,recap:t,filter:n,setFilter:r}){let a=P();if(!t)return null;let i=[];for(let p of e.projects)for(let h of p.agents)h.changed&&i.push(h);let s={needs:0,running:0,unread:0};for(let p of i)s[p.status]!==void 0&&(s[p.status]+=1);let o=at(a,(t.at??Date.now())-t.since),c=()=>{V.patch({recap:null}),n==="changed"&&r("all")};return N.default.createElement("div",{className:"mc-recap",role:"status"},N.default.createElement("span",{className:"mc-recap__icon"},N.default.createElement(y,{name:"spark",size:15})),N.default.createElement("div",{className:"mc-recap__text"},N.default.createElement("span",{className:"mc-recap__title"},a("recap.welcome")),N.default.createElement("span",{className:"mc-recap__body"},N.default.createElement("span",null,i.length>0?a("recap.away",{duration:o,count:i.length}):a("recap.none",{duration:o})),["needs","unread","running"].map(p=>s[p]>0?N.default.createElement("span",{key:p,className:"mc-recap__stat"},N.default.createElement(U,{status:p}),a(`recap.${p}`,{count:s[p]})):null))),N.default.createElement("div",{className:"mc-recap__actions"},i.length>0?N.default.createElement("button",{type:"button",className:"mc-btn mc-btn--outline","aria-pressed":n==="changed",onClick:()=>r(n==="changed"?"all":"changed")},a(n==="changed"?"recap.showAll":"recap.showChanged")):null,N.default.createElement("button",{type:"button",className:"mc-btn mc-btn--solid",onClick:c},N.default.createElement(y,{name:"check",size:14}),a("recap.ack"))))}function pn(e){return S.default.useCallback((t,n)=>{let r;try{r=typeof e=="function"?e(t,n):void 0}catch{r=void 0}return(typeof r!="string"||r===t)&&(r=ze(t)),n&&r.includes("{")&&(r=r.replace(/\{(\w+)\}/g,(a,i)=>n[i]!==void 0?String(n[i]):a)),r},[e])}function mn({view:e,setView:t,query:n,setQuery:r,filter:a,setFilter:i,model:s,previewOpen:o,togglePreview:c,recap:p}){let h=S.default.useContext(xe),v=S.default.useRef(null);S.default.useEffect(()=>{let l=w=>{let H=w.target.closest?.("input, textarea, select, [contenteditable]");w.key==="/"&&!H&&v.current?.closest(".mc-app")?.isConnected&&(w.preventDefault(),v.current.focus())};return window.addEventListener("keydown",l),()=>window.removeEventListener("keydown",l)},[]);let b=["all","needs","running","unread"];p&&b.push("changed");let M=l=>l==="all"?null:l==="changed"?s.changed:s.totals[l];return S.default.createElement("div",{className:"mc-toolbar"},S.default.createElement("h1",{className:"mc-toolbar__title"},h("title")),S.default.createElement("div",{className:"mc-seg",role:"tablist","aria-label":h("title")},["board","cockpit"].map(l=>S.default.createElement("button",{key:l,type:"button",role:"tab",className:"mc-seg__btn","aria-selected":e===l,onClick:()=>t(l)},S.default.createElement(y,{name:l,size:14}),h(`view.${l}`)))),S.default.createElement("label",{className:"mc-search"},S.default.createElement(y,{name:"search",size:14}),S.default.createElement("input",{ref:v,type:"search",value:n,placeholder:h("search.placeholder"),"aria-label":h("search.placeholder"),onChange:l=>r(l.target.value),onKeyDown:l=>{l.key==="Escape"&&(r(""),l.currentTarget.blur())}}),n?null:S.default.createElement("span",{className:"mc-kbd"},"/")),S.default.createElement("div",{className:"mc-filters",role:"group"},b.map(l=>S.default.createElement("button",{key:l,type:"button",className:"mc-filter","data-status":l,"data-hot":l==="needs"&&s.totals.needs>0?"":void 0,"aria-pressed":a===l,onClick:()=>i(l)},Y.includes(l)?S.default.createElement("span",{className:"mc-dot","data-status":l}):null,h(`filter.${l}`),M(l)!==null?S.default.createElement("span",{className:"mc-count"},M(l)):null))),S.default.createElement("span",{className:"mc-toolbar__spacer"}),S.default.createElement("button",{type:"button",className:"mc-icon-btn","aria-pressed":o,title:h("preview.toggle"),"aria-label":h("preview.toggle"),onClick:c},S.default.createElement(y,{name:"preview",size:16})))}function St(e){let t=pn(e.t),n=F(W),r=F(V,g=>g.recap),a=tt(e,t("rail.ungrouped")),i=nt(),[s,o]=S.default.useState(""),c=n.view==="cockpit"?"cockpit":"board",p=n.filter==="changed"&&!r?"all":n.filter,h=a.projects.find(g=>g.id===n.project)??null,v=n.preview?.[c]??c==="board",b=F($,g=>{let f=null;for(let[C,x]of Object.entries(g.windows))(f===null||x.z>f.z)&&(f={id:C,z:x.z});return f?.id??null}),[M,l]=S.default.useState(null),w=c==="cockpit"?b:h?.id;S.default.useEffect(()=>{w&&l(w)},[w]);let H=M&&a.projects.some(g=>g.id===M)?M:w??a.projects.find(g=>g.id!==te)?.id??null,E=a.byAgentId,O=S.default.useMemo(()=>({open:(g,f)=>{let C=f??E.get(g.id)?.project;if(!C){ce(g.id);return}Z(C.id,g.id,g.label??g.title),W.patch({view:"cockpit"})},openFull:g=>ce(g.id),selectProject:g=>W.patch({project:g}),pop:(g,f)=>{Z(g.id,f?.id),W.patch({view:"cockpit"})},newSession:g=>Ve(g.id===te?void 0:g.id)}),[E]),m=S.default.useMemo(()=>({SessionProvider:e.SessionProvider,renderSlot:e.renderSlot}),[e.SessionProvider,e.renderSlot]),z=g=>{if(c==="cockpit"&&g!==null){Z(g),l(g);return}W.patch({project:g})},j;return c==="cockpit"?j=S.default.createElement(ht,{model:a,kit:m}):h?j=S.default.createElement(bt,{key:h.id,project:h,props:e,now:i,query:s,filter:p,actions:O,showArchived:n.showArchived,setShowArchived:g=>W.patch({showArchived:g})}):j=S.default.createElement(dt,{model:a,query:s,filter:p,now:i,actions:O}),S.default.createElement(xe.Provider,{value:t},S.default.createElement("div",{className:"mc-app","data-view":c},S.default.createElement("style",null,Je),S.default.createElement(kt,{model:a,selected:c==="cockpit"?b:h?.id??null,onSelect:z,collapsed:n.railCollapsed,now:i}),S.default.createElement("main",{className:"mc-main"},S.default.createElement(mn,{view:c,setView:g=>W.patch({view:g}),query:s,setQuery:o,filter:p,setFilter:g=>W.patch({filter:g}),model:a,previewOpen:v,togglePreview:()=>W.patch(g=>({preview:{...g.preview,[c]:!v}})),recap:r}),S.default.createElement(Nt,{model:a,recap:r,filter:p,setFilter:g=>W.patch({filter:g})}),S.default.createElement("div",{className:"mc-stage"},j)),v?S.default.createElement(yt,{model:a,projectId:H,setProjectId:l,onClose:()=>W.patch(g=>({preview:{...g.preview,[c]:!1}}))}):null))}var Mt="mission-control",un=1800*1e3,hn=60*1e3;function fn({size:e=16,active:t}){return zt.default.createElement(rt,{size:e,active:t})}function De(){if(typeof document<"u"&&document.visibilityState!=="visible")return;let e=Date.now(),{lastSeen:t,recap:n}=V.get();t>0&&e-t>un?V.patch({lastSeen:e,recap:{since:n?.since??t,at:e}}):V.patch({lastSeen:e})}var gn=["slots","locale","sessions","uiWorkspace"];function xn(e){le.ctx=e,e.effect(()=>()=>{le.ctx===e&&(le.ctx=void 0)},"mission-control: runtime"),e.effect(()=>e.locale.register(se,Fe),"mission-control: locale"),e.effect(()=>{De();let t=()=>De(),n=a=>qe.forEach(i=>i.syncFromStorage(a)),r=window.setInterval(De,hn);return document.addEventListener("visibilitychange",t),window.addEventListener("storage",n),()=>{window.clearInterval(r),document.removeEventListener("visibilitychange",t),window.removeEventListener("storage",n)}},"mission-control: presence"),e.slots.inject("main",()=>e.slots.register({name:"main",key:Mt,locale:se,children:{[ue]:{kind:"single",scope:"session"}}},St)),e.slots.inject(ue,()=>e.slots.register({name:ue},ft)),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:Mt,order:4,locale:se,label:()=>e.locale.bind(se)("panel")},fn))}
return module.exports}})
