
"use strict";
const A=(x,m)=>{if(!x)throw Error(m)},range=n=>Array.from({length:n},(_,i)=>i);
let seed=918273;function rand(n){seed=(1664525*seed+1013904223)>>>0;return seed%n}
const key=(j,p,q)=>j+","+p+","+q;
function rows(d){let P=[];for(let j=0;j<=d;j++)for(let hp=0;hp<2**j;hp+=2)for(let vp=0;vp<2**(d-j);vp+=2)P.push({id:P.length,j,hp,vp});return P}
function map(P){return new Map(P.map(p=>[key(p.j,p.hp,p.vp),p]))}
function hits(d,M,s,t){let out=[];for(let j=0;j<=d;j++){let p=M.get(key(j,s>>(d-j),t>>j));if(p)out.push(p)}return out}
function ancestors(d,M,q){let n=0;for(let j=q.j;j<=d;j++){
 let low=q.hp*2**(j-q.j),high=(q.hp+1)*2**(j-q.j)-1,vp=q.vp>>(j-q.j);
 for(let p=low;p<=high;p++)if(M.has(key(j,p,vp)))n++;
 }return n;
}
let projectionCases=0,endpointControls=0,traceCountBounds=0,eligibilityScales=0,deepGroupWidths=0,ancestorGroupBounds=0,physicalZeroBracketClasses=0,maxGroupWidth=0;
const banks=[];
for(let d of [3,4,5,6,7]){
 let R=rows(d),n=2**d,tableStats=[];
 for(let mode=0;mode<12;mode++){
  let P=R.filter(p=>mode===0||mode===1&&(p.j%2===0)||mode===2&&(p.hp%4===0)||mode>2&&rand(7)<(mode%5+1));
  if(!P.length)continue;
  if(mode===11){let seen=new Set;P=P.filter(p=>{let z=key(p.j,0,p.vp);if(seen.has(z))return false;seen.add(z);return true})}
  let M=map(P),K=Math.max(...P.map(p=>ancestors(d,M,p))),all=new Set,weights=new Map(P.map(p=>[p.id,rand(6)]));
  let Qs=[];
  for(let s=0;s<n;s++)for(let t=0;t<n;t++){
   let H=hits(d,M,s,t);if(H.length){
    let low=H[0],high=H[H.length-1],s0=high.hp*2**(d-high.j),t0=low.vp*2**low.j,
      exact=hits(d,M,s0,t0).filter(p=>low.j<=p.j&&p.j<=high.j);
    A(H.map(p=>p.id).join(",")===exact.map(p=>p.id).join(","),"literal endpoint-determined induced trace");endpointControls++;
   }
   let token=H.map(p=>p.id).join(",");all.add(token);
   Qs.push({s,t,H,mass:H.reduce((w,p)=>w+weights.get(p.id),0)});
  }
  A(all.size<=1+K*P.length,"hereditary trace count on deleted stock");traceCountBounds++;projectionCases++;
  for(let r of [1,3,7,12,20]){
   let eligible=new Map(Qs.filter(Q=>Q.mass>=r).flatMap(Q=>Q.H.filter(p=>weights.get(p.id)>0).map(p=>[p.id,p])));
   let lists=new Map;for(let p of P){let z=key(p.j,0,p.vp);if(!lists.has(z))lists.set(z,[]);lists.get(z).push(p)}
   for(let L of lists.values())L.sort((a,b)=>a.hp-b.hp);
   let k0=0;
   for(let p of eligible.values()){let L=lists.get(key(p.j,0,p.vp)),i=L.findIndex(x=>x.id===p.id);if(i>0&&i<L.length-1){k0=Math.max(k0,p.j-Math.floor(Math.log2(p.hp^L[i-1].hp)),p.j-Math.floor(Math.log2(p.hp^L[i+1].hp)))}}
   eligibilityScales++;if(k0===0)physicalZeroBracketClasses++;
   let ell=k0>=2?k0-1:0,groups=new Map,counts=new Map;
   for(let p of eligible.values())if(p.j>=ell){
    let g=p.hp>>(p.j-ell),z=g+","+p.j+","+p.vp;counts.set(z,(counts.get(z)||0)+1);
    if(!groups.has(g))groups.set(g,[]);groups.get(g).push(p);
   }
   for(let x of counts.values()){A(x<=4,"deep eligible group width≤4 under arbitrary deletion");deepGroupWidths++;maxGroupWidth=Math.max(maxGroupWidth,x)}
   for(let G of groups.values()){
    let MM=map(G);for(let q of G){let k=ancestors(d,MM,q);A(k<=4*(d-ell+1),"actual bounded comparable-ancestor count in deep group");ancestorGroupBounds++}
   }
  }
  tableStats.push({mode,rows:P.length,traces:all.size,K});
 }
 banks.push({d,originalRows:R.length,projections:tableStats.length});
}
// Weighted packing-family construction and local repair on separate smaller actual deleted tables.
let repBanks=0,reps=0,closeIntersectionChecks=0,graphBoundChecks=0,packingBoundChecks=0,localRepairChecks=0,finalHeavyQueryChecks=0,globalSampleMarks=0,repairMarks=0;
function pop(x){let c=0;while(x){x&=x-1n;c++}return c}
function weighted(m,W){let sum=0;for(let i=0;i<W.length;i++)if(m&(1n<<BigInt(i)))sum+=W[i];return sum}
for(let d of [3,4,5,6])for(let trial=0;trial<10;trial++){
 let full=rows(d),P=full.filter(p=>rand(5)<(trial%4+1)),N=P.length;if(!N)continue;
 let M=map(P),loc=new Map(P.map((p,i)=>[p.id,i])),K=Math.max(...P.map(p=>ancestors(d,M,p))),W=P.map(p=>1+rand(7)),total=W.reduce((s,x)=>s+x,0),
     bit=i=>1n<<BigInt(i),Q=new Set,n=2**d;
 for(let s=0;s<n;s++)for(let t=0;t<n;t++)Q.add(hits(d,M,s,t).reduce((m,p)=>m|bit(loc.get(p.id)),0n));
 let mass=new Map([...Q].map(m=>[m,weighted(m,W)]));
 for(let r of [3,9,16,24,40]){
  let all=[...Q].filter(m=>mass.get(m)>=r),groups=[],used=0;
  for(let t=r;t<=total;t*=2){
   let B=all.filter(m=>mass.get(m)>=t&&mass.get(m)<2*t),rs=[],members=[];
   for(let E of B){
    let i=rs.findIndex(A0=>2*weighted(E^A0,W)<t);
    if(i<0){i=rs.length;rs.push(E);members.push([])}
    members[i].push(E);
   }
   A(rs.length<=256*K*total/t,"finite weighted packing sanity bound");packingBoundChecks++;
   for(let i=0;i<rs.length;i++){
    let a=rs[i],inter=members[i].map(E=>E&a);
    for(let x of inter){A(2*weighted(x,W)>=mass.get(a),"nearby representative shares half its weight");closeIntersectionChecks++}
    groups.push({a,inter});reps++;
   }
   // Check exact weighted unit-distance graph edge bound on random coordinate projections.
   for(let z=0;z<2;z++){
    let proj=0n;for(let i=0;i<N;i++)if(rand(3)===0)proj|=bit(i);
    let mult=new Map;for(let a of rs){let x=a&proj;mult.set(x,(mult.get(x)||0)+1)}
    let graphWeight=0;for(let [x,w] of mult)for(let i=0;i<N;i++)if(proj&bit(i)){let y=x^bit(i);if(y>x&&mult.has(y))graphWeight+=Math.min(w,mult.get(y))}
    A(graphWeight<=22*rs.length,"weighted unit-distance graph edge bound");graphBoundChecks++;
   }
  }
  // One global sample, intentionally sparse to exercise local corner cases.
  let S=0n;for(let i=0;i<N;i++)if(rand(100)<Math.min(100,Math.ceil(60*W[i]/r)))S|=bit(i);
  globalSampleMarks+=pop(S);
  for(let {a,inter} of groups){
   if(inter.every(x=>(x&S)!==0n))continue;
   // Find a smallest local repair net exactly among the representative labels.
   let points=range(N).filter(i=>(a&bit(i))!==0n),best=points.length,win=a;
   A(points.length<=d+1,"at most one row hit per level for local enumeration");
   for(let sub=1;sub<2**points.length;sub++){
    let num=0,m=0n;for(let i=0;i<points.length;i++)if((sub>>i)&1){num++;m|=bit(points[i])}
    if(num>=best)continue;if(inter.every(x=>(x&m)!==0n)){best=num;win=m}
   }
   A(inter.every(x=>(x&win)!==0n),"exact local repair hits all its assigned intersections");localRepairChecks++;
   repairMarks+=pop(win&~S);S|=win;
  }
  for(let a of all){A((a&S)!==0n,"all weighted heavy actual dyadic queries hit after repairs");finalHeavyQueryChecks++}
  repBanks++;
 }
}
const result={banks,projectionCases,endpointControls,traceCountBounds,eligibilityScales,deepGroupWidths,ancestorGroupBounds,physicalZeroBracketClasses,maxGroupWidth,repBanks,reps,closeIntersectionChecks,graphBoundChecks,packingBoundChecks,localRepairChecks,finalHeavyQueryChecks,globalSampleMarks,repairMarks};if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
