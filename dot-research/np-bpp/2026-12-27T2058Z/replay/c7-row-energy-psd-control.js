// Numerical finite row-energy threshold + PSD shared sign example on actual N9 kernel.
function run(){const rows=[[0,3,4],[0,4,5],[0,5,3],[1,6,7],[1,7,8],[1,8,6],[2,3,6],[2,4,7],[2,5,8]],rt=Math.sqrt(2),a=[rt,rt,rt,-1/rt,-1/rt,-1/rt,-1/rt,-1/rt,-1/rt],h=[2,-2,0,-1,-1,-1,1,1,1],out=[];
function bits(v,t){return v.map(x=>+(x>rt*Math.cos(t)||x<rt*Math.cos(t+2*Math.PI/3)))}
function bad(w){return rows.filter(r=>r.reduce((s,i)=>s+w[i],0)!==1).length}
function scale(v){let f=3/Math.sqrt(v.reduce((s,x)=>s+x*x,0));return v.map(x=>x*f)}
for(const eps of [.001,.01,.1,.3]){const v=scale(a.map((x,i)=>x+eps*h[i])),energy=rows.map(r=>Math.abs(r.reduce((s,i)=>s+v[i]**2,0)-3)),meanE=energy.reduce((a,b)=>a+b,0)/9;
let best=9,total=0;for(let i=0;i<2000;i++){let t=Math.PI/12+(i+.5)*Math.PI/(6*2000),d=bad(bits(v,t));best=Math.min(best,d);total+=d}
out.push({eps,scalarMeanEnergy:meanE,scalarBest:best,scalarMeanBad:total/2000,scalarBound:6*9*meanE});
const vec=a.map((x,i)=>[x,eps*h[i]]),fac=3/Math.sqrt(vec.reduce((s,[x,y])=>s+x*x+y*y,0));vec.forEach(v=>{v[0]*=fac;v[1]*=fac});
let e=0,l2=0;for(const r of rows){let xx=0,yy=0,xy=0;for(const i of r){xx+=vec[i][0]**2;yy+=vec[i][1]**2;xy+=vec[i][0]*vec[i][1]}let tr=xx+yy,lam=(tr-Math.sqrt((xx-yy)**2+4*xy*xy))/2;e+=Math.abs(tr-3);l2+=lam}let min=9,mean=0;for(let g=0;g<128;g++){let phi=(g+.5)*Math.PI*2/128,v=vec.map(([x,y])=>Math.sign(x*Math.cos(phi)+y*Math.sin(phi))*Math.hypot(x,y));for(let k=0;k<32;k++){let t=Math.PI/12+(k+.5)*Math.PI/(6*32),d=bad(bits(v,t));min=Math.min(min,d);mean+=d}}const bound=12*9*(2*Math.sqrt(3*l2/9)+e/9+l2/9);
out.push({eps,psdMeanEnergy:e/9,psdAvgLambda2:l2/9,psdBest:min,psdMeanBad:mean/(128*32),psdBound:bound})}
return {out,scope:"finite actual N9 numerical sweep; not proof of bound or PSD acquisition"}}
run()
