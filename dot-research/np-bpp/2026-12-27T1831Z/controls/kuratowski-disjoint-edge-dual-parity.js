'use strict';
function permutations(a){if(a.length===0)return [[]];const out=[];for(let i=0;i<a.length;i++)for(const p of permutations(a.slice(0,i).concat(a.slice(i+1))))out.push([a[i],...p]);return out}
function rank(rows,m){let a=rows.slice(),r=0;for(let j=0;j<m;j++){let i=r;while(i<a.length&&!(a[i]&(1<<j)))i++;if(i===a.length)continue;[a[r],a[i]]=[a[i],a[r]];for(let k=r+1;k<a.length;k++)if(a[k]&(1<<j))a[k]^=a[r];r++}return r}
function crossing(e,f,pos){let [a,b]=e.map(v=>pos[v]).sort((x,y)=>x-y),[c,d]=f.map(v=>pos[v]).sort((x,y)=>x-y);return Number((a<c&&c<b&&b<d)||(c<a&&a<d&&d<b))}
function check(name,n,edges){
 const disjoint=(e,f)=>!e.some(x=>f.includes(x)),T=edges.map(e=>edges.reduce((a,f,j)=>a|(disjoint(e,f)?1<<j:0),0));
 const r=rank(T,edges.length);let orders=0;for(const order of permutations(Array.from({length:n},(_,i)=>i))){let pos=[];order.forEach((v,i)=>pos[v]=i);let parity=0;for(let i=0;i<edges.length;i++)for(let j=i+1;j<edges.length;j++)if(disjoint(edges[i],edges[j]))parity^=crossing(edges[i],edges[j],pos);if(parity!==1)throw Error(name+" parity");orders++}
 // Each base edge subdivided once; deterministic 4 orders. Check actual edge pair sums.
 let paths=edges.map(([a,b],i)=>[[a,n+i],[n+i,b]]),M=n+edges.length;
 const orderList=[Array.from({length:M},(_,i)=>i),Array.from({length:M},(_,i)=>M-1-i),Array.from({length:M},(_,i)=>(i*7)%M),Array.from({length:M},(_,i)=>(i*11)%M)].filter(a=>new Set(a).size===M);
 for(const order of orderList){let pos=[];order.forEach((v,i)=>pos[v]=i);let parity=0;for(let i=0;i<edges.length;i++)for(let j=i+1;j<edges.length;j++)if(disjoint(edges[i],edges[j])){let p=0;for(const e of paths[i])for(const f of paths[j])p^=crossing(e,f,pos);if(p!==crossing(edges[i],edges[j],pos))throw Error("subdivision pair");parity^=p}if(!parity)throw Error("subdivision parity")}
 return {name,baseVertices:n,baseEdges:edges.length,dualRank:r,allOrders:orders,subdivisionOrders:orderList.length,allPass:true};
}
const e5=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)e5.push([i,j]);const e33=[];for(let i=0;i<3;i++)for(let j=3;j<6;j++)e33.push([i,j]);
const output=[check("K5",5,e5),check("K3,3",6,e33)];if(typeof console!=="undefined")console.log(JSON.stringify(output,null,2));output;
