import { chromium } from 'playwright';
const b=await chromium.launch();
for (const [name,url] of [['STATIC','http://localhost:8899/home.html'],['REACT','http://localhost:5173/?bare=1']]){
  const ctx=await b.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'});
  const p=await ctx.newPage(); await p.goto(url,{waitUntil:'networkidle'});
  const r=await p.evaluate(()=>{
    const c=document.querySelector('.container');
    const cs=getComputedStyle(c); const bb=c.getBoundingClientRect();
    const h1=document.querySelector('h1'); const h1cs=getComputedStyle(h1);
    const h2=document.querySelectorAll('h2')[0];
    const body=getComputedStyle(document.body);
    return {
      containerWidth:+bb.width.toFixed(1), containerLeft:+bb.left.toFixed(1),
      maxWidth:cs.maxWidth, padding:cs.paddingLeft+'/'+cs.paddingRight,
      bodyFont:body.fontFamily.split(',')[0], bodySize:body.fontSize,
      h1Font:h1cs.fontFamily.split(',')[0], h1Size:h1cs.fontSize,
      h2Size:h2?getComputedStyle(h2).fontSize:'-',
      docHeight:document.documentElement.scrollHeight,
    };
  });
  console.log(name, JSON.stringify(r,null,1));
  await ctx.close();
}
await b.close();
