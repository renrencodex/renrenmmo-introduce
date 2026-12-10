'use client';
import {useRef,useState} from 'react';
import {publicPlayUrl} from '../lib/public-url.mjs';
import { CATALOG_PATH, GAME_FACTS, GAME_REVISION, GAME_VERSION } from '../lib/game-release.mjs';
const github='https://github.com/renrencodex/renrenmmo';
const gitee='https://gitee.com/renrencodex/renrenmmo';
const nodes=[
 ['浏览器客户端','Three.js · TypeScript · Vite','用 Three.js 渲染河谷、角色和附魔。远处玩家也保留完整造型，模型分帧装配。本地预测让移动立即响应，快照插值让其他角色平滑移动。','packages/client'],
 ['共享规则','协议 · 地图 · 寻路 · 物品','客户端与服务器使用同一套规则，减少预测偏差。职业、法术、物品、套装和仓库容量也在这里定义。','packages/shared'],
 ['权威服务器','Node.js · WebSocket · 20 Hz','客户端发送意图，服务器严格校验并计算位置、伤害和装备。每秒模拟20次，按10 Hz同步快照。','packages/server'],
 ['计算线程','寻路 · AOI · 快照编码','单个Node.js进程内，默认两条寻路线程和一条视野同步线程；主线程校验计算结果后更新世界。','packages/server/src/compute.ts'],
 ['持久化存储','PostgreSQL · Redis','PostgreSQL保存账号、职业、法力、装备词条、任务与仓库；Redis管理会话与登录限流。游戏循环不等待数据库I/O。','packages/server/src/characters.ts']
];
const flow=['点击地面，发送 moveTo 意图','本地预测立即响应操作','服务器校验、寻路并模拟移动','AOI筛选观察者，发送快照','本人校正，其他角色插值显示'];
const prompt='请先阅读 README.md 和 AGENTS.md。将共享物品定义中的“青铜剑”改名为“晨曦短剑”，添加说明“新手冒险者的第一把剑”。保留物品ID sword、模型和战斗属性。检查商店、背包及装备提示是否一致更新，运行 pnpm typecheck、pnpm test 和 pnpm build，说明修改文件和验证结果。只在我的开发副本中操作。';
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
 const [picture,setPicture]=useState(['','']); const dialog=useRef<HTMLDialogElement>(null);
 const playUrl=publicPlayUrl(process.env.NEXT_PUBLIC_PLAY_URL);
 const repo=provider==='GitHub'?github:gitee;
 const clone=`git clone ${repo}.git\ncd renrenmmo\npnpm install\ntest -f packages/server/.env || cp packages/server/.env.example packages/server/.env`;
 const gallery=[['world','村庄与共同世界'],['equipment','装备试穿与属性对比'],['mobile','手机浏览器操作']];
 const navigation = <><a href="#world">探索大陆</a><a href={CATALOG_PATH}>玩家图鉴</a><a href="#contact">联系我们</a><a href="#architecture">架构图解</a><a href="#start">动手开发</a><a href="#source">开源代码</a></>;
 return <div className="world-page"><a className="skip" href="#main">跳到正文</a>
 <header>
   <a className="brand" href="https://renrencodex.com">◈ <span>人人Codex</span><small>开源世界</small></a>
   <nav aria-label="主导航">{navigation}</nav><a className="nav-action" href="#start">开始创造</a>
   <details className="mobile-nav" onClick={event=>{if((event.target as HTMLElement).closest('a'))event.currentTarget.open=false}}><summary>导航</summary>{navigation}</details>
 </header>
 <main id="main"><section className="hero">
   <img className="hero-image" src="/assets/world.webp" alt="开发早期实机画面中的河谷村庄" fetchPriority="high"/><div className="hero-shade"/>
   <div className="hero-content"><p className="eyebrow">人人Codex 出品 · 奇幻冒险3D网页MMO</p><span className="crest" aria-hidden="true">✦</span>
     <h1>人人大陆</h1><h2>裂隙余烬</h2>
     <p>狼群逼近村庄，中桥下的古老裂隙正在苏醒。<br/>从两岸的村庄启程，追查异变，直面曾守护河谷的远古巨龙。</p>
     <div className="actions"><a className="button primary" href={CATALOG_PATH}>打开玩家图鉴</a><a className="button" href="#start">在人人Codex开始开发</a>{playUrl && <External className="button" href={playUrl}>试玩人人大陆</External>}</div>
     <a className="text-link" href="#source">获取完整开源代码</a>
     <div className="hero-meta"><span>{GAME_VERSION} · 战士与法师、四人组队、套装成长</span><span>电脑与手机浏览器{!playUrl && ' · 试玩入口准备中'}</span></div>
   </div><div className="image-note">早期开发实机截图 · 含测试角色</div>
 </section>
 <section id="world" className="section">
   <div className="section-heading"><p className="eyebrow">河谷冒险</p><h2>一座中桥，两种守护家园的选择。</h2>
     <p>石溪守望想重新封闭遗迹，晨潮同盟想研究正在失效的封印。玩家从石溪村或晨渡村出发，在八章主线里追查同一场灾变。第一章读巡逻记录，第二章到河边查水样，两岸各有自己的见证。</p>
   </div>
   <div className="features">
     <article><span aria-hidden="true">✧</span><h3>战士与法师，两种战斗节奏</h3><p>两个阵营都能选择职业。战士有 {GAME_FACTS.warriorSkills} 项战技；法师使用手枪与布甲，掌握灼焰弹、寒霜弹、奥术护盾和奥术爆破，以法力施法，普通射击仍需换弹。</p><a href={CATALOG_PATH+'#法师职业与法术'}>比较职业与四种法术</a></article>
     <article><span aria-hidden="true">◈</span><h3>七套防具，搭出自己的打法</h3><p>从拓荒者到龙裔，六套阶级防具按 2／4／5 件解锁战斗效果；拾荒者按 3／5 件提升拾取收益。暴击、吸血和反甲词条让配装有更多选择，铁匠也能洗练装备。</p><a href={CATALOG_PATH+'#阶级套装'}>比较套装效果与获取途径</a></article>
     <article><span aria-hidden="true">⚑</span><h3>四人同行，招募冒险伙伴</h3><p>与同阵营在线玩家组成最多 4 人的队伍，在招募板寻找伙伴。符合条件时共享任务进度，参战者获得最高 15% 经验加成，普通怪掉落有 30 秒队伍优先拾取。</p><External href={`${github}/blob/${GAME_REVISION}/docs/PARTY.md`}>查看组队与招募规则</External></article>
     <article><span aria-hidden="true">✦</span><h3>每天有事做，每周有目标</h3><p>每天三条悬赏涵盖战斗、探索与其他活动，完成后直接在冒险日志领奖。累计本周悬赏积分，获取额外功勋，再向导师兑换装备和拾荒者套装。</p><External href={`${github}/blob/${GAME_REVISION}/docs/DAILY_QUESTS.md`}>了解每日与每周奖励</External></article>
     <article><span aria-hidden="true">⚔</span><h3>从村外灰狼到两岸精锐</h3><p>从 1 级成长到 30 级，挑战地图上的 200 只普通怪物，其中 20 只是高阶精锐。电脑可用 WASD、Q/E 走位，右键选敌追击、左键挥击或射击，移动中也能战斗。</p><a href={CATALOG_PATH+'#怪物与首领'}>查怪物等级与出没地</a></article>
     <article><span aria-hidden="true">◇</span><h3>把补给与装备准备妥当</h3><p>{GAME_FACTS.items} 种物品、40 格行囊和 7 个穿戴部位。电脑可把药水拖进十格快捷栏，手机通过设置配置；手枪、近战武器与护甲的属性、材料和价格都能在图鉴对照。</p><a href={CATALOG_PATH+'#主手武器'}>查阅武器与打造材料</a></article>
   </div>
   <p className="rule">野外 PvP 战败时保留穿戴装备、背包装备和仓库财物，只会掉落少量随身金币及至多一种普通补给。击杀者有 30 秒优先拾取时间；被怪物击败会保留物品。</p>
   <div className="world-notes">
     <article><h3>在合适的频道，找到想说话的人</h3><p>左下角集中显示附近、世界、队伍、同盟、私聊和系统消息。世界频道两阵营都能看到；同盟频道只面向同阵营全图玩家；队伍频道只面向当前队友。私聊支持跨阵营，系统频道用于回看公告。</p></article>
     <article><h3>村庄庇护属于自己的阵营</h3><p>身处本村时受到 PvP 庇护，也能反击村内入侵者。进入敌方村庄不会得到对方庇护；守方不能从本村攻击村外玩家。同阵营还可以邀请单挑，切磋战败不会掉落物品。</p><a href={CATALOG_PATH+'#人物与阵营'}>了解阵营与庇护规则</a></article>
   </div>
   <article className="bridge-feature">
     <div><p className="eyebrow">15 级起 · 北桥物资争夺</p><h3>取回物资，也要守住回村的路。</h3></div>
     <p>击败北桥遗迹守卫后，双方可从物资箱取货或在路上争夺。首次取货或跨阵营夺取时全地图广播；护送回本村导师处可获得金币和功勋。出发前，可到仓库管理员处存好暂时不用的装备。</p>
     <a href={CATALOG_PATH+'#北桥物资争夺'}>查看护送规则</a>
   </article>
   <article className="bridge-feature warehouse-feature">
     <div><p className="eyebrow">两村共用 · 个人仓库</p><h3>多留一点空间，装下下一趟冒险。</h3></div>
     <p>两村各有一名仓库管理员，初始 60 格，可用行囊金币逐格扩容至 120 格，首格 100 金、之后每格加 100 金。电脑并排查看行囊与仓库，支持整堆拖动与按数量存取；手机竖屏切换两侧，金币独立存放。</p>
     <a href={CATALOG_PATH+'#个人仓库'}>查看仓库容量与存取规则</a>
   </article>
   <article className="dragon-release">
     <img src="/assets/catalog/ancientDragon-30.webp" alt="中桥巨龙 30 级的金鳞头像" width="256" height="256" loading="lazy"/>
     <div><p className="eyebrow">{GAME_VERSION} · 全服公共首领</p><h3>相约中桥，共战远古巨龙。</h3>
       <p>按服务器本地时间，每天 0、4、8、12、16、20 点整刷新，提前 5 分钟全图预告。等级取在线玩家前五名的平均，限定在 20–30 级。到点会替换未被击败的旧龙，开战 6 分钟后进入狂暴。</p>
       <p>贡献达标者各获基础奖励，每场另有一件装备按有效伤害加权抽取归属。25 级起有机会掉落传奇，30 级必出传奇。六件专属传奇包括龙息手铳与余烬龙鳞胸铠，稀有及传奇武器带有附魔光效。</p>
       <a href={CATALOG_PATH+'#中桥远古巨龙'}>查看各级巨龙与掉落概率</a>
     </div>
   </article>
   <div className="release-notes" aria-label="近期版本更新">
     <p className="eyebrow">近期版本更新</p>
     <div className="release-grid">
       <article><p>v0.19</p><h3>法师加入冒险</h3><p>新增法师、四种法术和法力补给；完善本阵营新手村庇护，保留战士原有装备与战技。</p></article>
       <article><p>v0.20</p><h3>让组队与成长更有目标</h3><p>四人组队、招募板、每日与每周悬赏、七套防具。紧凑队伍栏移到头像下方，动作栏不再占用键盘焦点。</p></article>
       <article><p>v0.21</p><h3>统一聊天，扩展仓库</h3><p>队聊进入左下角，新增同盟频道；仓库支持双网格、分类和扩容。近期修正仓库反馈、套装触发、招募审批及跨日任务保存。</p></article>
     </div>
   </div>
   <div className="gallery">{gallery.map(([file,title])=><button key={file} onClick={()=>{setPicture([file,title]);dialog.current?.showModal()}}><img src={`/assets/${file}.webp`} alt={title} loading="lazy" width="1440" height="900"/><span>{title}<small>查看实机画面</small></span></button>)}</div>
   <p className="caption">早期开发实机记录，保留当时的村庄、装备和手机界面。</p>
 </section>
 <section id="contact" className="section contact-section">
   <div className="section-heading"><p className="eyebrow">一起交流</p><h2>联系我们</h2><p>欢迎交流玩法、源码学习和二次开发。扫描二维码添加作者微信，或加入人人Codex 微信交流群。</p></div>
   <div className="contact-cards">
     <figure><a href="/assets/contact/author-wechat.jpg" target="_blank" rel="noopener noreferrer" aria-label="查看作者个人微信二维码原图"><img src="/assets/contact/author-wechat.jpg" alt="作者个人微信二维码" loading="lazy"/></a><figcaption>作者个人微信</figcaption></figure>
     <figure><a href="/assets/contact/wechat-group.jpg" target="_blank" rel="noopener noreferrer" aria-label="查看微信交流群二维码原图"><img src="/assets/contact/wechat-group.jpg" alt="人人Codex 微信交流群二维码" loading="lazy"/></a><figcaption>微信交流群</figcaption></figure>
   </div>
   <p className="contact-note">如果微信群二维码过期，请先添加作者个人微信，再联系作者加入交流群。</p>
 </section>
 <section id="architecture" className="section technical"><div className="section-heading"><p className="eyebrow">拆解一个联网世界</p><h2>画面在浏览器里，规则由服务器说了算。</h2><p>所有代码使用TypeScript。点击模块，了解它的职责与源码入口。</p></div><div className="architecture"><div className="nodes">{nodes.map((n,i)=><button key={n[0]} aria-pressed={node===i} onClick={()=>setNode(i)}><small>{i===0?'浏览器':i===1?'两端共享代码':i===4?'外部服务':'单个Node.js进程内部'}</small><strong>{n[0]}</strong><span>{n[1]}</span></button>)}</div><article className="node-detail" aria-live="polite"><p className="eyebrow">模块导读</p><h3>{nodes[node][0]}</h3><p>{nodes[node][2]}</p><External href={`${github}/${nodes[node][3].endsWith('.ts')?'blob':'tree'}/${GAME_REVISION}/${nodes[node][3]}`}>阅读对应源码</External></article></div><div className="connections"><p><b>浏览器 ⇄ 服务器</b> HTTP注册登录 · WebSocket操作意图与状态</p><p><b>主线程 ⇄ 计算线程</b> 计算任务与结果 · 主线程校验后应用</p><p><b>服务器 ⇄ 存储</b> PostgreSQL存档 · Redis会话</p></div><div className="flow"><h3>一次点击，如何成为所有人看到的移动？</h3><p>原理示意：本地预测与服务端处理并行进行，并不等待服务器返回才移动。</p><div className="step-buttons">{flow.map((f,i)=><button key={f} aria-pressed={step===i} onClick={()=>setStep(i)}>步骤 {i+1}</button>)}</div><p className="flow-result" aria-live="polite">{flow[step]}</p></div><div className="reading"><details><summary>为什么只同步附近的实体？</summary><p>AOI按空间范围筛选实体，减少带宽和渲染负担。每个观察者最多同步96名其他玩家，怪物与掉落另外处理。这个上限不是在线容量承诺。</p></details><details><summary>装备和任务如何保存？</summary><p>游戏循环不等待数据库I/O。位置和血量分批写入，装备、拾取、仓库存取与扩容通过同一笔物品事务确认后发布结果。改表结构时新增编号更大的迁移文件，不修改已执行的迁移。</p></details><details><summary>模型、动画与声音来自哪里？</summary><p>人物、怪物与装备使用Quaternius素材，构建脚本负责转换、压缩和动作整理；声效由Web Audio合成。复用素材时阅读仓库第三方声明。</p></details></div></section>
 <section id="start" className="section"><div className="section-heading"><p className="eyebrow">开发者的第一段冒险</p><h2>把人人大陆，运行在你的电脑里。</h2><p>这里的“电脑”是人人Codex上的独立Linux环境。使用自己的项目副本，跟着步骤完成第一次预览。</p></div><ol className="tutorial"><li><h3>准备工作台</h3><p>登录人人Codex，创建或选择Linux电脑。先在终端检查 Node.js ≥22 和 pnpm 10，缺失时完成安装后再执行下一步。从CLI Store安装所需AI工具，并完成工具自己的登录配置。</p><External href="https://renrencodex.com/machines">进入人人Codex</External> · <External href="https://docs.renrencodex.com/getting-started/">平台快速开始</External></li><li><h3>导入开源项目</h3><p>选择“从Git创建”，粘贴下方仓库地址。也可以在空项目终端执行以下命令；已从Git导入时，在项目终端执行后两行，不要重复克隆。环境配置只在文件不存在时复制，已有配置会保留。</p><div className="switch" aria-label="选择源码平台">{['GitHub','Gitee'].map(p=><button key={p} aria-pressed={provider===p} onClick={()=>setProvider(p)}>{p}</button>)}</div><p>“从Git创建”的仓库地址：<code>{repo}.git</code></p><div className="code"><Copy value={clone}/><pre>{clone}</pre></div></li><li><h3>准备依赖与独立存档</h3><p>检查Node.js ≥22、pnpm 10、PostgreSQL和Redis ≥7。创建教学专用数据库或schema，Redis使用独立库；在服务器.env中填写 DATABASE_URL 与 REDIS_URL。不要提交.env。</p><p>按仓库快速开始配置账号与连接；服务器启动时自动执行数据库迁移。</p><External href={`${github}#快速开始`}>查看数据库配置与环境要求</External></li><li><h3>启动并打开预览</h3><div className="code"><Copy value="pnpm dev"/><pre>pnpm dev</pre></div><p>服务器默认8080，客户端默认5173，被占用时客户端会换端口。按终端实际输出，在“电脑详情 → 端口”刷新并放开客户端HTTP端口，再从“浏览器”标签打开预览。客户端代理API与WebSocket。</p><External href="https://docs.renrencodex.com/workspace/port-preview">端口预览与故障排查</External></li></ol>
 <article className="exercise"><p className="eyebrow">你的第一次修改</p><h2>给一把剑，写下自己的名字。</h2><p>修改共享物品定义，让商店、背包和装备提示一起更新。保留现有模型，先感受完整的“需求—修改—验证”过程。</p><div className="code prompt"><Copy value={prompt}/><p>{prompt}</p></div><p>阅读入口：<External href={`${github}/blob/${GAME_REVISION}/packages/shared/src/items.ts`}>共享物品定义 items.ts</External></p><div className="code"><Copy value={'pnpm typecheck\npnpm test\npnpm build'}/><pre>{'pnpm typecheck\npnpm test\npnpm build'}</pre></div><p>验收：商店、背包及装备提示显示“晨曦短剑”，物品说明更新，属性保持原值。查看“文件变动”，检查差异后提交至自己的仓库。</p><small>涉及服务器规则或同步的后续练习，还应按AGENTS.md执行机器人测试。</small></article></section>
 <section className="section" id="create"><div className="section-heading"><p className="eyebrow">让想法长成新的世界</p><h2>下一款页游，由你定义。</h2><p>为新游戏创建独立项目。从一个可玩的最小版本开始，每一步都提出明确的验收目标。</p></div><div className="game-ideas">{games.map(g=><article key={g[0]}><small>{g[1]}</small><h3>{g[0]}</h3><p>{g[2]}</p><Copy value={g[2]}/></article>)}</div></section>
 <section className="section source" id="source"><p className="eyebrow">开放代码，分享探索</p><h2>学习它，修改它，创造自己的版本。</h2><p>源码在GitHub与Gitee同步开源。</p><div className="source-links">{[['GitHub',github],['Gitee',gitee]].map(([name,url])=><External key={name} href={url}><strong>{name} 源码</strong><span>{url}</span></External>)}</div><p>原创代码采用Apache-2.0许可。保留人人Codex署名，素材按各自许可使用。教学以人人Codex演示，源码的使用与部署遵循仓库现有许可。</p><div className="legal">{['README.md','LICENSE','NOTICE','THIRD_PARTY_NOTICES.md','CONTRIBUTING.md'].map(f=><External key={f} href={`${github}/blob/${GAME_REVISION}/${f}`}>{f}</External>)}</div><div className="reading"><details><summary>需要下载游戏客户端吗？</summary><p>游戏直接在支持WebGL 2的浏览器中运行，支持电脑及手机；设备性能会影响画面体验。</p></details><details><summary>平台账号和游戏账号通用吗？</summary><p>分别登录。人人Codex账号用于开发工作台，游戏账号用于进入游戏世界。</p></details><details><summary>如何进一步学习与参与贡献？</summary><p>从client理解渲染和交互，从shared理解规则，再阅读server的权威结算与存档。修改后运行检查，在自己的仓库保存工作；向上游贡献时遵循CONTRIBUTING说明。</p></details></div><a className="button primary" href="#start">开始第一次修改</a></section></main><footer><a href="https://renrencodex.com">◈ 人人Codex</a><p>人人大陆 · 开源页游教学项目 · {GAME_VERSION}</p><a href="#main">返回顶部</a></footer><dialog aria-labelledby="gallery-title" ref={dialog} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}><button className="dialog-close" onClick={()=>dialog.current?.close()} aria-label="关闭图片">关闭</button><h2 id="gallery-title">{picture[1]}</h2>{picture[0]&&<img src={`/assets/${picture[0]}.webp`} alt={picture[1]}/>}<p>早期开发实机截图</p></dialog></div>
}
