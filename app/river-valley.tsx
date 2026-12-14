'use client';

import { useRef, useState } from 'react';
import { CATALOG_PATH, GAME_FACTS, GAME_VERSION } from '../lib/game-release.mjs';

const map = { file: 'valley-map.webp', title: '七桥河谷全图', note: '按 M 或点击游戏右上角的小地图，放大查看营火、野外景点与路线。' };
const gallery = [
  { file: 'world.webp', title: '横穿中桥', note: '中桥宽 15 米，东西大道从这里连接石溪村和晨渡村。' },
  { file: 'staff-run.jpg', title: '法师持杖奔跑', note: '持械动作包演示，同一段跑动在三种体型上的表现。' },
  { file: 'mobile.webp', title: '手机上的羊皮纸地图', note: '在晨渡村打开地图，向北找物资，向南找巨龙。' },
];

// 地图中心取自 1366 × 768 的实机截图，只展示正中 650 像素宽的卷轴。
const routes = [
  {
    name: '中桥', heading: '从两岸村庄出发', level: '1–10 级',
    text: '石溪村在西，晨渡村在东。先跟着导师查狼群、采水样，再沿东西大道走向中桥。北一桥和南一桥附近都能找到火台与宝箱。',
    points: [[683, 371]], link: '七桥河谷', action: '查看村庄与桥梁位置',
  },
  {
    name: '南部哨站', heading: '在哨站西北找幽魂', level: '11–20 级',
    text: '沿本村道路往南，找到同岸的边境哨站。13–15 级游荡幽魂在西岸（250，720）和东岸（760，730）附近出没。再往南走，可以找到骷髅幽魂。',
    points: [[538, 486], [821, 492]], link: '找怪路线', action: '查全部怪物的刷新坐标',
  },
  {
    name: '北二桥', heading: '护送物资回本村', level: '15 级起',
    text: '击败遗迹守卫，站定 8 秒取货。首次取货和跨阵营夺取都会全服广播。请队友掩护，在 10 分钟内把物资交给本村导师，可获 60 金币和 10 功勋。',
    points: [[683, 219]], link: '北二桥物资争夺', action: '查看护送与争夺规则',
  },
  {
    name: '南三桥', heading: '迎战封印的守护者', level: '首领 20–30 级',
    text: '沿河往南走到最后一座桥。看地面预警避开扇形吐息，跳跃躲过震地。巨龙免疫嘲讽，注意观察仇恨条，给队友留出调整站位的时间。',
    points: [[683, 593]], link: '南三桥远古巨龙', action: '查看首领技能与掉落表',
  },
];

