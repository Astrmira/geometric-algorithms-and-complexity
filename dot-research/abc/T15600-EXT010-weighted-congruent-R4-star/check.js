"use strict";
const stats={assertions:0,geometricBanks:0,actualWitnesses:0,supportIdentities:0,strictRadiusTwoSigns:0,
  rootBisections:0,weightedPrimalBanks:0,weightedPrimalThresholds:0,edgeCoverCandidates:0,
  fractionalCandidates:0,halfIntegralBoundChecks:0,weightedDualThresholds:0,dualEdgeChecks:0,
  weakOriginChecks:0};
function ok(v,m){if(!v)throw Error(m);stats.assertions++}
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c}return a||1n}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,R(-b[0],b[1])),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),cmp=(a,b)=>{let v=a[0]*b[1]-b[0]*a[1];return v<0n?-1:v>0n?1:0};
const z=R(0),one=R(1),sum=a=>a.reduce(add,z),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),norm=a=>dot(a,a),scale=(a,t)=>a.map(x=>mul(x,t)),dist=(a,b)=>norm(a.map((x,i)=>sub(x,b[i])));
function pairs(m){let a=[];for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)a.push([i,j]);return a}
function sphereBank(m){
 const trig=Array.from({length:m},(_,i)=>{const s=R(i+1,m),d=add(one,sq(s));return [div(sub(one,sq(s)),d),div(mul(R(2),s),d)]});
 const U=trig.map(([c,s])=>[c,s,sub(sq(c),sq(s)),mul(R(2),mul(c,s))]);
 for(const u of U){ok(cmp(norm(u),R(2))===0,"constant true norm");ok(cmp(norm(u),R(4))<0,"origin strict inside every sphere");stats.weakOriginChecks++}
 const sigs=new Set;
 for(const [i,j] of pairs(m)){
   const [ci,si]=trig[i],[cj,sj]=trig[j],b=add(one,mul(R(1,2),add(mul(ci,cj),mul(si,sj)))),
     v=[add(ci,cj),add(si,sj),mul(R(-1,2),sub(mul(ci,cj),mul(si,sj))),mul(R(-1,2),add(mul(si,cj),mul(ci,sj)))],
     vv=norm(v);
   ok(cmp(vv,R(1,4))>=0&&cmp(vv,R(17,4))<=0,"support normal magnitude");
   for(let l=0;l<m;l++){
     const f=mul(sub(one,dot(trig[l],trig[i])),sub(one,dot(trig[l],trig[j]))),power=sub(b,dot(v,U[l]));
     ok(cmp(f,power)===0,"exact degree2 trig support identity");
     if(l===i||l===j)ok(cmp(f,z)===0,"pair support contact");else ok(cmp(f,R(1,4*m**4))>=0,"outside support margin");
     stats.supportIdentities++;
   }
   const rootf=a=>sub(sub(mul(vv,sq(a)),mul(R(2),mul(b,a))),R(2)),
     eps=R(1,65536*m**4);
   let lo=z,hi=R(32);ok(cmp(rootf(lo),z)<0&&cmp(rootf(hi),z)>0,"positive root bracket");
   while(cmp(sub(hi,lo),eps)>0){
     const mid=mul(R(1,2),add(lo,hi)),value=rootf(mid);
     if(cmp(value,z)<=0)lo=mid;else hi=mid;stats.rootBisections++;
   }
   const a=sub(lo,eps);ok(cmp(a,z)>0,"strictly positive shifted root");
   const X=scale(v,a);let hit=[];
   for(let l=0;l<m;l++){
     const power=sub(dist(X,U[l]),R(4));
     ok(cmp(power,z)!==0&&(cmp(power,z)<0)===(l===i||l===j),"actual strict congruent R4 ball star trace");
     if(cmp(power,z)<0)hit.push(l);stats.strictRadiusTwoSigns++;
   }
   ok(hit.length===2&&hit[0]===i&&hit[1]===j,"true exact pair");
   ok(!sigs.has(hit.join(",")),"distinct pair witness signature");sigs.add(hit.join(","));stats.actualWitnesses++;
 }
 stats.geometricBanks++;
}
for(const m of [3,4,7,10,16,20])sphereBank(m);
let seed=32817;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function pop(x){let n=0;for(;x;x&=x-1)n++;return n}
for(let m=3;m<=6;m++)for(let run=0;run<10;run++){
 let E=pairs(m).filter(()=>rand(5)!==0);if(!E.length)continue;
 let w=E.map(()=>R(1+rand(11))),W=sum(w);w=w.map(x=>div(x,W));
 const allowed=Array.from({length:m},(_,i)=>rand(3)!==0),deg=Array.from({length:m},(_,i)=>sum(w.filter((_,j)=>E[j].includes(i))));
 for(const eps of [R(1,5),R(1,3),R(1,2),R(2,3),R(3,4)]){
   const heavy=allowed.reduce((mask,yes,i)=>yes&&cmp(deg[i],eps)>=0?mask|(1<<i):mask,0);
   const H=E.map(([i,j])=>(1<<i)|(1<<j));let best=Infinity;
   for(let A=0;A<(1<<E.length);A++){
     stats.edgeCoverCandidates++;if(pop(A)>=best)continue;
     let hit=0;for(let i=0;i<E.length;i++)if(A&(1<<i))hit|=H[i];
     if((hit&heavy)===heavy)best=pop(A)
   }
   ok(Number.isFinite(best)&&cmp(mul(R(3*best),eps),R(4))<=0,"4/3 hereditary arbitrary-weight primal net");
   if(E.length<=6){
     let fp=Infinity;for(let b=0;b<3**E.length;b++){
       let counts=Array(m).fill(0),i=0,t=b,cost=0;
       while(i<E.length){let x=t%3;t=Math.floor(t/3);cost+=x;for(const v of E[i])counts[v]+=x;i++}
       stats.fractionalCandidates++;
       if(counts.every((x,j)=>!(heavy&(1<<j))||x>=2))fp=Math.min(fp,cost)
     }
     ok(Number.isFinite(fp)&&3*best<=2*fp,"half integral 4/3 rounding exact finite check");
     ok(cmp(mul(R(fp),eps),R(2))<=0,"half integral fractional cost controlled");stats.halfIntegralBoundChecks++;
   }
   stats.weightedPrimalThresholds++;
 }
 // arbitrary weighted dual restriction of retained stars.
 const verts=allowed.map((x,i)=>x?i:-1).filter(i=>i>=0);if(verts.length){
   let g=verts.map(()=>R(1+rand(8))),G=sum(g);g=g.map(x=>div(x,G));
   const weights=Array(m).fill(z);verts.forEach((v,i)=>weights[v]=g[i]);
   for(const eps of [R(1,4),R(1,2),R(2,3),R(1)]){
     const selected=new Set(verts.filter(v=>cmp(weights[v],mul(eps,R(1,2)))>=0));
     ok(cmp(mul(R(selected.size),eps),R(2))<=0,"2/eps dual cost");
     for(const e of E)if(cmp(sum(e.map(v=>weights[v])),eps)>=0){
       ok(e.some(v=>selected.has(v)),"weighted dual heavy pair hit");stats.dualEdgeChecks++;
     }
     stats.weightedDualThresholds++;
   }
 }
 stats.weightedPrimalBanks++;
}
console.log(JSON.stringify(stats,null,2));