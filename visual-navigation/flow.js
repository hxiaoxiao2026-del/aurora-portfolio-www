// Each surface uses a cyclic palette. The two waves bend its colour bands
// independently, so the folds change shape as well as position.
const palettes = [
 ["#233243","#849eb6","#dbe6e8","#f4e2cf","#c36156","#673943","#233243"],
 ["#b9dcf5","#e2f3ff","#fbfeff","#ddd8fb","#c5c0ef","#eeeaff","#b9dcf5"],
 ["#202d37","#3c515a","#26252d","#923e38","#f2714f","#ffab79","#af493c","#202d37"]
];
export function makeSurface(canvas, kind, palette = palettes[kind]){
 const ctx = canvas.getContext("2d",{alpha:false});
 if(!ctx) return null;
 const width = canvas.width, height = canvas.height;
 const pixels = ctx.createImageData(width,height);
 const stops = palette.map(hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)));
 const ramp = new Uint8ClampedArray(256*3);
 for(let i=0;i<256;i++){
  const position = i/256*(stops.length-1);
  const lower = Math.floor(position);
  const t = position-lower;
  const mix = t*t*(3-2*t);
  for(let c=0;c<3;c++) ramp[i*3+c] = stops[lower][c]*(1-mix)+stops[lower+1][c]*mix;
 }
 const columns = new Float32Array(width);
 function draw(seconds){
  const phase = 2*Math.PI*(seconds%32)/32+kind*1.6;
  for(let x=0;x<width;x++){
   const u=x/(width-1);
   columns[x]=u*.89 + (.08+kind*.04)*Math.sin(6*u+phase);
  }
  for(let y=0;y<height;y++){
   const v=y/(height-1);
   const row=-v*.62+.13*Math.sin(5*v-phase)+.10*Math.sin(phase);
   const bend=kind===0 ? 0.045 : 0.13;
   for(let x=0;x<width;x++){
    const value=columns[x]+row;
    const fold=value+bend*Math.sin(value*7+v*4+phase);
    const sample=3*Math.min(255,Math.floor((fold-Math.floor(fold))*256));
    const offset=(y*width+x)*4;
    pixels.data[offset]=ramp[sample];
    pixels.data[offset+1]=ramp[sample+1];
    pixels.data[offset+2]=ramp[sample+2];
    pixels.data[offset+3]=255;
   }
  }
  ctx.putImageData(pixels,0,0);
 }
 return draw;
}
