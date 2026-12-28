"use strict";
// Independent finite typed cubic graph switch replay. No SAT or gap claim.
function run(seed,L,g,split){
 let s=seed>>>0;const rng=()=>{s^=s<<13;s^=s>>>17;s^=s<<5;return s>>>0;};
 const n=4,N=n*L,E=[];
 for(let a=0;a<n;a++)for(let r=0;r<n;r++)if(a!==r){
   const arr=Array.from({length:L},(_,i)=>i);
   const sizes=split?[L/2,L/2]:[L];let off=0;
   for(const z of sizes){for(let j=z-1;j>0;j--){let k=rng()%(j+1);[arr[off+j],arr[off+k]]=[arr[off+k],arr[off+j]];}off+=z;}
   for(let i=0;i<L;i++)E.push({a:a*L+i,r:N+r*L+arr[i],type:a*n+r});
 }
 function adj(){const A=Array.from({length:2*N},()=>[]);E.forEach(({a,r},i)=>{A[a].push([r,i]);A[r].push([a,i]);});if(A.some(x=>x.length!==3))throw Error("not cubic");return A;}
 function cycles(A){const C=new Map();for(let st=0;st<A.length;st++){const dfs=(u,vs,es)=>{if(es.length>=g-1)return;for(const [v,i] of A[u]){if(es.length&&i===es[es.length-1])continue;if(v===st&&es.length>=3){const z=[...es,i].sort((a,b)=>a-b), key=z.join(",")+":"+z.map(j=>E[j].a+"-"+E[j].r).join(";");C.set(key,z);}else if(v>st&&!vs.includes(v))dfs(v,[...vs,v],[...es,i]);}};dfs(st,[st],[]);}return C;}
 function dist(A,roots){const d=Array(A.length).fill(Infinity),q=[];for(const v of roots){d[v]=0;q.push(v);}for(let i=0;i<q.length;i++)for(const[v]of A[q[i]])if(d[v]===Infinity){d[v]=d[q[i]]+1;q.push(v);}return d;}
 function comps(A){const cs=[],seen=new Set();for(let v=0;v<A.length;v++)if(!seen.has(v)){let c=[v];seen.add(v);for(let i=0;i<c.length;i++)for(const[w]of A[c[i]])if(!seen.has(w)){seen.add(w);c.push(w);}cs.push(c);}return cs;}
 function swap(i,j){if(E[i].type!==E[j].type)throw Error("wrong type");[E[i].r,E[j].r]=[E[j].r,E[i].r];}
 let A=adj(),C=cycles(A),initial=C.size,steps=0,merges=0,missing=false,cycleChecks=0,initialComponents=comps(A).length;const initialBad=new Set([...C.values()].flat()),typeBad={};for(const id of initialBad)typeBad[E[id].type]=(typeBad[E[id].type]||0)+1;
 while(C.size){const [i]=[...C.values()][0];const e=E[i],bad=new Set([...C.values()].flat()),d=dist(A,[e.a,e.r]);let j=E.findIndex((f,id)=>f.type===e.type&&!bad.has(id)&&d[f.a]>=g&&d[f.r]>=g);
 if(j<0){missing=true;break;}swap(i,j);A=adj();const D=cycles(A);if(D.size>=C.size||[...D.keys()].some(k=>!C.has(k)))throw Error("new short cycle");cycleChecks+=D.size;C=D;steps++;}
 if(!missing){let cs=comps(A);while(cs.length>1){const a=new Set(cs[0]),b=new Set(cs[1]);const i=E.findIndex(e=>a.has(e.a));const j=E.findIndex(e=>e.type===E[i].type&&b.has(e.a));if(j<0)throw Error("missing type in component");swap(i,j);A=adj();if(cycles(A).size)throw Error("merge created short cycle");const next=comps(A);if(next.length!==cs.length-1)throw Error("not one merge");cs=next;merges++;}}
 return {seed,L,g,split,N,initial,initialComponents,maxInitialTypeBad:Math.max(0,...Object.values(typeBad)),steps,merges,cycleChecks,missing,remaining:C.size,finalComponents:comps(A).length};
}
const results=[];for(let seed=1;seed<=16;seed++)for(const L of [32,64,128])for(const g of [6,8])for(const split of [false,true])results.push(run(seed*2654435761>>>0,L,g,split));
console.log(JSON.stringify(results));
