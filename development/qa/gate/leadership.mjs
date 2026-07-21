import { chromium } from 'playwright';
import fs from 'node:fs';
const TARGETS=[['STATIC','http://localhost:8899/about.html'],['REACT','http://localhost:5179/about?bare=1']];
const b=await chromium.launch();
for(const [name,url] of TARGETS){
  console.log(`\n################ ${name} ################`);
  for(const w of [1440,1200,1000,768,390]){
    const ctx=await b.newContext({viewport:{width:w,height:1000},reducedMotion:'reduce'});
    const p=await ctx.newPage();
    let ok=true; try{ await p.goto(url,{waitUntil:'networkidle'}); }catch(e){ console.log(`  @${w} LOAD FAIL`); ok=false; }
    if(!ok){ await ctx.close(); continue; }
    const r=await p.evaluate(()=>{
      // find the Meet Our Leadership section
      const h2=[...document.querySelectorAll('h2')].find(h=>/Meet Our Leadership/i.test(h.textContent));
      if(!h2) return {err:'no Meet Our Leadership heading'};
      const sec=h2.closest('section');
      const imgs=[...sec.querySelectorAll('img')];
      const photos=imgs.map(im=>{
        const box=im.parentElement;
        const br=box.getBoundingClientRect(); const cs=getComputedStyle(box);
        const ics=getComputedStyle(im);
        return {
          alt:(im.alt||'').split(',')[0],
          boxW:+br.width.toFixed(1), boxH:+br.height.toFixed(1),
          square: Math.abs(br.width-br.height)<=1,
          radius: cs.borderRadius,
          objectPosition: ics.objectPosition, objectFit: ics.objectFit,
          natural: im.naturalWidth+'x'+im.naturalHeight,
        };
      });
      // the two doctor blocks
      const blocks=[...sec.querySelectorAll('.physician-row, .leadership-card, .physician-card, .leadership-col')]
        .filter(e=>e.querySelector('img'));
      const rects=blocks.map(e=>{const r=e.getBoundingClientRect();return{
        cls:(e.className||'').toString().split(' ').slice(0,2).join('.'),
        top:Math.round(r.top+window.scrollY), bottom:Math.round(r.bottom+window.scrollY), h:Math.round(r.height)};});
      const names=[...sec.querySelectorAll('h3')].map(h=>({t:h.textContent.trim().slice(0,24), top:Math.round(h.getBoundingClientRect().top+window.scrollY)}));
      const bios=[...sec.querySelectorAll('.physician-bio, .leadership-bio')].map(e=>({top:Math.round(e.getBoundingClientRect().top+window.scrollY)}));
      return {photos, rects, names, bios,
        overflow: document.documentElement.scrollWidth>document.documentElement.clientWidth+1,
        secText: sec.innerText.replace(/\s+/g,' ').trim()};
    });
    if(r.err){ console.log(`  @${w}: ${r.err}`); await ctx.close(); continue; }
    console.log(`\n  --- @${w} ---`);
    r.photos.forEach(ph=>console.log(`    ${ph.alt.padEnd(22)} ${ph.boxW}x${ph.boxH} ${ph.square?'SQUARE(circle-capable)':'*** NOT SQUARE -> OVAL ***'} radius=${ph.radius} objPos=${ph.objectPosition} fit=${ph.objectFit} native=${ph.natural} ${ph.boxW<=350?'':'*** UPSCALE RISK ***'}`));
    if(r.rects.length>=2){
      const sameTop=r.rects[0].top===r.rects[1].top, sameBot=r.rects[0].bottom===r.rects[1].bottom;
      const stacked=r.rects[0].bottom<=r.rects[1].top;
      console.log(`    blocks: ${r.rects.map(x=>`${x.cls}[top=${x.top} bot=${x.bottom} h=${x.h}]`).join('  ')}`);
      console.log(`    ${stacked?'STACKED (narrow) — alignment N/A':`top-aligned=${sameTop?'YES':'*** NO ***'}  bottom-aligned=${sameBot?'YES':'*** NO ***'}`}`);
    }
    if(r.names.length>=2) console.log(`    names y: ${r.names.map(n=>n.top).join(' / ')} ${r.names[0].top===r.names[1].top?'(aligned)':'(not aligned)'}`);
    console.log(`    horizontal overflow: ${r.overflow?'*** YES ***':'no'}`);
    // save section screenshot
    const h2b=await p.evaluate(()=>{const h=[...document.querySelectorAll('h2')].find(x=>/Meet Our Leadership/i.test(x.textContent));const s=h.closest('section');const r=s.getBoundingClientRect();return{y:Math.round(r.top+window.scrollY),h:Math.round(r.height)};});
    await p.screenshot({path:`leadership-${name.toLowerCase()}-${w}.png`, clip:{x:0,y:h2b.y,width:w,height:Math.min(h2b.h,2400)}, fullPage:true});
    fs.writeFileSync(`leadership-text-${name.toLowerCase()}.txt`, r.secText);
    await ctx.close();
  }
}
await b.close();
console.log('\nscreenshots: leadership-<side>-<width>.png');
