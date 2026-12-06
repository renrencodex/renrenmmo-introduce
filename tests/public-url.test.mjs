import test from 'node:test';
import assert from 'node:assert/strict';
import {publicPlayUrl} from '../lib/public-url.mjs';
test('缺失与无效试玩配置保持入口未就绪',()=>{
 for(const value of [undefined,'','  ','https://','https://bad host/','http://example.com','javascript:alert(1)','https://user:password@example.com']) assert.equal(publicPlayUrl(value),undefined);
});
test('保留HTTPS入口路径、查询和锚点',()=>{
 assert.equal(publicPlayUrl(' https://example.com/game?mode=play#start '),'https://example.com/game?mode=play#start');
});
