
"use strict";
const ok=(x,m="assertion")=>{if(!x)throw Error(m)};
const dot=(x,y)=>x.reduce((s,z,i)=>s+z*y[i],0n);
const add=(x,y)=>x.map((z,i)=>z+y[i]),sub=(x,y)=>x.map((z,i)=>z-y[i]);
const mul=(x,a)=>x.map(z=>z*a),d2=(x,y)=>dot(sub(x,y),sub(x,y));
const V=[[1n,1n,1n],[1n,-1n,-1n],[-1n,1n,-1n],[-1n,-1n,1n]];
const pc=x=>{let n=0;while(x){x&=x-1;n++}return n};
const inside=(p,delta,c,r2)=>{const d=d2(p,c),h=r2-d-delta*delta;return h>0n&&h*h>4n*delta*delta*d};
const outside=(p,delta,c,r2)=>{const d=d2(p,c),h=d-r2-delta*delta;return h>0n&&h*h>4n*r2*delta*delta};
const H=1000n**4n,depths=[2,3,4,4],N=[];
let parents=[],leaves=[],childrenTests=0,parentTests=0,siblingTests=0,stockSigns=0,leafSigns=0,weightedChecks=0,netWitnessChecks=0;
function make(t,p,R,j,path){
 if(j===depths[t]){leaves.push({t,p,R,path});return}
 const S=R/10n,chR=R/1000n;
 ok(S*10n===R&&chR*1000n===R);
 const CH=V.map(v=>add(p,mul(v,S)));
 for(let a=0;a<4;a++){ok(inside(CH[a],chR,p,R*R));parentTests++;for(let b=a+1;b<4;b++){ok(d2(CH[a],CH[b])>4n*chR*chR);siblingTests++}}
 const W=[];
 for(let mask=1;mask<16;mask++){
  let v=[0n,0n,0n],s=pc(mask);
  V.forEach((u,i)=>{if(mask&(1<<i))v=add(v,u)});
  const q=add(p,mul(v,S)),r2=(s===4?4n:dot(v,v)+BigInt(2*s-1))*S*S;
  // query ball wholly inside parent open region, inequality on closed containers
  ok(inside(q,0n,p,R*R));
  const gap=R*R-d2(p,q)-r2;ok(gap>0n&&gap*gap>4n*d2(p,q)*r2);
  parentTests++;
  CH.forEach((u,i)=>{
   const hit=!!(mask&(1<<i));
   ok(hit?inside(u,chR,q,r2):outside(u,chR,q,r2),"child container");
   childrenTests++;ok((d2(u,q)<r2)===hit,"base sign");stockSigns++;
  });
  W.push({mask,s,q,r2})
 }
 parents.push({t,j,path,W});
 CH.forEach((u,i)=>make(t,u,chR,j+1,path+i));
}
depths.forEach((d,t)=>make(t,[BigInt(t)*20n*H,0n,0n],H,0,""));
const maxDepth=Math.max(...depths);
const unit=4n*4n**BigInt(maxDepth);
for(const parent of parents){
 const {t,j,path,W}=parent;
 const weight=4n**BigInt(maxDepth-depths[t]);
 const childMass=4n**BigInt(maxDepth-j-1);
 for(const w of W){
   let count=0n;
   for(const z of leaves){
    const expect=z.t===t&&z.path.slice(0,j)===path&&!!(w.mask&(1<<Number(z.path[j])));
    const hit=d2(z.p,w.q)<w.r2;
    ok(hit===expect,"leaf sign isolation");leafSigns++;
    if(hit)count+=weight;
   }
   ok(count===BigInt(w.s)*childMass);weightedChecks++;
 }
 // Every occupancy pattern below 4-r+1 child labels leaves one r-mask unhit
 for(let r=1;r<=4;r++)for(let mask=0;mask<16;mask++){
  const misses=W.some(w=>w.s===r&&!(w.mask&mask));
  ok(misses===(pc(mask)<5-r),"projected child threshold");
  netWitnessChecks++;
 }
}
// Clock check protected exponents 5/12<7/12 and 1/3<5/12<7/12<2/3
const K=16n,logK=4n,clocks=[];
for(let j=4n;j<=10n;j++)for(let t=0n;t<K;t++){
 const L=K+t,D=L*(1n<<j),A=D-L;
 const lo12=17n*D-12n*L+12n*logK,hi12=19n*D-12n*L+12n*logK;
 clocks.push({L,D,A,lo12,hi12,j,t})
}
clocks.sort((a,b)=>a.D<b.D?-1:a.D>b.D?1:0);
let overlapChecks=0,massExponentChecks=0,selectedCycles=0,minGain=null,maxGapRatioNum=0n,maxGapRatioDen=1n;
for(let i=0;i<clocks.length;i++){
 const c=clocks[i];if(i){let last=clocks[i-1];ok(last.hi12>=c.lo12,"adjacent stage coverage");ok(c.hi12>last.hi12);overlapChecks++;
 if(c.D*maxGapRatioDen>maxGapRatioNum*last.D){maxGapRatioNum=c.D;maxGapRatioDen=last.D}
 }
 const minX=(c.lo12+11n)/12n,maxX=c.hi12/12n;
 for(let x=minX;x<=maxX;x++){
  const logR=2n*c.D-c.L+logK-x; // log2(r)=2D-L+logK-x
  ok(logR>=0n&&3n*logR>=c.D&&3n*logR<=2n*c.D,"threshold window");
  ok(12n*logR>=5n*c.D&&12n*logR<=7n*c.D);
  // gain ln(N/r) / ln(1/eps) at least 1/5
  ok(5n*(c.D-logR)>=x);
  const scaled=1000000n*(c.D-logR)/x;minGain=minGain===null||scaled<minGain?scaled:minGain;
  massExponentChecks++;
 }
}
const firstX=(clocks[0].lo12+11n)/12n,lastX=clocks[clocks.length-1].hi12/12n;
let idx=0;for(let x=firstX;x<=lastX;x++){
 while(idx<clocks.length&&clocks[idx].hi12<12n*x)idx++;
 const c=clocks[idx];ok(c&&c.lo12<=12n*x&&12n*x<=c.hi12,"all integer mass levels");selectedCycles++;
}
const out={parents:parents.length,leaves:leaves.length,forestWeightUnits:unit.toString(),childContainerChecks:childrenTests,parentContainmentChecks:parentTests,siblingChecks:siblingTests,baseStrictSigns:stockSigns,wholeForestLeafSigns:leafSigns,exactMassChecks:weightedChecks,projectedChildNetMasks:netWitnessChecks,clockIntervals:clocks.length,adjacentOverlapChecks:overlapChecks,integerThresholdExponentChecks:massExponentChecks,allConsecutiveMassLevels:selectedCycles,firstMassLog2:firstX.toString(),lastMassLog2:lastX.toString(),maxAdjacentClockRatio:[maxGapRatioNum.toString(),maxGapRatioDen.toString()],minLogGainRatioFloor6:minGain.toString()};
if(typeof console!=="undefined")console.log(JSON.stringify(out,null,2));
return out;
