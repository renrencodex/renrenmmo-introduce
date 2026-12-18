'use client';

import { useRef, useState } from 'react';
import { CATALOG_PATH, GAME_FACTS, GAME_REVISION, GAME_VERSION } from '../lib/game-release.mjs';

const map = { file: 'valley-map.webp', title: '七桥河谷全图', note: '按 M 或点击游戏右上角的小地图，放大查看营火、野外景点与路线。' };
const gallery = [
  { file: 'river-dusk.webp', title: '铁心洲的黄昏', note: '从北三桥登岛，河湾映出对岸的树影。过桥前先看看中央矿脉还有多久刷新。' },
  { file: 'chop.webp', title: '林场伐木', note: '全职业自带青铜伐木斧。站定挥斧 4 秒收获一根原木，受伤会中断。' },
  { file: 'home-night.webp', title: '夜幕下的石溪村', note: '黄昏时，村舍的灯光渐渐亮起。每小时第 45 分钟入夜，直到下一次整点日出。' },
];

// 标记按 1140 × 720 原图取点，页面只展示正中 600 像素宽的卷轴。
const routes = [
  {
    name: '中桥', heading: '从两岸村庄出发', level: '1–10 级',
    text: '石溪村在西，晨渡村在东。先跟着导师查狼群、采水样，再沿东西大道走向中桥。北一桥和南一桥附近都能找到火台与宝箱。',
    points: [[570, 346]], link: '七桥河谷', action: '查看村庄与桥梁位置',
  },
  {
    name: '南部哨站', heading: '在哨站西北找幽魂', level: '11–20 级',
    text: '沿本村道路往南，找到同岸的边境哨站。13–15 级游荡幽魂在西岸（177，545）和东岸（536，545）附近出没。西境哨站以西、东境哨站以东还有骷髅幽魂。',
    points: [[472, 503], [717, 503]], link: '找怪路线', action: '查全部怪物的刷新坐标',
  },
  {
    name: '北二桥', heading: '护送物资回本村', level: '15 级起',
    text: '击败遗迹守卫，站定 8 秒取货。首次取货和跨阵营夺取都会全服广播。请队友掩护，在 10 分钟内把物资交给本村导师，可获 60 金币和 10 功勋。',
    points: [[570, 208]], link: '北二桥物资争夺', action: '查看护送与争夺规则',
  },
  {
    name: '铁心洲', heading: '从北三桥登岛争矿', level: '需钢制矿镐',
    text: '两岸各有一座主桥和一座小桥通往铁心洲。岛上五处精铁矿由全服共享，中央矿脉一次能采两份。采矿要站定 4 秒，记得让队友留意另一侧的桥头。',
    points: [[570, 142]], link: '铁心洲争矿', action: '查矿脉产量和刷新时间',
  },
  {
    name: '南三桥', heading: '迎战封印的守护者', level: '首领 20–30 级',
    text: '沿河往南走到最后一座桥。看地面预警避开扇形吐息，跳跃躲过震地。巨龙免疫嘲讽，注意观察仇恨条，给队友留出调整站位的时间。',
    points: [[570, 550]], link: '南三桥远古巨龙', action: '查看首领技能与掉落表',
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
        <p className="eyebrow">七桥河谷 · 724 × 724 米</p>
        <h2>一条河，两种守护方式</h2>
        <p>石溪守望想封闭遗迹，晨潮同盟想弄清封印为何失效。选一方加入战团，在八章主线里拼出灾变的经过。</p>
        <p>按 M 或点小地图展开羊皮卷。河谷有 24 处野外景点和 446 只常驻怪物，其中 80 只是精锐。</p>
      </div>
      <button className="valley-map" type="button" onClick={() => showPicture(map)} aria-label="放大七桥河谷地图">
        <img src="/assets/valley-map.webp" width="1140" height="720" loading="lazy" alt="石溪村与晨渡村分列两岸，七处渡口从北部的铁心洲延伸到南三桥"/>
        {route.points.map(([x, y]) => <span key={x} aria-hidden="true" className="map-ring"
          style={{ left: ((x - 270) / 600) * 100 + '%', top: (y / 720) * 100 + '%' }}/>)}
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
      <div><p className="eyebrow">两村商店 · 武器精选</p><h2>出发前，挑一件趁手的装备</h2>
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
      <article><h3>四个职业，谁来守住前线？</h3>
        <p>骑士举盾嘲讽，战士挥动双手武器破甲。法师持杖施法，游侠用弓箭、手枪或魔铳边跑边打。每个职业有六项主动技能、两项被动技能，都能跳跃和翻滚。</p>
        <a href={CATALOG_PATH + '#玩家战技'}>对比四职业技能</a> · <a href={CATALOG_PATH + '#永久属性加点'}>永久加点</a>
      </article>
      <article><h3>从 {GAME_FACTS.equipmentSets} 套防具里选搭配</h3>
        <p>每个职业有七档军装，穿上 2、4、5 件逐步解锁效果。拾荒者套装四职业通用，穿 3 件就能扩大拾取范围。野怪掉落的职业散件有两个符文孔，不带套装效果。</p>
        <a href={CATALOG_PATH + '#军衔套装'}>军装要求</a> · <a href={CATALOG_PATH + '#职业散件与军装单件'}>单件属性</a>
      </article>
      <article><h3>强化装备，镶嵌符文</h3>
        <p>在铁匠处花金币强化装备，最高 +10。主手武器还可以用锻铁锭保证强化成功，再镶一颗属性宝石。装备词条来自 {GAME_FACTS.runeKinds} 种符文，可在背包里免费拆装。</p>
        <a href={CATALOG_PATH + '#铁匠强化'}>强化成功率</a> · <a href={CATALOG_PATH + '#宝石切割'}>宝石</a> · <a href={CATALOG_PATH + '#装备词条与符文'}>符文效果</a>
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
      <p className="eyebrow">近期版本更新 · <a href={`https://github.com/renrencodex/renrenmmo/blob/${GAME_REVISION}/docs/RELEASE_NOTES.md`}>完整版本说明 ↗</a></p>
      <div className="release-grid">
        <article><p>{GAME_VERSION} · 2026 年 12 月 18 日 16:43（北京时间）</p><h3>登录前先看更新</h3>
          <p>登录、注册或继续游戏时，都能看到版本摘要和上线时间。手机竖屏在账号框上方查看，横屏时与登录框并排。刷新页面即可，原有进度和采集冷却保留。</p></article>
        <article><p>v1.12.0 – v1.15.0</p><h3>日落前，在林场点一堆火</h3>
          <p>全服每小时经历一次<a href={CATALOG_PATH + '#河谷昼夜'}>昼夜交替</a>。在林场把一根原木劈成两份木柴，用一份就能让<a href={CATALOG_PATH + '#林场与野外营火'}>野外营火</a>燃烧 10 分钟。两阵营都能在火边休息，生命回满后自动结束休息。</p></article>
        <article><p>v1.10.0 – v1.11.0</p><h3>带上钢镐，渡河争矿</h3>
          <p>先在岸边采铁矿石，炼出 6 个锻铁锭升级矿镐。再从北三桥登上<a href={CATALOG_PATH + '#铁心洲争矿'}>铁心洲</a>，抢在对手之前采集精铁矿，回村精雕符文。</p></article>
      </div>
    </div>
    <div className="gallery">{gallery.map(image =>
      <button key={image.file} onClick={() => showPicture(image)}>
        <img src={'/assets/' + image.file} alt="" loading="lazy"/>
        <span>{image.title}<small>查看大图 ↗</small></span>
      </button>)}
    </div>
    <p className="caption">实机画面取自开发环境：铁心洲河湾、林场伐木与石溪村夜景。</p>
    <dialog aria-labelledby="gallery-title" ref={dialog} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <button className="dialog-close" onClick={() => dialog.current?.close()} aria-label="关闭图片">关闭</button>
      <h2 id="gallery-title">{picture?.title}</h2>
      {picture && <><img src={'/assets/' + picture.file} alt={picture.title}/><p>{picture.note}</p>
        <a href={'/assets/' + picture.file} target="_blank" rel="noopener noreferrer">打开原图 ↗</a></>}
    </dialog>
  </section>;
}
