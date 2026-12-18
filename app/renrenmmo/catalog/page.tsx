import type { Metadata } from 'next';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import Markdown, { defaultUrlTransform } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { catalogHref, catalogRowId, catalogSections, monsterPortraits } from '../../../lib/catalog.mjs';
import { CATALOG_PATH, CATALOG_SOURCE, GAME_FACTS, GAME_VERSION, INTRO_PATH } from '../../../lib/game-release.mjs';
import CatalogTools from './catalog-tools';
import './catalog.css';

const title = '玩家图鉴｜人人大陆｜人人Codex';
const description = `《人人大陆》${GAME_VERSION}玩家图鉴。查找怪物、矿脉与林场，对比四职业技能、${GAME_FACTS.weapons} 件主手武器、${GAME_FACTS.equipmentSets} 套防具、宝石与符文。`;
export const metadata: Metadata = {
  title, description, alternates: { canonical: CATALOG_PATH },
  openGraph: { title, description, url: CATALOG_PATH, images: ['/assets/login-landscape.webp'] },
};

const portraits = [
  { file: 'ancientDragon', level: 20, name: '幼龙' },
  { file: 'ancientDragon-25', level: 25, name: '进化巨龙' },
  { file: 'ancientDragon-30', level: 30, name: '金鳞巨龙' },
];

// 保留旧版玩家分享的章节地址。
const oldSections = new Map([
  ['南三桥远古巨龙', ['中桥远古巨龙']],
  ['北二桥物资争夺', ['北桥物资争夺']],
  ['铁匠强化', ['铁匠配方']],
  ['主手属性对照', ['剑', '斧', '锤', '手枪', '法师魔铳', '法师法杖']],
  ['远程武器强化', ['法师武器强化']],
  ['盾牌与护甲', ['盾牌', '布甲', '皮甲', '板甲', '拾荒者（布皮混搭）']],
  ['职业散件', ['阶级套装', '整套比较']],
  ['职业散件与军装单件', ['阶级套装单件']],
]);

function LegacyAnchor({ title }: { title: string }) {
  return oldSections.get(title)?.map(id => <span key={id} id={id} className="legacy-anchor" aria-hidden="true"/>);
}

