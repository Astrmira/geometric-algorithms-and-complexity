"use strict";
// Four-site order-only, exact integer proof of the fixed phase half-cycle.
// It enumerates all compatible linear orders (at most 24) of the four
// directions appearing in the arc pair, then each of the five step vertices.
function replay(){
 const labels=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)labels.push([i,j]);
 const tris=[[0,1,2],[0,1,3],[0,2,3],[1,2,3]];
 const idx=(a,b)=>labels.findIndex(t=>t[0]===Math.min(a,b)&&t[1]===Math.max(a,b));
 const perms=a=>a.length?a.flatMap((v,i)=>perms(a.filter((_,j)=>j!==i)).map(x=>[v,...x])):[[]];
 const pairs=[[idx(0,1),idx(2,3)],[idx(0,2),idx(1,3)],[idx(0,3),idx(1,2)]];
 const out=[];
 // Quadruple convex with projection order: all-equal or one middle sign change.
 for(const signs of [[1,1,1,1],[-1,-1,-1,-1],[1,1,-1,-1],[-1,-1,1,1]]){
  const rank=new Map(),adj=Array.from({length:6},()=>new Set());
  for(let j=0;j<4;j++){
   const [a,b,c]=tris[j],order=[idx(a,b),idx(a,c),idx(b,c)];
   if(signs[j]<0)order.reverse();
   for(let i=0;i<2;i++)for(let k=i+1;k<3;k++){
    rank.set(order[i]+","+order[k],1);rank.set(order[k]+","+order[i],0);adj[order[i]].add(order[k]);
   }
  }
  for(let k=0;k<6;k++)for(let i=0;i<6;i++)if(adj[i].has(k))for(const j of adj[k])adj[i].add(j);
  const counts={},arcs=[];let orders=0,stepVertices=0;
  for(let a=0;a<3;a++)for(let b=0;b<3;b++)if(a!==b){
   const [i,t]=pairs[a];
   for(const [p,r] of [pairs[b],pairs[b].slice().reverse()]){
    const vals=[];
    for(const q of perms([i,t,p,r])){
     let ok=true;for(let z=0;z<4;z++)for(let w=z+1;w<4;w++)if(adj[q[w]].has(q[z]))ok=false;
     if(!ok)continue;orders++;
     for(let k=0;k<=4;k++){
      const x=Object.fromEntries(q.map((n,j)=>[n,+(j>=k)]));
      vals.push(x[i]-x[t]+x[p]-x[r]+rank.get(i+","+p)-rank.get(r+","+t));stepVertices++;
     }
    }
    if(!vals.length)throw Error("empty direction order");
    const lo=Math.min(...vals),hi=Math.max(...vals);
    const j=[-1,0].find(j=>2*j<=lo&&hi<=2*j+2);
    if(j===undefined)throw Error("phase crosses periodic boundary");
    counts[lo+","+hi]=(counts[lo+","+hi]||0)+1;
    arcs.push({i:labels[i],t:labels[t],p:labels[p],r:labels[r],lo,hi,phaseCell:j});
   }
  }
  if(arcs.length!==12)throw Error("incomplete arc list");
  out.push({signs,counts,orders,stepVertices,arcs});
 }
 return {cases:out.length,arcCases:out.reduce((s,x)=>s+x.arcs.length,0),compatibleOrders:out.reduce((s,x)=>s+x.orders,0),stepVertices:out.reduce((s,x)=>s+x.stepVertices,0),out};
}
if(typeof module!=="undefined"&&typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(replay(),null,2));