export default function RiverValley() {
  const [index, setIndex] = useState(0);
  const [picture, setPicture] = useState<typeof map | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const route = routes[index];
  function showPicture(image: typeof map) {
    setPicture(image);
    dialog.current?.showModal();
  }

  return <section id="world" className="section">
    <div className="valley">
      <div className="section-heading">
        <p className="eyebrow">七桥河谷 · 1024 × 1024</p>
        <h2>一条河，两种守护方式</h2>
        <p>石溪守望想封闭遗迹，晨潮同盟想弄清封印为何失效。选一方加入战团，在八章主线里拼出灾变的经过。</p>
        <p>按 M 或点小地图展开羊皮卷。河谷有 24 处野外景点和 446 只常驻怪物，其中 80 只是精锐。</p>
      </div>
      <button className="valley-map" type="button" onClick={() => showPicture(map)} aria-label="放大七桥河谷地图">
        <img src="/assets/valley-map.webp" width="1366" height="768" loading="lazy" alt="石溪村与晨渡村分列东西两岸，七座桥从北至南依次跨过河谷"/>
        {route.points.map(([x, y]) => <span key={x} aria-hidden="true" className="map-ring"
          style={{ left: ((x - 358) / 650) * 100 + '%', top: (y / 768) * 100 + '%' }}/>)}
      </button>
      <div className="valley-routes">
        <div className="route-choices" role="group" aria-label="选择河谷目的地">
          {routes.map(({ name }, i) => <button key={name} aria-pressed={i === index} onClick={() => setIndex(i)}>{name}</button>)}
        </div>
        <article aria-live="polite">
          <h3>{route.heading} <small>{route.level}</small></h3>
          <p>{route.text}</p>
          <a href={CATALOG_PATH + '#' + route.link}>{route.action} →</a>
        </article>
      </div>
    </div>

    <div className="shop">
      <div><p className="eyebrow">{GAME_VERSION} · 两村商店上新</p><h2>出发前，挑一件趁手的装备</h2>
        <p>找到红毯上的商人。未到穿戴等级也能提前购买，点击装备可查看图鉴中的完整属性。</p></div>
      <a href={CATALOG_PATH + '#武器-荒牙月斧'}>
        <span className="shop-icon axe" aria-hidden="true"/>
        <div><small>战士 · 10 级可装备</small><h3>荒牙月斧</h3><p>双手斧，攻击 +20，每 0.90 秒出手一次。</p>
          <strong>240 金币</strong> <small>卖回 48 金币</small></div>
      </a>
      <a href={CATALOG_PATH + '#武器-初星法杖'}>
        <span className="shop-icon staff" aria-hidden="true"/>
        <div><small>法师 · 1 级可装备</small><h3>初星法杖</h3><p>星辉弹射程 12 米。站定 1.5 秒触发星穹共鸣。</p>
          <strong>80 金币</strong> <small>卖回 15 金币</small></div>
      </a>
    </div>

    <div className="features">
      <article><h3>战士拉住敌人，法师远程施法</h3>
        <p>战士的 {GAME_FACTS.warriorSkills} 项战技里，5 级学会的嘲讽能让普通怪和精锐转向自己 3 秒。法师有 {GAME_FACTS.mageSpells} 项法术，可用魔铳积攒星火，或持杖施法。两个职业都能翻滚和跳跃。</p>
        <a href={CATALOG_PATH + '#玩家战技'}>战士战技</a> · <a href={CATALOG_PATH + '#法师职业与法术'}>法师法术</a>
      </article>
      <article><h3>从 {GAME_FACTS.equipmentSets} 套防具里选搭配</h3>
        <p>战士和法师各有六套阶级防具，穿齐 2、4、5 件逐步解锁效果。喜欢收集战利品，可以穿拾荒者。3 件扩大拾取范围，5 件每拾取 6 次再得徽记和金币。</p>
        <a href={CATALOG_PATH + '#阶级套装'}>套装效果与掉落率</a> · <a href={CATALOG_PATH + '#阶级套装单件'}>单件属性</a>
      </article>
      <article><h3>强化装备，镶嵌符文</h3>
        <p>把装备放进行囊，在本村铁匠处花金币强化至最高 +10。词条来自 {GAME_FACTS.runeKinds} 种符文。每次刻符文三选一，在背包里免费拆装。想替队友吸引敌人，可以选威慑。</p>
        <a href={CATALOG_PATH + '#铁匠强化'}>强化成功率</a> · <a href={CATALOG_PATH + '#装备词条与符文'}>符文效果</a>
      </article>
      <article><h3>先建队，再招募</h3>
        <p>在头像下创建队伍，发布招募，每队最多 4 人，队友来自同一阵营。附近队友可给造成伤害的玩家带来最高 15% 经验加成。普通怪掉落先到先得，精锐战利品和巨龙装备可随机分配或全员拾取。</p>
        <a href={CATALOG_PATH + '#组队与分配'}>了解组队与拾取规则</a>
      </article>
      <article><h3>每周六份悬赏</h3>
        <p>完成第一章并达到 5 级后，就能在本村悬赏官处一次接下六份任务。北京时间每周一零点更新，全部交付额外获得 20 功勋和 1 份龙心余烬。</p>
        <a href={CATALOG_PATH + '#每周悬赏'}>悬赏规则</a> · <a href={CATALOG_PATH + '#导师的功勋兑换'}>功勋兑换</a>
      </article>
      <article><h3>两村共用一个仓库</h3>
        <p>{GAME_FACTS.items} 种物品中有 {GAME_FACTS.weapons} 件主手武器。40 格行囊放不下时，去找青绿色地毯上的仓库管理员。仓库初始 60 格，可用金币扩至 120 格，金币单独存放。</p>
        <a href={CATALOG_PATH + '#主手武器'}>武器对比</a> · <a href={CATALOG_PATH + '#个人仓库'}>仓库存取与扩容</a>
      </article>
    </div>

    <article className="dragon-release">
      <img src="/assets/catalog/ancientDragon-30.webp" alt="30 级金鳞巨龙的游戏头像" width="256" height="256" loading="lazy"/>
      <div><p className="eyebrow">南三桥 · 全服公共首领</p><h3>巨龙每四小时现身一次</h3>
        <p>按服务器当地时间，每天 0、4、8、12、16、20 点整刷新，提前 5 分钟全图预告。等级取在线玩家中等级最高的五人平均值，限定在 20–30 级。开战 6 分钟后伤害翻倍，狂暴期间不会自动回血。</p>
        <p>伤害或战斗贡献达标的玩家各有一份基础奖励。有效承伤也计入贡献。每场另掉一件装备，25 级巨龙有 10% 概率掉落传奇，30 级必出传奇。</p>
        <a href={CATALOG_PATH + '#南三桥远古巨龙'}>查各级巨龙的属性、贡献门槛与掉落概率</a>
      </div>
    </article>

    <div className="world-notes">
      <article><h3>电脑和手机怎么操作</h3>
        <p>电脑默认用 WASD 走位，鼠标左右键各绑一个动作，按 F 交互，按 Tab 选敌或取消锁定。也可切换到鼠标走位模式。手机竖屏点地移动，横屏左手摇杆走位、右手拖动转镜头。</p>
        <a href={CATALOG_PATH + '#操作与镜头'}>查看按键与触屏操作</a>
      </article>
      <article><h3>组队、私聊与阵营交锋</h3>
        <p>左下角可翻看最近 20 条消息。世界频道两阵营可见，同盟只发给本阵营，队伍只发给队友。点击玩家头像可跨阵营私聊。本村庇护只保护本阵营玩家，同阵营可以去村外切磋。</p>
        <a href={CATALOG_PATH + '#人物与阵营'}>了解阵营与庇护规则</a>
      </article>
    </div>
    <p className="rule">野外 PvP 战败保留穿戴装备、背包装备和仓库财物。随身金币掉落 10%（最多 100 金），普通补给至多掉一种、最多 2 个。击杀者优先拾取 30 秒。被怪物击倒时保留全部财物。</p>

    <div className="release-notes" id="updates" aria-label="近期版本更新">
      <p className="eyebrow">近期版本更新</p>
      <div className="release-grid">
        <article><p>v0.28.0 – {GAME_VERSION}</p><h3>看见每一次落脚</h3>
          <p>双手斧锤和持杖奔跑有了专用动作。草地、泥路和湿岸能留下脚印。普通怪脱战 3 秒后开始回血，精锐要等 5 秒。手机上的冒险日志、队伍和聊天栏更紧凑。</p>
          <p>两村商人开始售卖初星法杖和荒牙月斧。使用补给后，射击、换弹和施法需等 0.8 秒。</p></article>
        <article><p>v0.25 – v0.27</p><h3>七座桥串起两岸</h3>
          <p>调整 1–30 级成长与装备属性。目标框显示怪物在攻击谁，承伤也能计入战斗贡献。新版羊皮纸地图标出新手区、精锐和哨站，护送物资去北二桥，挑战巨龙去南三桥。</p></article>
        <article><p>v0.22 – v0.24</p><h3>职业与小队有了新选择</h3>
          <p>加入鼠标双技能、手机横屏摇杆、法师套装和七阶魔铳与法杖。铁匠提供强化与符文服务。玩家可以先建队再招募伙伴，设置掉落分配方式，一起完成每周悬赏。</p></article>
      </div>
    </div>
    <div className="gallery">{gallery.map(image =>
      <button key={image.file} onClick={() => showPicture(image)}>
        <img src={'/assets/' + image.file} alt="" loading="lazy"/>
        <span>{image.title}<small>查看大图 ↗</small></span>
      </button>)}
    </div>
    <p className="caption">画面取自游戏开发环境。地图截图记录了七桥河谷开放时的界面，持杖动作来自新版角色预览。</p>
    <dialog aria-labelledby="gallery-title" ref={dialog} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <button className="dialog-close" onClick={() => dialog.current?.close()} aria-label="关闭图片">关闭</button>
      <h2 id="gallery-title">{picture?.title}</h2>
      {picture && <><img src={'/assets/' + picture.file} alt={picture.title}/><p>{picture.note}</p>
        <a href={'/assets/' + picture.file} target="_blank" rel="noopener noreferrer">打开原图 ↗</a></>}
    </dialog>
  </section>;
}
