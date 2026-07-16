import { chromium } from 'playwright';
const b=await chromium.launch();
const ctx=await b.newContext({reducedMotion:'reduce'});
const sp=await ctx.newPage(); await sp.goto('http://localhost:8899/home.html',{waitUntil:'networkidle'});
const rp=await ctx.newPage(); await rp.goto('http://localhost:5173/?bare=1',{waitUntil:'networkidle'});
const probe=()=>{const c=document.querySelector('.container');const bb=c.getBoundingClientRect();
  return {mw:getComputedStyle(c).maxWidth, w:+bb.width.toFixed(0), l:+bb.left.toFixed(0), h:document.documentElement.scrollHeight};};
console.log('width | STATIC maxW/w/left        | REACT maxW/w/left         | match');
for(const w of [1600,1536,1440,1280,1100,901,768,390,360]){
  await sp.setViewportSize({width:w,height:900}); await rp.setViewportSize({width:w,height:900});
  await sp.waitForTimeout(80); await rp.waitForTimeout(80);
  const S=await sp.evaluate(probe), R=await rp.evaluate(probe);
  const ok = S.mw===R.mw && S.w===R.w && S.l===R.l;
  console.log(`${String(w).padEnd(5)} | ${(S.mw+'/'+S.w+'/'+S.l).padEnd(25)} | ${(R.mw+'/'+R.w+'/'+R.l).padEnd(25)} | ${ok?'MATCH':'*** MISMATCH ***'}`);
}
await sp.setViewportSize({width:1440,height:900}); await rp.setViewportSize({width:1440,height:900});
await sp.waitForTimeout(200); await rp.waitForTimeout(200);
const S=await sp.evaluate(probe), R=await rp.evaluate(probe);
console.log(`\npage height @1440 — static ${S.h}px  vs  react ${R.h}px  (delta ${R.h-S.h}px)`);
await b.close();
