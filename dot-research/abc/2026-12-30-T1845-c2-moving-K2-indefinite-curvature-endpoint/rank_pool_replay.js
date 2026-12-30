"use strict";
const A=(x,m)=>{if(!x)throw Error(m)},key=(i,j)=>i<j?i+":"+j:j+":"+i;
let rnd=71931317;const rng=n=>{rnd=(Math.imul(rnd,1664525)+1013904223)>>>0;return (rnd>>>5)%n};
const result={banks:[],exactStrictTraces:0,shallowPairChecks:0,closePoolWitnesses:0,farPoolWitnesses:0,exceptionWitnesses:0,totalMembershipChecks:0,occupiedBinRankChecks:0,dominantDerivativeChecks:0,maxMembershipRatio:0};
function groups(labels,w,L,convex){
 let m=labels.length,E=w*w,B=4,FAR=128,RANK=L+2*B+7,covered=new Map(),mem=0,direct=0,poolCount=0,farCount=0;
 const mark=(i,j,cat)=>{if(i===j)return;let h=key(i,j);covered.set(h,(covered.get(h)||0)|cat)};
 const pool=(P,cat)=>{let V=[...new Set(P)];mem+=V.length;poolCount++;if(cat===2)farCount++;for(let a=0;a<V.length;a++)for(let b=a+1;b<V.length;b++)mark(V[a],V[b],cat)};
 const exc=(X,Y)=>{direct+=X.length*Y.length;for(let i of X)for(let j of Y)mark(i,j,4)};
 function narrow(P,D,fromEnd){
   if(P.length<=2*L)return {strip:[],exception:P.slice()};
   let j=fromEnd?P.length-L-1:L,k0=labels[P[j]],sign=fromEnd?-1:1;
   let exceptional=fromEnd?P.slice(-L):P.slice(0,L),core=fromEnd?P.slice(0,-L):P.slice(L);
   let strip=core.filter(i=>sign*(labels[i]-k0)>=0&&sign*(labels[i]-k0)*D<=16*E);
   return {strip,exception:exceptional}
 }
 function pair(P,Q){
   if(!P.length||!Q.length)return;
   let D=labels[Q[0]]-labels[P[P.length-1]];
   if(D<=FAR*w){pool([...P,...Q],1);return}
   for(let side of [0,1]){
     let X=side?Q:P,Y=side?P:Q;
     for(let end of [false,true]){
       let {strip,exception}=narrow(X,D,end);exc(exception,Y);if(strip.length)pool([...strip,...Y],2)
     }
   }
 }
 const all=Array.from({length:m},(_,i)=>i);
 if(convex){
  if(m<=2*L){pool(all,4);return {covered,mem,direct,poolCount,farCount,RANK}}
  let X=[...all.slice(0,L),...all.slice(-L)],core=all.slice(L,-L);
  exc(X,all);
  let low=labels[L],high=labels[m-L-1],P=core.filter(i=>labels[i]<=low+B*w),Q=core.filter(i=>labels[i]>=high-B*w);
  if(!P.length||!Q.length){pool(P.length?P:Q,1)}else if(labels[Q[0]]-labels[P[P.length-1]]<=FAR*w){pool([...P,...Q],1)}else{pool(P,1);pool(Q,1);pair(P,Q)}
 }else{
  let bs=new Map();for(let i of all){let k=Math.floor(labels[i]/w);if(!bs.has(k))bs.set(k,[]);bs.get(k).push(i)}
  let bb=[...bs.values()];for(let i=0;i<bb.length;i++){pool(bb[i],1);for(let j=i+1;j<bb.length&&j-i<=RANK;j++)pair(bb[i],bb[j])}
 }
 A(mem<=12*(2*RANK+1)*m,'bounded total memberships bound, independent of physical bin count');
 return {covered,mem,direct,poolCount,farCount,RANK}
}
for(let bank=0;bank<15;bank++){
 let w=[16,32,64,128,256][bank%5],E=w*w,labels=[];
 if(bank%3===0){for(let j=-14;j<=14;j++){let center=j*300*w+(j%5)*17*w;for(let z=0;z<1+(rng(8));z++)labels.push(center+(rng(19)-9)*Math.floor(w/8));if(j%3===0)labels.push(center,center)}}
 else if(bank%3===1){for(let j=-45;j<=45;j++){let center=j*7*w;for(let z=0;z<1+rng(4);z++)labels.push(center+(rng(11)-5)*Math.floor(w/8))}for(let j=0;j<30;j++)labels.push(-10000*w+Math.floor((j%9)*w/16),10000*w-Math.floor((j%12)*w/16))}
 else{for(let j=-40;j<=40;j++)for(let z=0;z<1+rng(5);z++)labels.push(j*Math.floor(w/3)+(rng(15)-7)*Math.floor(w/16));labels.push(...Array(10).fill(0),...Array(8).fill(w))}
 labels.sort((a,b)=>a-b);let m=labels.length,pivots=[];for(let i=0;i<m-1;i+=Math.max(1,Math.floor(m/80))){pivots.push(labels[i],Math.floor((labels[i]+labels[i+1])/2))}
 for(let j=0;j<100;j++)pivots.push(labels[0]+rng(labels[m-1]-labels[0]+1));
 let bankCount={bank,w,labels:m,distinct:new Set(labels).size,traces:0,pairs:0,farWitnesses:0,pools:0,farPools:0};
 for(let L of [2,3,5,8])for(let sign of [-1,1]){
   let conv=sign===1,G=groups(labels,w,L,conv);result.totalMembershipChecks++;result.maxMembershipRatio=Math.max(result.maxMembershipRatio,G.mem/m);bankCount.pools+=G.poolCount;bankCount.farPools+=G.farCount;
   for(let p of pivots)for(let k=2;k<=L;k++){
     let a=-2*sign*p,noise=labels.map(()=>rng(2*E+1)-E),vals=labels.map((t,i)=>sign*t*t+a*t+noise[i]);
     let ord=Array.from({length:m},(_,i)=>i).sort((i,j)=>vals[j]-vals[i]||i-j);
     if(vals[ord[k-1]]===vals[ord[k]])continue;let cut=vals[ord[k-1]]+vals[ord[k]],hit=ord.slice(0,k);
     A(hit.every(i=>2*vals[i]>cut)&&ord.slice(k).every(i=>2*vals[i]<cut)&&noise.every(v=>Math.abs(v)<=E),'actual strict perturbed convex/concave test with exact count');result.exactStrictTraces++;bankCount.traces++;
     for(let i=0;i<hit.length;i++)for(let j=i+1;j<hit.length;j++){
       let x=hit[i],y=hit[j],k0=key(x,y),cat=G.covered.get(k0)||0;A(cat!==0,'all actual shallow pairs covered by bounded-membership pools, bank='+bank+',L='+L+',conv='+conv+',pair='+k0);
       result.shallowPairChecks++;bankCount.pairs++;if(cat&1)result.closePoolWitnesses++;if(cat&2){result.farPoolWitnesses++;bankCount.farWitnesses++}if(cat&4)result.exceptionWitnesses++;
       let gap=Math.abs(labels[x]-labels[y]);if(gap>128*w){let dx=2*sign*labels[x]+a,dy=2*sign*labels[y]+a;A(Math.max(Math.abs(dx),Math.abs(dy))>=gap,'actual far pair derivative difference');result.dominantDerivativeChecks++}
       if(!conv){let lo=Math.min(labels[x],labels[y]),hi=Math.max(labels[x],labels[y]);if(hi-lo>=2*4*w){let inner=labels.map((t,i)=>[t,i]).filter(([t])=>t>=lo+4*w&&t<=hi-4*w);A(inner.every(([,i])=>2*vals[i]>cut),'all sufficiently interior labels of concave co-hit pair forced actual hits');result.occupiedBinRankChecks++}}
     }
   }
 }
 result.banks.push(bankCount)
}
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
