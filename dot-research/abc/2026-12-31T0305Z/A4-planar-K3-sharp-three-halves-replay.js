/* Exact planar self-induced pair-overlap geometry and K3 bound.
   node A4-planar-K3-sharp-three-halves-replay.js */
const assert=x=>{if(!x)throw Error("assert")};
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1],det=(a,b)=>a[0]*b[1]-a[1]*b[0],norm=a=>dot(a,a),neg=a=>a.map(x=>-x);
let seed=837213;function rnd(t){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%t}
function angleCmp(a,b){const ha=a[1]<0n||(a[1]===0n&&a[0]<0n)?0:1,hb=b[1]<0n||(b[1]===0n&&b[0]<0n)?0:1;if(ha!==hb)return ha-hb;const d=det(a,b);return d>0n?-1:d<0n?1:0}
function openSemicircle(P){
 const R=P.slice().sort(angleCmp).filter((p,i,a)=>!i||det(p,a[i-1])!==0n||dot(p,a[i-1])<0n);
 if(R.length<=1)return true;
 for(let i=0;i<R.length;i++)if(det(R[i],R[(i+1)%R.length])<0n)return true;
 return false;
}
const totals={banks:0,sites:0,coverSigns:0,pairChecks:0,allPairOverlapBanks:0,openSemicircleBanks:0,spanningBanks:0,disjointPairCertificates:0,basePairBranch:0,extremeArcBranch:0,oppositeFarBranch:0,farIncomingGeometry:0,farForbiddenOutgoing:0,oppositeBForbidden:0,extremeRadiusForbidden:0,disjointCandidateChecks:0,targetedBanks:0};
const records=[];
function run(P,label,targeted=false){
 P=P.map(p=>p.map(BigInt));let n=P.length;assert(P.every(p=>norm(p)>0n));assert(new Set(P.map(p=>p.join(","))).size===n);
 const cover=(i,j)=>2n*dot(P[i],P[j])>norm(P[i]),rows=P.map((_,j)=>P.reduce((m,_,i)=>{totals.coverSigns++;return cover(i,j)?m|(1<<i):m},0));
 let disjoint=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){totals.pairChecks++;if(!(rows[i]&rows[j]))disjoint.push([i,j])}
 let semi=openSemicircle(P);totals.banks++;totals.sites+=n;if(targeted)totals.targetedBanks++;
 if(semi)totals.openSemicircleBanks++;else totals.spanningBanks++;
 if(!disjoint.length){assert(semi);totals.allPairOverlapBanks++}
 const base=P.reduce((j,p,i)=>norm(p)<norm(P[j])?i:j,0),P0=P[base],xy=P.map(p=>[dot(P0,p),det(P0,p)]);
 const A=P.map((_,i)=>i).filter(i=>cover(i,base)),Aset=new Set(A),As=[[],[]],B=[],Cs=[[],[]];
 for(let i=0;i<n;i++){let[x,y]=xy[i];if(Aset.has(i)){assert(x>0n&&y*y<3n*x*x);if(y&&3n*y*y>x*x)As[y>0n?0:1].push(i)}
  else if(x<0n&&y*y<=3n*x*x)Cs[y>0n?0:1].push(i);else B.push(i)}
 // Independently verify auxiliary strict geometric exclusions on every bank.
 for(let side=0;side<2;side++){
  for(let c of Cs[side])for(let a of A){if(cover(a,c)){assert(As[side].includes(a)&&norm(P[a])<norm(P[c]));totals.farIncomingGeometry++}assert(!cover(c,a));totals.farForbiddenOutgoing++}
  for(let a of As[side])for(let b of B){let[x,y]=xy[b];if((side===0?y<0n:y>0n)&&(x<=0n||3n*y*y>=x*x)){assert(!cover(b,a));totals.oppositeBForbidden++}}
  for(let a of As[side])for(let b of As[1-side])if(norm(P[b])>=norm(P[a])){assert(!cover(b,a));totals.extremeRadiusForbidden++}
 }
 let info={label,targeted,P:P.map(p=>p.map(String)),openSemicircle:semi,disjointPairs:disjoint.length,base,A,As,B,Cs};
 if(!semi){
  let j=P.findIndex((_,i)=>i!==base&&!(rows[base]&rows[i]));
  if(j>=0){info.certificate=[base,j];info.branch="base-pair";totals.basePairBranch++}
  else{
   // Every target row intersects the base row. All support angles strictly
   // between -150 and +150; use rational x,y comparisons instead of angles.
   for(let i=0;i<n;i++){let[x,y]=xy[i];assert(x>=0n||3n*y*y>x*x)}
   const order=P.map((_,i)=>i).sort((i,j)=>angleCmp(xy[i],xy[j])),lo=order[0],hi=order.at(-1);
   // Because support is not in an open semicircle, span >=180. Dot<=0
   // therefore means span<=270 (the span here is <300).
   if(dot(P[lo],P[hi])<=0n){assert(!(rows[lo]&rows[hi]));info.certificate=[lo,hi];info.branch="extreme-gap";totals.extremeArcBranch++}
   else{
    assert(Cs[0].length&&Cs[1].length&&As[0].length&&As[1].length);
    let p=As[0].concat(As[1]).reduce((a,b)=>norm(P[a])<=norm(P[b])?a:b),side=As[0].includes(p)?0:1,c=Cs[1-side][0];
    for(let i=0;i<n;i++){
     if(Aset.has(i)&&cover(i,c))assert(As[1-side].includes(i)&&!cover(i,p));
     if(B.includes(i)&&cover(i,c))assert(!cover(i,p));
     if(Cs[0].includes(i)||Cs[1].includes(i))assert(!cover(i,p));
     assert(!(cover(i,p)&&cover(i,c)));totals.disjointCandidateChecks++;
    }
    info.certificate=[p,c];info.branch="opposite-far";totals.oppositeFarBranch++;
   }
  }
  assert(!(rows[info.certificate[0]]&rows[info.certificate[1]]));totals.disjointPairCertificates++;
 }
 records.push(info);
}
for(let k=0;k<600;k++){
 let n=4+rnd(13),P=[];while(P.length<n){let p=[rnd(401)-200,rnd(401)-200];if((p[0]||p[1])&&!P.some(x=>x[0]===p[0]&&x[1]===p[1]))P.push(p)}
 run(P,"random integer "+k);
}
const make=(a,r)=>{const x=a*Math.PI/180;return [Math.round(r*100000*Math.cos(x)),Math.round(r*100000*Math.sin(x))]};
// Targeted all-base-intersecting spanning stocks at each of the two nontrivial branches.
for(let k=0;k<80;k++){
 let angle=121+rnd(14),a=51+rnd(8),P=[[100000,0],make(a,1.005),make(-a,1.006),make(angle,20),make(-angle,21)];
 run(P,"targeted gap<=270 "+k,true);
}
for(let k=0;k<80;k++){
 // A ±58–59 supports cover the distant large-radius ±138–148 points,
 // but no one covers the opposite extreme A and the far target.
 let a=58+rnd(2),c=138+rnd(11),P=[[100000,0],make(a,1.005),make(-a,1.006),make(c,80),make(-c,81),
 make(40,2.1+rnd(5)/10),make(-40,2.3+rnd(5)/10)];
 run(P,"targeted span>270 "+k,true);
}
for(let k=0;k<60;k++){
 let P=Array.from({length:8},(_,i)=>make(-40+i*10,1.05+rnd(30)/1000));run(P,"narrow angular bank "+k,true);
}
run([[100,0],[-100,0]],"antipodal boundary",true);
run([[100,0],[200,0],[0,100]],"repeated direction",true);
const result={totals,records,scope:"Exact rational/integer geometry: for every spanning bank, construct explicit disjoint pair via base, extreme-gap, or opposite-far branch. Fixed finite proof is analytic; no random search is used as a universal guarantee."};
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(result,null,2));else{store("sharpK3Result",result);text(totals)}
