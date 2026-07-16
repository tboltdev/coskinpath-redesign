import { PNG } from 'pngjs';
import fs from 'node:fs';
const SL=['home','about','dermatopathology','histology','ihc-special-stains','consultations-second-opinions','contact'];
console.log('page                            | width | dims match | identical px      | parity');
let worst=100;
for(const s of SL){
  for(const w of [1440,390]){
    const a=`shots-static/${s}-${w}.png`, b=`shots-react/${s}-${w}.png`;
    if(!fs.existsSync(a)||!fs.existsSync(b)){console.log(`${s} @${w}: MISSING`);continue;}
    const A=PNG.sync.read(fs.readFileSync(a)), B=PNG.sync.read(fs.readFileSync(b));
    if(A.width!==B.width||A.height!==B.height){
      console.log(`${s.padEnd(31)} | ${String(w).padEnd(5)} | NO ${A.width}x${A.height} vs ${B.width}x${B.height}`); worst=0; continue;
    }
    let same=0; const tot=A.width*A.height;
    for(let i=0;i<tot;i++){
      const o=i<<2;
      const dr=Math.abs(A.data[o]-B.data[o]), dg=Math.abs(A.data[o+1]-B.data[o+1]), db=Math.abs(A.data[o+2]-B.data[o+2]);
      if(dr<=8&&dg<=8&&db<=8) same++;
    }
    const pct=same/tot*100; worst=Math.min(worst,pct);
    console.log(`${s.padEnd(31)} | ${String(w).padEnd(5)} | YES        | ${String(same).padStart(9)}/${String(tot).padStart(9)} | ${pct.toFixed(2)}%`);
  }
}
console.log(`\nWORST-CASE PIXEL PARITY across 14 renders: ${worst.toFixed(2)}%`);
