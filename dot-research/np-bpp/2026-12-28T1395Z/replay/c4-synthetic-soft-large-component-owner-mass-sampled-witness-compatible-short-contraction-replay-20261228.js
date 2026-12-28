// Pure represented GF2 bounded support contraction acquisition control.
'use strict';const assert=require('node:assert/strict');
const pop=x=>{let n=0;while(x){x&=x-1;n++}return n},ix=(m,n)=>Array.from({length:n},(_,i)=>i).filter(i=>m>>i&1);
function basis(vs){let B=[];for(let x of vs)while(x){let j=31-Math.clz32(x);if(B[j])x^=B[j];else{B[j]=x;break}}return B}
const rank=vs=>basis(vs).filter(Boolean).length;
function reduce(x,B){for(let j=B.length-1;j>=0;j--)if((x>>j&1)&&B[j])x^=B[j];return x}
function canon(U){let B=basis(U);for(let i=0;i<B.length;i++)if(B[i])for(let j=i+1;j<B.length;j++)if((B[j]||0)>>i&1)B[j]^=B[i];return B.filter(Boolean)}
const key=U=>canon(U).join(',');
function dict(d,edges,extras=[]){let N=Array.from({length:d},(_,i)=>1<<i),R=[];for(let [a,b] of edges){let j=N.length;N.push((1<<a)|(1<<b));R.push((1<<a)|(1<<b)|(1<<j));}
 for(let v of extras){let j=N.length;N.push(v);R.push(v|(1<<j))}
 return {d,N,R}}
function UF(n){let p=Array.from({length:n},(_,i)=>i);function f(x){while(x!==p[x])x=p[x];return x}return {f,u(a,b){a=f(a);b=f(b);p[a]=b}}}
// Exact components independent check via fundamental circuits.
function compsIndependent(N){let n=N.length,uf=UF(n),B=[],C=[];
 for(let i=0;i<n;i++){let x=N[i],v=1<<i;while(x){let j=31-Math.clz32(x);if(B[j]){x^=B[j];v^=C[j];}else{B[j]=x;C[j]=v;break}}
  if(!x&&pop(v)>1){let ids=ix(v,n);for(let a of ids)uf.u(ids[0],a)}
 }
 let M=new Map;for(let i=0;i<n;i++){let r=uf.f(i);if(!M.has(r))M.set(r,[]);M.get(r).push(i)}
 return [...M.values()].map(a=>rank(a.map(i=>N[i]))).sort((a,b)=>a-b);
}
// Circuit decomposition of support of actual relation via fundamental basis while reading support.
function splitCircuits(N,R){let n=N.length,out=[];for(let S of R){while(S){let B=[],C=[],found=0;for(let i of ix(S,n)){let x=N[i],v=1<<i;while(x){let j=31-Math.clz32(x);if(B[j]){x^=B[j];v^=C[j]}else{B[j]=x;C[j]=v;break}}
 if(!x){found=v;break}}
 assert(found&&(found&S)===found);assert.equal(rank(ix(found,n).map(i=>N[i])),pop(found)-1);out.push(found);S^=found}}
 return out}
const splitCircuitsFixture=(()=>{let b=4,d=7,N=Array.from({length:d},(_,i)=>1<<i),R=[];for(let S of [15,113]){let j=N.length;N.push(S);R.push(S|(1<<j));}return {name:'twoLongCircuits',d,N,R,b,k:1}})();

function components(N,R){let n=N.length,C=splitCircuits(N,R),u=UF(n);for(let c of C){let a=ix(c,n);for(let i of a)u.u(a[0],i)}let m=new Map;for(let i=0;i<n;i++){let a=u.f(i);if(!m.has(a))m.set(a,[]);m.get(a).push(i)}let bigRank=Array(n).fill(0);for(let a of m.values()){let r=rank(a.map(i=>N[i]));a.forEach(i=>bigRank[i]=r)}return {C,bigRank};}
function compsFromN(N){let n=N.length,uf=UF(n),B=[],C=[];for(let i=0;i<n;i++){let x=N[i],v=1<<i;while(x){let j=31-Math.clz32(x);if(B[j]){x^=B[j];v^=C[j]}else{B[j]=x;C[j]=v;break}}if(!x&&pop(v)>1){let a=ix(v,n);a.forEach(i=>uf.u(a[0],i))}}let m=new Map;for(let i=0;i<n;i++){let j=uf.f(i);if(!m.has(j))m.set(j,[]);m.get(j).push(i)}let a=Array(n).fill(0);for(let v of m.values()){let r=rank(v.map(i=>N[i]));v.forEach(i=>a[i]=r)}return a}
function subspaces(d,k){let m=new Map;function go(U){let z=key(U);if(m.has(z))return;U=canon(U);m.set(z,U);if(U.length<k){let B=basis(U);for(let x=1;x<1<<d;x++)if(reduce(x,B))go([...U,x])}}go([]);return [...m.values()]}
function supports(N,U,R){let RR=R.slice();for(let x of U){ // use original coordinate axes (first d labels), support bounded only on these fixed states.
 RR.push(x);}return RR}
