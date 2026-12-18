import assert from 'node:assert/strict';
import { CATALOG_PATH, GAME_FACTS, GAME_REVISION, GAME_VERSION, INTRO_PATH } from '../lib/game-release.mjs';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true,args:['--no-sandbox']});
const reports=[];
const baseUrl = process.env.REVIEW_BASE_URL || 'http://127.0.0.1:5181';

async function checkCatalog(page, mobile, name, homepageTargets) {
  if (mobile) {
    await page.locator('.mobile-nav summary').click();
    await page.locator('.mobile-nav').getByRole('link', {name:'玩家图鉴'}).click();
  } else {
    await page.getByRole('link', {name:'打开玩家图鉴'}).click();
  }
  await page.waitForURL(new URL(CATALOG_PATH, baseUrl).href);
  await page.getByRole('heading', {name:'玩家图鉴', level:1}).waitFor();
  assert.match(await page.title(), /玩家图鉴/);
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), 'https://renrencodex.com' + CATALOG_PATH);
  assert.equal(await page.locator('[data-guide] table').count(), 45);
  const stats = await page.locator('.cover-stats dd').allTextContents();
  assert.deepEqual(stats.map(value => parseInt(value)), [GAME_FACTS.items, GAME_FACTS.weapons, GAME_FACTS.equipmentSets]);
  assert.equal(await page.locator('tr[id^="武器-"]').count(), GAME_FACTS.weapons);
  assert.equal(await page.locator('[data-guide] .monster-variants img').count(), 41);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
  assert.ok(await page.evaluate(() => {
    const ids = [...document.querySelectorAll('[id]')].map(el => el.id);
    return new Set(ids).size === ids.length && [...document.querySelectorAll('a[href^="#"]')].every(a => document.getElementById(decodeURIComponent(a.hash.slice(1))));
  }));
  await page.locator('.dragon-stages img, .monster-variants img').evaluateAll(images =>
    Promise.all(images.map(image => { image.loading = 'eager'; return image.decode(); })));
  const missing = await page.evaluate(links => links.filter(id => !document.getElementById(id)), homepageTargets);
  assert.deepEqual(missing, []);
  await page.screenshot({ path:`artifacts/review-catalog-${name}.png` });

  await page.getByRole('link', {name:'掉落表'}).click();
  assert.equal(decodeURIComponent(new URL(page.url()).hash), '#南三桥远古巨龙');
  await page.reload({waitUntil:'networkidle'});
  assert.ok(await page.locator('#南三桥远古巨龙').evaluate(el => el.getBoundingClientRect().top >= 0 && el.getBoundingClientRect().top < innerHeight));
  const search = page.getByRole('searchbox', {name:'搜索图鉴'});
  await search.fill('龙息手铳');
  const result = page.locator('.search-results a').first();
  assert.equal(await result.locator('strong').innerText(), '龙息手铳');
  await result.click();
  assert.match(await page.locator(':target').innerText(), /龙息手铳.*传奇/s);
  for (const [term, expected] of [
    ['荒牙月斧', /荒牙月斧.*战士.*240 \/ 48/s],
    ['初星法杖', /初星法杖.*法师.*80 \/ 15/s],
    ['见习佩剑', /见习佩剑.*骑士.*80 \/ 16/s],
    ['白蜡短弓', /白蜡短弓.*游侠.*80 \/ 16/s],
    ['曜龙头冠', /曜龙头冠.*曜龙.*25.*布甲.*44/s],
    ['大元帅·逐日皮帽', /大元帅·逐日皮帽.*游侠.*30.*大元帅.*皮甲/s],
    ['红宝石Ⅲ', /红宝石Ⅲ.*力量 \+3/s],
    ['威慑符文Ⅱ', /威慑符文Ⅱ.*仇恨 \+20%/s],
    ['铁心洲', /铁心洲争矿/],
    ['林场与野外营火', /^林场与野外营火$/],
    ['威慑', /威慑.*30%/s],
    ['群体嘲讽', /群体嘲讽.*巨龙和玩家免疫/s],
    ['横屏在左半屏', /手机操作.*摇杆/s],
    ['每周悬赏', /^每周悬赏$/],
  ]) {
    await search.fill(term);
    await search.press('Enter');
    assert.match(await page.locator(':target').innerText(), expected);
  }
  await search.fill('不存在的装备名称');
  assert.match(await page.getByRole('status').innerText(), /没有匹配/);
  await search.press('Escape');
  assert.equal(await page.locator('.search-results').isVisible(), false);

  await search.fill('奥术爆破'); await search.press('Enter');
  assert.match(await page.locator(':target').innerText(), /奥术爆破.*15 级/s);
  await search.fill('守誓者');
  assert.match(await page.locator('.search-results').innerText(), /守誓者/);
  await page.getByRole('button', {name:'清除搜索'}).click();
  const warehouseLink = page.locator('[data-guide] a').filter({hasText:'个人仓库'}).first();
  assert.equal(await warehouseLink.getAttribute('href'), `https://github.com/renrencodex/renrenmmo/blob/${GAME_REVISION}/docs/WAREHOUSE.md`);
  await search.fill('破甲打击'); await search.press('Enter');
  assert.match(await page.locator(':target').innerText(), /破甲打击.*35%/s);
  await page.getByRole('button', {name:'清除搜索'}).click();
  assert.equal(await search.inputValue(), '');
  assert.equal(await page.locator('.search-results').isVisible(), false);

  if (mobile) await page.locator('.chapter-menu summary').click();
  const toc = mobile ? page.locator('.chapter-menu nav') : page.locator('.chapter-list');
  await toc.getByRole('link', {name:'主手武器'}).click();
  assert.equal(decodeURIComponent(new URL(page.url()).hash), '#主手武器');
  if (mobile) {
    assert.equal(await page.locator('.chapter-menu').getAttribute('open'), null);
    const table = page.locator('.guide-table:has(table[data-columns="11"])').first();
    assert.ok(await table.evaluate(el => {
      const pinned = el.querySelector('th');
      const before = pinned.getBoundingClientRect().left;
      const available = el.scrollWidth - el.clientWidth;
      el.scrollLeft = 150;
      return (innerWidth > 390 || available > 0) && el.scrollLeft === Math.min(150, available)
        && Math.abs(pinned.getBoundingClientRect().left - before) < 2 && window.scrollX === 0;
    }));
  }
  for (const id of ['中桥远古巨龙', '铁匠配方', '北桥物资争夺', '阶级套装单件', '法师魔铳']) {
    await page.evaluate(id => { window.location.hash = id; }, id);
    assert.ok(await page.locator(':target').evaluate(el => el.parentElement.getBoundingClientRect().top >= 0
      && el.parentElement.getBoundingClientRect().top < innerHeight));
  }
  assert.match(await page.getByRole('link', {name:'物品定义',exact:true}).getAttribute('href'), new RegExp(GAME_REVISION + '/packages/shared/src/items.ts$'));
  await page.getByRole('link', {name:'返回人人大陆介绍'}).click();
  await page.waitForURL(new URL(INTRO_PATH, baseUrl).href);
  assert.ok((await page.locator('.hero-meta').innerText()).includes(GAME_VERSION));
  assert.match(await page.locator('.rule').innerText(), /保留穿戴装备/);
  for (const image of await page.locator('.contact-cards img').all()) await image.evaluate(el => el.decode());
}

