import { chromium } from 'playwright';
const b = await chromium.launch();
const p = await (await b.newContext({ viewport:{width:1440,height:900} })).newPage();
await p.goto('http://localhost:5173/?bare=1', { waitUntil:'networkidle' });
console.log('width | logo h x w | aspect | flex | navRows | scrollW/clientW');
for (const w of [1600,1440,1100,1000,901,900,768,720,390,360]) {
  await p.setViewportSize({width:w,height:900}); await p.waitForTimeout(120);
  const r = await p.evaluate(() => {
    const img=document.querySelector('.logo img'); const lg=document.querySelector('.logo');
    if(!img) return {err:'no logo'};
    const b=img.getBoundingClientRect(); const cs=getComputedStyle(lg);
    const ul=document.querySelector('nav.main-nav ul');
    let rows='hidden';
    if(ul && getComputedStyle(ul).display!=='none'){
      const k=[...ul.children].filter(e=>e.offsetParent!==null);
      rows=new Set(k.map(e=>Math.round(e.getBoundingClientRect().top))).size;
    }
    return { h:+b.height.toFixed(1), w:+b.width.toFixed(1),
      aspect: b.height? +(b.width/b.height).toFixed(3):0,
      flex: cs.flexGrow+'/'+cs.flexShrink, rows,
      sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth };
  });
  if(r.err){console.log(w,r.err);continue;}
  const expH = w<=720?44:60;
  const okH = Math.abs(r.h-expH)<=1, okA = Math.abs(r.aspect-2.943)<=0.03;
  const okO = r.sw<=r.cw+1, okN = r.rows==='hidden'||r.rows===1;
  console.log(`${String(w).padEnd(5)} | ${r.h} x ${r.w} | ${r.aspect} | ${r.flex} | rows=${r.rows} | ${r.sw}/${r.cw}  ${okH&&okA?'LOGO-OK':'*** LOGO FAIL ***'} ${okN?'':'*** NAV WRAP ***'} ${okO?'':'*** OVERFLOW ***'}`);
}
await b.close();