const data=[{name:'twoComponentsSoft',...dict(8,[[0,1],[1,2],[2,3],[3,4],[5,6],[6,7]]),b:2,k:1,eta:2},
 {name:'cycle6soft',...dict(6,[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0]]),b:2,k:2,eta:1},
 {name:'path6soft',...dict(6,[[0,1],[1,2],[2,3],[3,4],[4,5]]),b:2,k:2,eta:1},
 {name:'K5soft',...dict(5,[[0,1],[0,2],[0,3],[0,4],[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]]),b:2,k:2,eta:2},
 {name:'longSoft',d:7,N:[1,2,4,8,16,32,64,15,113],R:[15|128,113|256],b:4,k:1,eta:4}
];
let out=[];
for(let F of data){let {d,N,R,b,k,eta}=F,n=N.length,L=Math.max(3,b+1),owners=F.name==='longSoft'?N.map((_,i)=>1<<i):R,subs=subspaces(d,k),hidden=[];
 for(let H of subs){let Q=N.map(v=>reduce(v,basis(H))),rr=compsFromN(Q),bad=owners.map(s=>ix(s,n).some(i=>Q[i]&&rr[i]>b)),mass=bad.filter(Boolean).length;if(mass<=eta)hidden.push({H,Q,rr,bad,mass})}
 let states=0,paths=0,goodRows=0,maxW=0,maxSupport=0,properOnly=0;
 for(let U of subs){if(U.some(v=>pop(v)>b+1))continue;let B=basis(U),RR=supports(N,U,R),Q=N.map(v=>reduce(v,B)),{C,bigRank}=components(Q,RR);let bad=owners.map(s=>ix(s,n).some(i=>Q[i]&&bigRank[i]>b)),M=bad.filter(Boolean).length;if(M<=2*eta)continue;states++;
 for(let H of hidden){let HB=basis(H.H);if(!U.every(v=>!reduce(v,HB)))continue;paths++;let good=0;
  for(let oi=0;oi<owners.length;oi++)if(bad[oi]&&!H.bad[oi]){
   good++;goodRows++;let start=ix(owners[oi],n).find(i=>Q[i]&&bigRank[i]>b),W=C.find(c=>c>>start&1),chosen=[W];assert(W);
    while(rank(ix(W,n).map(i=>Q[i]))<=b){let c=C.find(c=>(c&W)&&((c|W)!==W));assert(c);chosen.push(c);W|=c;}
    let r=rank(ix(W,n).map(i=>Q[i]));maxW=Math.max(maxW,r);assert(r<=b+L-1);let bi=[];for(let i of ix(W,n))if(rank([...bi.map(j=>Q[j]),Q[i]])>bi.length)bi.push(i);
    let short=false,proper=false;
    for(let s=1;s<1<<bi.length;s++)if(pop(s)<=b+1){let v=ix(s,bi.length).reduce((a,j)=>a^N[bi[j]],0);maxSupport=Math.max(maxSupport,pop(s));if(!reduce(v,HB))short=true;}
    for(let c of chosen){for(let s=c;s;s=(s-1)&c){if(s===c)continue;let v=ix(s,n).reduce((a,j)=>a^N[j],0);assert(reduce(v,B));maxSupport=Math.max(maxSupport,pop(s));if(!reduce(v,HB))proper=true;}}
    assert(short||proper);if(!short&&proper)properOnly++;
  }
  assert(good>=M-eta&&2*good>=M);
 }
 }
 out.push({name:F.name,b,k,eta,subs:subs.length,hidden:hidden.length,states,paths,goodRows,maxW,maxSupport,properOnly});
}
console.log(JSON.stringify(out));