function Chapter({ title, markdown }: { title: string; markdown: string }) {
  const lines = markdown.split('\n');
  let topic = title;
  const topics = lines.map(line => {
    if (line.startsWith('### ')) topic = line.slice(4).trim();
    return topic;
  });
  return <section className="guide-chapter" aria-labelledby={title}>
    <h2 id={title} tabIndex={-1}><LegacyAnchor title={title}/>{title}</h2>
    <Markdown remarkPlugins={[remarkGfm]} urlTransform={href => defaultUrlTransform(catalogHref(href))} components={{
      h3({ children, node }) {
        const name = lines[(node?.position?.start.line ?? 1) - 1].replace(/^###\s+/, '').trim();
        return <h3 id={name} tabIndex={-1}><LegacyAnchor title={name}/>{children}</h3>;
      },
      p({ children, node }) {
        const line = node?.position?.start.line;
        return <p id={line ? `说明-${title}-${line}` : undefined} tabIndex={-1}>{children}</p>;
      },
      table({ children, node }) {
        const start = (node?.position?.start.line ?? 1) - 1;
        const columns = lines[start].split('|').slice(1, -1);
        const label = columns[0]?.trim() || title;
        return <div className="guide-table" role="region" aria-label={topics[start] + ' · ' + label} tabIndex={0}>
          <table data-columns={columns.length}>{children}</table>
        </div>;
      },
      th({ children }) { return <th scope="col">{children}</th>; },
      td({ children, node }) {
        const position = node?.position?.start;
        if (position?.column !== 1) return <td>{children}</td>;
        const variants = title === '怪物与首领' ? monsterPortraits(lines[position.line - 1]) : [];
        return <th scope="row">{children}{variants.length > 0 && <span className="monster-variants">{variants.map(({ level, file }) =>
          <span key={file}><img src={`/assets/catalog/${file}.webp`} width="40" height="40" loading="lazy" alt=""/>
            {variants.length > 1 && <small>{level} 级</small>}
          </span>)}</span>}</th>;
      },
      tr({ children, node }) {
        const row = node?.position?.start.line;
        return <tr id={row ? catalogRowId(title, topics[row - 1], lines[row - 1], row) : undefined} tabIndex={-1}>{children}</tr>;
      },
    }}>{markdown}</Markdown>
  </section>;
}

export default function CatalogPage() {
  const source = readFileSync(join(process.cwd(), 'content/PLAYER_CATALOG.md'), 'utf8');
  const sections = catalogSections(source);
  return <div className="catalog-page">
    <a className="catalog-skip" href="#快速对比">跳到图鉴正文</a>
    <header className="catalog-header" id="图鉴首页">
      <div className="catalog-wrap">
        <a className="catalog-brand" href={INTRO_PATH}><img src="/assets/favicon.svg" alt="" width="25" height="25"/>人人大陆</a>
        <nav aria-label="主导航"><a href={INTRO_PATH}>游戏介绍</a><a aria-current="page" href={CATALOG_PATH}>玩家图鉴</a></nav>
      </div>
    </header>
    <main>
      <div className="catalog-cover"><div className="catalog-wrap cover-grid">
        <div className="cover-copy"><p className="cover-edition">裂隙余烬 <span/> {GAME_VERSION}</p>
          <h1>玩家图鉴</h1>
          <p>查两岸怪物和铁心洲矿脉的位置，对比战士、骑士、法师和游侠的技能与装备，看看下一次强化该用金币还是锻铁锭。</p>
          <dl className="cover-stats">
            <div><dt>物品</dt><dd>{GAME_FACTS.items} <small>种</small></dd></div>
            <div><dt>主手武器</dt><dd>{GAME_FACTS.weapons} <small>件</small></dd></div>
            <div><dt>防具套装</dt><dd>{GAME_FACTS.equipmentSets} <small>套</small></dd></div>
          </dl>
        </div>
        <figure className="dragon-plate">
          <figcaption><span>南三桥远古巨龙</span><a href="#南三桥远古巨龙">掉落表 <span aria-hidden="true">↗</span></a></figcaption>
          <div className="dragon-stages">{portraits.map(({ file, level, name }) =>
            <div key={file}><img src={`/assets/catalog/${file}.webp`} width="256" height="256" alt={`${level} 级${name}的游戏头像`}/>
              <p><small>{level} 级</small><b>{name}</b></p>
            </div>)}</div>
        </figure>
      </div></div>
      <div className="catalog-wrap catalog-body">
        <CatalogTools chapters={sections.map(section => section.title)}/>
        <article className="guide-entries" data-guide="" aria-label="玩家图鉴正文">
          <nav className="guide-shortcuts" aria-label="图鉴速查">
            <a href="#找怪路线">找怪路线</a><a href="#永久属性加点">加点</a><a href="#玩家战技">技能</a>
            <a href="#主手属性对照">武器</a><a href="#职业散件与军装单件">防具</a><a href="#铁心洲争矿">争矿</a>
            <a href="#林场与野外营火">林场</a><a href="#装备词条与符文">符文</a><a href="#铁匠强化">强化</a>
          </nav>
          <p className="table-hint">宽表可左右滑动，第一列始终可见。</p>
          {sections.map(section => <Chapter key={section.title} {...section}/>)}
        </article>
      </div>
    </main>
    <footer className="catalog-footer"><div className="catalog-wrap">
      <a href={INTRO_PATH}>← 返回人人大陆介绍</a><a href={CATALOG_SOURCE}>查看游戏仓库图鉴</a><a href="#图鉴首页">返回顶部 ↑</a>
    </div></footer>
  </div>;
}
