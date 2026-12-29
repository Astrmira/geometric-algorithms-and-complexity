"use strict";
function ck(x,m){if(!x)throw Error(m);}
let out={hexExteriorSubsets:0,hexExteriorTruncationCandidates:0,hexExteriorCrossingClosureSurvivors:0,pentExteriorSubsets:0,pentTwoRunTruncationCandidates:0,pentTwoRunSurvivors:0,pentSplitCandidates:0,pentSplitSurvivors:0,pureMajorityBanks:0,pureMixedThreeCompatibilityChecks:0,existingMissingContactNeighborChecks:0,longFaceIntegerCases:0,normalizationSlopeChecks:0};
function adj(i,j,k){return (i-j+k)%k===1||(j-i+k)%k===1;}
function alt([a,b],[c,d]){return new Set([a,b,c,d]).size===4&&(a<c&&c<b)!==(a<d&&d<b);}
function sets(k,cb){let D=[];for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)if(!adj(i,j,k))D.push([i,j]);for(let mask=0;mask<1<<D.length;mask++){
 let E=D.filter((_,i)=>mask>>i&1),has=(a,b)=>E.some(([x,y])=>x===Math.min(a,b)&&y===Math.max(a,b));
 // Exterior crossed paths must intersect. At a same/opposite literal intersection,
 // one complete alternative pairing becomes exterior by concatenating subpaths.
 let closed=true;for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(alt(E[i],E[j])){
  let[a,b]=E[i],[c,d]=E[j];if(!(has(a,d)&&has(c,b))&&!(has(a,c)&&has(b,d)))closed=false;
 }
 cb(has,closed);
}}
sets(6,(E,closed)=>{
 // eight-face two olds; boundary p,q,r,s,u,v = 0..5
 out.hexExteriorSubsets++;
 if(E(0,2)||E(3,5))return;
 if(!(E(0,3)||E(0,4))||!(E(2,4)||E(2,5))||!(E(3,0)||E(3,1))||!(E(5,1)||E(5,2)))return;
 out.hexExteriorTruncationCandidates++;
 if(closed)out.hexExteriorCrossingClosureSurvivors++;
});
ck(!out.hexExteriorCrossingClosureSurvivors,"eight face survivors");
sets(5,(E,closed)=>{
 out.pentExteriorSubsets++;
 // three olds and two consecutive S; p,q,r,s,u=0..4
 if(!E(0,2)&&E(0,3)&&E(2,4)){out.pentTwoRunTruncationCandidates++;if(closed)out.pentTwoRunSurvivors++;}
 // three olds and two separate S; same cyclic hidden labels
 if(!(E(1,3)||E(0,3))||!(E(2,0)||E(3,0)))return;
 if(E(0,3)&&!(E(1,3)&&E(2,0)))return;
 out.pentSplitCandidates++;if(closed)out.pentSplitSurvivors++;
});
ck(!out.pentTwoRunSurvivors&&!out.pentSplitSurvivors,"pent face survivors");
const N=16,P=8,ALL=65535,A=[];
for(let p=0;p<P;p++){let b=0;for(let x=0;x<N;x++)if(((x>>(p>>1))&1)===(p&1))b|=1<<x;A.push(b);}
const tri=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)for(let k=j+1;k<N;k++){let z=(i&j)|(i&k)|(j&k);if(z!==i&&z!==j&&z!==k)tri.push([(1<<i)|(1<<j)|(1<<k),1<<z]);}
for(let W=1;W<=ALL;W++){
 if(!(W&1)||!(W&(1<<15)))continue;
 let ok=true;for(let [q,b]of tri)if((W&q)===q&&!(W&b)){ok=false;break;}if(!ok)continue;
 out.pureMajorityBanks++;let L=A.map(a=>a&W),T=(...ls)=>ls.reduce((z,p)=>z&L[p],W);
 for(let p=0;p<P;p++)for(let r=p+2;r<P;r+=2)for(let q=1-(p&1);q<P;q+=2)if(T(p,q)&&T(r,q)){
  for(let x=1-(p&1);x<P;x+=2){let O=T(p,r,x);if(!O)continue;ck(T(p,r,x,q),"pure mixed old missing opposite literal");out.pureMixedThreeCompatibilityChecks++;}
  // If an old has all 3 boundary words, two others sharing neighboring pairs
  // need conflicts with the remaining boundary requirement.
  let O=T(p,q,r);if(!O)continue;
  for(let a=0;a<P;a++)for(let b=0;b<P;b++){
   let U=T(p,q,a),V=T(q,r,b);if(U&&V&&!(O&U)&&!(O&V)&&!(U&V)){ck(!T(r,a)&&!T(p,b),"already-contacted missing pole");out.existingMissingContactNeighborChecks++;}
  }
 }
}
for(let ell=5;ell<=180;ell++)for(let S=0;S<=Math.floor(2*ell/3);S++)for(let M=0;M<=ell-S;M++)for(let B=0;B<=ell-S-M;B+=2){
 let C=ell-S-M-B;if(C%2)continue;let O=C/2;
 if(M===0&&B===0&&O<=2)continue;
 if(M===0&&B===2&&O<=1)continue;
 if(M===0&&B===0&&O===3&&(S===1||S===2))continue;
 // Small-face constraints from prior no-three-S and exact five-face types
 if(ell===5&&B)continue;
 if(S>2*(M+C+B))continue;
 let H=(ell===6&&O===3&&M===0&&S===0&&B===0)?1:0;
 ck(5*(S+O-2*M)<=6*(ell-4)+3*H,"long-face weight with hexagonal exception");
 out.longFaceIntegerCases++;
}
const f=t=>Math.max(2*t,Math.floor((28*t-15)/11));for(let t=2;t<=512;t++)for(let u=1;u<t;u++){ck(f(t)-f(u)>=2*(t-u),"normalization");out.normalizationSlopeChecks++;}
console.log(JSON.stringify(out,null,2));