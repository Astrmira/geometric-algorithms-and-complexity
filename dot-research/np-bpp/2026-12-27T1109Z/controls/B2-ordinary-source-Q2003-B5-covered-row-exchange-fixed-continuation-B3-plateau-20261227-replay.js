// Fixed covered-row exchange continuation from B5, no new policy.
// Usage: node replay.js <public Q2003 source replay.js> <B5 result.json>
const fs=require("fs"),vm=require("vm");
const core=fs.readFileSync(process.argv[2],"utf8"),lib=vm.runInNewContext(core+"\n;({makeStock})",{console});
const raw=lib.makeStock(),n=raw.n,m=raw.m,first=JSON.parse(fs.readFileSync(process.argv[3],"utf8"));
function exchange(raw,w,M){
 const assert=(x,m)=>{if(!x)throw Error(m)},n=raw.n,m=raw.m,rows=raw.rows,occ=Array.from({length:n},()=>[]),
 baseCounts=Array(m).fill(0),baseBad=[];
 for(let r=0;r<m;r++){for(const [v,b] of rows[r]){occ[v].push(r);if(w[v]===b)baseCounts[r]++}if(!baseCounts[r])baseBad.push(r)}
 assert(M.length===n&&new Set(M).size===n&&M.every(x=>x>=0),"full M");
 for(let v=0;v<n;v++)assert(rows[M[v]].some(([u,b])=>u===v&&w[u]===b),"M true");
 const inv=new Map(M.map((r,v)=>[r,v])),arcs=Array.from({length:m},()=>[]),K=n+1;
 for(let r=0;r<m;r++)for(const [v,b] of rows[r]){
   const s=M[v];if(s!==r){const flip=w[v]!==b?1:0;arcs[r].push({to:s,v,b,flip,c:K*flip+1})}
 }
 for(const a of arcs)a.sort((x,y)=>x.to-y.to||x.v-y.v);
 function push(h,a,b){let j=h.length;h.push([a,b]);while(j){let k=(j-1)>>1,z=h[k];if(z[0]<a||(z[0]===a&&z[1]<=b))break;h[j]=z;j=k}h[j]=[a,b]}
 function pop(h){let z=h[0],q=h.pop();if(h.length){let j=0;while(2*j+1<h.length){let k=2*j+1;if(k+1<h.length&&(h[k+1][0]<h[k][0]||(h[k+1][0]===h[k][0]&&h[k+1][1]<h[k][1])))k++;let a=h[k];if(q[0]<a[0]||(q[0]===a[0]&&q[1]<=a[1]))break;h[j]=a;j=k}h[j]=q}return z}
 const summaries=[];let best={gain:0},verified=0,totalPositive=0;
 function better(a,b){return a.gain>b.gain||a.gain===b.gain&&(a.flips<(b.flips??Infinity)||a.flips===b.flips&&(a.hops<b.hops||a.hops===b.hops&&(a.start<b.start||a.start===b.start&&a.exit<b.exit)))}
 for(const start of baseBad){
   assert(!inv.has(start),"bad unmatched");
   const d=Array(m).fill(Infinity),par=Array(m).fill(null),hp=[];d[start]=0;push(hp,0,start);
   while(hp.length){const [q,r]=pop(hp);if(q!==d[r])continue;for(const e of arcs[r])if(q+e.c<d[e.to]){d[e.to]=q+e.c;par[e.to]={from:r,e};push(hp,d[e.to],e.to)}}
   const children=Array.from({length:m},()=>[]);let reach=0,maxCost=0,maxHops=0;
   for(let r=0;r<m;r++)if(par[r]){children[par[r].from].push(r);reach++;assert(inv.has(r)&&d[r]>d[par[r].from],"acyclic matched row tree")}
   for(const a of children)a.sort((x,y)=>x-y);
   let y=w.slice(),counts=baseCounts.slice(),B=baseBad.length,active=new Set(),path=[],flips=0,positive=0,startBest={gain:0};
   function change(v){
     for(const r of occ[v])assert(counts[r]===rows[r].reduce((s,[u,b])=>s+(y[u]===b?1:0),0),"old touched exact");
     y[v]^=1;
     for(const r of occ[v]){let old=counts[r];counts[r]=rows[r].reduce((s,[u,b])=>s+(y[u]===b?1:0),0);B+=(counts[r]===0?1:0)-(old===0?1:0);verified++}
   }
   // Iterative tree DFS, exact Boolean phase backtracking.
   const stack=[{r:start,i:0,e:null}];
   while(stack.length){
     let top=stack[stack.length-1];
     if(top.i<children[top.r].length){
       let s=children[top.r][top.i++],e=par[s].e;
       assert(!active.has(e.v)&&M[e.v]===s&&par[s].from===top.r&&rows[top.r].some(([v,b])=>v===e.v&&b===e.b),"actual simple path arc");
       active.add(e.v);path.push({from:top.r,to:s,v:e.v,b:e.b,flip:e.flip});
       assert(y[e.v]===w[e.v],"variable untouched before transition");
       if(e.flip){change(e.v);flips++}
       assert(y[e.v]===e.b&&d[s]===flips*K+path.length,"exact lex shortest cost");
       maxCost=Math.max(maxCost,flips);maxHops=Math.max(maxHops,path.length);
       const cand={start,exit:s,gain:baseBad.length-B,flips,hops:path.length};
       if(cand.gain>0){positive++;totalPositive++;if(better(cand,startBest))startBest={...cand};if(better(cand,best))best={...cand,path:path.map(x=>({...x})),word:y.slice()}}
       stack.push({r:s,i:0,e});
     }else{
       stack.pop();if(top.e){const e=top.e;if(e.flip){change(e.v);flips--}active.delete(e.v);path.pop()}
     }
   }
   assert(B===baseBad.length&&flips===0&&path.length===0&&active.size===0&&y.every((x,i)=>x===w[i])&&counts.every((x,i)=>x===baseCounts[i]),"restore actual baseline");
   summaries.push({start,reachableExits:reach,maxFlips:maxCost,maxHops,positive,startBest});
 }
 if(best.gain>0){
   const M2=M.slice();for(const step of best.path)M2[step.v]=step.from;
   assert(new Set(M2).size===n&&M2.every((r,v)=>rows[r].some(([u,b])=>u===v&&best.word[v]===b)),"actual row-exchange full true match");
   assert(!M2.includes(best.exit)&&M2.includes(best.start)&&M.every(r=>r===best.exit||M2.includes(r)),"coverage exchange exact");
   best.bad=[];for(let r=0;r<m;r++)if(!rows[r].some(([v,b])=>best.word[v]===b))best.bad.push(r);
   assert(baseBad.length-best.bad.length===best.gain,"final all row check");
   best.matching=M2;
 }
 return {n,m,baseBad,K,summaries,totalPositive,touchedRowChecks:verified,best};
}
function matching(w){
 let adj=Array.from({length:n},()=>[]),bad=[];
 for(let r=0;r<m;r++){let good=false;for(const [v,s] of raw.rows[r])if(w[v]===s){adj[v].push(r);good=true}if(!good)bad.push(r)}
 const U=Array(n).fill(-1),R=Array(m).fill(-1),dist=Array(n);let size=0;
 function bfs(){let q=[],aug=false;for(let u=0;u<n;u++)if(U[u]<0){dist[u]=0;q.push(u)}else dist[u]=-1;for(let h=0;h<q.length;h++){let u=q[h];for(let r of adj[u]){let v=R[r];if(v<0)aug=true;else if(dist[v]<0){dist[v]=dist[u]+1;q.push(v)}}}return aug}
 function dfs(u){for(let r of adj[u]){let v=R[r];if(v<0||(dist[v]===dist[u]+1&&dfs(v))){U[u]=r;R[r]=u;return true}}dist[u]=-1;return false}
 while(bfs())for(let u=0;u<n;u++)if(U[u]<0&&dfs(u))size++;
 if(size!==n)throw Error("true saturation changed");
 for(let v=0;v<n;v++)if(!raw.rows[U[v]].some(([u,b])=>u===v&&w[u]===b))throw Error("not true");
 return {U,bad}
}
let w=first.best.word,history=[];
for(let i=0;i<5;i++){
 const a=matching(w);if(!a.bad.length)break;
 const out=exchange(raw,w,a.U),best=out.best;
 const rec={round:i+1,before:a.bad.length,beforeBad:a.bad,totalPositive:out.totalPositive,touchedRowChecks:out.touchedRowChecks,summaries:out.summaries,gain:best.gain,after:a.bad.length};
 if(best.gain>0){w=best.word;rec.after=best.bad.length;rec.afterBad=best.bad;rec.start=best.start;rec.exit=best.exit;rec.flips=best.flips;rec.hops=best.hops;rec.path=best.path}else rec.afterBad=a.bad;
 history.push(rec);if(!best.gain||!rec.after)break;
}
console.log(JSON.stringify({n,m,history,finalWord:w,finalBad:matching(w).bad}));
