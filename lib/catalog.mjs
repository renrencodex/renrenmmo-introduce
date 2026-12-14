import { CATALOG_SOURCE, GAME_VERSION } from './game-release.mjs';

export function catalogSections(markdown) {
  const [opening, ...chapters] = markdown.trim().replaceAll('\r\n', '\n').split(/^## /m);
  if (!opening.includes(`**适用版本 ${GAME_VERSION}**`) || !chapters.length) {
    throw new Error('玩家图鉴与介绍站的版本或章节格式不一致');
  }

  // 封面和章节导航由网页提供，导言和比较表仍取自原稿。
  const overview = opening.trim().split(/\n\s*\n/)
    .filter(block => !block.startsWith('# ') && !block.split(' · ').every(part => /^\[[^\]]+\]\(#[^)]+\)$/.test(part)))
    .join('\n\n');
  return [
    { title: '快速对比', markdown: overview },
    ...chapters.map(chapter => {
      const end = chapter.indexOf('\n');
      return { title: chapter.slice(0, end).trim(), markdown: chapter.slice(end + 1).trim() };
    }),
  ];
}

export function catalogHref(href) {
  if (href.startsWith('#') || href.startsWith('/') || /^[a-z][a-z0-9+.-]*:/i.test(href)) return href;
  return new URL(href, CATALOG_SOURCE).href;
}

// 武器表中的名称唯一。首页直达物品的链接不随正文行号改变。
const weaponTables = new Set(['剑', '斧', '锤', '手枪', '法师魔铳', '法师法杖']);

export function catalogRowId(chapter, topic, line, row) {
  const name = line.split('|')[1]?.trim();
  if (chapter === '主手武器' && weaponTables.has(topic) && name && name !== '名称') {
    return `武器-${name}`;
  }
  return `条目-${chapter}-${row}`;
}

const monsterFiles = new Map([
  ['灰脊狼', 'wolf'], ['沼泽软泥', 'slime'], ['孢子菇怪', 'mushroom'], ['荒原蛮牛', 'bull'],
  ['游荡幽魂', 'ghost'], ['骷髅幽魂', 'skullGhost'], ['裂隙恶魔', 'demon'],
]);

export function monsterPortraits(row) {
  const [, first, second] = row.split('|').map(cell => cell.trim());
  const baseFile = monsterFiles.get(first);
  if (baseFile) {
    const [min, max] = second.split('–').map(Number);
    return Array.from({ length: max - min + 1 }, (_, i) => ({
      level: min + i, file: i === 0 ? baseFile : `${baseFile}-${min + i}`,
    }));
  }
  const level = Number(first);
  if (level && second.startsWith('精锐·')) {
    const file = monsterFiles.get(second.slice('精锐·'.length));
    return file ? [{ level, file: `${file}-${level}` }] : [];
  }
  if (level && /幼龙|进化巨龙/.test(second)) {
    return [{ level, file: level === 20 ? 'ancientDragon' : `ancientDragon-${level}` }];
  }
  return [];
}
