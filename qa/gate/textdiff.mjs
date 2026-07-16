import { chromium } from 'playwright';
const PAGES = [
  ['home','/','home.html'],
  ['about','/about','about.html'],
  ['dermatopathology','/dermatopathology','dermatopathology.html'],
  ['histology','/histology','histology.html'],
  ['ihc-special-stains','/ihc-special-stains','ihc-special-stains.html'],
  ['consultations-second-opinions','/consultations-second-opinions','consultations-second-opinions.html'],
  ['contact','/contact','contact.html'],
];
const b = await chromium.launch();
const STAGING_CHROME = () => { for (const el of document.querySelectorAll("*")) { const t=(el.textContent||"").trim(); if(/^T-?BOLT MOCKUP$/i.test(t) || /^💬 Comment/.test(t)) { let n=el; for(let i=0;i<4&&n.parentElement&&n.parentElement!==document.body;i++) n=n.parentElement; n.remove(); } } };
const norm = t => t.replace(/ /g,' ').split('\n').map(s=>s.trim()).filter(Boolean);
let totalDiff = 0;
for (const [slug, route, file] of PAGES) {
  const ctx = await b.newContext({viewport:{width:1440,height:1200},reducedMotion:'reduce'});
  const rp = await ctx.newPage();
  await rp.goto(`http://localhost:5179${route}?bare=1`,{waitUntil:'networkidle'});
  await rp.evaluate(STAGING_CHROME); await rp.evaluate(()=>{document.querySelectorAll('[class*="responsive-preview"],[data-preview]').forEach(e=>e.remove())});
  const sp = await ctx.newPage();
  await sp.goto(`http://localhost:8899/${file}`,{waitUntil:'networkidle'});
  const R = norm(await rp.evaluate(()=>document.body.innerText));
  const S = norm(await sp.evaluate(()=>document.body.innerText));
  const rs=new Set(R), ss=new Set(S);
  const missing = S.filter(l=>!rs.has(l));
  const extra   = R.filter(l=>!ss.has(l));
  totalDiff += missing.length + extra.length;
  const verdict = (!missing.length && !extra.length) ? 'VERBATIM MATCH' : `*** ${missing.length} MISSING / ${extra.length} INVENTED ***`;
  console.log(`\n=== ${slug.padEnd(30)} static=${String(S.length).padStart(3)} react=${String(R.length).padStart(3)}  ${verdict}`);
  missing.forEach(l=>console.log('   - MISSING : '+l.slice(0,100)));
  extra.forEach(l=>console.log('   + INVENTED: '+l.slice(0,100)));
  await ctx.close();
}
await b.close();
console.log(`\n########  CONTENT FIDELITY: ${totalDiff === 0 ? 'PASS — zero invented, zero missing copy across all 7 pages' : 'FAIL — '+totalDiff+' textual differences'}  ########`);
process.exit(totalDiff?1:0);
