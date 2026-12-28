#!/usr/bin/env node
"use strict";
// Fixed n3,K2 actual proper connected cubic construction; no parameter search.
const n=3,K=2;
const names=[];
const add=name=>{names.push(name);return names.length-1;};
const a=Array.from({length:n},(_,i)=>add("a"+(i+1)));
const u=Array.from({length:n},(_,i)=>add("u"+(i+1)));
const vv=[...a,...u],bar=new Map(vv.map(v=>[v,add("bar_"+names[v])]));
const s=add("s"),t=add("t"),c=add("c"),d=add("d"),e=add("e");
const baseRows=[];
for(let i=0;i<n-1;i++)baseRows.push([bar.get(a[i]),a[i+1],u[i]]);
baseRows.push([bar.get(u[n-1]),a[n-1],a[0]]);
for(const v of vv)baseRows.push([v,bar.get(v),c]);
baseRows.push([s,t,c],[s,t,d],[c,d,e]);
const deg=Array(names.length).fill(0);
baseRows.forEach(row=>row.forEach(v=>deg[v]++));
let N=0,rows=[],clouds=[],singletonNext=Array(names.length).fill(0);
for(let v=0;v<names.length;v++){
 const p=2*K*deg[v],pp=Array.from({length:p},()=>[N++,N++]);
 const edges=[...Array.from({length:p},(_,i)=>[i,(i+1)%p]),
   ...Array.from({length:p/2},(_,i)=>[i,i+p/2])];
 const sing=edges.map(()=>N++);
 edges.forEach(([i,j],k)=>{rows.push([...pp[i],sing[k]],[...pp[j],sing[k]])});
 clouds.push({base:v,pairs:pp,edges,singletons:sing});
}
const internalRows=rows.length;
for(const row of baseRows)for(let rep=0;rep<3*K;rep++)
 rows.push(row.map(v=>clouds[v].singletons[singletonNext[v]++]));
if(singletonNext.some((x,v)=>x!==clouds[v].singletons.length))throw Error("singleton count");
const dd=Array(N).fill(0),rset=new Set();
for(const row of rows){
 if(new Set(row).size!==3||row.some(v=>v<0||v>=N))throw Error("improper");
 const key=[...row].sort((a,b)=>a-b).join(",");
 if(rset.has(key))throw Error("duplicate");
 rset.add(key);row.forEach(v=>dd[v]++);
}
if(dd.some(x=>x!==3)||rows.length!==N)throw Error("degree");
const adj=Array.from({length:2*N},()=>[]);
rows.forEach((row,i)=>row.forEach(v=>{adj[v].push(N+i);adj[N+i].push(v)}));
const seen=new Set([0]),queue=[0];
for(let i=0;i<queue.length;i++)for(const v of adj[queue[i]])
 if(!seen.has(v)){seen.add(v);queue.push(v)}
if(seen.size!==2*N)throw Error("disconnected");
const baseTargets=[];
for(let mask=0;mask<(1<<names.length);mask++){
 if(baseRows.every(row=>row.reduce((sum,v)=>sum+((mask>>v)&1),0)===1))
   baseTargets.push(Array.from({length:names.length},(_,v)=>(mask>>v)&1))
}
const aMenus=[...new Set(baseTargets.map(x=>a.map(v=>x[v]).join("")))].sort();
function lift(x){
 const w=Array(N).fill(-1);
 clouds.forEach(cl=>{const v=x[cl.base];
  cl.singletons.forEach(z=>w[z]=v);
  cl.pairs.forEach(([i,j])=>{w[i]=0;w[j]=1-v});
 });
 if(rows.some(row=>row.reduce((s,i)=>s+w[i],0)!==1))throw Error("lift equation");
 return w;
}
const words=baseTargets.map(x=>{const w=lift(x);if(w.some(v=>v!==0&&v!==1))throw Error("boolean");return w;});
const mod=65521,pow=(a,b)=>{let r=1;while(b){if(b&1)r=r*a%mod;a=a*a%mod;b=Math.floor(b/2)}return r};
const A=rows.map(row=>{let a=new Uint32Array(N);row.forEach(v=>a[v]=1);return a});
let rank=0;
for(let j=0;j<N;j++){
 let q=rank;while(q<N&&!A[q][j])q++;if(q===N)continue;
 [A[rank],A[q]]=[A[q],A[rank]];
 const inv=pow(A[rank][j],mod-2);
 for(let k=j;k<N;k++)A[rank][k]=A[rank][k]*inv%mod;
 for(let i=rank+1;i<N;i++)if(A[i][j]){
  const q=A[i][j];
  for(let k=j;k<N;k++){const x=(A[i][k]-q*A[rank][k])%mod;A[i][k]=x<0?x+mod:x;}
 }
 rank++;
}
const LstarWitnessBase=Array(names.length).fill(0);
a.forEach(v=>LstarWitnessBase[v]=1);
u.forEach((v,i)=>LstarWitnessBase[v]=i===n-1?2:0);
for(const [v,b] of bar)LstarWitnessBase[b]=1-LstarWitnessBase[v];
LstarWitnessBase[s]=0;LstarWitnessBase[t]=1;
LstarWitnessBase[c]=LstarWitnessBase[d]=0;LstarWitnessBase[e]=1;
const LstarWitnessPhysical=lift(LstarWitnessBase);
if(clouds[e].pairs.some(pair=>pair.some(i=>LstarWitnessPhysical[i]!==0)))throw Error("e pins");
const summary={n,K,N,baseVars:names.length,baseRows:baseRows.length,internalRows,physicalRows:rows.length,
 degreeHistogram:{3:N},connected:seen.size,baseTargetCount:baseTargets.length,aMenus,verifiedPhysicalWords:words.length,
 rankMod65521:rank,expectedRealRank:N-(n+2+clouds.reduce((s,c)=>s+c.pairs.length,0)),
 ePairPins:clouds[e].pairs.length,LstarDim:n+1+clouds.reduce((s,c)=>s+c.pairs.length,0)-clouds[e].pairs.length};
console.log(JSON.stringify(summary,null,2));
if(N!==504||seen.size!==1008||rank!==355||summary.expectedRealRank!==355||words.length!==6||
 aMenus.join(",")!=="000,100,110"||summary.ePairPins!==4||summary.LstarDim!==144)throw Error("unexpected");
if(process.argv[2]){
 const out={n,K,names,a,u,bar:[...bar],s,t,c,d,e,baseRows,deg,clouds,internalRows,N,rows,baseTargets,words,summary,LstarWitnessBase,LstarWitnessPhysical};
 require("fs").writeFileSync(process.argv[2],JSON.stringify(out));
}
