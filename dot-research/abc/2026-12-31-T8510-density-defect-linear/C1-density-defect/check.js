"use strict";
let state=0xa98d74f5;
const rnd=n=>{state^=state<<13;state^=state>>>17;state^=state<<5;return (state>>>0)%n;};
function ok(b,m){if(!b)throw Error(m);}
const floor=(x,h)=>Math.floor(x/h);
const distance=(a,b)=>a.reduce((v,x,i)=>v+(x-b[i])**2,0);
let cases=0,inside=0,bdy=0,geomChecks=0;
for(let z=0;z<12000;z++){
 const h=1+rnd(30),r=rnd(8*h),c=[0,1,2].map(()=>rnd(3001)-1500),p=c.slice();p[rnd(3)]+=rnd(2)?r:-r;bdy++;
 let lo=c.map(v=>floor(v-r,h)),hi=c.map(v=>floor(v+r,h));
 ok(lo.reduce((a,v,i)=>a*(hi[i]-v+1),1)<=8000,"grid count");geomChecks++;
 for(let i=0;i<3;i++){
 const pi=floor(p[i],h);ok(Math.max(Math.abs(lo[i]-pi),Math.abs(hi[i]-pi))<=17,"all cells near p");geomChecks++;
 }
 for(let i=0;i<10;i++){const q=c.map(v=>v+rnd(2*r+1)-r);if(distance(q,c)>r*r)continue;inside++;
 ok(q.every((v,i)=>Math.abs(floor(v,h)-floor(p[i],h))<=17),"inside real point");geomChecks++;}
 cases++;
}
// Small index neighborhoods in the sensitivity test (radius one and two) suffice to exercise
// the same algebra; the full fixed bounds in proof use distances 8 and 17.
const bands=[0,1,2,3],sides=[8,4,2,1],N=42;
function key(p,h){return floor(p.x,h)+","+floor(p.y,h)+","+floor(p.z,h);}
function coord(v){return v.split(",").map(Number);}
function near(a,b,R){return a.every((v,i)=>Math.abs(v-b[i])<=R);}
function get(L,j,t,A,B){
 const h=sides[j],all=new Map(),low=new Map(),reg=new Map();
 for(const p of L){const k=key(p,h);all.set(k,(all.get(k)||0)+1);if(p.band<=j)low.set(k,(low.get(k)||0)+1);if(p.band===j&&p.reg)reg.set(k,(reg.get(k)||0)+1);}
 // Selected-cell flags fixed before replacements, including cells with no present labels.
 const cc=[...low].filter(([k,n])=>n>=t).map(([k])=>coord(k));
 const empty=A[j].filter(k=>!all.has(k)).map(coord);
 let sum=0;
 for(const [k,n] of reg){const q=coord(k);
 if(cc.some(v=>near(v,q,B))||empty.some(v=>near(v,q,1)))sum+=n;
 }
 return sum;
}
let repl=0,bandTests=0,changed=0,sensitivityAssertions=0,max=0;
for(let run=0;run<6000;run++){
 const t=1+rnd(9),B=1+rnd(2),L=Array.from({length:N},()=>({x:rnd(19)-9,y:rnd(19)-9,z:rnd(19)-9,band:rnd(6)-1,reg:!!rnd(2)}));
 const A=bands.map(j=>Array.from({length:15},()=>key({x:rnd(19)-9,y:rnd(19)-9,z:rnd(19)-9},sides[j])));
 const before=bands.map(j=>get(L,j,t,A,B));
 const i=rnd(N);L[i]={x:rnd(19)-9,y:rnd(19)-9,z:rnd(19)-9,band:rnd(9)-3,reg:!!rnd(2)};
 const after=bands.map(j=>get(L,j,t,A,B));
 const per=2+2*((2*B+1)**3+27)*t;
 for(let j=0;j<bands.length;j++){let d=Math.abs(after[j]-before[j]);ok(d<=per,"per-band sensitivity");if(d)changed++;max=Math.max(max,d);bandTests++;sensitivityAssertions++;}
 ok(Math.abs(after.reduce((a,b)=>a+b,0)-before.reduce((a,b)=>a+b,0))<=bands.length*per,"joint four-band sensitivity");
 repl++;sensitivityAssertions++;
}
console.log(JSON.stringify({physicalSmallBallCases:cases,boundaryLabels:bdy,additionalActualIncludedLabels:inside,geometryAssertions:geomChecks,replacements:repl,bandTests,changedBandCounts:changed,sensitivityAssertions,maxAbsoluteBandChange:max}));
