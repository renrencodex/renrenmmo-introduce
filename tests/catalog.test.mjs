import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { catalogHref, catalogRowId, catalogSections, monsterPortraits } from '../lib/catalog.mjs';
import { GAME_FACTS, GAME_REVISION, GAME_VERSION } from '../lib/game-release.mjs';

const markdown = readFileSync('content/PLAYER_CATALOG.md', 'utf8');
const sections = catalogSections(markdown);

test('网页保留原稿的章节、所有表格行和数值说明', () => {
  const titles = [...markdown.matchAll(/^## (.+)$/gm)].map(match => match[1]);
  assert.deepEqual(sections.map(section => section.title), ['快速对比', ...titles]);
  const content = sections.map(section => section.markdown).join('\n');
  assert.deepEqual(content.match(/^\|.*$/gm), markdown.match(/^\|.*$/gm));
  assert.equal(content.match(/^\| ---/gm).length, 45);
  for (const title of ['七桥河谷', '北二桥物资争夺', '装备词条与符文', '铁匠强化']) {
    assert.ok(sections.some(section => section.title === title), title);
  }
  const skills = sections.find(section => section.title === '玩家战技').markdown;
  const groups = skills.split(/^### /m).slice(1);
  assert.equal(groups.length, 5);
  for (const group of groups.slice(0, 4)) {
    assert.equal(group.match(/^\| (1|5|8|10|15|30) \|/gm).length, GAME_FACTS.classSkills / 4);
    assert.equal(group.match(/^\| (20|25) \| [^|]+ \| 被动/gm).length, 2);
  }
  assert.equal(groups[4].match(/^\| 1 \|/gm).length, 2);
  assert.match(groups[1], /^骑士技能[\s\S]*\| 5 \| 群体嘲讽 \|.+巨龙和玩家免疫/);
  assert.match(groups[2], /\| 灼焰弹 \|.+基础射程 10 米.+法杖.+11–12 米.+怪物战斗半径/);
  const drops = sections.find(section => section.title === '主手武器').markdown.split('### 主手属性对照')[0];
  for (const tier of [6, 7]) {
    const row = drops.split('\n').find(line => line.startsWith(`| ${tier} |`));
    const names = row.split('|').slice(4, -1).flatMap(cell => cell.trim().split('、'));
    assert.ok(content.includes(`${tier} 阶共 ${new Set(names).size} 件`));
  }
  assert.ok(content.includes(`${GAME_FACTS.items} 种物品`));
  assert.ok(content.includes(`${GAME_FACTS.weapons} 件主手武器`));
  assert.ok(content.includes(`${GAME_FACTS.classSkills} 项专属主动技能`));
  const pieces = [...content.matchAll(/^\| (\S+) \| \S+ \| \S+ \| \d+ \| (\S+) \| [头胸手腿足] \| (布甲|皮甲|板甲|锁甲) \|/gm)];
  assert.equal(pieces.filter(row => row[2] === '—').length, GAME_FACTS.armorSeries * 5);
  assert.equal(new Set(pieces.map(row => row[1])).size, (GAME_FACTS.armorSeries + GAME_FACTS.equipmentSets - 1) * 5);
  assert.equal(content.match(/^\| [红绿蓝]宝石[ⅠⅡⅢ] \|/gm).length, 9);
  assert.equal(content.match(/^\| \S+符文[ⅠⅡ] \|/gm).length, 10);
  const runes = content.match(/^\| (锋锐|裂伤|汲血|棘甲|威慑)（/gm);
  assert.equal(runes.length, GAME_FACTS.runeKinds);
  assert.match(content, /\| 荒牙月斧 \| 战士 \| 10 \|.+240 \/ 48 \|/);
  assert.match(content, /\| 初星法杖 \| 法师 \| 1 \|.+80 \/ 15 \|/);
  assert.match(content, /\| 龙息手铳 \| 游侠 \| 30 \| 传奇/);
  assert.match(content, /\| 见习佩剑 \| 骑士 \| 1 \|/);
  assert.doesNotMatch(content, /铁匠配方|每日三条悬赏|中桥巨龙|北桥物资争夺/);
  assert.ok(!content.includes('战地急救'));
  assert.throws(() => catalogSections(markdown.replace(GAME_VERSION, 'v0.0.0')), /版本/);
});

test('页内目录保留锚点，源码、故事与素材链接锁定到同一游戏提交', () => {
  const targets = [...markdown.matchAll(/\]\(([^)]+)\)/g)].map(match => match[1]);
  for (const href of targets) {
    const url = catalogHref(href);
    if (href.startsWith('#')) {
      assert.equal(url, href);
      assert.ok(sections.some(section => section.title === href.slice(1) || section.markdown.includes('### ' + href.slice(1))));
    } else {
      const path = href.startsWith('../') ? href.slice(3) : 'docs/' + href;
      assert.equal(decodeURI(url), 'https://github.com/renrencodex/renrenmmo/blob/' + GAME_REVISION + '/' + path);
    }
  }
});

test('同目录文档、上级文件与页内链接保持各自的目标', () => {
  const base = `https://github.com/renrencodex/renrenmmo/blob/${GAME_REVISION}`;
  assert.equal(catalogHref('WAREHOUSE.md'), base + '/docs/WAREHOUSE.md');
  assert.equal(catalogHref('./EQUIPMENT_SETS_PLAN.md#获取'), base + '/docs/EQUIPMENT_SETS_PLAN.md#%E8%8E%B7%E5%8F%96');
  assert.equal(catalogHref('../README.md#素材'), base + '/README.md#%E7%B4%A0%E6%9D%90');
  assert.equal(catalogHref('#法师职业与法术'), '#法师职业与法术');
  assert.equal(catalogHref('/renrenmmo/'), '/renrenmmo/');
  assert.equal(catalogHref('https://renrencodex.com/'), 'https://renrencodex.com/');
});

test('普通怪、精锐和巨龙各等级的头像与随站图片一一对应', () => {
  const monsters = sections.find(section => section.title === '怪物与首领');
  const rows = monsters.markdown.split('\n').filter(line => line.startsWith('|'));
  const files = rows.flatMap(monsterPortraits).map(portrait => portrait.file + '.webp');
  assert.equal(files.length, 41);
  assert.deepEqual(files.sort(), readdirSync('public/assets/catalog').sort());
});

test('主手武器的直达链接与物品一一对应，不受导言增删影响', () => {
  const weapons = sections.find(section => section.title === '主手武器');
  const ids = [];
  let topic = '';
  weapons.markdown.split('\n').forEach((line, i) => {
    if (line.startsWith('### ')) topic = line.slice(4);
    if (!line.startsWith('| ') || line.startsWith('| ---')) return;
    const id = catalogRowId(weapons.title, topic, line, i + 1);
    if (id.startsWith('武器-')) {
      assert.equal(id, catalogRowId(weapons.title, topic, line, i + 3));
      ids.push(id);
    }
  });
  assert.equal(ids.length, GAME_FACTS.weapons);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(ids.includes('武器-初星法杖') && ids.includes('武器-荒牙月斧'));
});
