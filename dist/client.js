window.__ModuleLoader__.load({id:"dsh-mission-control",factory:(require)=>{const module={exports:{}};const exports=module.exports;
var jt=Object.create;var ue=Object.defineProperty;var Pt=Object.getOwnPropertyDescriptor;var Et=Object.getOwnPropertyNames;var Tt=Object.getPrototypeOf,It=Object.prototype.hasOwnProperty;var Lt=(e,t)=>{for(var n in t)ue(e,n,{get:t[n],enumerable:!0})},Ue=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of Et(t))!It.call(e,r)&&r!==n&&ue(e,r,{get:()=>t[r],enumerable:!(a=Pt(t,r))||a.enumerable});return e};var H=(e,t,n)=>(n=e!=null?jt(Tt(e)):{},Ue(t||!e||!e.__esModule?ue(n,"default",{value:e,enumerable:!0}):n,e)),Dt=e=>Ue(ue({},"__esModule",{value:!0}),e);var yn={};Lt(yn,{apply:()=>vn,inject:()=>wn});module.exports=Dt(yn);var At=H(require("react"),1);var ke=H(require("react"),1),oe="mission-control",Wt={panel:"指挥台",title:"指挥台","view.board":"看板","view.cockpit":"驾驶舱","search.placeholder":"搜索项目或会话","filter.all":"全部","filter.needs":"需要你","filter.running":"进行中","filter.unread":"新回复","filter.changed":"有变化","col.needs":"需要你","col.running":"进行中","col.unread":"新回复","col.idle":"空闲","col.project":"项目","rail.all":"全部项目","rail.title":"项目","rail.collapse":"收起项目栏","rail.expand":"展开项目栏","rail.ungrouped":"未归属","empty.noProjects.title":"还没有项目","empty.noProjects.body":"在左侧边栏添加一个工作区，它就会出现在这里。","empty.noMatch":"没有匹配「{query}」的项目或会话","empty.filter":"当前筛选下没有会话","cell.more":"+{count}","cell.empty":"—","chip.open":"在主视图打开","chip.pop":"在驾驶舱打开","pending.approval":"等待审批","pending.question":"等你回答","pending.generic":"等待你处理","meta.running":"运行中","meta.subagents":"{count} 个子 Agent","meta.subagentsRunning":"{running}/{count} 个子 Agent 运行中","meta.replied":"{time}回复","meta.updated":"{time}更新","meta.changed":"离开期间有变化","time.justNow":"刚刚","time.minutes":"{n} 分钟前","time.hours":"{n} 小时前","time.days":"{n} 天前","time.weeks":"{n} 周前","dur.minutes":"{n} 分钟","dur.hours":"{n} 小时","dur.days":"{n} 天","project.back":"全部项目","project.active":"活跃","project.idle":"空闲 · {count}","project.archived":"已归档 · {count}","project.showArchived":"显示已归档","project.hideArchived":"隐藏已归档","project.noActive":"这个项目目前没有活跃的 Agent。","project.newSession":"新会话","project.openCockpit":"在驾驶舱打开","project.summary":"{sessions} 个会话 · 最近活动 {time}","card.goal":"目标","card.now":"正在做","card.lastAsk":"最近的请求","card.lastReply":"最近的回复","card.progress":"{done}/{total} 项","card.subagents":"子 Agent","card.loading":"正在读取进度…","card.preview":"预览","card.open":"主视图","card.cockpit":"在驾驶舱对话","tree.expand":"展开下级","tree.collapse":"收起下级","tree.loading":"加载中…","tree.none":"没有下级 Agent","tree.done":"已完成","tree.failed":"未正常结束","tree.running":"运行中","recap.welcome":"欢迎回来","recap.away":"你离开了 {duration}，期间 {count} 个会话有更新","recap.none":"你离开了 {duration}，期间没有新的变化","recap.needs":"{count} 个需要你","recap.unread":"{count} 个新回复","recap.running":"{count} 个仍在进行","recap.showChanged":"只看变化","recap.showAll":"显示全部","recap.ack":"全部确认","cockpit.empty.title":"驾驶舱是空的","cockpit.empty.body":"从看板里选择「在驾驶舱打开」，或点击上方缩略条中的项目，把它们放到画布上并行对话。","cockpit.add":"添加项目窗口","cockpit.tile":"平铺","cockpit.close":"关闭窗口","cockpit.maximize":"最大化","cockpit.restore":"还原","cockpit.closed":"已关闭「{project}」","cockpit.undo":"撤销","cockpit.pickSession":"切换会话","cockpit.noSession":"这个项目还没有会话","cockpit.startSession":"开始新会话","cockpit.newSession":"在此项目新建会话","cockpit.openFull":"在主视图打开","cockpit.preview":"预览：在主视图打开并展开右侧栏（网页、文件、文档、终端）","cockpit.loading":"正在连接会话…","cockpit.minimapHint":"点击定位窗口","cockpit.notOpen":"未打开","cockpit.openAll":"打开所有活跃项目","git.branch":"当前分支","git.switch":"切换分支","git.search":"搜索或输入新分支名","git.create":"新建并切换到 “{name}”","git.none":"没有匹配的分支","git.switching":"切换中…","git.dirty":"{count} 个未提交改动","git.dirtyNote":"有 {count} 个未提交改动，切换时会一并带到目标分支；冲突时 Git 会拒绝切换。","git.busy":"Agent 正在运行，切换分支可能打断它正在进行的修改。","git.error.invalid-branch":"分支名不合法","git.error.invalid-cwd":"找不到该会话的工作目录","git.error.unavailable":"宿主未加载分支服务，请重启 DSH 后再试","git.error.network":"无法连接到宿主"},Be={panel:"Mission control",title:"Mission control","view.board":"Board","view.cockpit":"Cockpit","search.placeholder":"Search projects or sessions","filter.all":"All","filter.needs":"Needs you","filter.running":"Running","filter.unread":"New replies","filter.changed":"Changed","col.needs":"Needs you","col.running":"Running","col.unread":"New replies","col.idle":"Idle","col.project":"Project","rail.all":"All projects","rail.title":"Projects","rail.collapse":"Collapse project list","rail.expand":"Expand project list","rail.ungrouped":"Ungrouped","empty.noProjects.title":"No projects yet","empty.noProjects.body":"Add a workspace from the left sidebar and it will appear here.","empty.noMatch":"No project or session matches “{query}”","empty.filter":"No sessions match this filter","cell.more":"+{count}","cell.empty":"—","chip.open":"Open in main view","chip.pop":"Open in cockpit","pending.approval":"Awaiting approval","pending.question":"Waiting for your answer","pending.generic":"Waiting for you","meta.running":"Running","meta.subagents":"{count} subagents","meta.subagentsRunning":"{running}/{count} subagents running","meta.replied":"Replied {time}","meta.updated":"Updated {time}","meta.changed":"Changed while you were away","time.justNow":"just now","time.minutes":"{n}m ago","time.hours":"{n}h ago","time.days":"{n}d ago","time.weeks":"{n}w ago","dur.minutes":"{n} min","dur.hours":"{n} h","dur.days":"{n} days","project.back":"All projects","project.active":"Active","project.idle":"Idle · {count}","project.archived":"Archived · {count}","project.showArchived":"Show archived","project.hideArchived":"Hide archived","project.noActive":"No agent is active in this project right now.","project.newSession":"New session","project.openCockpit":"Open in cockpit","project.summary":"{sessions} sessions · last activity {time}","card.goal":"Goal","card.now":"Working on","card.lastAsk":"Latest request","card.lastReply":"Latest reply","card.progress":"{done}/{total} done","card.subagents":"Subagents","card.loading":"Reading progress…","card.preview":"Preview","card.open":"Main view","card.cockpit":"Talk in cockpit","tree.expand":"Expand children","tree.collapse":"Collapse children","tree.loading":"Loading…","tree.none":"No child agents","tree.done":"Done","tree.failed":"Ended abnormally","tree.running":"Running","recap.welcome":"Welcome back","recap.away":"You were away for {duration}; {count} sessions changed","recap.none":"You were away for {duration}; nothing changed","recap.needs":"{count} need you","recap.unread":"{count} new replies","recap.running":"{count} still running","recap.showChanged":"Show changes only","recap.showAll":"Show everything","recap.ack":"Mark all seen","cockpit.empty.title":"The cockpit is empty","cockpit.empty.body":"Choose “Open in cockpit” on the board, or click a project in the strip above, to put it on the canvas and talk to several projects at once.","cockpit.add":"Add a project window","cockpit.tile":"Tile","cockpit.close":"Close window","cockpit.maximize":"Maximize","cockpit.restore":"Restore","cockpit.closed":"Closed “{project}”","cockpit.undo":"Undo","cockpit.pickSession":"Switch session","cockpit.noSession":"This project has no session yet","cockpit.startSession":"Start a session","cockpit.newSession":"New session in this project","cockpit.openFull":"Open in main view","cockpit.preview":"Preview: open in the main view with the right sidebar (web, files, documents, terminal)","cockpit.loading":"Connecting to the session…","cockpit.minimapHint":"Click to focus a window","cockpit.notOpen":"Not open","cockpit.openAll":"Open all active projects","git.branch":"Current branch","git.switch":"Switch branch","git.search":"Search or type a new branch name","git.create":"Create and switch to “{name}”","git.none":"No matching branch","git.switching":"Switching…","git.dirty":"{count} uncommitted changes","git.dirtyNote":"{count} uncommitted changes will carry over to the target branch; Git refuses the switch if they conflict.","git.busy":"The agent is running; switching branches may disrupt the edits it is making.","git.error.invalid-branch":"Invalid branch name","git.error.invalid-cwd":"This session’s working directory was not found","git.error.unavailable":"The Host has not loaded the branch service yet; restart DSH and try again","git.error.network":"Cannot reach the Host"},Fe={zh:Wt,en:Be};function Ne(e,t){let n=Be[e]??e;return t?n.replace(/\{(\w+)\}/g,(a,r)=>t[r]??`{${r}}`):n}var he=ke.default.createContext(Ne);function P(){return ke.default.useContext(he)}var Se=H(require("react"),1),se={ctx:void 0,panelId:"mission-control"},Ot="missionControl";function Q(e){let t=se.ctx;if(t!==void 0)try{return t.get?.(e)??t[e]}catch{return}}function te(e){let t=Q("sessions"),n=Q("uiWorkspace");if(n===void 0)return;let a=t?.subagentAddress?.(e)??e;try{n.openSession(a)}catch(r){console.error("[mission-control] openSession failed",r)}}function ge(e){let t=Q("sidebarRight");if(te(e),t===void 0)return;let n=()=>{try{t.isExpanded()||t.toggleExpanded()}catch(c){console.error("[mission-control] expand right sidebar failed",c)}},a=t.mounted;if(a?.getSnapshot?.()===e){window.requestAnimationFrame(n);return}let r=!1,i=()=>{},o=()=>{r||(r=!0,i(),window.clearTimeout(s))},s=window.setTimeout(o,5e3);i=a?.subscribe?.(()=>{a.getSnapshot()===e&&(o(),window.requestAnimationFrame(n))})??(()=>{})}function Ge(e){let t=Q("uiWorkspace");try{t?.startSession(e)}catch(n){console.error("[mission-control] startSession failed",n)}}async function Ve(e){let t=Q("uiWorkspace");if(t!==void 0)return t.connectWorkspace(e)}function Ye(e){let t=Q("sessions");return t===void 0?Promise.resolve():t.refreshProjections(e).catch(()=>{})}function Ke(e){let[t,n]=Se.default.useState(void 0);return Se.default.useEffect(()=>{if(e===void 0){n(void 0);return}let a=Q("sessions");if(a===void 0)return;let r;try{let i=a.subagentAddress?.(e)??e;r=a.retain(i,{source:Ot})}catch(i){console.error("[mission-control] retain failed",i),n(void 0);return}return n(r),()=>{n(void 0),r.release()}},[e]),t}var Xe=H(require("react"),1),Me="dsh-mission-control:v1:";function qe(e,t){try{let n=window.localStorage.getItem(Me+e);if(n===null)return t;let a=JSON.parse(n);return t!==null&&typeof t=="object"&&!Array.isArray(t)?{...t,...a}:a}catch{return t}}function ze(e,t){let n=qe(e,t),a=new Set,r=()=>a.forEach(o=>o()),i={get:()=>n,set(o){let s=typeof o=="function"?o(n):o;if(!Object.is(s,n)){n=s;try{window.localStorage.setItem(Me+e,JSON.stringify(n))}catch{}r()}},patch(o){i.set(s=>({...s,...typeof o=="function"?o(s):o}))},subscribe(o){return a.add(o),()=>a.delete(o)},syncFromStorage(o){o.key===Me+e&&(n=qe(e,t),r())}};return i}function V(e,t=n=>n){return Xe.default.useSyncExternalStore(e.subscribe,()=>t(e.get()),()=>t(e.get()))}var $=ze("ui",{view:"board",railCollapsed:!1,filter:"all",project:null,showArchived:!1}),O=ze("cockpit",{windows:{},z:1}),B=ze("presence",{lastSeen:0,recap:null}),Qe=[$,O,B];var M=H(require("react"),1);var Je=`/* dsh-mission-control — every color is a host theme token; literals only for shadows' alpha. */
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
`;var fe=H(require("react"),1);var G=["needs","running","unread","idle"],Ze={needs:0,running:1,unread:2,idle:3},ne="__ungrouped__";function et(e,t){return t?.pendingInteraction?"needs":t?.running??e?.running?"running":t?.completionUnread?"unread":"idle"}function $t(e){return e?.origin==="subagent"||e?.parentId!==void 0&&e?.parentId!==null}function Ut(e,t,n){let a=e?.projectionValues?.subagentCatalog;if(!Array.isArray(a))return{children:[],running:0};let r=0;return{children:a.map(o=>{let s=t[o.id],c=n?.get?.(o.id),p=et(s,c);return p==="running"&&(r+=1),{id:o.id,label:o.label||s?.projectionValues?.subagent?.label||s?.displayTitle||o.id.slice(0,8),mode:o.mode,createdAt:o.createdAt,status:p}}),running:r}}function Bt(e,t,n,a,r){let i=n?.get?.(e),o=et(t,i),{children:s,running:c}=Ut(t,a,n),p=t.projectionValues?.goal;return{id:e,title:t.displayTitle||t.title||e.slice(0,8),status:o,pending:i?.pendingInteraction?.kind,updatedAt:t.updatedAt||0,cwd:t.cwd,archived:r.archived.has(e),pinned:r.pinned.has(e),changed:r.since>0&&(t.updatedAt||0)>r.since,goal:p?.goal?.objective??p?.goal?.text??void 0,children:s,childRunning:c}}function Ft(e,t){return Ze[e.status]-Ze[t.status]||(t.pinned?1:0)-(e.pinned?1:0)||t.updatedAt-e.updatedAt}function Re(){return{needs:0,running:0,unread:0,idle:0}}function Gt(e){if(!e)return"";let t=String(e).split(/[\\/]+/).filter(Boolean);return t[t.length-1]||e}function Vt(e,t,n,a,r){let i=t?.byId??{},o={archived:new Set(e?.archivedSessionIds??[]),pinned:new Set(e?.pinnedSessionIds??[]),since:a??0},s=new Set,c=[],p=(d,N,E,b)=>{let A=[],m=[],S=Re(),I=0,L=0;for(let x of b){let W=i[x];if(s.add(x),W===void 0||$t(W)||W.blank)continue;let g=Bt(x,W,n,i,o);if(g.archived){m.push(g);continue}A.push(g),S[g.status]+=1,g.changed&&(L+=1),g.updatedAt>I&&(I=g.updatedAt)}return A.sort(Ft),m.sort((x,W)=>W.updatedAt-x.updatedAt),{id:d,title:N,path:E,agents:A,archived:m,counts:S,lastActivity:I,changed:L}};for(let d of e?.items??[])c.push(p(d.workspaceId,d.title||Gt(d.path),d.path,d.sessionIds??[]));let f=(t?.ids??[]).filter(d=>!s.has(d));if(f.length>0){let d=p(ne,r,"",f);d.agents.length+d.archived.length>0&&c.push(d)}let w=Re(),h=0;for(let d of c){for(let N of G)w[N]+=d.counts[N];h+=d.changed}let k=new Map;for(let d of c)for(let N of d.agents)k.set(N.id,{agent:N,project:d});return{projects:c,totals:w,changed:h,byAgentId:k,ready:e?.phase==="ready"||(e?.items?.length??0)>0}}var Ce=e=>e;function tt(e,t){let n=e.useWorkspaces(Ce),a=e.useSessions(Ce),r=e.useSessionStatus(Ce),i=V(B,o=>o.recap?.since??0);return fe.default.useMemo(()=>Vt(n,a,r,i,t),[n,a,r,i,t])}function ce(e,t,n){if(!n)return!0;let a=n.toLowerCase();return e.title.toLowerCase().includes(a)||(e.path||"").toLowerCase().includes(a)?!0:t===void 0?e.agents.some(r=>r.title.toLowerCase().includes(a)):t.title.toLowerCase().includes(a)||(t.goal||"").toLowerCase().includes(a)}function be(e,t){return t==="all"?!0:t==="changed"?e.changed:e.status===t}function nt(e=3e4){let[t,n]=fe.default.useState(()=>Date.now());return fe.default.useEffect(()=>{let a=window.setInterval(()=>n(Date.now()),e);return()=>window.clearInterval(a)},[e]),t}function U(e,t,n=Date.now()){if(!t)return"";let a=Math.max(0,n-t),r=Math.floor(a/6e4);if(r<1)return e("time.justNow");if(r<60)return e("time.minutes",{n:r});let i=Math.floor(r/60);if(i<24)return e("time.hours",{n:i});let o=Math.floor(i/24);return o<14?e("time.days",{n:o}):e("time.weeks",{n:Math.floor(o/7)})}function at(e,t){let n=Math.max(1,Math.round(t/6e4));if(n<60)return e("dur.minutes",{n});let a=Math.round(n/60);return a<48?e("dur.hours",{n:a}):e("dur.days",{n:Math.round(a/24)})}function xe(e,t){return e(t==="approval"?"pending.approval":t==="question"?"pending.question":"pending.generic")}var ae=340,ie=260,T=12,F={width:1100,height:680};function we(e,t=F){let n=Math.max(ae,Math.min(e.w,t.width)),a=Math.max(ie,Math.min(e.h,t.height)),r=Math.max(0,Math.min(e.x,t.width-Math.min(n,t.width))),i=Math.max(0,Math.min(e.y,t.height-Math.min(a,t.height)));return{x:r,y:i,w:n,h:a}}function Yt(e){let t=Object.keys(e.windows).length,n=Math.min(560,Math.max(ae,Math.round(F.width*.46))),a=Math.min(640,Math.max(ie,F.height-40)),r=28,i=(T+t*r)%Math.max(1,F.width-n),o=(T+t*r)%Math.max(1,F.height-a);return{x:i,y:o,w:n,h:a}}function Y(e,t,n){O.set(a=>{let r=a.z+1,i=a.windows[e],o=i?{...i,z:r,sessionId:t??i.sessionId,sessionLabel:t?n:i.sessionLabel}:{...Yt(a),z:r,max:!1,sessionId:t,sessionLabel:n};return{...a,z:r,windows:{...a.windows,[e]:o}}})}function le(e){O.set(t=>{let n=t.windows[e];if(!n)return t;let a=Math.max(0,...Object.values(t.windows).map(i=>i.z));if(n.z===a)return t;let r=t.z+1;return{...t,z:r,windows:{...t.windows,[e]:{...n,z:r}}}})}function K(e,t){O.set(n=>{let a=n.windows[e];return a?{...n,windows:{...n.windows,[e]:{...a,...t}}}:n})}function it(e){let t=O.get().windows[e];return O.set(n=>{let{[e]:a,...r}=n.windows;return{...n,windows:r}}),t}function Ae(e,t){O.set(n=>({...n,z:n.z+1,windows:{...n.windows,[e]:{...t,z:n.z+1}}}))}function je(e){let t=e.filter(p=>O.get().windows[p]),n=t.length;if(n===0)return;let{width:a,height:r}=F,i=Math.max(1,Math.round(Math.sqrt(n*a/Math.max(1,r)/1.2)));for(i=Math.min(i,n);i>1&&(a-T*(i+1))/i<ae;)i-=1;let o=Math.ceil(n/i),s=Math.floor((a-T*(i+1))/i),c=Math.max(ie,Math.floor((r-T*(o+1))/o));O.set(p=>{let f={...p.windows};return t.forEach((w,h)=>{let k=h%i,d=Math.floor(h/i);f[w]={...f[w],max:!1,x:T+k*(s+T),y:T+d*(c+T),w:s,h:c}}),{...p,windows:f}})}var v=H(require("react"),1);var C=H(require("react"),1);var q=H(require("react"),1),Kt={board:"M3 4.5h4v11H3zM8.5 4.5h4v7h-4zM14 4.5h3v4.5h-3z",cockpit:"M3 4h9v7H3zM8 9h9v7H8z",search:"M9 15a6 6 0 1 1 0-12 6 6 0 0 1 0 12zM13.5 13.5 17 17",preview:"M3 4.5h14v11H3zM3 7.5h14M5.5 6h.01M7.5 6h.01",sidebar:"M3 4h14v12H3zM7.5 4v12",close:"M5.5 5.5l9 9M14.5 5.5l-9 9",plus:"M10 4.5v11M4.5 10h11",chevronRight:"M8 5l5 5-5 5",chevronDown:"M5 8l5 5 5-5",chevronLeft:"M12 5l-5 5 5 5",external:"M11 4h5v5M16 4l-7 7M14 11.5V16H4V6h4.5",reload:"M15.5 10a5.5 5.5 0 1 1-1.7-4M15.5 4v3.5H12",maximize:"M4 8V4h4M16 8V4h-4M4 12v4h4M16 12v4h-4",restore:"M8 4v4H4M12 4v4h4M8 16v-4H4M12 16v-4h4",arrowUpRight:"M6 14L14 6M7 6h7v7",tile:"M3.5 3.5h5.5v5.5H3.5zM11 3.5h5.5v5.5H11zM3.5 11h5.5v5.5H3.5zM11 11h5.5v5.5H11z",check:"M4.5 10.5l3.5 3.5 7.5-8",archive:"M3.5 4.5h13v3h-13zM4.5 7.5v8h11v-8M8 10.5h4",folder:"M3 5.5h5l1.5 1.5H17v8.5H3z",spark:"M10 3v4M10 13v4M3 10h4M13 10h4",trash:"M4.5 6h11M8 6V4.5h4V6M6 6l.7 9.5h6.6L14 6",dots:"M5 10h.01M10 10h.01M15 10h.01",sessions:"M4 5h12M4 10h12M4 15h7",branch:"M6 4v8.5M6 12.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM14 7.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM14 7.5c0 3-3 3.5-8 5",grip:"M7.5 5h.01M12.5 5h.01M7.5 10h.01M12.5 10h.01M7.5 15h.01M12.5 15h.01"};function _({name:e,size:t=16,className:n,strokeWidth:a=1.5}){let r=Kt[e];return q.default.createElement("svg",{className:n,width:t,height:t,viewBox:"0 0 20 20",fill:"none",stroke:"currentColor",strokeWidth:a,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false"},q.default.createElement("path",{d:r}))}function rt({size:e=16,active:t}){return q.default.createElement("svg",{width:e,height:e,viewBox:"0 0 20 20",fill:"none","aria-hidden":"true",focusable:"false"},q.default.createElement("rect",{x:"3",y:"3.5",width:"6",height:"5.5",rx:"1.6",stroke:"currentColor",strokeWidth:"1.5"}),q.default.createElement("rect",{x:"11",y:"3.5",width:"6",height:"5.5",rx:"1.6",stroke:"currentColor",strokeWidth:"1.5"}),q.default.createElement("rect",{x:"3",y:"11",width:"6",height:"5.5",rx:"1.6",stroke:"currentColor",strokeWidth:"1.5"}),q.default.createElement("rect",{x:"11",y:"11",width:"6",height:"5.5",rx:"1.6",fill:t?"currentColor":"none",stroke:"currentColor",strokeWidth:"1.5"}))}function ot(e){let[t,n]=C.default.useState(0);return C.default.useLayoutEffect(()=>{let a=e.current;if(!a)return;n(a.getBoundingClientRect().width);let r=new ResizeObserver(i=>{for(let o of i)n(o.contentRect.width)});return r.observe(a),()=>r.disconnect()},[e]),t}function D({status:e}){return C.default.createElement("span",{className:"mc-dot","data-status":e})}function qt(e,t,n){return t.status==="needs"?xe(e,t.pending):t.status==="running"?t.children.length>0&&t.childRunning>0?e("meta.subagentsRunning",{running:t.childRunning,count:t.children.length}):e("meta.running"):t.status==="unread"?e("meta.replied",{time:U(e,t.updatedAt,n)}):U(e,t.updatedAt,n)}function Pe({agent:e,now:t,onOpen:n,onFull:a,compact:r}){let i=P(),o=qt(i,e,t);return C.default.createElement("div",{className:"mc-chip",role:"button",tabIndex:0,"data-status":e.status,"data-compact":r?"":void 0,title:`${e.title}
${o}${e.changed?`
${i("meta.changed")}`:""}`,onClick:()=>n(e),onKeyDown:s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),n(e))}},C.default.createElement(D,{status:e.status}),C.default.createElement("span",{className:"mc-chip__body"},C.default.createElement("span",{className:"mc-chip__title mc-ellipsis"},e.title),C.default.createElement("span",{className:"mc-chip__meta mc-ellipsis"},o)),a?C.default.createElement("button",{type:"button",className:"mc-icon-btn mc-icon-btn--sm mc-chip__pop","aria-label":i("chip.open"),title:i("chip.open"),onClick:s=>{s.stopPropagation(),a(e)}},C.default.createElement(_,{name:"arrowUpRight",size:14})):C.default.createElement("span",null),e.changed?C.default.createElement("span",{className:"mc-changed","aria-label":i("meta.changed")}):null)}function J({icon:e="board",title:t,body:n,children:a}){return C.default.createElement("div",{className:"mc-empty"},C.default.createElement("div",{className:"mc-empty__box"},C.default.createElement("div",{className:"mc-empty__art"},C.default.createElement(_,{name:e,size:26,strokeWidth:1.3})),t?C.default.createElement("div",{className:"mc-empty__title"},t):null,n?C.default.createElement("div",{className:"mc-empty__body"},n):null,a))}function st({counts:e}){return e.needs+e.running+e.unread+e.idle===0?null:C.default.createElement("div",{className:"mc-heat","aria-hidden":"true"},["needs","running","unread","idle"].map(n=>e[n]>0?C.default.createElement("span",{key:n,"data-status":n,style:{flex:e[n]}}):null))}function Ee({value:e,onChange:t,children:n,label:a,className:r}){return C.default.createElement("span",{className:`mc-select-wrap ${r??""}`},C.default.createElement("select",{className:"mc-select","aria-label":a,value:e,onChange:i=>t(i.target.value)},n),C.default.createElement(_,{name:"chevronDown",size:12}))}var Xt=2,ct=4,Qt=760;function Jt(e,t,n){return v.default.useMemo(()=>{let a=[];for(let r of e.projects){let i=t?ce(r,void 0,t):!0,o=t?r.title.toLowerCase().includes(t.toLowerCase())||(r.path||"").toLowerCase().includes(t.toLowerCase()):!0,s=r.agents.filter(p=>be(p,n)&&(!t||o||ce(r,p,t)));if(!i||n!=="all"&&s.length===0)continue;let c={needs:[],running:[],unread:[],idle:[]};for(let p of s)c[p.status].push(p);a.push({project:r,groups:c,agents:s})}return a},[e,t,n])}function Zt({status:e,agents:t,now:n,actions:a,project:r}){let i=P(),[o,s]=v.default.useState(!1),c=e==="idle"?Xt:ct,p=o?t:t.slice(0,c),f=t.length-p.length;return v.default.createElement("div",{className:"mc-cell","data-status":e,"data-filled":t.length>0?"":void 0},t.length===0?v.default.createElement("span",{className:"mc-cell__empty"},i("cell.empty")):null,p.map(w=>v.default.createElement(Pe,{key:w.id,agent:w,now:n,compact:e==="idle",onOpen:h=>a.open(h,r),onFull:a.openFull})),f>0?v.default.createElement("button",{type:"button",className:"mc-more",onClick:()=>e==="idle"?a.selectProject(r.id):s(!0)},i("cell.more",{count:f})):null)}function lt({project:e,now:t,onSelect:n}){let a=P();return v.default.createElement("button",{type:"button",className:"mc-proj",onClick:()=>n(e.id),title:e.path||e.title},v.default.createElement("span",{className:"mc-proj__name"},v.default.createElement("span",{className:"mc-ellipsis"},e.title),v.default.createElement(_,{name:"chevronRight",size:13})),e.path?v.default.createElement("span",{className:"mc-proj__path mc-ellipsis"},Te(e.path)):null,v.default.createElement("span",{className:"mc-proj__meta mc-ellipsis"},e.lastActivity?U(a,e.lastActivity,t):""),v.default.createElement(st,{counts:e.counts}))}function Te(e){if(!e)return"";let t=e.match(/^\/(Users|home)\/[^/]+/);return t?`~${e.slice(t[0].length)}`:e}function Rt({rows:e,totals:t,now:n,actions:a}){let r=P();return v.default.createElement("div",{className:"mc-matrix",role:"table"},v.default.createElement("div",{className:"mc-matrix__head",role:"columnheader"},r("col.project")),G.map(i=>v.default.createElement("div",{key:i,className:"mc-matrix__head",role:"columnheader","data-status":i,"data-hot":i==="needs"&&t.needs>0?"":void 0},v.default.createElement(D,{status:i}),r(`col.${i}`),v.default.createElement("span",{className:"mc-count"},t[i]))),e.map(({project:i,groups:o})=>v.default.createElement("div",{key:i.id,className:"mc-row",role:"row"},v.default.createElement(lt,{project:i,now:n,onSelect:a.selectProject}),G.map(s=>v.default.createElement(Zt,{key:s,status:s,agents:o[s],now:n,actions:a,project:i})))))}function en({rows:e,now:t,actions:n}){let a=P();return v.default.createElement("div",{className:"mc-cards"},e.map(({project:r,groups:i})=>v.default.createElement("div",{key:r.id,className:"mc-pcard"},v.default.createElement(lt,{project:r,now:t,onSelect:n.selectProject}),G.map(o=>{let s=i[o];if(s.length===0)return null;let c=o==="idle"?[]:s.slice(0,ct);return v.default.createElement("div",{key:o,className:"mc-pcard__group"},v.default.createElement("div",{className:"mc-pcard__label"},v.default.createElement(D,{status:o}),a(`col.${o}`),v.default.createElement("span",{className:"mc-count"},s.length)),c.map(p=>v.default.createElement(Pe,{key:p.id,agent:p,now:t,onOpen:f=>n.open(f,r),onFull:n.openFull})),s.length>c.length&&o!=="idle"?v.default.createElement("button",{type:"button",className:"mc-more",onClick:()=>n.selectProject(r.id)},a("cell.more",{count:s.length-c.length})):null)}))))}function dt({model:e,query:t,filter:n,now:a,actions:r}){let i=P(),o=v.default.useRef(null),s=ot(o),c=Jt(e,t,n),p=v.default.useMemo(()=>{let w={needs:0,running:0,unread:0,idle:0};for(let h of c)for(let k of G)w[k]+=h.groups[k].length;return w},[c]),f;return e.projects.length===0?f=v.default.createElement(J,{icon:"folder",title:i("empty.noProjects.title"),body:i("empty.noProjects.body")}):c.length===0?f=v.default.createElement(J,{icon:"search",title:t?i("empty.noMatch",{query:t}):i("empty.filter")}):s>0&&s<Qt?f=v.default.createElement(en,{rows:c,now:a,actions:r}):f=v.default.createElement(Rt,{rows:c,totals:p,now:a,actions:r}),v.default.createElement("div",{ref:o,className:"mc-board mc-scroll"},f)}var u=H(require("react"),1);var z=H(require("react"),1);var tn="api/mission-control.git";async function pt(e,t){let n;try{n=await fetch(tn,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(e),credentials:"same-origin",signal:t})}catch(a){if(t?.aborted)throw a;return{ok:!1,error:"network"}}if(n.status===404)return{ok:!1,error:"unavailable"};try{return await n.json()}catch{return{ok:!1,error:`http-${n.status}`}}}function mt(e,t){return pt({op:"status",cwd:e},t)}function ut(e,t,n,a){return pt({op:"switch",cwd:e,branch:t,create:!!n},a)}var nn=2e4;function ht({cwd:e,busy:t}){let n=P(),[a,r]=z.default.useState(null),[i,o]=z.default.useState(!1),[s,c]=z.default.useState(""),[p,f]=z.default.useState(null),[w,h]=z.default.useState(null),[k,d]=z.default.useState(0),N=z.default.useRef(null),E=z.default.useRef(null),b=z.default.useCallback(async g=>{if(e)try{let j=await mt(e,g);g?.aborted||r(j)}catch{}},[e]);if(z.default.useEffect(()=>{r(null);let g=new AbortController;b(g.signal);let j=window.setInterval(()=>{document.visibilityState==="visible"&&b(g.signal)},nn);return()=>{g.abort(),window.clearInterval(j)}},[b]),z.default.useEffect(()=>{if(!i)return;b(),c(""),h(null),d(0),window.requestAnimationFrame(()=>E.current?.focus());let g=j=>{N.current?.contains(j.target)||o(!1)};return document.addEventListener("pointerdown",g,!0),()=>document.removeEventListener("pointerdown",g,!0)},[i,b]),!e||a===null||!a.ok||!a.repo)return null;let A=a.branch??(a.head?`@${a.head}`:"?"),m=s.trim(),S=(a.branches??[]).filter(g=>!m||g.name.toLowerCase().includes(m.toLowerCase())),I=(a.branches??[]).some(g=>g.name===m),L=S.map(g=>({kind:"switch",name:g.name,committedAt:g.committedAt}));m&&!I&&L.push({kind:"create",name:m});let x=async g=>{if(!g||p)return;if(g.kind==="switch"&&g.name===a.branch){o(!1);return}f(g.name),h(null);let j=await ut(e,g.name,g.kind==="create");f(null),j.repo&&r({...j,ok:!0}),j.ok?o(!1):h(j.message||n(`git.error.${j.error}`)||j.error)},W=g=>{g.key==="Escape"?(g.preventDefault(),o(!1)):g.key==="ArrowDown"?(g.preventDefault(),d(j=>Math.min(L.length-1,j+1))):g.key==="ArrowUp"?(g.preventDefault(),d(j=>Math.max(0,j-1))):g.key==="Enter"&&(g.preventDefault(),x(L[k]))};return z.default.createElement("span",{className:"mc-branch",ref:N},z.default.createElement("button",{type:"button",className:"mc-branch__btn","aria-haspopup":"listbox","aria-expanded":i,title:`${n("git.branch")}: ${A}${a.dirty?` · ${n("git.dirty",{count:a.dirty})}`:""}`,onClick:()=>o(g=>!g)},z.default.createElement(_,{name:"branch",size:13}),z.default.createElement("span",{className:"mc-ellipsis"},A),a.dirty?z.default.createElement("span",{className:"mc-branch__dirty","aria-label":n("git.dirty",{count:a.dirty})}):null),i?z.default.createElement("div",{className:"mc-branch__pop",role:"dialog","aria-label":n("git.switch")},z.default.createElement("input",{ref:E,className:"mc-branch__search",value:s,placeholder:n("git.search"),"aria-label":n("git.search"),onChange:g=>{c(g.target.value),d(0),h(null)},onKeyDown:W}),t?z.default.createElement("div",{className:"mc-branch__note","data-tone":"warn"},n("git.busy")):null,a.dirty?z.default.createElement("div",{className:"mc-branch__note"},n("git.dirtyNote",{count:a.dirty})):null,z.default.createElement("ul",{className:"mc-branch__list",role:"listbox"},L.length===0?z.default.createElement("li",{className:"mc-branch__empty"},n("git.none")):null,L.map((g,j)=>z.default.createElement("li",{key:`${g.kind}:${g.name}`,role:"option","aria-selected":j===k,className:"mc-branch__item","data-current":g.kind==="switch"&&g.name===a.branch?"":void 0,onPointerEnter:()=>d(j),onClick:()=>x(g)},z.default.createElement("span",{className:"mc-branch__mark"},g.kind==="create"?z.default.createElement(_,{name:"plus",size:12}):g.name===a.branch?z.default.createElement(_,{name:"check",size:12}):null),z.default.createElement("span",{className:"mc-ellipsis"},g.kind==="create"?n("git.create",{name:g.name}):g.name),z.default.createElement("span",{className:"mc-branch__time"},p===g.name?n("git.switching"):g.committedAt?U(n,g.committedAt):"")))),w?z.default.createElement("div",{className:"mc-branch__error",role:"alert"},w):null):null)}var de="mission-control.window",gt=6e3,Ie=18,bt={needs:"◆",running:"●",unread:"◉",idle:"○"};function Z(e){for(let t of G)if(e.counts[t]>0&&t!=="idle")return t;return"idle"}var an=u.default.memo(function({sessionId:t,kit:n}){let a=P(),r=Ke(t);return r===void 0||!n.SessionProvider?u.default.createElement("div",{className:"mc-win__placeholder"},a("cockpit.loading")):u.default.createElement("div",{className:"mc-win__conv"},u.default.createElement(n.SessionProvider,{session:r},n.renderSlot(de,{})))});function rn(e,t,n,a,r){let{x:i,y:o,w:s,h:c}=t;if(e.includes("e")&&(s=Math.max(ae,Math.min(t.w+n,r.width-t.x))),e.includes("s")&&(c=Math.max(ie,Math.min(t.h+a,r.height-t.y))),e.includes("w")){let p=Math.max(0,Math.min(t.x+n,t.x+t.w-ae));s=t.w+(t.x-p),i=p}if(e.includes("n")){let p=Math.max(0,Math.min(t.y+a,t.y+t.h-ie));c=t.h+(t.y-p),o=p}return{x:i,y:o,w:s,h:c}}function ft(e,t){return e==="left"?{x:T,y:T,w:Math.floor(t.width/2-T*1.5),h:t.height-T*2}:e==="right"?{x:Math.ceil(t.width/2+T/2),y:T,w:Math.floor(t.width/2-T*1.5),h:t.height-T*2}:null}var on=["n","s","e","w","ne","nw","se","sw"];function sn({project:e,win:t,bounds:n,focused:a,kit:r,onClose:i,setInteracting:o,setSnap:s}){let c=P(),[p,f]=u.default.useState(null),[w,h]=u.default.useState(!1),k=e.agents,d=t.sessionId??k[0]?.id,N=d&&!k.some(x=>x.id===d)?e.archived.find(x=>x.id===d)?.title??t.sessionLabel??d.slice(0,8):void 0,E=k.find(x=>x.id===d),b=E?.status??Z(e),A=t.max?{x:0,y:0,w:n.width,h:n.height}:p??we(t,n),m=()=>{h(!0),window.setTimeout(()=>h(!1),300)},S=(x,W)=>{if(x.button!==0)return;x.preventDefault(),x.stopPropagation(),le(e.id);let g={...A},j={x:x.clientX,y:x.clientY},pe=x.currentTarget.closest(".mc-canvas").getBoundingClientRect(),X=x.currentTarget;X.setPointerCapture?.(x.pointerId);let re=g,R=null,ve=!1,We=!1;o(W==="move"?"move":"resize");let Oe=ee=>{let ye=ee.clientX-j.x,_e=ee.clientY-j.y;if(!(!ve&&Math.abs(ye)+Math.abs(_e)<3)){if(ve=!0,W==="move"){if(t.max){let $e=Math.min(t.w,n.width);re={x:Math.max(0,ee.clientX-pe.left-$e/2),y:Math.max(0,ee.clientY-pe.top-18),w:$e,h:Math.min(t.h,n.height)},We||(We=!0,K(e.id,{max:!1}))}else re=we({...g,x:g.x+ye,y:g.y+_e},n);let He=ee.clientX-pe.left;R=ee.clientY-pe.top<Ie/2?"max":He<Ie?"left":He>n.width-Ie?"right":null,s(R==="max"?{x:0,y:0,w:n.width,h:n.height}:ft(R,n))}else re=rn(W,g,ye,_e,n);f(re)}},me=()=>{X.removeEventListener("pointermove",Oe),X.removeEventListener("pointerup",me),X.removeEventListener("pointercancel",me),o(null),s(null),ve&&(R==="max"?K(e.id,{max:!0}):R?(m(),K(e.id,{...ft(R,n),max:!1})):K(e.id,{...re})),f(null)};X.addEventListener("pointermove",Oe),X.addEventListener("pointerup",me),X.addEventListener("pointercancel",me)},I=()=>{m(),K(e.id,{max:!t.max})},L=async()=>{try{let x=await Ve(e.id);x&&K(e.id,{sessionId:x,sessionLabel:c("project.newSession")})}catch(x){console.error("[mission-control] connectWorkspace failed",x)}};return u.default.createElement("section",{className:"mc-win","data-focused":a?"":void 0,"data-status":b,"data-max":t.max?"":void 0,"data-animate":w?"":void 0,style:{left:A.x,top:A.y,width:A.w,height:A.h,zIndex:t.z},onPointerDownCapture:()=>le(e.id),"aria-label":e.title},u.default.createElement("header",{className:"mc-win__head",onPointerDown:x=>{x.target.closest("button, select, a, input, .mc-branch")||S(x,"move")},onDoubleClick:x=>{x.target.closest("button, select, .mc-branch")||I()}},u.default.createElement(D,{status:b}),u.default.createElement("span",{className:"mc-win__title mc-ellipsis",title:e.path||e.title},e.title),u.default.createElement("span",{className:"mc-win__sep"},"/"),u.default.createElement("span",{className:"mc-win__session"},k.length>0||N?u.default.createElement(Ee,{label:c("cockpit.pickSession"),value:d??"",onChange:x=>K(e.id,{sessionId:x,sessionLabel:void 0})},N?u.default.createElement("option",{value:d},`↳ ${N}`):null,k.map(x=>u.default.createElement("option",{key:x.id,value:x.id},`${bt[x.status]} ${x.title}`))):u.default.createElement("span",{className:"mc-muted mc-ellipsis"},c("cockpit.noSession"))),u.default.createElement(ht,{cwd:E?.cwd||e.path||void 0,busy:b==="running"}),u.default.createElement("span",{className:"mc-win__tools"},e.id!==ne?u.default.createElement("button",{type:"button",className:"mc-icon-btn",title:c("cockpit.newSession"),"aria-label":c("cockpit.newSession"),onClick:L},u.default.createElement(_,{name:"plus",size:15})):null,d?u.default.createElement("button",{type:"button",className:"mc-icon-btn",title:c("cockpit.preview"),"aria-label":c("cockpit.preview"),onClick:()=>ge(d)},u.default.createElement(_,{name:"preview",size:15})):null,d?u.default.createElement("button",{type:"button",className:"mc-icon-btn",title:c("cockpit.openFull"),"aria-label":c("cockpit.openFull"),onClick:()=>te(d)},u.default.createElement(_,{name:"arrowUpRight",size:15})):null,u.default.createElement("button",{type:"button",className:"mc-icon-btn",title:t.max?c("cockpit.restore"):c("cockpit.maximize"),"aria-label":t.max?c("cockpit.restore"):c("cockpit.maximize"),onClick:I},u.default.createElement(_,{name:t.max?"restore":"maximize",size:15})),u.default.createElement("button",{type:"button",className:"mc-icon-btn",title:c("cockpit.close"),"aria-label":c("cockpit.close"),onClick:()=>i(e)},u.default.createElement(_,{name:"close",size:15})))),u.default.createElement("div",{className:"mc-win__body"},d?u.default.createElement(an,{sessionId:d,kit:r}):u.default.createElement("div",{className:"mc-win__placeholder"},u.default.createElement("span",null,c("cockpit.noSession")),e.id!==ne?u.default.createElement("button",{type:"button",className:"mc-btn mc-btn--solid",onClick:L},c("cockpit.startSession")):null)),on.map(x=>u.default.createElement("span",{key:x,className:"mc-handle","data-dir":x,onPointerDown:W=>S(W,x)})))}function cn({entries:e,bounds:t,focusedId:n}){let r=48/Math.max(1,t.height),i=Math.max(48,Math.min(180,Math.round(t.width*r))),o=i/Math.max(1,t.width);return u.default.createElement("div",{className:"mc-minimap",style:{width:i,height:48},"aria-hidden":"true"},e.map(({project:s,win:c,status:p})=>{let f=c.max?{x:0,y:0,w:t.width,h:t.height}:we(c,t);return u.default.createElement("span",{key:s.id,className:"mc-minimap__win","data-status":p,"data-focused":s.id===n?"":void 0,title:s.title,style:{left:f.x*o,top:f.y*r,width:Math.max(4,f.w*o),height:Math.max(4,f.h*r),zIndex:c.z},onClick:()=>le(s.id)})}))}function xt({model:e,kit:t}){let n=P(),a=V(O),r=u.default.useRef(null),[i,o]=u.default.useState({width:F.width,height:F.height}),[s,c]=u.default.useState(null),[p,f]=u.default.useState(null),[w,h]=u.default.useState(null);u.default.useLayoutEffect(()=>{let m=r.current;if(!m)return;let S=()=>{let L=m.getBoundingClientRect(),x={width:Math.round(L.width),height:Math.round(L.height)};F.width=x.width,F.height=x.height,o(x)};S();let I=new ResizeObserver(S);return I.observe(m),()=>I.disconnect()},[]),u.default.useEffect(()=>{if(!w)return;let m=window.setTimeout(()=>h(null),gt);return()=>window.clearTimeout(m)},[w]),u.default.useEffect(()=>{let m=r.current?.closest(".mc-app");m&&(s?m.setAttribute("data-interacting",s):m.removeAttribute("data-interacting"))},[s]);let k=u.default.useMemo(()=>new Map(e.projects.map(m=>[m.id,m])),[e.projects]),d=Object.entries(a.windows).map(([m,S])=>{let I=k.get(m);if(!I)return null;let L=I.agents.find(x=>x.id===S.sessionId)??I.agents[0];return{project:I,win:S,status:L?.status??Z(I)}}).filter(Boolean),N=d.reduce((m,S)=>m===null||S.win.z>m.win.z?S:m,null)?.project.id,E=e.projects.filter(m=>!a.windows[m.id]),b=E.filter(m=>m.counts.needs+m.counts.running+m.counts.unread>0),A=m=>{let S=it(m.id);S&&h({project:m,win:S,key:Date.now()})};return u.default.useEffect(()=>{let m=S=>{w&&(S.metaKey||S.ctrlKey)&&S.key.toLowerCase()==="z"&&!S.target.closest?.("input, textarea, [contenteditable]")&&(S.preventDefault(),Ae(w.project.id,w.win),h(null))};return window.addEventListener("keydown",m),()=>window.removeEventListener("keydown",m)},[w]),u.default.createElement("div",{className:"mc-cockpit"},u.default.createElement("div",{className:"mc-strip"},u.default.createElement(cn,{entries:d,bounds:i,focusedId:N}),u.default.createElement("div",{className:"mc-strip__tabs",role:"tablist"},d.slice().sort((m,S)=>e.projects.indexOf(m.project)-e.projects.indexOf(S.project)).map(({project:m,status:S})=>u.default.createElement("button",{key:m.id,type:"button",role:"tab",className:"mc-wtab","aria-current":m.id===N,onClick:()=>le(m.id),title:n("cockpit.minimapHint")},u.default.createElement(D,{status:S}),u.default.createElement("span",{className:"mc-ellipsis"},m.title),m.counts.needs>0?u.default.createElement("span",{className:"mc-pip","data-status":"needs"},m.counts.needs):null)),b.map(m=>u.default.createElement("button",{key:m.id,type:"button",className:"mc-wtab","data-closed":"",onClick:()=>Y(m.id),title:n("cockpit.notOpen")},u.default.createElement(_,{name:"plus",size:12}),u.default.createElement(D,{status:Z(m)}),u.default.createElement("span",{className:"mc-ellipsis"},m.title)))),u.default.createElement("div",{className:"mc-strip__actions"},E.length>0?u.default.createElement(Ee,{label:n("cockpit.add"),value:"",onChange:m=>m&&Y(m)},u.default.createElement("option",{value:""},n("cockpit.add")),E.map(m=>u.default.createElement("option",{key:m.id,value:m.id},`${bt[Z(m)]} ${m.title}`))):null,u.default.createElement("button",{type:"button",className:"mc-icon-btn",title:n("cockpit.tile"),"aria-label":n("cockpit.tile"),disabled:d.length===0,onClick:()=>je(d.map(m=>m.project.id))},u.default.createElement(_,{name:"tile",size:15})))),u.default.createElement("div",{className:"mc-canvas",ref:r,"data-interacting":s?"":void 0},p?u.default.createElement("div",{className:"mc-snap",style:{left:p.x,top:p.y,width:p.w,height:p.h}}):null,d.length===0?u.default.createElement(J,{icon:"cockpit",title:n("cockpit.empty.title"),body:n("cockpit.empty.body")},b.length>0?u.default.createElement("button",{type:"button",className:"mc-btn mc-btn--solid",style:{marginTop:8},onClick:()=>{b.forEach(m=>Y(m.id)),window.requestAnimationFrame(()=>je(b.map(m=>m.id)))}},n("cockpit.openAll")):null):null,d.map(({project:m,win:S})=>u.default.createElement(sn,{key:m.id,project:m,win:S,bounds:i,focused:m.id===N,kit:t,onClose:A,setInteracting:c,setSnap:f})),w?u.default.createElement("div",{className:"mc-toast",role:"status",key:w.key},u.default.createElement("span",null,n("cockpit.closed",{project:w.project.title})),u.default.createElement("button",{type:"button",className:"mc-btn mc-btn--outline",onClick:()=>{Ae(w.project.id,w.win),h(null)}},n("cockpit.undo")," ",u.default.createElement("span",{className:"mc-kbd"},"⌘Z")),u.default.createElement("span",{className:"mc-toast__bar"},u.default.createElement("span",{style:{animationDuration:`${gt}ms`}}))):null))}function ln(e){return e.renderSlot("conversation.session",{view:"chat"})}function wt({sessionId:e,useSession:t,useConversation:n,useSessions:a,renderFactorySlot:r}){let i=t(h=>h),o=n(h=>h.activeTargets?.size??0),s=a(h=>h.byId[e]?.blank),c=o>0||!i.blank&&!i.awaitingFirstTurn||i.running?"active":i.promptAttempted?"engaging":"blank",p=i.subagent?.address?.mode==="continuable"&&i.subagent.parentAvailable===void 0,f=c==="blank"&&i.openState==="loading"&&s!==!0||p,w=c==="blank"&&(i.openState==="open"||s===!0);return r("conversation.content",{variant:"embedded",phase:f?"settling":w?"hero":"active",hero:w},{slots:{views:ln}})}var l=H(require("react"),1);var Le=Object.freeze({});function yt(e,t,n=!0){let a=e(s=>s.projectionsBySession?.[t]?.values??Le),r=e(s=>s.projectionsBySession?.[t]?.state??"idle"),i=e(s=>s.byId?.[t]?.projectionValues??Le);return l.default.useEffect(()=>{n&&t&&Ye(t)},[t,n]),{values:l.default.useMemo(()=>({...a,...i}),[a,i]),loading:n&&(r==="idle"||r==="loading")&&a===Le}}function dn(e){if(Array.isArray(e)){for(let t=e.length-1;t>=0;t-=1)if(e[t].prompt)return e[t].prompt}}function pn(e){if(Array.isArray(e)){for(let t=e.length-1;t>=0;t-=1)if(e[t].response)return e[t].response}}function _t({node:e,project:t,useSessions:n,statusOfChild:a,actions:r,depth:i}){let o=P(),[s,c]=l.default.useState(!1),{values:p,loading:f}=yt(n,e.id,s),w=p.subagentTiming,h=Array.isArray(p.subagentCatalog)?p.subagentCatalog:[],k=a(e.id,e.status),d="";return k==="running"?d=o("tree.running"):w?.lastTurnCompleted===!1?d=o("tree.failed"):w?.lastTurnCompleted===!0&&(d=o("tree.done")),l.default.createElement("li",{className:"mc-tree__node"},l.default.createElement("div",{className:"mc-tree__row"},l.default.createElement("button",{type:"button",className:"mc-tree__toggle","aria-expanded":s,"aria-label":o(s?"tree.collapse":"tree.expand"),title:o(s?"tree.collapse":"tree.expand"),onClick:()=>c(N=>!N)},l.default.createElement(_,{name:"chevronRight",size:12})),l.default.createElement(D,{status:k}),l.default.createElement("button",{type:"button",className:"mc-tree__label mc-ellipsis",title:e.label,onClick:()=>r.open({id:e.id,label:e.label},t)},e.label),e.mode&&e.mode!=="unknown"?l.default.createElement("span",{className:"mc-tree__mode"},e.mode):null,d?l.default.createElement("span",{className:"mc-tree__meta"},d):null),s?f?l.default.createElement("div",{className:"mc-tree__note"},o("tree.loading")):h.length===0?l.default.createElement("div",{className:"mc-tree__note"},o("tree.none")):l.default.createElement("ul",{className:"mc-tree"},h.map(N=>l.default.createElement(_t,{key:N.id,node:{id:N.id,label:N.label||N.id.slice(0,8),mode:N.mode,status:"idle"},project:t,useSessions:n,statusOfChild:a,actions:r,depth:i+1}))):null)}function mn({agent:e,project:t,useSessions:n,useSessionStatus:a,actions:r}){let i=a(c=>c),o=n(c=>c.byId),s=l.default.useCallback((c,p)=>{let f=i?.get?.(c);return f?.pendingInteraction?"needs":f?.running??o?.[c]?.running?"running":f?.completionUnread?"unread":p==="running"?"idle":p},[i,o]);return l.default.createElement("ul",{className:"mc-tree"},e.children.map(c=>l.default.createElement(_t,{key:c.id,node:c,project:t,useSessions:n,statusOfChild:s,actions:r,depth:0})))}function un({agent:e,project:t,now:n,props:a,actions:r}){let i=P(),{values:o,loading:s}=yt(a.useSessions,e.id),c=Array.isArray(o.todos)?o.todos:[],p=c.filter(b=>b.status==="completed").length,f=c.find(b=>b.status==="in_progress"),w=o.turnOutline,h=dn(w),k=pn(w),d=o.goal?.goal?.objective??e.goal,N=e.status,E=N==="needs"?xe(i,e.pending):i(`col.${N}`);return l.default.createElement("article",{className:"mc-acard","data-status":N},l.default.createElement("div",{className:"mc-acard__top"},l.default.createElement("span",{className:"mc-badge","data-status":N},l.default.createElement(D,{status:N}),E),e.changed?l.default.createElement("span",{className:"mc-badge",style:{color:"var(--mc-accent)"}},i("filter.changed")):null,l.default.createElement("span",{className:"mc-acard__time"},U(i,e.updatedAt,n))),l.default.createElement("h3",{className:"mc-acard__title",title:e.title},e.title),l.default.createElement("div",{className:"mc-facts"},d?l.default.createElement("div",{className:"mc-fact"},l.default.createElement("span",{className:"mc-fact__k"},i("card.goal")),l.default.createElement("span",{className:"mc-fact__v"},l.default.createElement("strong",null,d))):null,f?l.default.createElement("div",{className:"mc-fact"},l.default.createElement("span",{className:"mc-fact__k"},i("card.now")),l.default.createElement("span",{className:"mc-fact__v"},l.default.createElement("strong",null,f.content))):null,!f&&h?l.default.createElement("div",{className:"mc-fact"},l.default.createElement("span",{className:"mc-fact__k"},i("card.lastAsk")),l.default.createElement("span",{className:"mc-fact__v"},h)):null,k&&N!=="running"?l.default.createElement("div",{className:"mc-fact"},l.default.createElement("span",{className:"mc-fact__k"},i("card.lastReply")),l.default.createElement("span",{className:"mc-fact__v"},k)):null,s&&!d&&!h?l.default.createElement("div",{style:{display:"grid",gap:6},"aria-label":i("card.loading")},l.default.createElement("div",{className:"mc-skeleton",style:{width:"80%"}}),l.default.createElement("div",{className:"mc-skeleton",style:{width:"55%"}})):null),c.length>0?l.default.createElement("div",{className:"mc-progress"},l.default.createElement("div",{className:"mc-progress__bar"},l.default.createElement("div",{className:"mc-progress__fill",style:{width:`${p/c.length*100}%`}})),l.default.createElement("span",{className:"mc-count"},i("card.progress",{done:p,total:c.length}))):null,e.children.length>0?l.default.createElement("div",null,l.default.createElement("div",{className:"mc-section__head",style:{marginBottom:4}},i("card.subagents"),l.default.createElement("span",{className:"mc-count"},e.children.length)),l.default.createElement(mn,{agent:e,project:t,useSessions:a.useSessions,useSessionStatus:a.useSessionStatus,actions:r})):null,l.default.createElement("div",{className:"mc-acard__foot"},l.default.createElement("button",{type:"button",className:"mc-btn",onClick:()=>r.open(e,t)},l.default.createElement(_,{name:"cockpit",size:14}),i("card.cockpit")),l.default.createElement("button",{type:"button",className:"mc-btn",onClick:()=>r.preview(e),title:i("cockpit.preview")},l.default.createElement(_,{name:"preview",size:14}),i("card.preview")),l.default.createElement("button",{type:"button",className:"mc-btn",onClick:()=>r.openFull(e)},l.default.createElement(_,{name:"arrowUpRight",size:14}),i("card.open"))))}function vt({agent:e,project:t,now:n,onOpen:a,archived:r}){let i=P();return l.default.createElement("button",{type:"button",className:"mc-idle-row","data-archived":r?"":void 0,onClick:()=>a(e,t)},l.default.createElement(D,{status:e.status}),l.default.createElement("span",{className:"mc-ellipsis"},e.title),e.children.length>0?l.default.createElement("span",{className:"mc-muted mc-count"},"↳ ",e.children.length):l.default.createElement("span",null),l.default.createElement("span",{className:"mc-muted"},U(i,e.updatedAt,n)))}function kt({project:e,props:t,now:n,query:a,filter:r,actions:i,showArchived:o,setShowArchived:s}){let c=P(),[p,f]=l.default.useState(!1),w=e.agents.filter(d=>be(d,r)&&ce(e,d,a)),h=w.filter(d=>d.status!=="idle"),k=w.filter(d=>d.status==="idle");return l.default.createElement("div",{className:"mc-detail mc-scroll"},l.default.createElement("div",{className:"mc-detail__inner"},l.default.createElement("button",{type:"button",className:"mc-back",onClick:()=>i.selectProject(null)},l.default.createElement(_,{name:"chevronLeft",size:14}),c("project.back")),l.default.createElement("header",{className:"mc-detail__head"},l.default.createElement("div",{style:{minWidth:0}},l.default.createElement("h2",{className:"mc-detail__title mc-ellipsis"},e.title),e.path?l.default.createElement("div",{className:"mc-detail__path mc-ellipsis",title:e.path},Te(e.path)):null),l.default.createElement("div",{className:"mc-detail__actions"},e.id!=="__ungrouped__"?l.default.createElement("button",{type:"button",className:"mc-btn mc-btn--outline",onClick:()=>i.newSession(e)},l.default.createElement(_,{name:"plus",size:14}),c("project.newSession")):null,l.default.createElement("button",{type:"button",className:"mc-btn mc-btn--solid",onClick:()=>i.pop(e)},l.default.createElement(_,{name:"cockpit",size:14}),c("project.openCockpit")))),l.default.createElement("div",{className:"mc-stats"},["needs","running","unread","idle"].map(d=>l.default.createElement("div",{key:d,className:"mc-stat"},l.default.createElement(D,{status:d}),l.default.createElement("div",null,l.default.createElement("div",{className:"mc-stat__n"},e.counts[d]),l.default.createElement("div",{className:"mc-stat__l"},c(`col.${d}`)))))),l.default.createElement("section",{className:"mc-section"},l.default.createElement("div",{className:"mc-section__head"},c("project.active"),l.default.createElement("span",{className:"mc-count"},h.length)),h.length===0?l.default.createElement("div",{className:"mc-empty-note"},c("project.noActive")):l.default.createElement("div",{className:"mc-agents"},h.map(d=>l.default.createElement(un,{key:d.id,agent:d,project:e,now:n,props:t,actions:i})))),k.length>0?l.default.createElement("section",{className:"mc-section"},l.default.createElement("button",{type:"button",className:"mc-section__head","aria-expanded":p,onClick:()=>f(d=>!d)},l.default.createElement(_,{name:"chevronDown",size:13}),c("project.idle",{count:k.length})),p?l.default.createElement("div",{className:"mc-idle-list"},k.map(d=>l.default.createElement(vt,{key:d.id,agent:d,project:e,now:n,onOpen:i.open}))):null):null,e.archived.length>0?l.default.createElement("section",{className:"mc-section"},l.default.createElement("button",{type:"button",className:"mc-section__head","aria-expanded":o,onClick:()=>s(!o)},l.default.createElement(_,{name:"chevronDown",size:13}),c("project.archived",{count:e.archived.length})),o?l.default.createElement("div",{className:"mc-idle-list"},e.archived.map(d=>l.default.createElement(vt,{key:d.id,agent:d,project:e,now:n,onOpen:i.open,archived:!0}))):null):null,e.agents.length===0&&e.archived.length===0?l.default.createElement(J,{icon:"sessions",title:c("cockpit.noSession")},l.default.createElement("button",{type:"button",className:"mc-btn mc-btn--solid",onClick:()=>i.newSession(e)},c("cockpit.startSession"))):null))}var y=H(require("react"),1);function St({model:e,selected:t,onSelect:n,collapsed:a,now:r}){let i=P(),o=()=>$.patch(s=>({railCollapsed:!s.railCollapsed}));return a?y.default.createElement("nav",{className:"mc-rail","data-collapsed":"","aria-label":i("rail.title")},y.default.createElement("div",{className:"mc-rail__head"},y.default.createElement("button",{type:"button",className:"mc-icon-btn",onClick:o,title:i("rail.expand"),"aria-label":i("rail.expand")},y.default.createElement(_,{name:"sidebar",size:16}))),y.default.createElement("div",{className:"mc-rail__mini mc-scroll"},e.projects.map(s=>y.default.createElement("button",{key:s.id,type:"button",className:"mc-rail__mini-item","aria-current":t===s.id,title:s.title,onClick:()=>n(t===s.id?null:s.id)},(s.title.trim()[0]||"?").toUpperCase(),Z(s)!=="idle"?y.default.createElement(D,{status:Z(s)}):null)))):y.default.createElement("nav",{className:"mc-rail","aria-label":i("rail.title")},y.default.createElement("div",{className:"mc-rail__head"},y.default.createElement("span",{className:"mc-rail__title"},i("rail.title")),y.default.createElement("button",{type:"button",className:"mc-icon-btn",onClick:o,title:i("rail.collapse"),"aria-label":i("rail.collapse")},y.default.createElement(_,{name:"sidebar",size:16}))),y.default.createElement("div",{className:"mc-rail__list mc-scroll"},y.default.createElement("button",{type:"button",className:"mc-rail__item","aria-current":t===null,onClick:()=>n(null)},y.default.createElement("span",{className:"mc-rail__name"},i("rail.all")),y.default.createElement(Nt,{counts:e.totals})),e.projects.map(s=>y.default.createElement("button",{key:s.id,type:"button",className:"mc-rail__item","aria-current":t===s.id,onClick:()=>n(s.id),title:s.path||s.title},s.changed>0?y.default.createElement("span",{className:"mc-rail__changed"}):null,y.default.createElement("span",{className:"mc-rail__name mc-ellipsis"},s.title),y.default.createElement(Nt,{counts:s.counts}),y.default.createElement("span",{className:"mc-rail__sub"},y.default.createElement("span",{className:"mc-ellipsis"},s.agents.length>0?U(i,s.lastActivity,r):"—"))))))}function Nt({counts:e}){return y.default.createElement("span",{className:"mc-rail__pips"},["needs","running","unread"].map(t=>e[t]>0?y.default.createElement("span",{key:t,className:"mc-pip","data-status":t},e[t]):null))}function Mt({model:e,recap:t,filter:n,setFilter:a}){let r=P();if(!t)return null;let i=[];for(let p of e.projects)for(let f of p.agents)f.changed&&i.push(f);let o={needs:0,running:0,unread:0};for(let p of i)o[p.status]!==void 0&&(o[p.status]+=1);let s=at(r,(t.at??Date.now())-t.since),c=()=>{B.patch({recap:null}),n==="changed"&&a("all")};return y.default.createElement("div",{className:"mc-recap",role:"status"},y.default.createElement("span",{className:"mc-recap__icon"},y.default.createElement(_,{name:"spark",size:15})),y.default.createElement("div",{className:"mc-recap__text"},y.default.createElement("span",{className:"mc-recap__title"},r("recap.welcome")),y.default.createElement("span",{className:"mc-recap__body"},y.default.createElement("span",null,i.length>0?r("recap.away",{duration:s,count:i.length}):r("recap.none",{duration:s})),["needs","unread","running"].map(p=>o[p]>0?y.default.createElement("span",{key:p,className:"mc-recap__stat"},y.default.createElement(D,{status:p}),r(`recap.${p}`,{count:o[p]})):null))),y.default.createElement("div",{className:"mc-recap__actions"},i.length>0?y.default.createElement("button",{type:"button",className:"mc-btn mc-btn--outline","aria-pressed":n==="changed",onClick:()=>a(n==="changed"?"all":"changed")},r(n==="changed"?"recap.showAll":"recap.showChanged")):null,y.default.createElement("button",{type:"button",className:"mc-btn mc-btn--solid",onClick:c},y.default.createElement(_,{name:"check",size:14}),r("recap.ack"))))}function hn(e){return M.default.useCallback((t,n)=>{let a;try{a=typeof e=="function"?e(t,n):void 0}catch{a=void 0}return(typeof a!="string"||a===t)&&(a=Ne(t)),n&&a.includes("{")&&(a=a.replace(/\{(\w+)\}/g,(r,i)=>n[i]!==void 0?String(n[i]):r)),a},[e])}function gn({view:e,setView:t,query:n,setQuery:a,filter:r,setFilter:i,model:o,recap:s}){let c=M.default.useContext(he),p=M.default.useRef(null);M.default.useEffect(()=>{let h=k=>{let d=k.target.closest?.("input, textarea, select, [contenteditable]");k.key==="/"&&!d&&p.current?.closest(".mc-app")?.isConnected&&(k.preventDefault(),p.current.focus())};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[]);let f=["all","needs","running","unread"];s&&f.push("changed");let w=h=>h==="all"?null:h==="changed"?o.changed:o.totals[h];return M.default.createElement("div",{className:"mc-toolbar"},M.default.createElement("h1",{className:"mc-toolbar__title"},c("title")),M.default.createElement("div",{className:"mc-seg",role:"tablist","aria-label":c("title")},["board","cockpit"].map(h=>M.default.createElement("button",{key:h,type:"button",role:"tab",className:"mc-seg__btn","aria-selected":e===h,onClick:()=>t(h)},M.default.createElement(_,{name:h,size:14}),c(`view.${h}`)))),M.default.createElement("label",{className:"mc-search"},M.default.createElement(_,{name:"search",size:14}),M.default.createElement("input",{ref:p,type:"search",value:n,placeholder:c("search.placeholder"),"aria-label":c("search.placeholder"),onChange:h=>a(h.target.value),onKeyDown:h=>{h.key==="Escape"&&(a(""),h.currentTarget.blur())}}),n?null:M.default.createElement("span",{className:"mc-kbd"},"/")),M.default.createElement("div",{className:"mc-filters",role:"group"},f.map(h=>M.default.createElement("button",{key:h,type:"button",className:"mc-filter","data-status":h,"data-hot":h==="needs"&&o.totals.needs>0?"":void 0,"aria-pressed":r===h,onClick:()=>i(h)},G.includes(h)?M.default.createElement("span",{className:"mc-dot","data-status":h}):null,c(`filter.${h}`),w(h)!==null?M.default.createElement("span",{className:"mc-count"},w(h)):null))))}function zt(e){let t=hn(e.t),n=V($),a=V(B,b=>b.recap),r=tt(e,t("rail.ungrouped")),i=nt(),[o,s]=M.default.useState(""),c=n.view==="cockpit"?"cockpit":"board",p=n.filter==="changed"&&!a?"all":n.filter,f=r.projects.find(b=>b.id===n.project)??null,w=V(O,b=>{let A=null;for(let[m,S]of Object.entries(b.windows))(A===null||S.z>A.z)&&(A={id:m,z:S.z});return A?.id??null}),h=r.byAgentId,k=M.default.useMemo(()=>({open:(b,A)=>{let m=A??h.get(b.id)?.project;if(!m){te(b.id);return}Y(m.id,b.id,b.label??b.title),$.patch({view:"cockpit"})},openFull:b=>te(b.id),preview:b=>ge(b.id),selectProject:b=>$.patch({project:b}),pop:(b,A)=>{Y(b.id,A?.id),$.patch({view:"cockpit"})},newSession:b=>Ge(b.id===ne?void 0:b.id)}),[h]),d=M.default.useMemo(()=>({SessionProvider:e.SessionProvider,renderSlot:e.renderSlot}),[e.SessionProvider,e.renderSlot]),N=b=>{if(c==="cockpit"&&b!==null){Y(b);return}$.patch({project:b})},E;return c==="cockpit"?E=M.default.createElement(xt,{model:r,kit:d}):f?E=M.default.createElement(kt,{key:f.id,project:f,props:e,now:i,query:o,filter:p,actions:k,showArchived:n.showArchived,setShowArchived:b=>$.patch({showArchived:b})}):E=M.default.createElement(dt,{model:r,query:o,filter:p,now:i,actions:k}),M.default.createElement(he.Provider,{value:t},M.default.createElement("div",{className:"mc-app","data-view":c},M.default.createElement("style",null,Je),M.default.createElement(St,{model:r,selected:c==="cockpit"?w:f?.id??null,onSelect:N,collapsed:n.railCollapsed,now:i}),M.default.createElement("main",{className:"mc-main"},M.default.createElement(gn,{view:c,setView:b=>$.patch({view:b}),query:o,setQuery:s,filter:p,setFilter:b=>$.patch({filter:b}),model:r,recap:a}),M.default.createElement(Mt,{model:r,recap:a,filter:p,setFilter:b=>$.patch({filter:b})}),M.default.createElement("div",{className:"mc-stage"},E))))}var Ct="mission-control",fn=1800*1e3,bn=60*1e3;function xn({size:e=16,active:t}){return At.default.createElement(rt,{size:e,active:t})}function De(){if(typeof document<"u"&&document.visibilityState!=="visible")return;let e=Date.now(),{lastSeen:t,recap:n}=B.get();t>0&&e-t>fn?B.patch({lastSeen:e,recap:{since:n?.since??t,at:e}}):B.patch({lastSeen:e})}var wn=["slots","locale","sessions","uiWorkspace"];function vn(e){se.ctx=e,e.effect(()=>()=>{se.ctx===e&&(se.ctx=void 0)},"mission-control: runtime"),e.effect(()=>e.locale.register(oe,Fe),"mission-control: locale"),e.effect(()=>{De();let t=()=>De(),n=r=>Qe.forEach(i=>i.syncFromStorage(r)),a=window.setInterval(De,bn);return document.addEventListener("visibilitychange",t),window.addEventListener("storage",n),()=>{window.clearInterval(a),document.removeEventListener("visibilitychange",t),window.removeEventListener("storage",n)}},"mission-control: presence"),e.slots.inject("main",()=>e.slots.register({name:"main",key:Ct,locale:oe,children:{[de]:{kind:"single",scope:"session"}}},zt)),e.slots.inject(de,()=>e.slots.register({name:de},wt)),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:Ct,order:4,locale:oe,label:()=>e.locale.bind(oe)("panel")},xn))}
return module.exports}})
