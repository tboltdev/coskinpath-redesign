import { PNG } from 'pngjs';
import fs from 'node:fs';
const A=PNG.sync.read(fs.readFileSync('shots-static/ihc-special-stains-1440.png'));
const B=PNG.sync.read(fs.readFileSync('shots-react/ihc-special-stains-1440.png'));
const rows=new Map();
for(let y=0;y<A.height;y++){
  let n=0;
  for(let x=0;x<A.width;x++){
    const o=((A.width*y)+x)<<2;
    if(Math.abs(A.data[o]-B.data[o])>8||Math.abs(A.data[o+1]-B.data[o+1])>8||Math.abs(A.data[o+2]-B.data[o+2])>8) n++;
  }
  if(n>0) rows.set(y,n);
}
// group contiguous bands
const ys=[...rows.keys()].sort((a,b)=>a-b);
const bands=[]; let cur=null;
for(const y of ys){
  if(cur && y-cur.end<=3){cur.end=y; cur.px+=rows.get(y);}
  else {cur={start:y,end:y,px:rows.get(y)}; bands.push(cur);}
}
console.log('differing bands (y-range : differing px):');
bands.sort((a,b)=>b.px-a.px).slice(0,8).forEach(b=>console.log(`  y ${b.start}-${b.end}  (${b.end-b.start+1}px tall)  ${b.px} px differ`));