try {
 for(const [name,width,height,mobile] of [['desktop',1440,900,false],['portrait',390,844,true],['landscape',844,390,true]]){
  const context=await browser.newContext({viewport:{width,height},isMobile:mobile,hasTouch:mobile});
  const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(()=>{Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>{if(window.__denyCopy)throw Error('denied');window.__copied=text}}})});
  await page.goto(new URL(INTRO_PATH, baseUrl).href,{waitUntil:'networkidle'});
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  const copy=page.locator('.tutorial .copy').first();await copy.click();assert.equal(await copy.innerText(),'已复制');
  assert.match(await page.evaluate(()=>window.__copied),/github\.com/);
  assert.ok((await page.evaluate(()=>window.__copied)).includes(GAME_REVISION));
  await page.getByRole('button',{name:'Gitee',exact:true}).click();assert.equal(await copy.innerText(),'复制');
  await copy.click();assert.match(await page.evaluate(()=>window.__copied),/gitee\.com/);
  await page.evaluate(()=>{window.__denyCopy=true});await copy.click();assert.equal(await copy.innerText(),'请选中文字复制');
  await page.getByRole('button',{name:'步骤 3'}).click();assert.match(await page.locator('.flow-result').innerText(),/服务器/);
  await page.locator('.nodes button').last().click();assert.match(await page.locator('.node-detail').innerText(),/Redis/);
  for (const [place, target] of [['南部哨站', '找怪路线'], ['北二桥', '北二桥物资争夺'], ['铁心洲', '铁心洲争矿'], ['南三桥', '南三桥远古巨龙'], ['中桥', '七桥河谷']]) {
    const choice = page.getByRole('button', { name: place, exact:true });
    await choice.click();
    assert.equal(await choice.getAttribute('aria-pressed'), 'true');
    assert.equal(await page.locator('.map-ring').count(), place === '南部哨站' ? 2 : 1);
    assert.equal(await page.locator('.valley-routes a').getAttribute('href'), CATALOG_PATH + '#' + target);
  }
  await page.locator('.valley-map').click();
  await page.getByRole('dialog', { name:'七桥河谷全图' }).waitFor();
  await page.getByRole('button', { name:'关闭图片' }).click();
  for (const image of await page.locator('.gallery img, .valley-map img').all()) {
    await image.evaluate(el => { el.loading = 'eager'; return el.decode(); });
  }
  await page.locator('.shop a').first().click();
  await page.waitForURL(url => decodeURIComponent(url.hash) === '#武器-荒牙月斧');
  assert.match(await page.locator(':target').innerText(), /荒牙月斧.*240 \/ 48/s);
  await page.goBack({waitUntil:'networkidle'});
  const trigger=page.locator('.gallery button').first();await trigger.click();
  await page.getByRole('dialog',{name:'铁心洲的黄昏'}).waitFor();await page.keyboard.press('Escape');
  assert.equal(await page.locator('dialog').isVisible(),false);assert.equal(await trigger.evaluate(el=>el===document.activeElement),true);
  if(mobile){await page.locator('.mobile-nav summary').click();await page.locator('.mobile-nav a[href="#start"]').click();assert.equal(await page.locator('.mobile-nav').getAttribute('open'),null)}
  await page.evaluate(()=>scrollTo(0,0));await page.screenshot({path:`artifacts/review-${name}.png`,fullPage:true});
  const homepageTargets = await page.locator(`a[href^="${CATALOG_PATH}#"]`)
    .evaluateAll(links => links.map(link => decodeURIComponent(link.hash.slice(1))));
  await checkCatalog(page, mobile, name, [...homepageTargets, '找怪路线', '北二桥物资争夺', '铁心洲争矿', '南三桥远古巨龙']);
  assert.deepEqual(errors,[]);
  reports.push({name,overflow:false,errors,copy:'成功、切换、拒绝分支通过',dialog:'标题、关闭、焦点返回通过',catalog:'搜索、章节、刷新、头像和表格通过'});await context.close();
 }
 console.log(JSON.stringify(reports,null,2));
} finally {await browser.close()}
