import { chromium } from 'playwright';
const b=await chromium.launch();
const ctx=await b.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'});
const sp=await ctx.newPage(); await sp.goto('http://localhost:8899/consultations-second-opinions.html',{waitUntil:'networkidle'});
const rp=await ctx.newPage(); await rp.goto('http://localhost:5173/consultations-second-opinions?bare=1',{waitUntil:'networkidle'});
await sp.waitForTimeout(300); await rp.waitForTimeout(300);
const probe=()=>{
  const secs=[...document.querySelectorAll('section')];
  const s=secs[2]; // 3rd section = idx4 overall
  const walk=(el,d=0,out=[])=>{
    for(const c of el.children){
      const r=c.getBoundingClientRect(); const cs=getComputedStyle(c);
      out.push({d, tag:c.tagName, cls:(c.className||'').toString().split(' ').slice(0,2).join('.'),
        h:Math.round(r.height), mt:cs.marginTop, mb:cs.marginBottom, pt:cs.paddingTop, pb:cs.paddingBottom});
      if(d<3) walk(c,d+1,out);
    }
    return out;
  };
  return {secH:Math.round(s.getBoundingClientRect().height), tree:walk(s)};
};
const S=await sp.evaluate(probe), R=await rp.evaluate(probe);
console.log('STATIC section h='+S.secH+'   REACT section h='+R.secH+'\n');
const n=Math.max(S.tree.length,R.tree.length);
for(let i=0;i<n;i++){
  const s=S.tree[i], r=R.tree[i];
  const sd=s?`${'  '.repeat(s.d)}${s.tag}.${s.cls} h=${s.h} mt=${s.mt} mb=${s.mb}`:'(none)';
  const rd=r?`${'  '.repeat(r.d)}${r.tag}.${r.cls} h=${r.h} mt=${r.mt} mb=${r.mb}`:'(none)';
  const diff=(!s||!r||s.h!==r.h||s.mt!==r.mt||s.mb!==r.mb)?'  <<< DIFF':'';
  if(diff||i<50) console.log(`${sd.padEnd(60)} | ${rd.padEnd(60)}${diff}`);
}
await b.close();
