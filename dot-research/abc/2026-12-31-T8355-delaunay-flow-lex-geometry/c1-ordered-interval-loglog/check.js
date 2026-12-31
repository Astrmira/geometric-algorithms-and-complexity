"use strict";
const ok=(x,m)=>{if(!x)throw Error(m)},abs=x=>x<0n?-x:x,dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),dif=(a,b)=>a.map((x,i)=>x-b[i]),det=(a,b)=>a[0]*b[1]-a[1]*b[0],sgn=x=>x<0n?-1:x>0n?1:0;
let state=923154;function rng(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state}
function orient(A,a,b,w){return sgn(det(dif(A[b],A[a]),dif(A[w],A[a])))}
const out={stocks:0,canonicalNodes:0,globalSeeds:0,samples:0,nodeDirections:0,physicalEverHullEdges:0,physicalMaxConflictIdentities:0,actualFixedSeedTailStops:0,intervalQueries:0,actualMissedIntervalQueries:0,canonicalLcaSplits:0,actualHalfplaneParts:0,actualHitCoverage:0,fourListPigeonhole:0,rectangleEmbeddingSigns:0,rectangleTraceControls:0};
for(let bank=0;bank<4;bank++){
 let n=64+bank*7,k=16+bank*2,A=Array.from({length:n},(_,i)=>{let t=BigInt(i-Math.floor(n/2));return [t,t*t]});for(let i=n-1;i>0;i--){let j=rng()%(i+1);[A[i],A[j]]=[A[j],A[i]]}
 let nodes=[],seeds=new Set;
 function build(lo,hi){let a={lo,hi,id:nodes.length};nodes.push(a);for(let i=lo;i<Math.min(hi+1,lo+3);i++)seeds.add(i);for(let i=Math.max(lo,hi-2);i<=hi;i++)seeds.add(i);
  if(hi-lo+1>Math.floor(k/2)){let mid=Math.floor((lo+hi)/2);a.left=build(lo,mid);a.right=build(mid+1,hi)}return a}
 let root=build(0,n-1);ok(nodes.length<=16*n/k+4,"canonical node count");out.canonicalNodes+=nodes.length;out.globalSeeds+=seeds.size;out.stocks++;
 for(let sample=0;sample<5;sample++){
  let S=new Set(seeds);if(sample>0)for(let i=0;i<n;i++)if(rng()%k<sample)S.add(i);
  let catalog=new Map();
  for(let node of nodes){let L=Array.from({length:node.hi-node.lo+1},(_,i)=>node.lo+i);
   for(let rev of [0,1]){
    let order=rev?[...L].reverse():L;if(order.length<3)continue;
    ok(order.slice(0,3).every(i=>S.has(i)),"fixed physical directional seeds");
    let all=[];
    for(let a=0;a<order.length;a++)if(S.has(order[a]))for(let b=a+1;b<order.length;b++)if(S.has(order[b]))for(let sign of [-1,1]){
      let outside=order.map(i=>orient(A,order[a],order[b],i)===sign),birth=Math.max(2,b);if(outside.some((v,i)=>v&&i<=birth&&S.has(order[i])))continue;
      let stop=outside.findIndex((v,i)=>v&&i>birth&&S.has(order[i]));if(stop<0)stop=order.length;
      let C=new Set(order.filter((i,j)=>j<stop&&outside[j])),ever=new Set;
      for(let t=birth;t<stop;t++){let valid=!outside.some((v,j)=>v&&j<=t&&S.has(order[j]));ok(valid,"independently actual hull edge active during its life");
       for(let j=0;j<=t;j++)if(outside[j])ever.add(order[j]);}
      ok(ever.size===C.size&&[...ever].every(i=>C.has(i)),"true maximal conflict list including fixed-seed stop");out.physicalMaxConflictIdentities++;
      if(stop<order.length&&seeds.has(order[stop]))out.actualFixedSeedTailStops++;
      all.push({a:order[a],b:order[b],birth,stop,sign,C});
    }
    ok(all.length<=2*order.filter(i=>S.has(i)).length-3,"true ever-born oriented hull edge bound");
    catalog.set(node.id+":"+rev,{order,all});out.nodeDirections++;out.physicalEverHullEdges+=all.length;
   }
  }
  for(let query=0;query<110;query++){let lo=rng()%n,hi=rng()%n;if(lo>hi){[lo,hi]=[hi,lo]}let dir=[BigInt(rng()%241)-120n,BigInt(rng()%241)-120n];if(dir.every(x=>!x))dir=[1n,0n];let cutoff=null;
   for(let i=lo;i<=hi;i++)if(S.has(i)){let q=dot(A[i],dir);if(cutoff===null||q>cutoff)cutoff=q}if(cutoff===null)cutoff=-10000000n;cutoff+=BigInt(rng()%5);
   let hits=[];for(let i=lo;i<=hi;i++)if(dot(A[i],dir)>cutoff)hits.push(i);
   out.intervalQueries++;if(!hits.length)continue;out.actualMissedIntervalQueries++;
   let cur=root;while(cur.left&&(hi<=cur.left.hi||lo>=cur.right.lo))cur=hi<=cur.left.hi?cur.left:cur.right;
   if(!cur.left){ok(hi-lo+1<=Math.floor(k/2),"contained interval cannot be k-heavy");continue}
   out.canonicalLcaSplits++;
   let allC=[];
   for(let [node,rev] of [[cur.left,1],[cur.right,0]]){
    let {order,all}=catalog.get(node.id+":"+rev)||{order:[],all:[]},len=rev?cur.left.hi-lo+1:hi-cur.right.lo+1,part=hits.filter(i=>node.lo<=i&&i<=node.hi);
    ok(order.slice(0,len).every(i=>lo<=i&&i<=hi),"canonical prefix/suffix exact label segment");
    if(!part.length)continue;ok(len>=3,"short seeded prefix cannot miss real hits");
    let s=-1,M=null;for(let i of order.slice(0,len))if(S.has(i)){let q=dot(A[i],dir);if(M===null||q>M){M=q;s=i}}
    let L=all.filter(e=>e.birth<=len-1&&len-1<e.stop&&(e.a===s||e.b===s));ok(L.length===2,"two active incident true hull edges");
    for(let i of part){ok(L.some(e=>e.C.has(i)),"actual child missed hit in its physical max conflict lists");out.actualHitCoverage++}
    allC.push(...L.map(e=>e.C));out.actualHalfplaneParts++;
   }
   ok(allC.length<=4&&hits.every(i=>allC.some(C=>C.has(i))),"exact four genuine conflict cover");
   ok(Math.max(...allC.map(C=>hits.filter(i=>C.has(i)).length))*4>=hits.length,"physical four-list pigeonhole");out.fourListPigeonhole++;
  }
  out.samples++;
 }
 // Actual 2D rectangles on (rank, y), with y permuted integer parameters, and their exact planar parabola halfplane images.
 let Y=A.map(p=>p[0]);for(let i=0;i<240;i++){let lo=rng()%n,hi=rng()%n;if(lo>hi)[lo,hi]=[hi,lo];let a=BigInt(rng()%n)-BigInt(Math.floor(n/2)),b=BigInt(rng()%n)-BigInt(Math.floor(n/2));if(a>b)[a,b]=[b,a];let closed=!!(rng()%2);
  for(let j=0;j<n;j++){let y=Y[j],p=A[j],geom=p[1]-(a+b)*p[0]+a*b;let original=lo<=j&&j<=hi&&(closed?(a<=y&&y<=b):(a<y&&y<b)),image=lo<=j&&j<=hi&&(closed?geom<=0n:geom<0n);
   ok(original===image,"true rectangle vs interval physical parabola halfplane");out.rectangleEmbeddingSigns++}
  out.rectangleTraceControls++;
 }
}
console.log({complete:true,...out});