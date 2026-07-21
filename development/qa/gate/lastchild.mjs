import { chromium } from 'playwright';
const b=await chromium.launch();
const ctx=await b.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'});
const sp=await ctx.newPage(); await sp.goto('http://localhost:8899/consultations-second-opinions.html',{waitUntil:'networkidle'});
const rp=await ctx.newPage(); await rp.goto('http://localhost:5173/consultations-second-opinions?bare=1',{waitUntil:'networkidle'});
const probe=()=>{
  const sh=[...document.querySelectorAll('.section-head.wide')].find(e=>e.querySelectorAll('p').length>1);
  const ps=[...sh.querySelectorAll(':scope > p')];
  const last=ps[ps.length-1];
  return {
    parentChildren: [...sh.children].map(c=>c.tagName+'.'+(c.className||'')),
    lastP_isLastChild: last.matches(':last-child'),
    lastP_class: last.className||'(none)',
    lastP_mb: getComputedStyle(last).marginBottom,
    lastP_text: last.textContent.trim().slice(0,50),
  };
};
console.log('STATIC:', JSON.stringify(await sp.evaluate(probe),null,1));
console.log('REACT :', JSON.stringify(await rp.evaluate(probe),null,1));
await b.close();
