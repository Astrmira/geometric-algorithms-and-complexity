"use strict";
// Independent finite row-colored exact cover: functional half exchange + KEEP modes.
let s=0x7ee13511;function rand(){s^=s<<13;s^=s>>>17;s^=s<<5;return s>>>0;}
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=rand()%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
function assignments(rows){let out=[[]];for(const r of rows)out=out.flatMap(x=>r.map(t=>[...x,t]));return out;}
function control(m,stock){
 const N=3*m,rows=Array.from({length:3},()=>{const a=shuffle(Array.from({length:N},(_,i)=>i));return Array.from({length:m},(_,r)=>a.slice(3*r,3*r+3));});
 const rowOf=rows.map(R=>{const x=[];for(let j=0;j<m;j++)for(const t of R[j])x[t]=j;return x;});
 const exact=assignments(rows[2]).filter(v=>{const b=new Set(v);return rows.slice(0,2).flat().every(R=>R.filter(t=>b.has(t)).length===1);}).map(v=>v.reduce((b,t)=>b|(1<<t),0));
 const allA=shuffle(assignments(rows[0])),allB=shuffle(assignments(rows[1]));
 let checks=0,yes=0,no=0,halfTotal=0,maxModes=0,parallel=0,releaseChecks=0;
 for(const a of allA){if(checks>=12)break;for(const b of allB){if(checks>=12)break;const aa=new Set(a),bb=new Set(b),cnt=Array.from({length:N},(_,t)=>Number(aa.has(t))+Number(bb.has(t)));
 if(!rows[2].every(R=>R.reduce((q,t)=>q+cnt[t],0)===2))continue;
 const hs=Array.from({length:N},(_,t)=>t).filter(t=>cnt[t]===1),edge=[],incident=Array.from({length:N},()=>[]);
 for(const t of hs){const c=aa.has(t)?1:0,u=(c===0?a:b)[rowOf[c][t]];if(cnt[u]===1){const j=edge.length;edge.push([t,u]);incident[t].push(j);incident[u].push(j);}}
 const es=new Set();for(const[u,v]of edge){const k=[u,v].sort((x,y)=>x-y).join();if(es.has(k))parallel++;es.add(k);}
 const seen=new Set(),modes=[];let impossible=false;
 for(const p of hs){if(seen.has(p))continue;const comp=[p];seen.add(p);for(let i=0;i<comp.length;i++)for(const j of incident[comp[i]])for(const u of edge[j])if(!seen.has(u)){seen.add(u);comp.push(u);}
 const cs=new Set(comp.flatMap(t=>incident[t]));if(cs.size>comp.length)throw Error("not pseudoforest");
 const opts=[];function dfs(left,send){if(!left.size){opts.push(send);return;}const t=[...left][0];for(const j of incident[t]){const[u,v]=edge[j],w=u===t?v:u;if(left.has(w)){const q=new Set(left);q.delete(t);q.delete(w);dfs(q,send|(1<<u));}}}dfs(new Set(comp),0);
 if(opts.length>2)throw Error("more than 2 modes");if(!opts.length)impossible=true;modes.push(opts);maxModes=Math.max(maxModes,opts.length);}
 let fixed=cnt.reduce((x,c,t)=>x|(c===2?(1<<t):0),0),sol=[];
 if(!impossible){let p=[fixed];for(const opts of modes)p=p.flatMap(x=>opts.map(y=>x|y));sol=p.filter(x=>rows[2].every(R=>R.filter(t=>((x>>t)&1)).length===1));}
 for(const x of sol)if(!rows.flat().every(R=>R.filter(t=>((x>>t)&1)).length===1))throw Error("false backfill");
 const expect=exact.filter(x=>cnt.every((v,t)=>v===1||((x>>t)&1)===(v===2?1:0)));
 if(JSON.stringify([...new Set(sol)].sort((x,y)=>x-y))!==JSON.stringify([...new Set(expect)].sort((x,y)=>x-y)))throw Error("KEEP mismatch");checks++;halfTotal+=hs.length;if(expect.length)yes++;else no++;
 }}
 return {m,stock,checks,yes,no,halfTotal,maxModes,parallel,exact:exact.length,releaseChecks};
}
const out=[];for(let m=2;m<=5;m++)for(let k=0;k<30;k++)out.push(control(m,k));console.log(JSON.stringify(out));