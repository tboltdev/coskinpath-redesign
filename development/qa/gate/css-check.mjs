import { chromium } from 'playwright';
const b = await chromium.launch();
const p = await (await b.newContext({viewport:{width:1440,height:900}})).newPage();
await p.goto('http://localhost:5173/?bare=1',{waitUntil:'networkidle'});
const r = await p.evaluate(() => {
  const cs = getComputedStyle(document.documentElement);
  return {
    tokenWine: cs.getPropertyValue('--color-wine').trim() || '(NOT DEFINED)',
    tokenLogoH: cs.getPropertyValue('--logo-h').trim() || '(NOT DEFINED)',
    styleSheets: [...document.styleSheets].map(s => (s.href||'inline')).slice(0,10),
    totalRules: [...document.styleSheets].reduce((n,s)=>{try{return n+s.cssRules.length}catch{return n}},0),
  };
});
console.log(JSON.stringify(r,null,2));
await b.close();
