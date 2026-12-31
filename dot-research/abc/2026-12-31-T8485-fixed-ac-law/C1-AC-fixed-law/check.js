"use strict";
let state=0xc491b923;
const rnd=n=>(state=(Math.imul(state,1664525)+1013904223)>>>0)%n;
function ok(b,msg){if(!b)throw Error(msg);}
const sq=(x)=>x.reduce((a,y)=>a+y*y,0n);
const dist=(a,b)=>sq(a.map((v,i)=>v-b[i]));
const fdiv=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b);
let geom=0,boundary=0,geomChecks=0,small=0;
for(let t=0;t<20000;t++){
 const c=[0,1,2].map(i=>BigInt(rnd(201)-100)),h=BigInt(1+rnd(9)),r=8n*h+BigInt(rnd(150));
 let p;
 if(t%5===0){let a=rnd(3);p=c.slice();p[a]+=rnd(2)?r:-r;boundary++;}
 else {do{p=c.map(x=>x+BigInt(rnd(Number(2n*r+1n)))-r);}while(dist(p,c)>r*r);}
 // Rational point q at denominator D, as close to p as possible
 // on segment [c,p] while staying within r−4h. Step <=h/4.
 let D=1n;
 while((h*D)*(h*D)<16n*dist(p,c))D*=2n;
 let lo=0n,hi=D;
 const qnum=j=>c.map((v,i)=>v*D+j*(p[i]-v));
 const cd=c.map(v=>v*D),pd=p.map(v=>v*D);
 while(lo<hi){const m=(lo+hi+1n)/2n;if(dist(qnum(m),cd)<=(r-4n*h)**2n*D*D)lo=m;else hi=m-1n;}
 const q=qnum(lo),z=q.map(v=>fdiv(v,h*D)),pz=p.map(v=>fdiv(v,h));
 ok(dist(q,pd)<=(5n*h*D)**2n,"inward point shift");geomChecks++;
 for(let i=0;i<3;i++){ok((z[i]-pz[i])**2n<=64n,"neighbor");geomChecks++;}
 for(let mask=0;mask<8;mask++){const x=z.map((v,i)=>(v+BigInt((mask>>i)&1))*h);
 ok(dist(x,c)<r*r,"cube corner inside ball");ok(dist(x,p)<=(7n*h)**2n,"cube corner near label");geomChecks+=2;}
 geom++;
 // Closed projection interval of smaller radius r'<8h, arbitrary integer origin.
 const rr=BigInt(rnd(Number(8n*h)));
 for(let i=0;i<3;i++){const cells=fdiv(c[i]+rr,h)-fdiv(c[i]-rr,h)+1n;ok(cells<=20n,"small ball interval");geomChecks++;}
 small++;
}
// The local sensitivity lemma needs only F(n,v) and an all-label occupancy/flag.
let elementary=0,threshold=0,full=0,maxRatio=0;
function F(n,v,t){return n>=t||v?n:0;}
for(let t=1;t<=100;t++)for(let n=0;n<=2*t+5;n++)for(let v=0;v<2;v++){
 ok(Math.abs(F(n+1,v,t)-F(n,v,t))<=t,"count sensitivity");
 ok(Math.abs(F(n,1-v,t)-F(n,v,t))<=t-1,"flag sensitivity");
 if(n===t-1)threshold++;
 elementary+=2;
}
const L=9,M=3,number=L*L;
const neigh=Array.from({length:number},(_,i)=>Array.from({length:number},(_,j)=>j).filter(j=>Math.max(Math.abs(i%L-j%L),Math.abs((i/L|0)-(j/L|0)))<=1));
for(let z=0;z<8000;z++){
 const t=1+rnd(16),tot=Array.from({length:number},()=>rnd(4*t+2)),g=tot.map(x=>rnd(x+1)),high=g.map(()=>rnd(2));
 const val=()=>g.reduce((a,n,i)=>a+F(n,neigh[i].some(j=>high[j]&&tot[j]===0),t),0);
 const before=val(),i=rnd(number),j=rnd(number);
 if(tot[i]===0)continue;
 let takeGood=g[i]>0&&(g[i]===tot[i]||rnd(2));
 if(takeGood)g[i]--;tot[i]--;
 const putGood=!!rnd(2);if(putGood)g[j]++;tot[j]++;
 const d=Math.abs(val()-before),bound=2*t+2*9*(t-1);
 ok(d<=bound,"whole count sensitivity");maxRatio=Math.max(maxRatio,d/bound);full++;
}
console.log(JSON.stringify({geometry:geom,boundaryLabels:boundary,smallBallProjectionCases:small,geometryAssertions:geomChecks,elementarySensitivityAssertions:elementary,thresholdCrossings:threshold,wholeOccupancyReplacements:full,maxRatio}));
