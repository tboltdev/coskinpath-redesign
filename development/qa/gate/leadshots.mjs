import { chromium } from 'playwright';
const b=await chromium.launch();
for(const v of ['_lead-a','_lead-b','_lead-c']){
  const ctx=await b.newContext({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
  const p=await ctx.newPage();
  await p.goto(`http://localhost:8899/${v}.html`,{waitUntil:'networkidle'});
  await p.evaluate(()=>document.querySelectorAll('.reveal').forEach(e=>e.classList.add('in-view')));
  await p.waitForTimeout(400);
  const sec=p.locator('section').filter({has:p.locator('h2', {hasText:'Meet Our Leadership'})}).first();
  await sec.screenshot({path:`lead-${v.replace('_lead-','')}-1440.png`});
  const m=await p.evaluate(()=>{
    const h2=[...document.querySelectorAll('h2')].find(h=>/Meet Our Leadership/i.test(h.textContent));
    const s=h2.closest('section');
    const imgs=[...s.querySelectorAll('img')].map(im=>{const bx=im.parentElement.getBoundingClientRect();
      return {who:(im.alt||'').split(',')[0], w:Math.round(bx.width), h:Math.round(bx.height), pos:getComputedStyle(im).objectPosition};});
    const cards=[...s.querySelectorAll('.leadership-card')].map(e=>{const r=e.getBoundingClientRect();return{t:Math.round(r.top),b:Math.round(r.bottom)};});
    return {imgs, aligned: cards.length>=2 && cards[0].t===cards[1].t && cards[0].b===cards[1].b};
  });
  console.log(`${v}: ${m.imgs.map(i=>`${i.who} ${i.w}x${i.h} objPos=${i.pos}`).join(' | ')} | topbottom-aligned=${m.aligned}`);
  await ctx.close();
}
await b.close();
