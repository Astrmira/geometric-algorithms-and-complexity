// Standalone Node.js type-only exact diagnosis; pass the parent two exported JSON files.
// No raw IDs, target bits, or network. All actual message counters verified.
"use strict";
const fsNode=require("fs");
const T=JSON.parse(fsNode.readFileSync(process.argv[2],"utf8"));
const R=JSON.parse(fsNode.readFileSync(process.argv[3],"utf8"));
const tys=T.types.map(([n,o,m])=>({n:BigInt(n),o,m}));
const ns=[...new Set(tys.filter(t=>t.n!==0n).map(t=>t.n.toString()))].map(BigInt);
const ni=new Map(ns.map((x,i)=>[x.toString(),i]));
function basis(xs){let B=new Map();for(let x of xs){while(x){let k=x.toString(2).length-1;if(!B.has(k)){B.set(k,x);break;}x^=B.get(k)}}return B;}
function parity(x){let p=0;while(x){x&=x-1n;p^=1}return p}
function ok(b,s){if(!b)throw Error(s)}
let inc=Array(tys.length).fill(0),nRows=0,rowCounts={},planes=new Map(),unary=new Map();
for(let [row,m] of R.row_types){
  nRows+=m;let ts=row.map(i=>tys[i]);for(let i of row)inc[i]+=m;
  ok(ts.reduce((s,t)=>s^t.n,0n)===0n && ts.reduce((s,t)=>s^t.o,0)===1,"odd row identity");
  let r=basis(ts.map(t=>t.n)).size;rowCounts[r]=(rowCounts[r]??0)+1;
  if(r===0){ok(ts.reduce((s,t)=>s+t.o,0)===1,"bad constant");continue}
  if(r===1){let key=ts.find(t=>t.n!==0n).n.toString();for(let z=0;z<2;z++)if(ts.every(t=>(t.o^(t.n!==0n?z:0))===1)){
      if(!unary.has(key))unary.set(key,new Set());unary.get(key).add(z);
    }continue}
  ok(r===2,"rank2");
  let labs=ts.map(t=>ni.get(t.n.toString())).sort((a,b)=>a-b),key=labs.join(",");
  ok(new Set(labs).size===3 && labs.every(i=>i!==undefined),"plane labels");
  let mval=new Map(ts.map(t=>[ni.get(t.n.toString()),1^t.o]));
  let code=labs.reduce((s,i,k)=>s+(mval.get(i)<<k),0);
  if(!planes.has(key))planes.set(key,{labels:labs,forbid:new Set()});
  planes.get(key).forbid.add(code);
}
ok(nRows===40320 && tys.reduce((s,t)=>s+t.m,0)===nRows,"size");
for(let i=0;i<tys.length;i++)ok(inc[i]===3*tys[i].m,"degree");
const nRank=basis(ns).size;
const factors=[...planes.values()];
const nRelRank=basis(factors.map(f=>f.labels.reduce((s,i)=>s^(1n<<BigInt(i)),0n))).size;
ok(nRank===T.rank && nRelRank===ns.length-nRank && nRelRank===factors.length,"relation completeness");
const adj=ns.map(()=>[]);for(let j=0;j<factors.length;j++)for(let i of factors[j].labels)adj[i].push(j);
const parent=ns.map((_,i)=>i);
function find(i){return parent[i]===i?i:parent[i]=find(parent[i])}
for(let f of factors){let [a,b,c]=f.labels;parent[find(a)]=find(b);parent[find(b)]=find(c)}
const comp=new Map();for(let i=0;i<ns.length;i++){let k=find(i);if(!comp.has(k))comp.set(k,[]);comp.get(k).push(i)}
ok(3*factors.length===ns.length+factors.length-comp.size,"forest");
const un=new Map([...unary].map(([s,v])=>[ni.get(s),v]));
let dpCalls=0,factorTrials=0;
function solve(i,v,parentF){
  dpCalls++;if(un.get(i)?.has(v))return null;let out=new Map([[i,v]]);
  for(let f of adj[i])if(f!==parentF){
    let other=factors[f].labels.filter(x=>x!==i),found=null;
    for(let a=0;a<2;a++){let b=v^a;factorTrials++;
      let vals=factors[f].labels.map(x=>x===i?v:x===other[0]?a:b);
      if(factors[f].forbid.has(vals.reduce((s,x,k)=>s+(x<<k),0)))continue;
      let t1=solve(other[0],a,f),t2=t1&&solve(other[1],b,f);
      if(t1&&t2){found=new Map([...t1,...t2]);break}
    }
    if(!found)return null;for(let [j,x] of found){ok(!out.has(j),"cycle");out.set(j,x)}
  }
  return out;
}
let assignment=new Map();
for(let c of comp.values()){let s=solve(c[0],0,-1)??solve(c[0],1,-1);ok(s&&s.size===c.length,"component failure");for(let [i,v] of s)assignment.set(i,v)}
ok(assignment.size===ns.length,"label count");
let piv=new Map(),xorChecks=0;
for(let i=0;i<ns.length;i++){
  let x=ns[i],v=assignment.get(i);
  while(x){let k=x.toString(2).length-1;if(!piv.has(k)){piv.set(k,[x,v]);break;}let [p,q]=piv.get(k);x^=p;v^=q;xorChecks++}
  ok(x!==0n||v===0,"inconsistent phase");
}
let phase=0n;for(let [k,[x,v]] of [...piv].sort((a,b)=>a[0]-b[0]))if(v^parity(x&phase))phase|=1n<<BigInt(k);
for(let i=0;i<ns.length;i++)ok(parity(ns[i]&phase)===assignment.get(i),"label evaluation");
const bits=tys.map(t=>t.o^parity(t.n&phase));
let W=tys.reduce((s,t,i)=>s+t.m*bits[i],0),hist=[0,0,0,0];
for(let [row,m] of R.row_types)hist[row.reduce((s,i)=>s+bits[i],0)]+=m;
ok(W===nRows/3&&hist[1]===nRows,"not exact");
console.log(JSON.stringify({rank:nRank,normalCount:ns.length,planes:factors.length,planeRelationRank:nRelRank,components:comp.size,rowCounts,unary:un.size,dpCalls,factorTrials,xorChecks,phase:"0x"+phase.toString(16),W,D:hist[0]+hist[2],hist,typeBits:bits.join("")},null,2));
