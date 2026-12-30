'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)};
const gcd=(a,b)=>{while(b){let t=a%b;a=b;b=t}return a};
const R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a<0n?-a:a,b);return[a/g,b/g]};
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]);
const cmp=(a,b)=>{let d=a[0]*b[1]-b[0]*a[1];return d<0n?-1:d>0n?1:0},Z=R(0),O=R(1),fmt=a=>a[0]+'/'+a[1];
function atan(inv,N){let x=R(1,inv),xx=mul(x,x),p=x,s=Z;for(let i=0;i<N;i++){let t=div(p,R(2*i+1));s=add(s,i%2?neg(t):t);p=mul(p,xx)}
 let t=div(p,R(2*N+1)),v=add(s,N%2?neg(t):t);return cmp(s,v)<0?[s,v]:[v,s]}
let [a,b]=atan(5,32),[c,d]=atan(239,12),pl=sub(mul(R(16),a),mul(R(4),d)),ph=sub(mul(R(16),b),mul(R(4),c));
const piLo=R(314159265358979323846n,10n**20n),piHi=R(314159265358979323847n,10n**20n);
assert(cmp(pl,piLo)>0&&cmp(ph,piHi)<0,'Machin pi range');
function trig(x,sin=false){
 let xx=mul(x,x),p=sin?x:O,S=p;
 for(let j=1;j<=18;j++){p=div(mul(p,xx),R((2*j+(sin?1:0))*(2*j+(sin?0:-1))));S=add(S,j%2?neg(p):p)}
 let J=19,tail=div(mul(p,xx),R((2*J+(sin?1:0))*(2*J+(sin?0:-1))));return [sub(S,tail),S];
}
const B=10n**14n;
function floorFixed(x){let q=x[0]*B/x[1];if(x[0]<0n&&x[0]*B%x[1]!==0n)q--;return q}
function coarseBounds(lo,hi){return [floorFixed(lo),floorFixed(hi)+1n]}
function trigGrid(L){
 let low=mul(R(2,L),piLo),high=mul(R(2,L),piHi);
 let C=coarseBounds(trig(high)[0],trig(low)[1]),S=coarseBounds(trig(low,true)[0],trig(high,true)[1]);
 assert(C[1]-C[0]<=2n&&S[1]-S[0]<=2n,'complex rotation initial enclosure');
 let x=B,y=0n,cos=new BigInt64Array(L);
 for(let i=0;i<L;i++){cos[i]=x;[x,y]=[(x*C[0]-y*S[0])/B,(x*S[0]+y*C[0])/B]}
 // true recurrence error in Euclidean norm ≤8L/B, as documented.
 assert(8n*BigInt(L)*8n < B,'certified recurrence error scope');
 return {cos,err:8n*BigInt(L)}
}
let seed=1234567;function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32}
function bank(n,M){
 const L=64*n,{cos,err}=trigGrid(L);
 const ks=Array.from({length:M},()=>1+Math.floor(rng()*n)),counts=new Map();for(let k of ks)counts.set(k,(counts.get(k)||0)+1);
 const freq=Array.from(counts,([k,v])=>[k,BigInt(v)]);
 let lo=0n,hi=0n;
 for(let [k,w] of freq){let [a,b]=trig(R(2*k,n)),[x,y]=coarseBounds(a,b);lo+=w*x;hi+=w*y}
 const scale=B*BigInt(M),alphaLo=R(lo,scale),alphaHi=R(hi,scale);
 assert(cmp(alphaHi,R(1,2))<0&&cmp(alphaLo,R(2,5))>0,'positive mixture coefficient');
 function at(j){let s=0n;for(let [k,w] of freq)s+=w*cos[(k*j)%L];return s}
 let mx=-scale,mxLoc=-1;
 // θ>=π/n nearest grid has j>=32. Grid spacing 2π/L, error to nearest ≤ nπ/L <1/16.
 for(let j=32;j<=L/2;j++){let v=at(j);if(v>mx){mx=v;mxLoc=j}}
 let farUpper=add(R(mx+BigInt(M)*err,scale),R(1,16));
 assert(cmp(farUpper,alphaLo)<0,'all continuous far angles below empirical threshold');
 // Actual finite stock: six clusters of 12 directions, include near-cut offsets.
 let labels=new Set();for(let i=0;i<12;i++){let base=Math.floor(i*L/12);for(let j of [0,1,5,10,19,20,21,22,27,31,45,60])labels.add((base+j)%L)}
 let stock=Array.from(labels),yes=0,no=0;
 const cutLo=div(R(64),piHi),cutHi=div(R(64),piLo);
 for(let i=0;i<stock.length;i++)for(let j=0;j<stock.length;j++){
  let d=Math.abs(stock[i]-stock[j]);d=Math.min(d,L-d);let expected=cmp(R(d),cutLo)<0;
  if(!expected)assert(cmp(R(d),cutHi)>0,'no grid angular ambiguity');
  let v=at(d),a=R(v-BigInt(M)*err,scale),b=R(v+BigInt(M)*err,scale);
  if(expected){assert(cmp(a,alphaHi)>0,'actual Fourier embedding positive');yes++}
  else{assert(cmp(b,alphaLo)<0,'actual Fourier embedding negative');no++}
 }
 let cLo=div(sub(R(1,2),alphaHi),sub(O,alphaHi)),cHi=div(sub(R(1,2),alphaLo),sub(O,alphaLo));
 assert(cmp(cLo,Z)>0&&cmp(cHi,O)<0,'actual real constant weight');
 return {n,M,uniqueFrequencies:freq.length,L,alpha:'2/'+n,alphaLo:fmt(alphaLo),alphaHi:fmt(alphaHi),farUpper:fmt(farUpper),mxLoc,mixture:[fmt(cLo),fmt(cHi)],stock:stock.length,yes,no,frequencies:ks};
}
let banks=[bank(256,384),bank(512,384),bank(2048,384)];
let out={banks:banks.length,sites:banks.reduce((s,x)=>s+x.stock,0),continuousGridChecks:banks.reduce((s,x)=>s+x.L/2-31,0),actualComparisons:banks.reduce((s,x)=>s+x.yes+x.no,0),true:banks.reduce((s,x)=>s+x.yes,0),false:banks.reduce((s,x)=>s+x.no,0),samples:banks};
console.log(JSON.stringify(out,null,2));