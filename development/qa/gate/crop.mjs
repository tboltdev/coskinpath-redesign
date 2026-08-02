import { PNG } from 'pngjs';
import fs from 'node:fs';
for(const side of ['static','react']){
  const P=PNG.sync.read(fs.readFileSync(`shots-${side}/ihc-special-stains-1440.png`));
  const y0=1430, h=100, x0=0, w=1000;
  const out=new PNG({width:w,height:h});
  for(let y=0;y<h;y++) for(let x=0;x<w;x++){
    const s=((P.width*(y0+y))+(x0+x))<<2, d=((w*y)+x)<<2;
    out.data[d]=P.data[s]; out.data[d+1]=P.data[s+1]; out.data[d+2]=P.data[s+2]; out.data[d+3]=255;
  }
  fs.writeFileSync(`ihc-crop-${side}.png`, PNG.sync.write(out));
}
console.log('wrote ihc-crop-static.png / ihc-crop-react.png');
