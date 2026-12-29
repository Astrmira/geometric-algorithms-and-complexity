"use strict";
function ck(x,m){if(!x)throw Error(m);}
let out={typePatterns:0,allMixedOldPatterns:0,oneMixedOldPatterns:0,exteriorSubsets:0,necessaryTruncationSets:0,crossingClosureSurvivors:0,homogeneousBudgetCases:0,faceWeightIntegerCases:0,slopeChecks:0};
const K=6,adj=(a,b)=>((a-b+6)%6===1)||((b-a+6)%6===1);
function alt([a,b],[c,d]){return new Set([a,b,c,d]).size===4&&(a<c&&c<b)!==(a<d&&d<b);}
for(let x=0;x<8;x++){
 let typ=[];for(let j=0;j<3;j++){let b=x>>j&1;typ.push(b,b^1);}
 let mixed=0;for(let i of [1,3,5])if(typ[i]!==typ[(i+1)%6])mixed++;
 ck(mixed===1||mixed===3,"type parity");out.typePatterns++;
 // Rotate whole old/S wedges so the unique mixed old boundary is v--p (5--0).
 if(mixed===1){out.oneMixedOldPatterns++;while(typ[5]===typ[0])typ=typ.slice(2).concat(typ.slice(0,2));}
 else out.allMixedOldPatterns++;
 if(typ[0]===1)typ=typ.map(a=>a^1);
 let D=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(!adj(i,j)&&typ[i]!==typ[j])D.push([i,j]);
 for(let mask=0;mask<1<<D.length;mask++){
  out.exteriorSubsets++;let E=D.filter((_,i)=>mask>>i&1),has=(a,b)=>E.some(([x,y])=>x===Math.min(a,b)&&y===Math.max(a,b));
  if(mixed===3){if(!(has(0,3)||has(1,4))||!(has(2,5)||has(0,3))||!(has(1,4)||has(2,5)))continue;}
  else {ck(typ.join("")==="011001","one mixed normal form");if(!(has(1,3)||has(1,4))||!(has(0,2)||has(3,5))||!(has(1,4)||has(2,4)))continue;}
  out.necessaryTruncationSets++;
  let closed=true;for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(alt(E[i],E[j])){
   let[a,b]=E[i],[c,d]=E[j];if(!(has(a,d)&&has(c,b))&&!(has(a,c)&&has(b,d)))closed=false;
  }
  if(closed)out.crossingClosureSurvivors++;
 }
}
ck(!out.crossingClosureSurvivors,"pure all mixed support three run face survives");
for(let hH=0;hH<=2;hH++)for(let hS=0;hS+hH<=2;hS++)for(let Dm=0;Dm<=100;Dm++)for(let Dh=0;Dh<=100;Dh++){
 let H=2*Dm+Dh+3*hH,E=2*hS;
 ck(H+E<=2*(Dm+Dh)+6,"homogeneous charge");out.homogeneousBudgetCases++;
}
// All other faces have w<=ell-4, except three-old M/B-free faces.
// If such a face is not all-C6, its positive excess is charged to a homogeneous S side.
for(let ell=5;ell<=180;ell++)for(let S=0;S<=Math.floor(2*ell/3);S++)for(let M=0;M<=ell-S;M++)for(let B=0;B<=ell-S-M;B+=2){
 let C=ell-S-M-B;if(C%2)continue;let O=C/2;
 if(M===0&&B===0&&O<=2)continue;
 if(M===0&&B===2&&O<=1)continue;
 if(M===0&&B===0&&O===3&&(S===1||S===2))continue;
 if(ell===5&&B)continue;
 if(S>2*(M+C+B))continue;
 let exception=M===0&&B===0&&O===3?1:0;
 if(exception&&S>6)continue;
 ck(S+O-2*M<=ell-4+exception,"face weight");out.faceWeightIntegerCases++;
}
const f=t=>Math.max(2*t,Math.floor((5*t-1)/2));for(let t=2;t<=512;t++)for(let u=1;u<t;u++){ck(f(t)-f(u)>=2*(t-u),"normalization slope");out.slopeChecks++;}
console.log(JSON.stringify(out,null,2));