"use strict";
function ck(x,m){if(!x)throw Error(m);}
let out={canonicalCornerSequences:0,repeatSectorSequences:0,repeatSectorDistinctInteriorChecks:0,allDistinctSequences:0,alternatingExternalDiagonalCases:0,noncrossingExternalSets4:0,noncrossingExternalSets5:0,sevenFaceExteriorForcedChecks:0,sevenFaceForbiddenExteriorCrossDiagonals:0,longFaceIntegerCases:0,budgetSlopeChecks:0};
for(let d=3;d<=9;d++){
 let a=[0];
 function rec(){
  if(a.length<d-1){let h=Math.max(...a);for(let x=0;x<=h+1;x++)if(x!==a[a.length-1]){a.push(x);rec();a.pop();}return;}
  out.canonicalCornerSequences++;
  let ij;
  for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)if(a[i]===a[j]&&(!ij||j-i<ij[1]-ij[0]))ij=[i,j];
  if(!ij){out.allDistinctSequences++;return;}
  out.repeatSectorSequences++;
  let[i,j]=ij;ck(j-i>=2,"same-neighbor adjacent");
  let inside=a.slice(i+1,j);ck(new Set(inside).size===inside.length&&!inside.includes(a[i]),"innermost sector labels");
  out.repeatSectorDistinctInteriorChecks+=inside.length;
 }
 rec();
}
// Exterior incompatibility paths between boundary negatives:
// their endpoints alternate and both possible common-coordinate orientations create
// a known feasible adjacent pair in cycles of length 4 or 5.
function adjacent(i,j,k){return ((i-j+k)%k===1)||((j-i+k)%k===1);}
function alternating([a,b],[c,d]){if(new Set([a,b,c,d]).size!==4)return false;let inarc=x=>a<x&&x<b;return inarc(c)!==inarc(d);}
for(let k of [4,5]){
 let D=[];for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)if(!adjacent(i,j,k))D.push([i,j]);
 for(let i=0;i<D.length;i++)for(let j=i+1;j<D.length;j++)if(alternating(D[i],D[j])){
  let[a,b]=D[i],[c,d]=D[j];
  ck(adjacent(a,d,k)||adjacent(c,b,k),"same-sign crossing feasible adjacent");
  ck(adjacent(a,c,k)||adjacent(b,d,k),"opposite-sign crossing feasible adjacent");
  out.alternatingExternalDiagonalCases++;
 }
 for(let mask=0;mask<1<<D.length;mask++){
  let E=D.filter((_,i)=>mask>>i&1),valid=true;
  for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(alternating(E[i],E[j]))valid=false;
  if(!valid)continue;
  if(k===4){out.noncrossingExternalSets4++;continue;}
  out.noncrossingExternalSets5++;
  // Seven face cyclic poles [p,q,r,s,u]=[0,1,2,3,4].
  const has=(a,b)=>E.some(([x,y])=>x===Math.min(a,b)&&y===Math.max(a,b));
  if(!has(2,4)){ck(!(has(0,2)&&has(1,4)),"would be forced by first/reversed internal comparison");out.sevenFaceExteriorForcedChecks++;}
  else {ck(!has(0,3)&&!has(1,3),"exterior r/u blocks p/s and q/s");out.sevenFaceForbiddenExteriorCrossDiagonals++;}
 }
}
for(let ell=5;ell<=180;ell++)for(let S=0;S<=Math.floor(2*ell/3);S++)for(let M=0;M<=ell-S;M++)for(let B=0;B<=ell-S-M;B+=2){
 let C=ell-S-M-B;if(C%2)continue;let O=C/2;
 // M-free all-C/S small faces after the geometric exclusions:
 if(ell===5){if(B||(!M&&O===2&&S===1)||(!M&&O<=1))continue;}
 if(ell===6){if(!M&&((B===2&&O===0)||(B===0&&O<=2)))continue;}
 if(ell===7){if(!M&&B===0&&O<=2)continue;}
 if(ell<=7&&S>2*(M+C+B))continue;
 ck(2*(S+O-2*M)<=3*(ell-4),"refined long face weight");
 out.longFaceIntegerCases++;
}
const f=t=>Math.max(2*t,Math.floor((13*t-12)/5));for(let t=2;t<=512;t++)for(let u=1;u<t;u++){ck(f(t)-f(u)>=2*(t-u),"normalization");out.budgetSlopeChecks++;}
console.log(JSON.stringify(out,null,2));