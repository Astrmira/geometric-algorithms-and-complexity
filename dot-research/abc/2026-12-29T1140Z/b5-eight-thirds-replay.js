"use strict";
function ck(x,m){if(!x)throw Error(m);}
const stats={polygonBanks:0,polygonByDegree:{},shortestChordAlternations:0,unforcedMajorityBanks:0,feasiblePlusDisjointCentralAndNeighbor:0,forcedNonadjacentLiteralConflicts:0,fiveFaceCandidates:0,fiveFaceForcedConflicts:0,fiveFaceIntersectionChecks:0,fiveFaceBoundaryAvoidanceChecks:0,longFaceIntegerCases:0,normalizationSlopeChecks:0};
function between(a,b,x){return Math.min(a,b)<x&&x<Math.max(a,b);}
for(let d=3;d<=8;d++){
 let src=Array(d-1).fill(0),n=0;
 function rec(i){
  if(i<d-1){for(let j=0;j<d;j++)if(j!==i&&j!==i+1){src[i]=j;rec(i+1);}return;}
  n++;stats.polygonBanks++;
  let k=0;for(let i=1;i<d-1;i++)if(Math.abs(2*src[i]-(2*i+1))<Math.abs(2*src[k]-(2*k+1)))k=i;
  let j=src[k],u=2*j,v=2*k+1,ell=u<v?j:j-1,w=2*ell+1,x=2*src[ell];
  ck(ell>=0&&ell<d-1&&ell!==k,"nearest intervening sink");
  ck(between(u,v,w)&&!between(u,v,x)&&x!==u&&x!==v,"alternating chord");
  ck(j===ell||j===ell+1,"nearest sink's forbidden source");
  stats.shortestChordAlternations++;
 }
 rec(0);stats.polygonByDegree[d]=n;
}
const N=16,P=8,ALL=65535,A=[];
for(let p=0;p<P;p++){let b=0;for(let x=0;x<N;x++)if(((x>>(p>>1))&1)===(p&1))b|=1<<x;A.push(b);}
const tri=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)for(let k=j+1;k<N;k++){let z=(i&j)|(i&k)|(j&k);if(z!==i&&z!==j&&z!==k)tri.push([(1<<i)|(1<<j)|(1<<k),1<<z]);}
let words=[];for(let v=0;v<3**4;v++){let w=[],u=v;for(let i=0;i<4;i++){let a=u%3;u=Math.floor(u/3);if(a)w.push(2*i+a-1);}if(w.length>=3)words.push(w);}
const sameCoord=(a,b)=>(a>>1)===(b>>1);
for(let W=1;W<=ALL;W++){
 let ok=true;for(let [q,b]of tri)if((W&q)===q&&!(W&b)){ok=false;break;}if(!ok)continue;
 let L=A.map(a=>a&W);if(L.some(x=>!x))continue;stats.unforcedMajorityBanks++;
 const T=(...ls)=>ls.reduce((z,p)=>z&L[p],W),imp=(p,q)=>(L[p]&~L[q])===0;
 for(let w of words){
  let tr=T(...w);if(!tr)continue;
  for(let i=0;i<w.length;i++)for(let j=i+1;j<w.length;j++)for(let x=0;x<P;x++)if(!sameCoord(x,w[i])&&!sameCoord(x,w[j])){
   let u=T(w[i],w[j],x);if(!u||(tr&u))continue;
   stats.feasiblePlusDisjointCentralAndNeighbor++;
   ck(w.some((a,k)=>k!==i&&k!==j&&!T(a,x)),"nonadjacent conflict");
   stats.forcedNonadjacentLiteralConflicts++;
  }
 }
 for(let p=0;p<P;p++)for(let q=0;q<P;q++)if(!sameCoord(p,q))for(let r=0;r<P;r++)if(!sameCoord(p,r)&&!sameCoord(q,r)){
  let S=T(q,r);if(!S||!T(p,q)||!T(p,r))continue;
  for(let a=0;a<P;a++)if(!sameCoord(a,p)&&!sameCoord(a,r)){
   let U=T(p,r,a);if(!U||(U&S))continue;
   for(let b=0;b<P;b++)if(!sameCoord(b,p)&&!sameCoord(b,q)){
    let V=T(p,q,b);if(!V||(V&S)||(V&U))continue;
    stats.fiveFaceCandidates++;
    ck(!T(q,a)&&!T(r,b),"five face forced conflicts");stats.fiveFaceForcedConflicts+=2;
    for(let z=0;z<P;z++)if(imp(q,z)&&imp(z,a^1)){
     ck(!(imp(r,z)&&imp(z,b^1)),"same sign intersect");
     ck(!(imp(r,z^1)&&imp(z^1,b^1)),"opposite sign intersect");
     stats.fiveFaceIntersectionChecks+=2;
    }
    for(let x of [p,p^1]){ck(!(imp(q,x)&&imp(x,a^1))&&!(imp(r,x)&&imp(x,b^1)),"shared boundary p coordinate");stats.fiveFaceBoundaryAvoidanceChecks+=2;}
   }
  }
 }
}
// Test integer face-bound bookkeeping independently, not claiming every tuple has a plane drawing.
for(let ell=5;ell<=128;ell++)for(let S=0;S<=Math.floor(2*ell/3);S++)for(let M=0;M<=ell-S;M++)for(let O=0;2*O<=ell-S-M;O++){
 if(ell===5){
  // True five-cycle: O is degree-three old count. Allow additional non-degree-three old corners.
  let any=false;
  for(let old=O;old<=2;old++){
   if(S+M+2*old!==5)continue;
   if(old===1&&S===3)continue;
   if(old===2&&O===2&&S===1)continue;
   any=true;break;
  }
  if(!any)continue;
 }
 if(ell===6&&S===4&&O===1)continue;
 ck(S+O-2*M<=2*(ell-4),"face weight");
 stats.longFaceIntegerCases++;
}
const f=t=>Math.max(2*t,Math.floor((8*t-8)/3));
for(let t=2;t<=512;t++)for(let u=1;u<t;u++){ck(f(t)-f(u)>=2*(t-u),"normalization slope");stats.normalizationSlopeChecks++;}
console.log(JSON.stringify(stats,null,2));