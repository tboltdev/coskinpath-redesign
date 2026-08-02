import { chromium } from 'playwright';
const b=await chromium.launch();
for(const [name,url] of [['STATIC','http://localhost:8899/consultations-second-opinions.html'],['REACT','http://localhost:5173/consultations-second-opinions?bare=1']]){
  const ctx=await b.newContext({viewport:{width:1440,height:900}});
  const p=await ctx.newPage(); await p.goto(url,{waitUntil:'networkidle'});
  const r=await p.evaluate(()=>{
    const sh=[...document.querySelectorAll('.section-head.wide')].find(e=>e.querySelectorAll('p').length>1);
    const ps=[...sh.querySelectorAll(':scope > p')]; const last=ps[ps.length-1];
    const hits=[];
    for(const sheet of document.styleSheets){
      let rules; try{rules=sheet.cssRules}catch{continue}
      const scan=(rs,media='')=>{
        for(const rule of rs){
          if(rule.cssRules){ scan(rule.cssRules, rule.conditionText||media); continue; }
          if(!rule.selectorText) continue;
          try{ if(last.matches(rule.selectorText) && rule.style.marginBottom)
            hits.push({sel:rule.selectorText, mb:rule.style.marginBottom, media});
          }catch{}
        }
      };
      scan(rules);
    }
    return {computed:getComputedStyle(last).marginBottom, hits};
  });
  console.log(`\n### ${name}  computed margin-bottom = ${r.computed}`);
  r.hits.forEach(h=>console.log(`   ${h.sel}  -> margin-bottom:${h.mb}  ${h.media?'@'+h.media:''}`));
  await ctx.close();
}
await b.close();
