function replay(rows){
"use strict";
const n=120,m=rows.length,assert=(x,s)=>{if(!x)throw Error(s)};
assert(m===200,"m");const p=Array(n).fill(0),q=Array(n).fill(0),words=new Set;
for(const row of rows){assert(row.length===3&&new Set(row.map(x=>x[0])).size===3,"proper");for(const [v,b] of row){assert(Number.isInteger(v)&&v>=0&&v<n&&(b===0||b===1),"domain");(b?p:q)[v]++}words.add(JSON.stringify(row.slice().sort((a,b)=>a[0]-b[0])))}
assert(words.size===m&&p.every(x=>x===3)&&q.every(x=>x===2),"raw signs");
const w=p.map((x,i)=>Number(x>=q[i])),sat=(r,x)=>rows[r].some(([v,b])=>x[v]===b),loss=(ids,x)=>ids.filter(r=>!sat(r,x)).length,all=rows.map((_,i)=>i),h0=loss(all,w);
let U=new Set(Array.from({length:n},(_,v)=>v)),removals=0,changed=true;
while(changed){changed=false;for(const row of rows){if(row.some(([v])=>U.has(v))&&!row.some(([v,b])=>U.has(v)&&w[v]===b)){for(const[v]of row)if(U.delete(v)){changed=true;removals++}}}}
assert(rows.every(row=>!row.some(([v])=>U.has(v))||row.some(([v,b])=>U.has(v)&&w[v]===b)),"autarky");
const live=all.filter(r=>!rows[r].some(([v])=>U.has(v))),lv=Array.from({length:n},(_,v)=>v).filter(v=>!U.has(v));
const L=rows.map(row=>row.map(([v,b])=>2*v+b)),pairs=(r,pol)=>{const a=L[r],c=pol[r];return c<0?[[a[0],a[1]],[a[0],a[2]],[a[1],a[2]]]:[0,1,2].filter(i=>i!==c).map(i=>[a[c],a[i]])};
function graph(clauses){const adj=Array.from({length:2*n},()=>[]);for(const[a,b]of clauses){adj[a^1].push(b);if(a!==b)adj[b^1].push(a)}
const idx=Array(2*n).fill(-1),low=Array(2*n).fill(0),on=Array(2*n).fill(false),st=[],com=Array(2*n).fill(-1);let t=0,z=0;function visit(v){idx[v]=low[v]=t++;st.push(v);on[v]=true;for(const u of adj[v]){if(idx[u]<0){visit(u);low[v]=Math.min(low[v],low[u])}else if(on[u])low[v]=Math.min(low[v],idx[u])}if(low[v]===idx[v]){for(;;){const u=st.pop();on[u]=false;com[u]=z;if(u===v)break}z++}}for(let v=0;v<2*n;v++)if(idx[v]<0)visit(v);
return {com,adj};}
function solve2(clauses){const{com}=graph(clauses);if(w.some((_,v)=>com[2*v]===com[2*v+1]))return null;const x=w.map((_,v)=>Number(com[2*v+1]<com[2*v]));assert(clauses.every(([a,b])=>x[a>>1]===(a&1)||x[b>>1]===(b&1)),"SCC backfill");return x}
function analyze(ids,vs,pol){const clauses=ids.flatMap(r=>pairs(r,pol)),{com}=graph(clauses),B=new Map();
for(const v of vs)if(com[2*v]===com[2*v+1]){const j=com[2*v];if(!B.has(j))B.set(j,{id:j,vs:[],rows:[]});B.get(j).vs.push(v)}
function owner(pair){const [a,b]=pair,j=com[a];return B.has(j)&&com[a^1]===j&&com[b]===j&&com[b^1]===j?j:null}
const cross=[],ext=new Map();for(const r of ids){const pp=pairs(r,pol),o=pp.map(owner),e=pp.filter((_,i)=>o[i]===null);if(e.length){cross.push(r);ext.set(r,e)}else{assert(o.every(z=>z===o[0])&&B.has(o[0]),"row overlap ownership");assert(rows[r].every(([v])=>B.get(o[0]).vs.includes(v)),"owned vars");B.get(o[0]).rows.push(r)}}
const blocks=[...B.values()].sort((a,b)=>a.vs[0]-b.vs[0]),metrics=[Math.max(0,...blocks.map(b=>b.rows.length)),Math.max(0,...blocks.map(b=>b.vs.length)),blocks.reduce((s,b)=>s+b.rows.length**2+b.vs.length**2,0)];
return{blocks,cross,ext,clauses,metrics,owned:blocks.reduce((s,b)=>s+b.rows.length,0)}}
const brief=A=>({metrics:A.metrics,blocks:A.blocks.map(b=>({vars:b.vs.length,rows:b.rows.length,minv:b.vs[0]})),cross:A.cross.length,owned:A.owned});
const counts=live.map(r=>rows[r].filter(([v,b])=>w[v]===b).length),pol0=Array(m).fill(-1),star=Array(m).fill(-1),forced=new Map,occ=Array.from({length:n},()=>[]),trip=new Map();
for(const r of live){rows[r].forEach(([v,b],i)=>occ[v].push([r,i,b]));const key=rows[r].map(x=>x[0]).sort((a,b)=>a-b).join(',');if(!trip.has(key))trip.set(key,[]);trip.get(key).push(r);const old=rows[r].map(([v,b],i)=>w[v]===b?i:-1).filter(i=>i>=0);star[r]=old.length===1?old[0]:old.length===2?[0,1,2].find(i=>!old.includes(i)):[0,1,2].sort((a,b)=>rows[r][a][0]-rows[r][b][0])[0]}
let detected=[];
for(const ids of trip.values())for(let ia=0;ia<ids.length;ia++)for(let ib=ia+1;ib<ids.length;ib++){const r=ids[ia],s=ids[ib];if(!rows[r].every(([v,b])=>rows[s].some(([w,c])=>w===v&&c!==b)))continue;for(const[y]of rows[r]){if(!rows[r].filter(([v])=>v!==y).every(([v])=>occ[v].length===2&&occ[v].every(([t])=>t===r||t===s)))continue;const ext=occ[y].filter(([t])=>t!==r&&t!==s);if(!ext.length||new Set(ext.map(x=>x[2])).size!==1)continue;const req=occ[y].map(([t,i])=>[t,i]);if(req.some(([t,i])=>forced.has(t)&&forced.get(t)!==i))continue;for(const[t,i]of req){forced.set(t,i);star[t]=i}detected.push({r,s,y,ext:ext.map(x=>x[0])})}}
const A0=analyze(live,lv,pol0),As=analyze(live,lv,star),less=(a,b)=>{for(let i=0;i<a.length;i++){if(a[i]!==b[i])return a[i]<b[i]}return false};
let best=As,choice=null,bestpol=star.slice(),scanned=0,strict=0,scanHist=new Map;
for(const r of live)for(let c=0;c<3;c++)if(c!==star[r]){const next=star.slice();next[r]=c;const A=analyze(live,lv,next);scanned++;let k=A.metrics.join('/');scanHist.set(k,(scanHist.get(k)||0)+1);if(less(A.metrics,As.metrics))strict++;if(less(A.metrics,best.metrics)){best=A;choice={row:r,center:c,old:star[r]};bestpol=next}}
function recSolve(pol){let nodes=[],term=[],checks=0,exact=true;function rec(ids,vs,depth){
const A=analyze(ids,vs,pol),node={depth,rows:ids.length,vars:vs.length,...brief(A)};nodes.push(node);
if(A.blocks.length===0){const x=solve2(A.clauses);assert(x,"acyclic compatible");assert(loss(ids,x)===0,"all pairs hold");checks+=ids.length;node.status="SAT2";node.defect=0;return x}
if(A.blocks.length===1&&A.blocks[0].vs.length===vs.length&&A.blocks[0].rows.length===ids.length){
let x=w.slice(),d=loss(ids,x);checks+=ids.length;if(vs.length<=15){let bestd=d,bestx=x,masks=1<<vs.length;for(let mask=0;mask<masks;mask++){let z=w.slice();for(let i=0;i<vs.length;i++)z[vs[i]]=(mask>>i)&1;let dd=loss(ids,z);checks+=ids.length;if(dd<bestd){bestd=dd;bestx=z}if(bestd===0)break}x=bestx;d=bestd;node.status="exact_small"}else{exact=false;node.status="fallback_majority"}node.defect=d;term.push({vars:vs.length,rows:ids.length,defect:d,status:node.status});return x}
const keep=[];let ub=0;for(const b of A.blocks){const x=b.rows.length?rec(b.rows,b.vs,depth+1):w.slice();ub+=loss(b.rows,x);checks+=b.rows.length;for(const r of b.rows){if(!sat(r,x))continue;const pp=pairs(r,pol).filter(([a,b])=>x[a>>1]===(a&1)||x[b>>1]===(b&1));assert(pp.length>0,"pair coverage");keep.push(pp[0])}}
for(const r of A.cross)keep.push(...A.ext.get(r));const x=solve2(keep);assert(x,"global SCC backfill sat");const d=loss(ids,x);checks+=ids.length;assert(d<=ub,"physical upper");assert(A.cross.every(r=>sat(r,x)),"cross protected");node.status="split";node.localBound=ub;node.defect=d;return x
}const x=rec(live,lv,0);for(const v of U)x[v]=w[v];const h=loss(all,x);checks+=m;assert(all.filter(r=>!live.includes(r)).every(r=>sat(r,x)),"autarky preserved");return{h,exact,word:x.join(''),checks,nodes,term,status:h===0?"YES_exhibited":exact?"exact_optimum_nonzero":"UNKNOWN"}}
const fullRes=recSolve(pol0),starRes=recSolve(star),bestRes=choice?recSolve(bestpol):starRes;
return{n,m,h0,autarky:U.size,live:live.length,livevars:lv.length,detected,full:brief(A0),star:brief(As),best:brief(best),scan:{scanned,strict,choice,hist:[...scanHist].sort((a,b)=>a[0].localeCompare(b[0]))},results:{full:fullRes,star:starRes,best:bestRes},sourceRawRowOnly:true};
}
// Input: ONLY rows from the earlier frozen raw JSON `b2_native_actual_source_dynamic_ALL_head_and_direct_owner_cap_fixed_n120_m200_seed20261228_majority_one_round_control_20261227-raw.json`.
// In a JS shell call replay(raw.rows); no generator/known solution used.
