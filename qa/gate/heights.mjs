import { chromium } from 'playwright';
const P=[['home','/','home.html'],['about','/about','about.html'],['dermatopathology','/dermatopathology','dermatopathology.html'],['histology','/histology','histology.html'],['ihc-special-stains','/ihc-special-stains','ihc-special-stains.html'],['consultations-second-opinions','/consultations-second-opinions','consultations-second-opinions.html'],['contact','/contact','contact.html']];
const b=await chromium.launch();
console.log('page                            | 1440 static/react (delta) | 390 static/react (delta)');
let worst=0;
for(const [slug,route,file] of P){
  const row=[];
  for(const w of [1440,390]){
    const ctx=await b.newContext({viewport:{width:w,height:900},reducedMotion:'reduce'});
    const sp=await ctx.newPage(); await sp.goto('http://localhost:8899/'+file,{waitUntil:'networkidle'});
    const rp=await ctx.newPage(); await rp.goto(`http://localhost:5179${route}?bare=1`,{waitUntil:'networkidle'});
    await sp.waitForTimeout(250); await rp.waitForTimeout(250);
    const S=await sp.evaluate(()=>document.documentElement.scrollHeight);
    const R=await rp.evaluate(()=>document.documentElement.scrollHeight);
    const d=R-S; worst=Math.max(worst,Math.abs(d)/S*100);
    row.push(`${S}/${R} (${d>=0?'+':''}${d})`);
    await ctx.close();
  }
  console.log(`${slug.padEnd(31)} | ${row[0].padEnd(25)} | ${row[1]}`);
}
console.log(`\nworst height delta: ${worst.toFixed(2)}%`);
await b.close();
