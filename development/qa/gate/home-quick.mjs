import { chromium } from 'playwright';
const b = await chromium.launch();
const p = await (await b.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'})).newPage();
const errs=[]; p.on('pageerror',e=>errs.push(String(e).slice(0,100)));
await p.goto('http://localhost:5173/?bare=1',{waitUntil:'networkidle'});
const r = await p.evaluate(() => {
  const hero=document.querySelector('.hero');
  if(!hero) return {hero:'MISSING'};
  const next=hero.nextElementSibling;
  const cs=next?getComputedStyle(next):null;
  let poly=0,bez=0,anim=0;
  for(const el of [hero,...hero.querySelectorAll('*')]){
    const c=getComputedStyle(el);
    if(/polygon\(/i.test(c.clipPath||''))poly++;
    if(c.animationName&&c.animationName!=='none')anim++;
  }
  for(const pa of hero.querySelectorAll('svg path')) if(/[CS]/.test(pa.getAttribute('d')||''))bez++;
  const dead=[...document.querySelectorAll('a')].filter(a=>{const h=a.getAttribute('href');return h===null||!h.trim()||h.trim()==='#';}).length;
  return {
    heroClass: hero.className, next: next?next.className:'none',
    nextBorderTop: cs?cs.borderTopWidth:'-',
    heroPolygons: poly, heroBeziers: bez, heroAnimations: anim,
    deadLinks: dead, anchors: document.querySelectorAll('a').length,
    textLen: document.body.innerText.length,
  };
});
console.log(JSON.stringify(r,null,2));
console.log('pageerrors:', errs.length?errs:'none');
await b.close();
