import assert from 'node:assert/strict';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true,args:['--no-sandbox']});
const reports=[];
try {
 for(const [name,width,height,mobile] of [['desktop',1440,900,false],['portrait',390,844,true],['landscape',844,390,true]]){
  const context=await browser.newContext({viewport:{width,height},isMobile:mobile,hasTouch:mobile});
  const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(()=>{Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>{if(window.__denyCopy)throw Error('denied');window.__copied=text}}})});
  await page.goto(`${process.env.REVIEW_BASE_URL || 'http://127.0.0.1:5181'}/renrenmmo/`,{waitUntil:'networkidle'});
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  const copy=page.locator('.tutorial .copy').first();await copy.click();assert.equal(await copy.innerText(),'已复制');
  assert.match(await page.evaluate(()=>window.__copied),/github\.com/);
  await page.getByRole('button',{name:'Gitee',exact:true}).click();assert.equal(await copy.innerText(),'复制');
  await copy.click();assert.match(await page.evaluate(()=>window.__copied),/gitee\.com/);
  await page.evaluate(()=>{window.__denyCopy=true});await copy.click();assert.equal(await copy.innerText(),'请选中文字复制');
  await page.getByRole('button',{name:'步骤 3'}).click();assert.match(await page.locator('.flow-result').innerText(),/服务器/);
  await page.locator('.nodes button').last().click();assert.match(await page.locator('.node-detail').innerText(),/Redis/);
  const trigger=page.locator('.gallery button').first();await trigger.click();
  await page.getByRole('dialog',{name:'村庄与共同世界'}).waitFor();await page.keyboard.press('Escape');
  assert.equal(await page.locator('dialog').isVisible(),false);assert.equal(await trigger.evaluate(el=>el===document.activeElement),true);
  if(mobile){await page.locator('.mobile-nav summary').click();await page.locator('.mobile-nav a[href="#start"]').click();assert.equal(await page.locator('.mobile-nav').getAttribute('open'),null)}
  await page.evaluate(()=>scrollTo(0,0));await page.screenshot({path:`artifacts/review-${name}.png`,fullPage:true});assert.deepEqual(errors,[]);
  reports.push({name,overflow:false,errors,copy:'成功、切换、拒绝分支通过',dialog:'标题、关闭、焦点返回通过',navigation:'通过'});await context.close();
 }
 console.log(JSON.stringify(reports,null,2));
} finally {await browser.close()}
