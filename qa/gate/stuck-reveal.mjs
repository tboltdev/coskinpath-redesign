import { chromium } from 'playwright';
const P=[['home','/'],['about','/about'],['dermatopathology','/dermatopathology'],['histology','/histology'],['ihc-special-stains','/ihc-special-stains'],['consultations-second-opinions','/consultations-second-opinions'],['contact','/contact']];
const b=await chromium.launch();
let bad=0;
for(const [slug,route] of P){
  const ctx=await b.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'});
  const p=await ctx.newPage();
  await p.goto(`http://localhost:5179${route}?bare=1`,{waitUntil:'networkidle'});
  await p.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));
  await p.waitForTimeout(800);
  await p.evaluate(()=>window.scrollTo(0,0));
  await p.waitForTimeout(400);
  const r=await p.evaluate(()=>{
    const out=[];
    for(const el of document.querySelectorAll('.reveal')){
      const cs=getComputedStyle(el);
      if(parseFloat(cs.opacity)<0.99) out.push({
        cls:(el.className||'').toString().slice(0,45),
        opacity:cs.opacity,
        text:(el.textContent||'').trim().slice(0,55),
      });
    }
    return {total:document.querySelectorAll('.reveal').length, stuck:out};
  });
  const st=r.stuck.length; bad+=st;
  console.log(`${slug.padEnd(31)} ${String(r.total).padStart(2)} reveals, ${st} STUCK INVISIBLE ${st?'*** DEFECT ***':''}`);
  r.stuck.forEach(s=>console.log(`      opacity=${s.opacity} "${s.text}"`));
  await ctx.close();
}
console.log(`\nTOTAL STUCK-INVISIBLE ELEMENTS: ${bad}`);
await b.close();
