// Standalone Node.js, no dependencies.
const run=function(){
"use strict";
const ck=(ok,s)=>{if(!ok)throw Error(s)}, bit=(x,i)=>(x>>>i)&1, pc=x=>{let r=0;for(;x;x&=x-1)r++;return r}, one=x=>31-Math.clz32(x), key=(a,b)=>a<b?a*32+b:b*32+a;
let stats={networks:0,loopFree:0,withSquares:0,withThickAndRigid:0,thickSites:0,starCells:0,checkedRigidEdges:0}, by={};
function net(n,t,w){
  stats.networks++;let k=n+t,N=2*k,R=Array.from({length:N},(_,i)=>1<<i),G=Array(k).fill(0),direct=new Set();
  for(let [p,q] of w){R[p]|=1<<(q^1);R[q]|=1<<(p^1);let a=p>>1,b=q>>1;G[a]|=1<<b;G[b]|=1<<a;if(a<n&&b<n)direct.add(key(a,b))}
  for(let l=0;l<N;l++)for(let i=0;i<N;i++)if(bit(R[i],l))R[i]|=R[l];
  let H=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(bit(R[2*i],2*j+1))H[i]|=1<<j;
  if(H.some((v,i)=>bit(v,i)))return;
  stats.loopFree++;
  let branches=Array.from({length:n},(_,i)=>1<<i),singletons=new Map(),chosen=0,th=0;
  for(let h=n;h<k;h++){
    let p=2*h,A=0,B=0;for(let j=0;j<n;j++){if(bit(R[2*j],p))A|=1<<j;if(bit(R[p],2*j+1))B|=1<<j;ck(bit(R[p],2*j+1)===bit(R[2*j],p+1),"complement reversal")}
    if(!A||!B)continue;ck(!(A&B),"disjoint sides");
    let x=pc(A),y=pc(B);
    if(x>1&&y>1){th++;continue}
    let owner=x===1?one(A):one(B);chosen|=1<<owner;
    if(x===1&&y===1){let q=key(one(A),one(B));singletons.set(q,(singletons.get(q)||0)|(1<<h))}
    else{branches[owner]|=1<<h;stats.starCells++}
  }
  stats.thickSites+=th;
  function flood(S,permit){let F=S;for(;;){let Q=F;for(let i=0;i<k;i++)if(bit(F,i))Q|=G[i]&permit;if(Q===F)return Q;F=Q}}
  for(let i=0;i<n;i++)ck(flood(1<<i,branches[i])===branches[i],"disconnected star cell");
  let sq=0,rig=0,rigids=[];
  for(let a=0;a<n;a++)for(let b=0;b<a;b++)if(bit(H[a],b)){
    let inSq=false;for(let z=0;z<n;z++)if(z!==b&&bit(H[a],z)&&((H[z]&H[b])&~(1<<a)))inSq=true;
    if(inSq){sq++;continue}
    let edge=key(a,b),S=branches[a]|branches[b]|(singletons.get(edge)||0);
    ck(!!(flood(branches[a],S)&branches[b]),"missing minor connector");
    if(!direct.has(edge)){ck(bit(chosen,a)||bit(chosen,b),"missing thin star owner");rigids.push([a,b])}
    stats.checkedRigidEdges++;rig++
  }
  if(sq)stats.withSquares++;if(rig&&th)stats.withThickAndRigid++;
  let cover=n;for(let S=0;S<(1<<n);S++)if(pc(S)<cover&&rigids.every(([a,b])=>bit(S,a)||bit(S,b)))cover=pc(S);
  ck(cover+th<=t,"thick-plus-vertex-cover bound");
}
function each(n,t,allowOld,allowBoth){
 let OW=[];if(allowOld)for(let i=0;i<n;i++)for(let j=0;j<i;j++)OW.push([2*i,2*j]);let HW=[];for(let i=0;i<t;i++)for(let j=0;j<i;j++)for(let a=0;a<2;a++)for(let b=0;b<2;b++)HW.push([2*(n+i)+a,2*(n+j)+b]);
 let old=stats.networks,radix=allowBoth?4:3;for(let conf=0;conf<radix**(n*t);conf++){
   let x=conf,w=[];for(let i=0;i<n;i++)for(let j=0;j<t;j++){let f=x%radix;x=Math.floor(x/radix);if(f&1)w.push([2*i,2*(n+j)]);if(f&2)w.push([2*i,2*(n+j)+1])}
   for(let z=0;z<2**(OW.length+HW.length);z++){let zW=w.slice();OW.concat(HW).forEach((e,i)=>{if(bit(z,i))zW.push(e)});net(n,t,zW)}
 }
 by[[n,t,allowOld,allowBoth].join("/")]=stats.networks-old;
}
each(4,1,true,true);each(3,2,false,true);each(4,2,false,false);
let seed=0x1cc779ac;function rnd(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/2**32}
for(let s=0;s<5000;s++){
 let n=5+s%3,t=2+s%4,w=[];for(let i=0;i<n;i++)for(let j=0;j<i;j++)if(rnd()<.11)w.push([2*i,2*j]);for(let i=0;i<n;i++)for(let h=0;h<t;h++)if(rnd()<.37)w.push([2*i,2*(n+h)+(rnd()<.5?1:0)]);for(let h=0;h<t;h++)for(let g=0;g<h;g++)if(rnd()<.38)w.push([2*(n+h)+(rnd()<.5?1:0),2*(n+g)+(rnd()<.5?1:0)]);
 net(n,t,w)
}
let subgroups={},families=0,truths=0;
for(let mask=0;mask<1024;mask++){
 let n=5,ed=[],j=0;for(let u=0;u<n;u++)for(let v=0;v<u;v++,j++)if(bit(mask,j))ed.push([u,v]);
 let ne=ed.length,nb=n+ne,P=Array.from({length:n},(_,i)=>i);function root(x){while(x!==P[x])x=P[x];return x}for(let [u,v] of ed){P[root(u)]=root(v)}let vcs={},ecs={};for(let u=0;u<n;u++){let c=root(u);vcs[c]=(vcs[c]||0)+1}for(let [u,v] of ed){let c=root(u);ecs[c]=(ecs[c]||0)+1}
 let formula=Object.keys(vcs).reduce((r,c)=>r+Math.min(vcs[c],ecs[c]||0),0),price=Infinity,best=[];
 for(let S=0;S<(1<<n);S++){let C=[];for(let u=0;u<n;u++)if(bit(S,u))C.push(u);ed.forEach(([u,v],j)=>{if(!bit(S,u)||!bit(S,v))C.push(n+j)});if(C.length<price){price=C.length;best=C}}
 ck(price===formula,"subdivision independent cover optimum");
 let H=Array.from({length:nb},()=>new Set()),w=[],rep=new Map();for(let [i,v] of best.entries()){rep.set(v,2*(nb+i));w.push([2*v,2*(nb+i)+1])}ed.forEach(([u,v],j)=>{for(let a of [u,v]){let b=n+j;H[a].add(b);H[b].add(a);w.push([rep.get(a)??2*a,rep.get(b)??2*b])}});
 let adj=Array.from({length:2*(nb+best.length)},()=>[]);for(let [x,y] of w){ck((x>>1)>=nb||(y>>1)>=nb,"forbidden direct wire");adj[x].push(y^1);adj[y].push(x^1)}
 for(let u=0;u<nb;u++){let seen=new Set([2*u]),q=[2*u];for(let p=0;p<q.length;p++)for(let x of adj[q[p]])if(!seen.has(x)){seen.add(x);q.push(x)}for(let v=0;v<nb;v++){ck(seen.has(2*v+1)===H[u].has(v),"subdivision extension changed a row");truths++}}
 families++;subgroups[price]=(subgroups[price]||0)+1;
}
return {enumerated:by,randomSeed:"0x1cc779ac",randomNetworks:5000,stats,subdivisionGraphs:families,independentProjectionComparisons:truths,subdivisionPriceHistogram:subgroups}
};
console.log(JSON.stringify(run(), null, 2));
