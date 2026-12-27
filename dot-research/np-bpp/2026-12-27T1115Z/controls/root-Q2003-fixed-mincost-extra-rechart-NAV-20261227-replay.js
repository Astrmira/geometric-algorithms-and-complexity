// Deterministic fixed algorithm used B8, then B6 adaptive unchanged. Inputs actual recipe and raw starting word, expected score. The progress callback can be async no-op.
async function run(rec, word, expectedBad, progress){
const n=rec.n,m=rec.m,Q=rec.Q,w=word.slice(),rows=Array.from({length:m},()=>[]),occ=Array.from({length:n},()=>[]);
for(let v=0;v<n;v++){
 const i=(v/Q)|0,x=v%Q;
 let z=Math.imul((v+1)^0x9e3779b9,0x85ebca6b)>>>0;
 z=(z^(z>>>16))>>>0;z=Math.imul(z,0xc2b2ae35)>>>0;z=(z^(z>>>13))>>>0;
 const p=z%5;let q=(z>>>16)%4;if(q>=p)q++;
 for(let j=0;j<5;j++){const r=j*Q+(x+rec.shifts[5*i+j])%Q,b=(j===p||j===q)?1:0;rows[r].push([v,b]);occ[v].push([r,b]);}
}
let hist=[0,0,0,0],old=Array(m),owner=Array(m).fill(-1),heads=Array.from({length:m},()=>[]),low=[],bad=[],major=Array(n),minor=0;
for(let v=0;v<n;v++){if(occ[v].length!==5||occ[v].filter(a=>a[1]===1).length!==2)throw Error("bad exact5");major[v]=0;if(w[v]!==major[v])minor++;}
for(let r=0;r<m;r++){if(rows[r].length!==3||new Set(rows[r].map(a=>a[0])).size!==3)throw Error("bad row");let trueV=rows[r].filter(([v,b])=>w[v]===b).map(a=>a[0]);old[r]=trueV.length;hist[old[r]]++;if(old[r]<2){low.push(r);heads[r]=rows[r].filter(([v,b])=>w[v]!==b).map(a=>a[0]).sort((a,b)=>a-b);if(old[r]===0)bad.push(r);else owner[r]=trueV[0];}}
if(hist[0]!==expectedBad||bad.length!==expectedBad)throw Error("not predeclared current score "+hist);
function HK(L, nr, adj, initial){
 const nl=L,ml=new Int32Array(nl).fill(-1),mr=new Int32Array(nr).fill(-1),dist=new Int32Array(nl);
 if(initial){for(let u=0;u<nl;u++){let v=initial[u];if(v>=0){if(mr[v]>=0||!adj[u].includes(v))throw Error("bad initial match");ml[u]=v;mr[v]=u;}}}
 function bfs(){const q=new Int32Array(nl);let h=0,t=0,found=false;dist.fill(-1);for(let u=0;u<nl;u++)if(ml[u]<0){dist[u]=0;q[t++]=u;}while(h<t){let u=q[h++];for(let v of adj[u]){let z=mr[v];if(z<0)found=true;else if(dist[z]<0){dist[z]=dist[u]+1;q[t++]=z;}}}return found;}
 function dfs(u){for(let v of adj[u]){let z=mr[v];if(z<0||(dist[z]===dist[u]+1&&dfs(z))){ml[u]=v;mr[v]=u;return true;}}dist[u]=-1;return false;}
 while(bfs()){let progress=0;for(let u=0;u<nl;u++)if(ml[u]<0&&dfs(u))progress++;if(!progress)break;}
 let size=0;for(let u=0;u<nl;u++)if(ml[u]>=0)size++;return {ml,mr,size};
}
const fullAdj=low.map(r=>heads[r]);
const baseline=HK(low.length,n,fullAdj),delta=low.length-baseline.size;
let majAdj=Array(n),zeroAdj=Array(n),edgeCost=Array(n);
for(let v=0;v<n;v++){let ary=occ[v].filter(([r,b])=>b===major[v]).map(a=>a[0]).sort((a,b)=>a-b);majAdj[v]=ary;edgeCost[v]=ary.map(r=>Number(w[v]!==major[v]&&old[r]===1));zeroAdj[v]=ary.filter((r,j)=>edgeCost[v][j]===0);}
const initial=HK(n,m,zeroAdj);
await progress({stage:"pre",hist,minor,baselineHeadMatching:baseline.size,delta,zeroExtraMatching:initial.size});
const S=0,vs=1,rs=1+n,T=1+n+m,N=T+1;
const adj=Array.from({length:N},()=>[]),to=[],cap=[],cost=[],from=[];
function add(u,v,c,w){let e=to.length;to.push(v,u);from.push(u,v);cap.push(c,0);cost.push(w,-w);adj[u].push(e);adj[v].push(e+1);return e;}
const se=new Int32Array(n),te=new Int32Array(m),ve=Array.from({length:n},()=>[]);
for(let v=0;v<n;v++)se[v]=add(S,vs+v,1,0);
for(let v=0;v<n;v++)for(let j=0;j<majAdj[v].length;j++)ve[v].push(add(vs+v,rs+majAdj[v][j],1,edgeCost[v][j]));
for(let r=0;r<m;r++)te[r]=add(rs+r,T,1,0);
function use(e){if(cap[e]<=0)throw Error("capacity");cap[e]--;cap[e^1]++;}
for(let v=0;v<n;v++)if(initial.ml[v]>=0){let r=initial.ml[v],j=majAdj[v].indexOf(r);if(edgeCost[v][j]!==0)throw Error("zero init");use(se[v]);use(ve[v][j]);use(te[r]);}
let flow=initial.size,totalCost=0,pot=new Int32Array(N),D=new Float64Array(N),prev=new Int32Array(N),round=0;
let started=Date.now();
while(flow<n){
 D.fill(Infinity);prev.fill(-1);D[S]=0;
 let hn=[S],hd=[0];
 function push(x,d){let i=hn.length;hn.push(x);hd.push(d);while(i){let p=(i-1)>>1;if(hd[p]<d||(hd[p]===d&&hn[p]<=x))break;hn[i]=hn[p];hd[i]=hd[p];i=p;}hn[i]=x;hd[i]=d;}
 function pop(){let x=hn[0],d=hd[0],xx=hn.pop(),dd=hd.pop();if(hn.length){let i=0;while(true){let l=2*i+1;if(l>=hn.length)break;let r=l+1,j=l;if(r<hn.length&&(hd[r]<hd[l]||(hd[r]===hd[l]&&hn[r]<hn[l])))j=r;if(hd[j]>dd||(hd[j]===dd&&hn[j]>=xx))break;hn[i]=hn[j];hd[i]=hd[j];i=j;}hn[i]=xx;hd[i]=dd;}return [x,d];}
 while(hn.length){let [u,du]=pop();if(du!==D[u])continue;if(u===T)break;for(let e of adj[u])if(cap[e]){let v=to[e],rc=cost[e]+pot[u]-pot[v];if(rc<0)throw Error("negative reduced cost "+rc);let nd=du+rc;if(nd<D[v]){D[v]=nd;prev[v]=e;push(v,nd);}}}
 if(!Number.isFinite(D[T]))throw Error("no full extra matching");
 const lim=D[T];for(let u=0;u<N;u++)pot[u]+=Math.min(D[u],lim);
 let pathcost=0,u=T;while(u!==S){let e=prev[u];if(e<0)throw Error("path");pathcost+=cost[e];use(e);u=from[e];}
 totalCost+=pathcost;flow++;round++;
 if(round%250===0)await progress({stage:"extra-mincost",flow,b:totalCost,elapsed_ms:Date.now()-started});
}
let badRC=0,minRC=Infinity;for(let e=0;e<to.length;e++)if(cap[e]){let rc=cost[e]+pot[from[e]]-pot[to[e]];if(rc<0)badRC++;if(rc<minRC)minRC=rc;}
if(badRC)throw Error("dual fail");
let extra=Array(n),markedBy=new Int32Array(m).fill(-1),charged=[],markedBad=0,checkCost=0,chargedOwners=new Set();
for(let v=0;v<n;v++){let inds=ve[v].map((e,j)=>cap[e]===0?j:-1).filter(j=>j>=0);if(inds.length!==1)throw Error("not exactly one extra");let j=inds[0],r=majAdj[v][j];if(markedBy[r]>=0)throw Error("two extras");extra[v]=r;markedBy[r]=v;if(old[r]===0)markedBad++;if(edgeCost[v][j]){charged.push(r);checkCost++;chargedOwners.add(owner[r]);}}
if(checkCost!==totalCost)throw Error("b mismatch");
await progress({stage:"extra-done",b:totalCost,delta,markedBad,chargedOwners:chargedOwners.size,zeroStart:initial.size,augmentations:round,minReducedCost:minRC,elapsed_ms:Date.now()-started});
const chargedSet=new Set(charged);
let seedAdj=low.map(r=>chargedSet.has(r)?[]:heads[r].filter(v=>extra[v]!==r));
const seed=HK(low.length,n,seedAdj);
if(seed.size!==low.length-charged.length)throw Error("seed not saturating");
for(let i=0;i<low.length;i++)if(old[low[i]]===0&&seed.ml[i]<0)throw Error("seed bad unmatched");
const fullSeed=HK(low.length,n,fullAdj,seed.ml);
if(fullSeed.size!==baseline.size)throw Error("max mismatch");
const g=Array.from({length:n},()=>[]),unmatchedOwners=Array.from({length:n},()=>[]),roots=[];
for(let l=0;l<low.length;l++){const r=low[l],v=fullSeed.ml[l];if(old[r]===0){if(v<0)throw Error("bad lost");roots.push({r,v});}else if(v>=0)g[owner[r]].push([v,r]);else unmatchedOwners[owner[r]].push(r);}
const indeg=new Int32Array(n);for(let v=0;v<n;v++)for(let [u,r] of g[v])indeg[u]++;
const allSeen=new Set(),moves=[];
for(let root of roots){if(indeg[root.v]!==0)throw Error("root incoming");const set=new Set([root.v]),qq=[root.v];let ec=0,uo=[];for(let idx=0;idx<qq.length;idx++){let v=qq[idx];if(allSeen.has(v))throw Error("tree collision");allSeen.add(v);uo.push(...unmatchedOwners[v]);for(let [u,r] of g[v]){if(set.has(u))throw Error("cycle/merge");set.add(u);qq.push(u);ec++;}}
 if(ec!==set.size-1)throw Error("not tree");
 let ww=w.slice();for(let v of set)ww[v]^=1;
 let nh=[0,0,0,0],fails=[],gain=[],loss=[];for(let r=0;r<m;r++){let c=0;for(let [v,b] of rows[r])c+=Number(ww[v]===b);nh[c]++;if(c===0){fails.push(r);if(old[r]>0)loss.push(r);}else if(old[r]===0)gain.push(r);}
 moves.push({root:root.r,head:root.v,size:set.size,vars:[...set].sort((a,b)=>a-b),unmatchedOwned:uo.sort((a,b)=>a-b),U:nh[0],hist:nh,gain,loss,fails});
}
moves.sort((a,b)=>a.root-b.root);let best=moves.slice().sort((a,b)=>a.U-b.U||a.root-b.root)[0];
return {n,m,hist,minor,delta,seedSize:seed.size,maxSize:fullSeed.size,b:totalCost,markedBad,chargedOwners:chargedOwners.size,charged,extra,pot:Array.from(pot),minRC,zeroMatching:initial.size,round,low,headMatch:Array.from(fullSeed.ml),moves,best:best&&best.U<expectedBad?best:null};
}
if(typeof module !== 'undefined') module.exports={run};
