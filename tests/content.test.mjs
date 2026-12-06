import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,statSync} from 'node:fs';
const source=readFileSync('app/experience.tsx','utf8');
test('所有页面内导航都有对应目标',()=>{for(const [,id] of source.matchAll(/href="#([^"]+)"/g))assert.ok(source.includes(`id="${id}"`),id)});
test('首屏素材控制在350KB以内',()=>{assert.ok(statSync('public/assets/world.webp').size<350*1024)});
test('教学内容保留真实源码与存档配置入口',()=>{for(const v of ['https://github.com/renrencodex/renrenmmo','https://gitee.com/renrencodex/renrenmmo','DATABASE_URL','REDIS_URL','pnpm typecheck','pnpm test','pnpm build'])assert.ok(source.includes(v))});
