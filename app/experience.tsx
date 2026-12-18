'use client';
import {useState} from 'react';
import RiverValley from './river-valley';
import {publicPlayUrl} from '../lib/public-url.mjs';
import { CATALOG_PATH, GAME_REVISION, GAME_VERSION } from '../lib/game-release.mjs';
const github='https://github.com/renrencodex/renrenmmo';
const gitee='https://gitee.com/renrencodex/renrenmmo';
const nodes=[
 ['浏览器客户端','Three.js · TypeScript · Vite','用 Three.js 渲染七桥河谷，屏幕内的远近角色和场景保留精细模型，通过调整动画采样、阴影与特效控制开销。本地预测让移动立即响应，快照插值让其他角色平滑移动。','packages/client'],
 ['共享规则','协议 · 地图 · 寻路 · 物品','客户端与服务器使用同一套规则，减少预测偏差。职业、法术、物品、强化、符文和套装效果也在这里定义。','packages/shared'],
 ['权威服务器','Node.js · WebSocket · 20 Hz','客户端发送意图，服务器严格校验并计算位置、伤害、怪物仇恨和战利品归属。每秒模拟20次，按10 Hz同步快照。','packages/server'],
 ['计算线程','寻路 · AOI · 快照编码','单个Node.js进程内，默认两条寻路线程和一条视野同步线程；主线程校验计算结果后更新世界。','packages/server/src/compute.ts'],
 ['持久化存储','PostgreSQL · Redis','PostgreSQL 保存账号、角色、强化等级、符文、每周悬赏与仓库。Redis 管理会话与登录限流。游戏循环不等待数据库I/O。','packages/server/src/characters.ts']
];
const flow=['按下 W 或用鼠标走位模式点地，发送 moveTo 意图','本地预测立即响应操作','服务器校验、寻路并模拟移动','AOI筛选观察者，发送快照','本人校正，其他角色插值显示'];
const prompt='请先阅读 README.md 和 AGENTS.md。将共享物品定义中的“青铜剑”改名为“晨曦短剑”，添加说明“新手冒险者的第一把剑”。保留物品ID sword、骑士职业限制、模型和战斗属性。检查商店、背包及装备提示是否一致更新，同步图鉴与相关说明，运行 pnpm fonts:check、pnpm typecheck、pnpm test 和 pnpm build，说明修改文件和验证结果。只在我的开发副本中操作。';
const games=[['2D闯关','Canvas · 输入 · 碰撞','创建独立的TypeScript + Canvas页游项目，先实现角色移动、障碍碰撞、一个敌人、过关与重新开始。提供键盘和触摸按钮。分阶段实现，每阶段先给出可试玩预览和验收步骤。'],['放置经营','数值规则 · 时间 · 存档','创建独立的TypeScript放置经营页游，先实现一种资源、自动增长、一种升级和本地存档。限制离线收益时长，测试刷新恢复、升级扣费和时间异常。先完成最小可玩版本。'],['轻量多人对战','房间 · 权威服务器 · 同步','创建独立的TypeScript多人页游，先实现双人房间、移动、攻击和胜负判定。客户端只发送意图，服务器校验和计算状态。先用两个独立浏览器验证同步、断线处理及重新开始。']];
function External({href,children,className=''}:{href:string,children:React.ReactNode,className?:string}){return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>}
function Copy({value}:{value:string}) {
 const [result,setResult]=useState<{value:string,message:string}|null>(null);
 const status=result?.value===value?result.message:'复制';
 return <button className="copy" aria-live="polite" onClick={async()=>{
   try {await navigator.clipboard.writeText(value);setResult({value,message:'已复制'})}
   catch {setResult({value,message:'请选中文字复制'})}
 }}>{status}</button>;
}
export default function Experience(){
 const [node,setNode]=useState(0),[step,setStep]=useState(0),[provider,setProvider]=useState('GitHub');
 const playUrl=publicPlayUrl(process.env.NEXT_PUBLIC_PLAY_URL);
 const repo=provider==='GitHub'?github:gitee;
 const clone=`git clone ${repo}.git\ncd renrenmmo\ngit switch -c my-renrenmmo ${GAME_REVISION}\npnpm install\ntest -f packages/server/.env || cp packages/server/.env.example packages/server/.env`;
 const navigation = <><a href="#world">探索大陆</a><a href={CATALOG_PATH}>玩家图鉴</a><a href="#contact">联系我们</a><a href="#architecture">架构图解</a><a href="#start">动手开发</a><a href="#source">开源代码</a></>;
 return <div className="world-page"><a className="skip" href="#main">跳到正文</a>
 <header>
   <a className="brand" href="https://renrencodex.com"><img src="/assets/favicon.svg" width="32" height="32" alt=""/><span>人人Codex</span><small>开源世界</small></a>
   <nav aria-label="主导航">{navigation}</nav><a className="nav-action" href="#start">开始创造</a>
   <details className="mobile-nav" onClick={event=>{if((event.target as HTMLElement).closest('a'))event.currentTarget.open=false}}><summary>导航</summary>{navigation}</details>
 </header>
 <main id="main"><section className="hero">
   <img className="hero-image" src="/assets/login-landscape.webp" alt="" fetchPriority="high"/><div className="hero-shade"/>
   <div className="hero-content"><p className="eyebrow">人人Codex 出品 · 奇幻冒险3D网页MMO</p>
     <h1>人人大陆</h1><h2>裂隙余烬</h2>
     <p>狼群逼近村庄，南三桥下的裂隙正在苏醒。<br/>从石溪村或晨渡村启程，追查巨龙失守的真相。</p>
     <div className="actions"><a className="button primary" href={CATALOG_PATH}>打开玩家图鉴</a><a className="button" href="#world">探索七桥河谷</a>{playUrl && <External className="button" href={playUrl}>试玩人人大陆</External>}</div>
     <a className="text-link" href="#start">在人人Codex上开发自己的版本 →</a>
     <div className="hero-meta"><a href="#updates">{GAME_VERSION} · 查看近期更新</a><span>四职业 · 四人小队 · 30 级</span><span>电脑与手机浏览器{!playUrl && ' · 试玩入口准备中'}</span></div>
   </div><div className="image-note">游戏登录背景 · Thomas Cole《启程》</div>
 </section>
 <RiverValley/>
 <section id="contact" className="section contact-section">
   <div className="section-heading"><p className="eyebrow">一起交流</p><h2>联系我们</h2><p>欢迎交流玩法、源码学习和二次开发。扫描二维码添加作者微信，或加入人人Codex 微信交流群。</p></div>
   <div className="contact-cards">
     <figure><a href="/assets/contact/author-wechat.jpg" target="_blank" rel="noopener noreferrer" aria-label="查看作者个人微信二维码原图"><img src="/assets/contact/author-wechat.jpg" alt="作者个人微信二维码" loading="lazy"/></a><figcaption>作者个人微信</figcaption></figure>
     <figure><a href="/assets/contact/wechat-group.jpg" target="_blank" rel="noopener noreferrer" aria-label="查看微信交流群二维码原图"><img src="/assets/contact/wechat-group.jpg" alt="人人Codex 微信交流群二维码" loading="lazy"/></a><figcaption>微信交流群</figcaption></figure>
   </div>
   <p className="contact-note">如果微信群二维码过期，请先添加作者个人微信，再联系作者加入交流群。</p>
 </section>
 <section id="architecture" className="section technical"><div className="section-heading"><p className="eyebrow">拆解一个联网世界</p><h2>画面在浏览器里，规则由服务器说了算。</h2><p>游戏的客户端、共享规则和服务器都使用 TypeScript。点击模块查看源码，或从 <External href={`${github}/blob/${GAME_REVISION}/packages/shared/src/runes.ts`}>符文规则</External> 和 <External href={`${github}/blob/${GAME_REVISION}/packages/shared/src/enhance.ts`}>强化计算</External> 开始。</p></div><div className="architecture"><div className="nodes">{nodes.map((n,i)=><button key={n[0]} aria-pressed={node===i} onClick={()=>setNode(i)}><small>{i===0?'浏览器':i===1?'两端共享代码':i===4?'外部服务':'单个Node.js进程内部'}</small><strong>{n[0]}</strong><span>{n[1]}</span></button>)}</div><article className="node-detail" aria-live="polite"><p className="eyebrow">模块导读</p><h3>{nodes[node][0]}</h3><p>{nodes[node][2]}</p><External href={`${github}/${nodes[node][3].endsWith('.ts')?'blob':'tree'}/${GAME_REVISION}/${nodes[node][3]}`}>阅读对应源码</External></article></div><div className="connections"><p><b>浏览器 ⇄ 服务器</b> HTTP注册登录 · WebSocket操作意图与状态</p><p><b>主线程 ⇄ 计算线程</b> 计算任务与结果 · 主线程校验后应用</p><p><b>服务器 ⇄ 存储</b> PostgreSQL存档 · Redis会话</p></div><div className="flow"><h3>一次走位，如何传到队友的屏幕？</h3><p>浏览器先预测自己的位置，同时等待服务器计算并同步移动结果。</p><div className="step-buttons">{flow.map((f,i)=><button key={f} aria-pressed={step===i} onClick={()=>setStep(i)}>步骤 {i+1}</button>)}</div><p className="flow-result" aria-live="polite">{flow[step]}</p></div><div className="reading"><details><summary>为什么只同步附近的实体？</summary><p>服务器把河谷按 32 米见方划格，用 AOI 筛选玩家所在格及相邻八格的实体，减少同步和渲染开销。每个观察者最多同步96名其他玩家，怪物与掉落另外处理。这个上限不是在线容量承诺。</p></details><details><summary>装备和任务如何保存？</summary><p>游戏循环不等待数据库I/O。位置和血量分批写入，强化、刻符文、仓库存取和扩容都会等物品事务确认后再发布结果。改表结构时新增编号更大的迁移文件，不修改已执行的迁移。</p></details><details><summary>模型、动画与声音来自哪里？</summary><p>角色与场景使用 Quaternius 等素材，六首配乐随地点和战况切换，Web Audio 负责混音与部分音效合成。公开仓库包含基础动作，完整的双手斧锤和法杖动作需另装<External href={`${github}/blob/${GAME_REVISION}/README.md#持械动作包`}>持械动作包</External>。未安装时会播放基础动作，战斗规则相同。</p></details></div></section>
 <section id="start" className="section"><div className="section-heading"><p className="eyebrow">开发者的第一段冒险</p><h2>把人人大陆，运行在你的电脑里。</h2><p>这里的“电脑”是人人Codex上的独立Linux环境。使用自己的项目副本，跟着步骤完成第一次预览。</p></div><ol className="tutorial"><li><h3>准备工作台</h3><p>登录人人Codex，创建或选择Linux电脑。先在终端检查 Node.js ≥22 和 pnpm 10，缺失时完成安装后再执行下一步。从CLI Store安装所需AI工具，并完成工具自己的登录配置。</p><External href="https://renrencodex.com/machines">进入人人Codex</External> · <External href="https://docs.renrencodex.com/getting-started/">平台快速开始</External></li><li><h3>导入开源项目</h3><p>在空项目终端执行下方命令，从图鉴对应的 {GAME_VERSION} 提交建立自己的开发分支。若已用「从 Git 创建」导入仓库，在项目根目录从 git switch 那一行开始。若镜像还没有对应提交，请改用 GitHub。</p><div className="switch" aria-label="选择源码平台">{['GitHub','Gitee'].map(p=><button key={p} aria-pressed={provider===p} onClick={()=>setProvider(p)}>{p}</button>)}</div><p>“从Git创建”的仓库地址：<code>{repo}.git</code></p><div className="code"><Copy value={clone}/><pre>{clone}</pre></div></li><li><h3>准备依赖与独立存档</h3><p>检查Node.js ≥22、pnpm 10、PostgreSQL和Redis ≥7。创建教学专用数据库或schema，Redis使用独立库；在服务器.env中填写 DATABASE_URL 与 REDIS_URL。不要提交.env。</p><p>按仓库快速开始配置账号与连接；服务器启动时自动执行数据库迁移。</p><External href={`${github}/blob/${GAME_REVISION}/README.md#快速开始`}>查看数据库配置与环境要求</External></li><li><h3>启动并打开预览</h3><div className="code"><Copy value="pnpm dev"/><pre>pnpm dev</pre></div><p>服务器默认8080，客户端默认5173，被占用时客户端会换端口。按终端实际输出，在“电脑详情 → 端口”刷新并放开客户端HTTP端口，再从“浏览器”标签打开预览。客户端代理API与WebSocket。</p><External href="https://docs.renrencodex.com/workspace/port-preview">端口预览与故障排查</External></li></ol>
 <article className="exercise"><p className="eyebrow">你的第一次修改</p><h2>给一把剑，写下自己的名字。</h2><p>修改共享物品定义，让商店、背包和装备提示一起更新。保留现有模型，先感受完整的“需求—修改—验证”过程。</p><div className="code prompt"><Copy value={prompt}/><p>{prompt}</p></div><p>阅读入口：<External href={`${github}/blob/${GAME_REVISION}/packages/shared/src/items.ts`}>共享物品定义 items.ts</External></p><div className="code"><Copy value={'pnpm fonts:check\npnpm typecheck\npnpm test\npnpm build'}/><pre>{'pnpm fonts:check\npnpm typecheck\npnpm test\npnpm build'}</pre></div><p>用骑士角色验收：商店、背包及装备提示显示“晨曦短剑”，物品说明更新，属性保持原值。查看“文件变动”，检查差异后提交至自己的仓库。</p><small>涉及服务器规则或同步的后续练习，还应按AGENTS.md执行机器人测试。</small></article></section>
 <section className="section" id="create"><div className="section-heading"><p className="eyebrow">让想法长成新的世界</p><h2>下一款页游，由你定义。</h2><p>为新游戏创建独立项目。从一个可玩的最小版本开始，每一步都提出明确的验收目标。</p></div><div className="game-ideas">{games.map(g=><article key={g[0]}><small>{g[1]}</small><h3>{g[0]}</h3><p>{g[2]}</p><Copy value={g[2]}/></article>)}</div></section>
 <section className="section source" id="source"><p className="eyebrow">开放代码，分享探索</p><h2>学习它，修改它，创造自己的版本。</h2><p>源码在GitHub与Gitee同步开源。</p><div className="source-links">{[['GitHub',github],['Gitee',gitee]].map(([name,url])=><External key={name} href={url}><strong>{name} 源码</strong><span>{url}</span></External>)}</div><p>原创代码采用Apache-2.0许可。保留人人Codex署名，素材按各自许可使用。教学以人人Codex演示，源码的使用与部署遵循仓库现有许可。</p><div className="legal">{['README.md','LICENSE','NOTICE','THIRD_PARTY_NOTICES.md','CONTRIBUTING.md'].map(f=><External key={f} href={`${github}/blob/${GAME_REVISION}/${f}`}>{f}</External>)}</div><div className="reading"><details><summary>需要下载游戏客户端吗？</summary><p>游戏直接在支持WebGL 2的浏览器中运行，支持电脑及手机；设备性能会影响画面体验。</p></details><details><summary>平台账号和游戏账号通用吗？</summary><p>分别登录。人人Codex账号用于开发工作台，游戏账号用于进入游戏世界。</p></details><details><summary>如何进一步学习与参与贡献？</summary><p>从client理解渲染和交互，从shared理解规则，再阅读server的权威结算与存档。修改后运行检查，在自己的仓库保存工作；向上游贡献时遵循CONTRIBUTING说明。</p></details></div><a className="button primary" href="#start">开始第一次修改</a></section></main><footer><a href="https://renrencodex.com">◈ 人人Codex</a><p>人人大陆 · 开源页游教学项目 · {GAME_VERSION}</p><a href="#main">返回顶部</a></footer></div>
}
