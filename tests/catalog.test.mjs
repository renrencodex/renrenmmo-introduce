import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { catalogHref, catalogSections, monsterPortraits } from '../lib/catalog.mjs';
import { GAME_FACTS, GAME_REVISION, GAME_VERSION } from '../lib/game-release.mjs';

const markdown = readFileSync('content/PLAYER_CATALOG.md', 'utf8');
const sections = catalogSections(markdown);

test('网页保留原稿的章节、所有表格行和数值说明', () => {
  const titles = [...markdown.matchAll(/^## (.+)$/gm)].map(match => match[1]);
  assert.deepEqual(sections.map(section => section.title), ['快速对比', ...titles]);
  const content = sections.map(section => section.markdown).join('\n');
  assert.deepEqual(content.match(/^\|.*$/gm), markdown.match(/^\|.*$/gm));
  assert.equal(content.match(/^\| ---/gm).length, 37);
  assert.ok(content.includes(`64 条常规配方和 21 条替代配方，共 ${GAME_FACTS.recipes} 条`));
  assert.ok(sections.some(section => section.title === '北桥物资争夺'));
  const skills = sections.find(section => section.title === '玩家战技').markdown.match(/^\| (?!战技 |---)[^|]+\|/gm);
  assert.equal(skills.length, GAME_FACTS.warriorSkills);
  const spells = sections.find(section => section.title === '法师职业与法术').markdown.match(/^\| (灼焰弹|寒霜弹|奥术护盾|奥术爆破) \|/gm);
  assert.equal(spells.length, GAME_FACTS.mageSpells);
  assert.ok(content.includes(`${GAME_FACTS.items} 种物品`));
  const forging = sections.find(section => section.title === '铁匠配方').markdown.split('### 阶级套装打造')[1];
  assert.equal(forging.match(/^\| .+ → .+ \| \d+ \|/gm).length, 25);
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
