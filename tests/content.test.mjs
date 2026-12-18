import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,statSync} from 'node:fs';
const source = ['experience', 'river-valley'].map(file => readFileSync(`app/${file}.tsx`,'utf8')).join('\n');
test('所有页面内导航都有对应目标',()=>{for(const [,id] of source.matchAll(/href="#([^"]+)"/g))assert.ok(source.includes(`id="${id}"`),id)});
test('首屏素材控制在350KB以内',()=>{const hero = source.match(/className="hero-image" src="([^"]+)"/)[1]; assert.ok(statSync('public' + hero).size < 350*1024)});
test('教学内容保留真实源码与存档配置入口',()=>{for(const v of ['https://github.com/renrencodex/renrenmmo','https://gitee.com/renrencodex/renrenmmo','DATABASE_URL','REDIS_URL','pnpm typecheck','pnpm test','pnpm build'])assert.ok(source.includes(v))});

test('首页使用当前河谷、职业和成长规则，游戏图片都来自站内', () => {
  for (const text of ['七桥河谷','724 × 724','南三桥','北二桥','荒牙月斧','初星法杖','每周悬赏','装备词条与符文','铁匠强化','持械动作包',
    '四职业','骑士','游侠','军装','铁心洲','昼夜交替','林场','野外营火','锻铁锭','登录前先看更新']) {
    assert.ok(source.includes(text), text);
  }
  assert.doesNotMatch(source, /DAILY_QUESTS|洗练装备|七套防具|相约中桥|北桥物资争夺|每天三条悬赏|双职业|1024 × 1024|阶级套装|v0\.28/);
  assert.match(source, /黄昏.+灯光.+45 分钟入夜/);
  assert.match(source, /野外营火.+燃烧 10 分钟.+生命回满后自动结束休息/);
  for (const [,file] of source.matchAll(/file: '([^']+\.(webp|jpg))'/g)) {
    assert.ok(statSync('public/assets/' + file).size > 0, file);
  }
});
