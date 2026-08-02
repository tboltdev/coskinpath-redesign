import { chromium } from 'playwright';
import fs from 'node:fs';
const AXE = fs.readFileSync('./node_modules/axe-core/axe.min.js','utf8');
const ROUTES=[['home','/'],['about','/about'],['dermatopathology','/dermatopathology'],['histology','/histology'],['ihc-special-stains','/ihc-special-stains'],['consultations-second-opinions','/consultations-second-opinions'],['contact','/contact']];
const b=await chromium.launch();
const STAGING_CHROME = () => { for (const el of document.querySelectorAll("*")) { const t=(el.textContent||"").trim(); if(/^T-?BOLT MOCKUP$/i.test(t) || /^💬 Comment/.test(t)) { let n=el; for(let i=0;i<4&&n.parentElement&&n.parentElement!==document.body;i++) n=n.parentElement; n.remove(); } } };
let violations=0, worst=99;

console.log('=== axe-core color-contrast (7 pages x 1440/768/390) ===');
for (const [slug,route] of ROUTES){
  for (const w of [1440,768,390]){
    const ctx=await b.newContext({viewport:{width:w,height:900},reducedMotion:'reduce'});
    const p=await ctx.newPage();
    await p.goto(`http://localhost:5179${route}?bare=1`,{waitUntil:'networkidle'});
    await p.evaluate(STAGING_CHROME); await p.addScriptTag({content:AXE});
    const r=await p.evaluate(async()=>{
      const res=await window.axe.run(document,{runOnly:['color-contrast']});
      return res.violations.map(v=>({id:v.id,n:v.nodes.length,
        items:v.nodes.slice(0,3).map(n=>n.any?.[0]?.data?.contrastRatio+' :: '+n.html.slice(0,60))}));
    });
    const n=r.reduce((a,v)=>a+v.n,0); violations+=n;
    if(n) console.log(`  ${slug} @${w}: ${n} VIOLATIONS`, JSON.stringify(r).slice(0,300));
    await ctx.close();
  }
}
console.log(violations===0?'  -> 0 color-contrast violations across 21 page/width combos':`  -> ${violations} VIOLATIONS`);

console.log('\n=== Services dropdown (desktop 1440) — the `pinned` collision ===');
{
  const ctx=await b.newContext({viewport:{width:1440,height:900}});
  const p=await ctx.newPage(); await p.goto('http://localhost:5179/?bare=1',{waitUntil:'networkidle'});
  const btn=p.locator('.nav-disclosure').first();
  await btn.hover(); await p.waitForTimeout(200);
  const afterHover=await btn.getAttribute('aria-expanded');
  await btn.click(); await p.waitForTimeout(200);
  const afterClick=await btn.getAttribute('aria-expanded');   // must STILL be true (pinned), not slammed shut
  const childVisible=await p.locator('.nav-submenu a').first().isVisible();
  await p.keyboard.press('Escape'); await p.waitForTimeout(200);
  const afterEsc=await btn.getAttribute('aria-expanded');
  const focusBack=await p.evaluate(()=>document.activeElement?.className||'');
  const haspopup=await btn.getAttribute('aria-haspopup');
  console.log(`  hover -> aria-expanded=${afterHover}`);
  console.log(`  click -> aria-expanded=${afterClick}  ${afterClick==='true'?'PASS (pinned — did NOT slam shut)':'*** FAIL: click closed it ***'}`);
  console.log(`  submenu link visible: ${childVisible}`);
  console.log(`  ESC   -> aria-expanded=${afterEsc}, focus returned to: "${focusBack}" ${afterEsc==='false'&&/nav-disclosure/.test(focusBack)?'PASS':'*** FAIL ***'}`);
  console.log(`  aria-haspopup=${haspopup}`);
  await ctx.close();
}

console.log('\n=== Mobile drawer @390 — keyboard + Services submenu ===');
{
  const ctx=await b.newContext({viewport:{width:390,height:844}});
  const p=await ctx.newPage(); await p.goto('http://localhost:5179/?bare=1',{waitUntil:'networkidle'});
  const tog=p.locator('.nav-toggle');
  const box=await tog.boundingBox();
  await tog.click(); await p.waitForTimeout(300);
  const open=await tog.getAttribute('aria-expanded');
  const panelVis=await p.locator('#mobile-nav').isVisible();
  const sub=p.locator('#m-services-btn');
  await sub.click(); await p.waitForTimeout(250);
  const subOpen=await sub.getAttribute('aria-expanded');
  const svcLinks=await p.locator('#m-services a').count();
  const svcVisible=await p.locator('#m-services a').first().isVisible();
  await p.keyboard.press('Escape'); await p.waitForTimeout(300);
  const closed=await tog.getAttribute('aria-expanded');
  const focusBack=await p.evaluate(()=>document.activeElement?.className||'');
  console.log(`  hamburger tap target: ${box.width}x${box.height} ${box.width>=44&&box.height>=44?'PASS (>=44px)':'*** FAIL ***'}`);
  console.log(`  open -> aria-expanded=${open}, panel visible=${panelVis}`);
  console.log(`  Services submenu -> aria-expanded=${subOpen}, ${svcLinks} links, first visible=${svcVisible} ${svcLinks===4&&svcVisible?'PASS (all 4 service pages reachable at 390)':'*** FAIL ***'}`);
  console.log(`  ESC -> aria-expanded=${closed}, focus returned to: "${focusBack}" ${closed==='false'&&/nav-toggle/.test(focusBack)?'PASS':'*** FAIL ***'}`);
  await ctx.close();
}
await b.close();
