"use strict";
const G=6,K=128,L=7,D=100000n,E=80n*80n,shellSize=G*K;
let points=[],centers=[],cols=Array.from({length:G},()=>new Set()),out={balls:G,shells:L,angularLabelsPerBall:K,terminalCrowd:0,actualBallPowerChecks:0,projectiveAngularChecks:0,projectiveSeparatorChecks:0,parabolicDetChecks:0,heavyDepartureChecks:0,maximumRadiusExponent:0,minimumRadiusExponent:0,distinctLabels:0};
function make(ny,ex,tag){
 const p=[D*D,ny*D,ny*ny],den=D*D*(1n<<BigInt(ex)),id=points.length;
 points.push({p,den,ny,ex,tag});return id;
}
for(let g=0;g<G;g++){
 const a=BigInt(100+500*g);centers.push({n:[E-a*a,2n*a*D,-D*D],a});
}
for(let j=0;j<L;j++){
 const ex=1<<(j+5);out.maximumRadiusExponent=Math.max(out.maximumRadiusExponent,ex);
 if(j===0)out.minimumRadiusExponent=ex;
 for(let g=0;g<G;g++)for(let o=-K/2;o<K/2;o++){
  let id=make(centers[g].a+BigInt(o),ex,{g,j});cols[g].add(id);
 }
}
for(let i=0;i<shellSize;i++)make(50000n+BigInt(i),8192+i,{terminal:true});
points.push({p:[0n,0n,0n],den:1n,ny:0n,ex:0,tag:{anchor:true}});out.terminalCrowd=shellSize+1;out.distinctLabels=points.length;
function pow2(p){return p.reduce((a,v)=>a+v*v,0n);}
function dot(a,b){return a.reduce((z,v,i)=>z+v*b[i],0n);}
for(let g=0;g<G;g++){
 const n=centers[g].n;
 for(let i=0;i<points.length;i++){
  const p=points[i],inside=pow2(p.p)<2n*dot(n,p.p)*p.den;
  if(inside!==cols[g].has(i))throw Error("true ball power");
  out.actualBallPowerChecks++;
  if(inside){
   if(p.p[1]*D!==p.p[0]*p.ny||p.p[2]*D*D!==p.p[0]*p.ny*p.ny)throw Error("angular chart");
   out.projectiveAngularChecks++;
  }
 }
}
for(let g=0;g<G;g++)for(let h=g+1;h<G;h++){
 const diff=centers[g].n.map((v,i)=>v-centers[h].n[i]);
 for(let i of cols[g]){
  const p=points[i];if(dot(diff,p.p)<=0n)throw Error("sphere difference sign");
  // clearing the projective chart denominator D² for affine normal differences
  const proj=diff[0]*D*D+diff[1]*p.ny*D+diff[2]*p.ny*p.ny;
  if(proj!==dot(diff,p.p)||proj<=0n)throw Error("projective separator");
  out.projectiveSeparatorChecks++;
 }
 for(let i of cols[h]){
  const p=points[i];if(dot(diff,p.p)>=0n)throw Error("sphere difference sign reverse");
  const proj=diff[0]*D*D+diff[1]*p.ny*D+diff[2]*p.ny*p.ny;
  if(proj!==dot(diff,p.p)||proj>=0n)throw Error("projective separator reverse");
  out.projectiveSeparatorChecks++;
 }
}
for(let g=0;g<G;g++){
 const a=centers[g].a,ys=Array.from({length:K},(_,i)=>a+BigInt(i-K/2));
 let diam=(ys[K-1]-ys[0])*D+(ys[K-1]*ys[K-1]-ys[0]*ys[0]);
 for(let i=0;i<K;i++)for(let j=i+1;j<K;j++)for(let l=j+1;l<K;l++){
  const [u,v,w]=[ys[i],ys[j],ys[l]],det=D*(v-u)*(w-u)*(w-v);
  if(det<=0n||det*D*D<=8n*diam)throw Error("angular three-near-line");
  out.parabolicDetChecks++;
 }
}
let tail=points.length;for(let j=0;j<L;j++){
 if(tail-shellSize<=shellSize)throw Error("tail not heavy");
 tail-=shellSize;out.heavyDepartureChecks+=shellSize;
}
if(tail!==shellSize+1)throw Error("terminal crowd");
console.log(JSON.stringify(out,null,2));
