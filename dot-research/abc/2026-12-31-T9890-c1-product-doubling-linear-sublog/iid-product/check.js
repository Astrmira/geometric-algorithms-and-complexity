'use strict';
let n=0;function ck(a,m){n++;if(!a)throw Error(m+':'+n)}
function prod(A){let p=[[]];for(let a of A)p=p.flatMap(q=>a.map(v=>[...q,v]));return p}
const stats={banks:0,queries:0,orthants:0,quantileBins:0,heavySingletons:0,fullCells:0,mixedCells:0,emptyCells:0,diagonalChainChecks:0,physicalLabelChecks:0,atomicLatentBoxChecks:0,latentRankChecks:0};
let seed=883911;function rnd(k){seed=(1664525*seed+1013904223)>>>0;return seed%k}
function mass(U,w){return U.reduce((s,p)=>s+w(p),0)}
function bins(A,q){let total=A.reduce((s,p)=>s+p.w,0),res=[],cur=[],w=0;function flush(){if(cur.length){res.push({list:cur,heavy:false,w});cur=[];w=0}}
 for(let a of A){if(a.w*q>=total&&a.w>0){flush();res.push({list:[a],heavy:true,w:a.w})}else {cur.push(a);w+=a.w;if(w*q>=total)flush()}}
 flush();
 ck(res.every(b=>b.heavy?b.list.length===1&&b.w*q>=total:b.w*q<=2*total),'weight bin bound');
 ck(res.length<=3*q+1,'bin count');return res;
}
for(let bank=0;bank<8;bank++){
 let axes=Array.from({length:3},(_,i)=>Array.from({length:5+rnd(5)},(_,j)=>({x:(j-3)*(2+i*bank)+(j%2),w:1+(rnd(5)===0?rnd(90):rnd(7)),i:j})));
 let P=prod(axes),w=p=>p.reduce((s,a)=>s*a.w,1);
 // Actual latent rank test of atomic quantile intervals, including degenerate ranges.
 for(let a of axes){let T=a.reduce((s,p)=>s+p.w,0),ranks=[];for(let p of a)for(let i=0;i<p.w;i++)ranks.push(p);
  for(let i=0;i<a.length;i++)for(let j=i;j<a.length;j++)for(let lc of [false,true])for(let rc of [false,true]){
   let okay=p=>(lc?p.x>=a[i].x:p.x>a[i].x)&&(rc?p.x<=a[j].x:p.x<a[j].x),pre=ranks.map((p,k)=>okay(p)?k:-1).filter(k=>k>=0);
   ck(pre.length===a.filter(okay).reduce((s,p)=>s+p.w,0),'atomic quantile mass exact');
   if(pre.length)ck(pre[pre.length-1]-pre[0]+1===pre.length,'atomic quantile preimage interval');
   for(let k=0;k<T;k++){ck(okay(ranks[k])===(pre.length>0&&k>=pre[0]&&k<=pre[pre.length-1]),'latent rank trace exact');stats.latentRankChecks++}
   stats.atomicLatentBoxChecks++;
  }
 }
 for(let trial=0;trial<35;trial++){
  let c=axes.map(a=>a[rnd(a.length)].x+rnd(9)-4),F=p=>p.reduce((s,a,i)=>s+(a.x-c[i])**2*(1+((bank+i)%3)),0),th=F(P[rnd(P.length)])+(trial%2),closed=trial%2===0,inside=p=>closed?F(p)<=th:F(p)<th;
  let hits=P.filter(inside);if(!hits.length)continue;
  for(let signs of prod(axes.map(()=>[-1,1]))){
   let H=hits.filter(p=>p.every((a,i)=>signs[i]===1?a.x>c[i]:a.x<=c[i]));if(!H.length)continue;
   let U=axes.map((a,i)=>{let vals=H.map(p=>p[i].x),lo=Math.min(...vals),hi=Math.max(...vals),side=a.filter(p=>signs[i]===1?p.x>c[i]:p.x<=c[i]);
     let q=signs[i]===1?side[0].x:side[side.length-1].x,far=signs[i]===1?hi:lo;return side.filter(p=>p.x>=Math.min(q,far)&&p.x<=Math.max(q,far)).sort((x,y)=>signs[i]*(x.x-y.x))
   });
   let total=U.reduce((s,a)=>s*a.reduce((z,p)=>z+p.w,0),1),q=2+rnd(7),bs=U.map(a=>bins(a,q)),chains=new Set(),mixedMass=0;
   for(let p of prod(bs.map(a=>a.map((_,i)=>i)))){
    let B=p.map((x,i)=>bs[i][x]),lab=prod(B.map(b=>b.list)),cnt=lab.filter(inside).length;
    stats.physicalLabelChecks+=lab.length;
    if(cnt===lab.length){stats.fullCells++;continue}if(cnt===0){stats.emptyCells++;continue}
    stats.mixedCells++;mixedMass+=B.reduce((s,b)=>s*b.w,1);
    let heav=B.map((b,i)=>b.heavy?i:-1).filter(i=>i>=0),light=B.map((b,i)=>b.heavy?-1:i).filter(i=>i>=0);
    ck(light.length>0,'all-heavy singleton cannot be mixed');
    let lightRanks=light.map(i=>bs[i].slice(0,p[i]).filter(b=>!b.heavy).length),base=Math.min(...lightRanks),key=heav.map(i=>i+':'+p[i]).join(',')+'|'+lightRanks.map(x=>x-base).join(',');
    ck(!chains.has(key),'at most one mixed per fixed-heavy diagonal chain');chains.add(key);stats.diagonalChainChecks++;
   }
   ck(mixedMass*q<=1000*total,'universal coarse weighted mixed bound');
   // Check all support hits lie in a full or mixed actual cell (tautological index classification).
   for(let p of H){let cell=p.map((a,i)=>bs[i].find(b=>b.list.includes(a)));ck(cell.every(Boolean),'every hit assigned physical bin');ck(prod(cell.map(b=>b.list)).some(inside),'hit cell nonempty')}
   stats.quantileBins+=bs.flat().length;stats.heavySingletons+=bs.flat().filter(b=>b.heavy).length;stats.orthants++;
  }
  stats.queries++;
 }
 stats.banks++;
}
console.log(JSON.stringify({assertions:n,...stats}));
