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

const { version, facts, pieces, items, supplies } = JSON.parse(run('pnpm', '--dir', 'packages/server', 'exec', 'tsx', '-e', `
  import { GAME_VERSION, ITEMS, SET_IDS, TIER_SET_IDS, EQUIPMENT_SETS, SET_PIECE_SLOTS,
    SKILL_IDS, skillForClass, isMageSpell, RUNE_KIND_NAMES, PVP_LOSS_SUPPLIES } from '../shared/src/index.ts';
  const items = Object.values(ITEMS);
  console.log(JSON.stringify({
    version: 'v' + GAME_VERSION,
    facts: {
      items: items.length, weapons: items.filter(item => item.slot === 'mainHand').length,
      warriorSkills: SKILL_IDS.filter(id => skillForClass('adventurer', id)).length,
      mageSpells: SKILL_IDS.filter(isMageSpell).length,
      equipmentSets: SET_IDS.length, runeKinds: Object.keys(RUNE_KIND_NAMES).length,
    },
    pieces: TIER_SET_IDS.flatMap(id => {
      const set = EQUIPMENT_SETS[id];
      return SET_PIECE_SLOTS.map(slot => ({ ...ITEMS[set.items[slot]], setName: set.name }));
    }),
    items: items.map(({ name, buyPrice, sellPrice }) => ({ name, buyPrice, sellPrice })),
    supplies: PVP_LOSS_SUPPLIES.map(id => ITEMS[id].name),
  }));
`));
assert.equal(version, GAME_VERSION);
assert.deepEqual(facts, GAME_FACTS);

const file = 'content/PLAYER_CATALOG.md';
const content = readFileSync(file, 'utf8');
const slots = { head: '头', chest: '胸', hands: '手', legs: '腿', feet: '足' };
const materials = { cloth: '布甲', leather: '皮甲', plate: '板甲' };
const prices = item => `${item.buyPrice ?? '—'}／${item.sellPrice ?? '—'}`;
const heading = '### 阶级套装单件';
const next = '## 装备词条与符文';
const end = content.indexOf('\n' + next);
assert.ok(end > 0, '找不到符文章节');
const start = content.indexOf('\n' + heading);
assert.ok(start < end);
const table = [
  heading, '',
  '下表列出未强化时的单件属性，回复按脱战后每秒计算，购／售以金币计。套装加成另见[阶级套装](#阶级套装)。', '',
  '| 名称 | 套装 | 等级 | 部位 | 材质 | 护甲 | 回复 | 购／售 |',
  '| --- | --- | --- | --- | --- | --- | --- | --- |',
  ...pieces.map(item => {
    assert.ok(slots[item.slot] && materials[item.material] && Number.isInteger(item.armor), item.name);
    return `| ${item.name} | ${item.setName} | ${item.requiredLevel} | ${slots[item.slot]} | ${materials[item.material]} | ${item.armor} | ${item.regen ?? 0} | ${prices(item)} |`;
  }),
].join('\n');
const updated = content.slice(0, start < 0 ? end : start) + '\n' + table + '\n' + content.slice(end);
const rows = updated.split('\n').filter(line => line.startsWith('| '));
for (const item of items) {
  const matches = rows.filter(row => row.startsWith(`| ${item.name} |`));
  assert.ok(matches.length, `图鉴缺少物品「${item.name}」`);
  if (item.buyPrice !== undefined) {
    assert.ok(matches.some(row => row.includes(' | ' + prices(item) + ' ')), `请核对「${item.name}」的商店价格`);
  }
}
const pvp = updated.split('\n').find(line => line.includes('野外 PvP 倒地时'));
for (const name of supplies) assert.ok(pvp?.includes(name), `战败补给说明漏列「${name}」`);
if (mode === '--write') writeFileSync(file, updated);
else assert.ok(content === updated, '套装单件表需要通过 --write 更新');
console.log(`${version} 的 ${items.length} 种物品、商店价格、${pieces.length} 件阶级套装部件与版本统计核对通过。`);
