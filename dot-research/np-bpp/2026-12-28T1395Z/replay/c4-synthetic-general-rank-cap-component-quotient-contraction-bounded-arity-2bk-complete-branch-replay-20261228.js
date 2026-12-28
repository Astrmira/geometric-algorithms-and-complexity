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
const data=[splitCircuitsFixture,
 {name:'path5',...dict(5,[[0,1],[1,2],[2,3],[3,4]]),b:2,k:1},
 {name:'cycle6',...dict(6,[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0]]),b:2,k:2},
 {name:'K6fail',...dict(6,Array.from({length:6},(_,i)=>Array.from({length:6-i-1},(_,j)=>[i,i+j+1])).flat()),b:3,k:2},
 {name:'star6',...dict(6,[[0,1],[0,2],[0,3],[0,4],[0,5]],[0,2]),b:1,k:1},
 {name:'path7cap4',...dict(7,[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6]]),b:4,k:2}
];
let out=[];
for(let F of data){let {d,N,R,b,k}=F,n=N.length,L=Math.max(3,b+1),seenBrute=new Map;
 const rec=(U)=>{let z=key(U);if(seenBrute.has(z))return;let P=canon(U),B=basis(P),Q=N.map(v=>reduce(v,B)),C=compsIndependent(Q),good=Math.max(...C)<=b;seenBrute.set(z,{P,Q,C,good});if(P.length<k)for(let x=1;x<1<<d;x++)if(reduce(x,B))rec([...P,x])};rec([]);
 let good=[...seenBrute.values()].filter(x=>x.good),calls=0,witnessChecks=0,hiddenChecks=0,maxW=0,maxSupport=0,branches=0,seen=new Set,found=null;
 function search(U,RR){const z=key(U);if(seen.has(z))return;seen.add(z);calls++;let P=canon(U),B=basis(P),Q=N.map(v=>reduce(v,B));assert.equal(rank(RR),n-rank(Q));assert(RR.every(r=>pop(r)<=L));
  let circuits=splitCircuits(Q,RR),uf=UF(n);for(let c of circuits){let a=ix(c,n);for(let i of a)uf.u(a[0],i)}
  let mm=new Map;for(let i=0;i<n;i++){let r=uf.f(i);if(!mm.has(r))mm.set(r,[]);mm.get(r).push(i)}let cs=[...mm.values()].map(a=>({a,r:rank(a.map(i=>Q[i]))}));assert.deepEqual(cs.map(x=>x.r).sort((a,b)=>a-b),compsIndependent(Q));
  let big=cs.find(x=>x.r>b);if(!big){found=P;return}if(P.length===k)return;
  let W=circuits.find(c=>c&(1<<big.a[0]));assert(W);while(rank(ix(W,n).map(i=>Q[i]))<=b){let c=circuits.find(c=>(c&W)&&((c|W)!==W));assert(c);W|=c;}
  let r=rank(ix(W,n).map(i=>Q[i]));assert(r>b&&r<=b+L-1);maxW=Math.max(maxW,r);witnessChecks++;
  let bi=[];for(let i of ix(W,n))if(rank([...bi.map(j=>Q[j]),Q[i]])>bi.length)bi.push(i);assert.equal(bi.length,r);
  let candidates=[];for(let s=1;s<1<<bi.length;s++)if(pop(s)<=b+1){let m=0,x=0;for(let j of ix(s,bi.length)){m|=1<<bi[j];x^=N[bi[j]];}assert(reduce(x,B));candidates.push({m,x});maxSupport=Math.max(maxSupport,pop(s))}
  for(let H of good){let HB=basis(H.P);if(P.every(u=>!reduce(u,HB))){assert(candidates.some(v=>!reduce(v.x,HB)));hiddenChecks++}}
  for(let c of candidates){branches++;search([...P,c.x],[...RR,c.m]);if(found)return;}
 }
 search([],R);assert.equal(!!found,good.length>0);if(found)assert(Math.max(...compsIndependent(N.map(v=>reduce(v,basis(found)))))<=b);
 out.push({name:F.name,d,n,b,k,brute:seenBrute.size,good:good.length,calls,witnessChecks,hiddenChecks,branches,maxW,maxSupport,found});
}
console.log(JSON.stringify(out));
