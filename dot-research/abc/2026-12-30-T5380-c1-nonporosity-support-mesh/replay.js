
"use strict";
const ok=(x,m="assert")=>{if(!x)throw Error(m)};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),sub=(a,b)=>a.map((x,i)=>x-b[i]),add=(a,b)=>a.map((x,i)=>x+b[i]),mul=(a,s)=>a.map(x=>x*s),d2=(a,b)=>dot(sub(a,b),sub(a,b));
const abs=x=>x<0n?-x:x;
const roundDiv=(x,d)=>x<0n?-roundDiv(-x,d):(x+d/2n)/d;
function dirs(){
 const D=[];for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++){
   const A=BigInt(a),B=BigInt(b),den=1n+A*A+B*B;
   const v=[2n*A,2n*B,1n-A*A-B*B];ok(dot(v,v)===den*den);D.push({v,den});
 }D.push({v:[0n,0n,1n],den:1n});return D;
}
const U=dirs(),Rats=[[1n,2n],[3n,4n],[1n,1n],[2n,1n],[9n,2n],[100n,1n],[2n**80n,1n],[2n**180n,1n]];
let localCases=0,intersections=0,innerCases=0,outerCases=0,distanceMarginChecks=0,roundingChecks=0,supportSnapChecks=0,physicalHits=0,tangentCase=0,maxBits=0;
for(let ai=0;ai<U.length;ai++){
 const u=U[ai];
 for(let bi of [ai,(ai+1)%U.length,(ai+11)%U.length,(U.length-1-ai)]){
  const v=U[bi];
  for(const [Rn,Rd] of Rats){
   const r=81920n*u.den*v.den*Rd, R=r*Rn/Rd;
   const c0=mul(v.v,(r-r/128n)/v.den);
   const p=[0n,0n,0n];ok(d2(p,c0)<r*r,"reference inside");
   const ds=[0n,R/2n,R,R+r/2n,R+r,R+2n*r-r/64n,R+2n*r-r/128n,R+2n*r];
   for(const val of ds){
     // All denominators divide val by construction except possible exact /2; round only raw scalar down to u.den.
     const d=(val/u.den)*u.den,c=mul(u.v,d/u.den);
     localCases++;
     if(d2(c0,c)>(r+R)*(r+R))continue;
     if(d2(c0,c)===(r+R)*(r+R))tangentCase++;
     intersections++;
     ok(d<=R+2n*r);
     const s=d<=9n*r/4n?d:9n*r/4n;
     if(s===d)innerCases++;else outerCases++;
     ok(s%u.den===0n);
     const q=mul(u.v,s/u.den);
     ok(d2(q,c)<=(R-r/4n)*(R-r/4n),"deep target");
     distanceMarginChecks++;
     const step=r/16n,key=q.map(x=>roundDiv(x,step)),z=mul(key,step);
     ok(d2(q,z)*256n<=r*r,"fixed geometric mesh rounding");roundingChecks++;
     ok(key.every(x=>abs(x)<=48n)&&d2(z,p)<9n*r*r,"fixed stencil domain");
     const label=z.map((x,i)=>x+(((key[i]+key[(i+1)%3]+BigInt(i))&1n)?r/128n:-r/128n));
     ok(d2(label,z)*1024n<=r*r,"support snap");supportSnapChecks++;
     ok(d2(label,c)<R*R,"strict snapped support hit");physicalHits++;
     maxBits=Math.max(maxBits,...c.map(x=>abs(x).toString(2).length),R.toString(2).length);
   }
  }
 }
}
// Actual bank: good stock consists of several explicit integer cubes. The ambient support
// stock is the (implicitly indexed) full integer grid in larger cubes around each good cube.
// Its membership is tested exactly, not filled by off-stock weak points.
const centers=[0n,70n,140n,210n,280n].map(x=>[x,0n,0n]);
const G=[];for(let j=0;j<centers.length;j++)for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)for(let c=-3;c<=3;c++)
 G.push({x:add(centers[j],[BigInt(a),BigInt(b),BigInt(c)]),j});
const bank=[],k=110;
let goodSigns=0;
for(let j=0;j<centers.length;j++){
 for(let idx=0;idx<96;idx++){
   const R=BigInt([8,10,16,30,50][idx%5]),o=[BigInt((idx*37)%25-12),BigInt((idx*13)%17-8),BigInt((idx*7)%19-9)],c=add(centers[j],o);
   let count=0,first=null;
   for(const a of G){goodSigns++;if(d2(c,a.x)<R*R){count++;if(!first)first=a}}
   if(count>=k)bank.push({id:bank.length,c,R,count,first});
 }
}
bank.sort((a,b)=>a.R<b.R?-1:a.R>b.R?1:a.id-b.id);
const chosen=[],removed=new Set(),net=[],foundCases=[];
let disjointChecks=0,bankIntersectChecks=0,actualChosenHits=0,scannedStencilSigns=0,labelTests=0;
const legal=(q)=>centers.some(c=>sub(q,c).every(x=>abs(x)<=170n));
for(const B of bank){
 if(removed.has(B.id))continue;
 for(const old of chosen){ok(d2(B.c,old.c)>=(B.R+old.R)*(B.R+old.R),"disjoint selected balls");disjointChecks++}
 chosen.push(B);
 const p=B.first.x,r=B.R,step=r/4n;ok(step>=1n&&d2(B.c,p)<r*r);
 const Q=[];
 for(let a=-12;a<=12;a++)for(let b=-12;b<=12;b++)for(let c=-12;c<=12;c++){
   const q=add(p,mul([BigInt(a),BigInt(b),BigInt(c)],step));
   ok(legal(q),"actual stock label");labelTests++;Q.push(q);
 }
 net.push(...Q);
 for(const C of bank){
   if(removed.has(C.id))continue;
   bankIntersectChecks++;
   if(C===B||d2(B.c,C.c)<(B.R+C.R)*(B.R+C.R)){
     ok(C.R>=r,"min radius");
     let found=null;for(const q of Q){scannedStencilSigns++;if(d2(C.c,q)<C.R*C.R){found=q;break}}
     ok(found!==null,"greedy physical removal by same actual stencil");
     foundCases.push(C.id);removed.add(C.id);actualChosenHits++;
   }
 }
}
ok(chosen.length*k<=G.length,"disjoint heavy-good mass");
ok(removed.size===bank.length,"all handled");
const out={integerLocalCandidates:localCases,physicalIntersectingOrTouching:intersections,centerTargetCases:innerCases,rayTargetCases:outerCases,deepMarginChecks:distanceMarginChecks,gridRoundingChecks:roundingChecks,supportSnapChecks,actualStrictSphereHits:physicalHits,maxCoordinateBits:maxBits,tangentCaseCandidates:tangentCase,goodStock:G.length,actualBank:bank.length,goodStockSphereSigns:goodSigns,disjointRepresentatives:chosen.length,disjointRepresentativeChecks:disjointChecks,greedyPairIntersectionChecks:bankIntersectChecks,realStockStencilLabels:labelTests,greedyRemovedBallHits:actualChosenHits,independentStencilSphereTests:scannedStencilSigns};
if(typeof console!=="undefined")console.log(JSON.stringify(out,null,2));return out;
