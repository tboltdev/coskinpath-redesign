import { chromium } from 'playwright';
const b=await chromium.launch();
const ctx=await b.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'});
const sp=await ctx.newPage(); await sp.goto('http://localhost:8899/consultations-second-opinions.html',{waitUntil:'networkidle'});
const rp=await ctx.newPage(); await rp.goto('http://localhost:5173/consultations-second-opinions?bare=1',{waitUntil:'networkidle'});
await sp.waitForTimeout(300); await rp.waitForTimeout(300);
const probe=()=>[...document.querySelectorAll('section, .hero, footer, .site-header, .utility-bar')].map(e=>({
  cls:(e.className||e.tagName).toString().split(' ').slice(0,3).join('.'),
  h:Math.round(e.getBoundingClientRect().height),
  top:Math.round(e.getBoundingClientRect().top+window.scrollY),
}));
const S=await sp.evaluate(probe), R=await rp.evaluate(probe);
console.log('idx | static cls/h                                   | react cls/h                                    | dH');
const n=Math.max(S.length,R.length);
for(let i=0;i<n;i++){
  const s=S[i]||{cls:'(none)',h:0}, r=R[i]||{cls:'(none)',h:0};
  const d=r.h-s.h;
  console.log(`${String(i).padStart(3)} | ${(s.cls+' :: '+s.h).padEnd(46)} | ${(r.cls+' :: '+r.h).padEnd(46)} | ${d!==0?'*** '+(d>0?'+':'')+d+' ***':'0'}`);
}
await b.close();
