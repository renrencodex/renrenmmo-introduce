// 手动同步版本时运行。日常构建只读取介绍站自己的 Markdown。
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { GAME_FACTS, GAME_REVISION, GAME_VERSION } from '../lib/game-release.mjs';

const [, , cwd, mode] = process.argv;
if (!cwd || (mode && mode !== '--write')) {
  throw new Error('用法为 node scripts/sync-catalog-items.mjs <游戏仓库路径> [--write]');
}
const run = (cmd, ...args) => execFileSync(cmd, args, { cwd, encoding: 'utf8' }).trim();
assert.equal(run('git', 'rev-parse', 'HEAD'), GAME_REVISION, '请在对应版本的游戏仓库中核对');
run('git', 'diff', '--exit-code', 'HEAD', '--', 'packages/shared/src');

const { version, facts, pieces, gems, runes, items, supplies } = JSON.parse(run('pnpm', '--dir', 'packages/server', 'exec', 'tsx', '-e', `
  import { GAME_VERSION, ITEMS, SET_IDS, MILITARY_SET_IDS, EQUIPMENT_SETS, SET_PIECE_SLOTS,
    ARMOR_SERIES, ARMOR_SERIES_IDS, MILITARY_RANKS, CLASS_NAMES, CLASS_SKILLS,
    isGem, gemCost, runeEffect, RUNE_KIND_NAMES, PVP_LOSS_SUPPLIES } from '../shared/src/index.ts';
  const items = Object.values(ITEMS);
  const groups = [...ARMOR_SERIES_IDS.map(id => ARMOR_SERIES[id]), ...MILITARY_SET_IDS.map(id => EQUIPMENT_SETS[id])];
  console.log(JSON.stringify({
    version: 'v' + GAME_VERSION,
    facts: {
      items: items.length, weapons: items.filter(item => item.slot === 'mainHand').length,
      classSkills: Object.values(CLASS_SKILLS).flat().length, armorSeries: ARMOR_SERIES_IDS.length,
      equipmentSets: SET_IDS.length, runeKinds: Object.keys(RUNE_KIND_NAMES).length,
    },
    pieces: groups.flatMap(group => SET_PIECE_SLOTS.map(slot => {
      const item = ITEMS[group.items[slot]];
      return { ...item, group: group.name, role: CLASS_NAMES[item.classOnly], rank: MILITARY_RANKS[group.requiredRank]?.name };
    })),
    gems: items.filter(item => isGem(item.id)).map(item => [item.name, gemCost(item.id), item.description]),
    runes: items.filter(item => item.runeDrop).map(item => [item.name, runeEffect(item.runeDrop),
      item.runeDrop.tier === 1 ? '普通怪、精锐' : '精锐']),
    items: items.map(({ name, buyPrice, sellPrice }) => ({ name, buyPrice, sellPrice })),
    supplies: PVP_LOSS_SUPPLIES.map(id => ITEMS[id].name),
  }));
`));
assert.equal(version, GAME_VERSION);
assert.deepEqual(facts, GAME_FACTS);

const file = 'content/PLAYER_CATALOG.md';
const content = readFileSync(file, 'utf8');
const slots = { head: '头', chest: '胸', hands: '手', legs: '腿', feet: '足' };
const materials = { cloth: '布甲', leather: '皮甲', plate: '板甲', mail: '锁甲' };
const prices = item => `${item.buyPrice ?? '—'}／${item.sellPrice ?? '—'}`;
let updated = content;
function insertTable(title, before, headers, entries) {
  const heading = `### ${title}`;
  const end = updated.indexOf('\n## ' + before + '\n');
  const start = updated.indexOf('\n' + heading + '\n');
  assert.ok(end > 0 && start < end, `请核对「${title}」与「${before}」的位置`);
  if (start >= 0) {
    const oldTable = updated.slice(start + heading.length + 1, end).trim();
    assert.ok(oldTable.split('\n').every(line => line.startsWith('| ')), `「${title}」包含非表格内容，拒绝覆盖`);
  }
  const table = [headers, headers.map(() => '---'), ...entries].map(row => `| ${row.join(' | ')} |`).join('\n');
  updated = updated.slice(0, start < 0 ? end : start) + `\n${heading}\n\n${table}\n` + updated.slice(end);
}
insertTable('职业散件与军装单件', '采矿、锻铁锭与宝石',
  ['名称', '系列', '职业', '等级', '最低军衔', '部位', '材质', '护甲', '回复/秒', '购／售'],
  pieces.map(item => {
    assert.ok(item.role && slots[item.slot] && materials[item.material] && Number.isInteger(item.armor), item.name);
    assert.ok(item.series || item.rank, item.name);
    return [item.name, item.group, item.role, item.requiredLevel, item.rank ?? '—', slots[item.slot],
      materials[item.material], item.armor, item.regen ?? 0, prices(item)];
  }));
insertTable('宝石切割', '装备词条与符文', ['宝石', '所需原石', '作用'], gems);
insertTable('野外符文单件', '背包物品', ['掉落物', '效果', '来源'], runes);
const rows = updated.split('\n').filter(line => line.startsWith('| '));
for (const item of items) {
  const matches = rows.filter(row => row.startsWith(`| ${item.name} |`));
  assert.ok(matches.length, `图鉴缺少物品「${item.name}」`);
  if (item.buyPrice !== undefined) {
    assert.ok(matches.some(row => row.split('|').some(cell =>
      cell.replace(/\s|金币/g, '').replace('/', '／') === prices(item))), `请核对「${item.name}」的商店价格`);
  }
}
const pvp = updated.split('\n').find(line => line.includes('野外 PvP 倒地时'));
for (const name of supplies) assert.ok(pvp?.includes(name), `战败补给说明漏列「${name}」`);
if (mode === '--write') writeFileSync(file, updated);
else assert.ok(content === updated, '单件表需要通过 --write 更新');
console.log(`${version} 的 ${items.length} 种物品、商店价格、${pieces.length} 件职业散件与军装、${gems.length} 颗宝石、${runes.length} 种野外符文与版本统计核对通过。`);
