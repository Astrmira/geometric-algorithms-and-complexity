"use strict";
// Exact generic nested ordinal stocks and geometric extraction checks; no finite cutoff claimed.
const gcd=(a,b)=>{if(a<0n)a=-a;while(b)[a,b]=[b,a%b];return a};
function R(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero den");if(d<0n){n=-n;d=-d}const g=gcd(n,d);return[n/g,d/g]}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sg=a=>a[0]>0n?1:a[0]<0n?-1:0,cmp=(a,b)=>sg(sub(a,b)),Z=R(0),O=R(1),str=a=>a.map(String).join("/");
const sq=a=>mul(a,a),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),diff=(a,b)=>a.map((v,i)=>sub(v,b[i])),d2=(a,b)=>dot(diff(a,b),diff(a,b)),lor=(a,b)=>sub(mul(a[0],b[0]),dot(a.slice(1),b.slice(1)));
function H(u){let n=dot(u,u),den=sub(O,n);if(sg(den)<=0)throw Error("chart");return[div(add(O,n),den),...u.map(v=>div(mul(R(2),v),den))]}
function grid(v,d){let x=[[]];for(let j=0;j<d;j++)x=x.flatMap(a=>v.map(t=>[...a,t]));return x}
const out={stocks:[],extraction:[]};
for(const kind of ["E","H"])for(const d of [2,3]){
 const chart=x=>kind==="E"?x:H(x),metric=kind==="E"?d2:lor,rad2=R(1,4),origin=Array(d).fill(Z),q=origin.slice();q[0]=R(1,2);const p0=chart(origin),q0=chart(q),S=[p0,q0],used=new Set([str(metric(p0,q0))]),cut=[];
 let seed=91817+d;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)%101-50}
 for(const k of [2,3,4,5]){const den=1<<k,vals=Array.from({length:den+1},(_,i)=>R(i-den/2,den)),grid0=grid(vals,d).filter(x=>cmp(dot(x,x),R(9,50))<0);
 // Sample distinct target neighborhoods at each fine scale, not a completeness certificate.
 let accepted=0,tries=0;for(let index=0;index<grid0.length&&accepted<10;index+=Math.max(1,Math.floor(grid0.length/12))){const base=grid0[index];let success=false;
 for(let j=0;j<200;j++){tries++;const x=base.map(a=>add(a,R(rnd(),2n**BigInt(k+16))));if(cmp(dot(x,x),rad2)>=0)continue;const v=chart(x),newd=S.map(p=>metric(v,p)),keys=newd.map(str);if(newd.some(t=>cmp(t,kind==="E"?Z:O)<=0)||keys.some(t=>used.has(t))||new Set(keys).size!==keys.length)continue;
 if(cmp(d2(x,base),R(1,1n<<BigInt(2*k)))>=0)throw Error("perturb too large");
 S.push(v);keys.forEach(x=>used.add(x));success=true;accepted++;break}
 if(!success)throw Error("no generic point")}
 cut.push({level:k,accepted,tries,total:S.length})
 }
 for(let i=2;i<S.length;i++)if(cmp(metric(p0,S[i]),metric(p0,q0))>=0)throw Error("radius containment");
 if(used.size!==S.length*(S.length-1)/2)throw Error("global distance ties");
 out.stocks.push({kind,d,sites:S.length,pairDistances:used.size,centerRankChecks:S.length-2,cut,points:S.map(p=>p.map(str))});
 const X=[],Y=[];for(let k=1;k<=20;k++){const x=origin.slice(),y=origin.slice();x[0]=R(1n,1n<<BigInt(3*k+2));y[0]=mul(R(5,4),x[0]);X.push(chart(x));Y.push(chart(y))}
 let checks=0;for(let i=1;i<X.length;i++)for(let j=0;j<i;j++){if(cmp(metric(X[i],X[j]),metric(X[i],Y[i]))<=0)throw Error("packing witness ordering");checks++}
 out.extraction.push({kind,d,badPairs:X.length,strictSourceComparisons:checks})
}
if(typeof process!=="undefined")console.log(JSON.stringify(out,null,2));
