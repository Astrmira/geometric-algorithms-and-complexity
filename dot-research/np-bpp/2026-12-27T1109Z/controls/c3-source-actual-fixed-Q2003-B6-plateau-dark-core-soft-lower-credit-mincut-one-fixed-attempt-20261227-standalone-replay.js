// Node.js replay. Arguments: actual B6 word JSON, actual Q2003 recipe JSON.
// One predeclared attempt: L=5 deletion price, connected subtree cutoff K=5.
// No target, no alternate policy or seed, no second attempt.
const fs=require("fs");
const plat=JSON.parse(fs.readFileSync(process.argv[2],"utf8")),rec=JSON.parse(fs.readFileSync(process.argv[3],"utf8"));
const {n,m,Q,shifts}=rec,w=plat.word;
const rows=Array.from({length:m},()=>[]),occ=Array.from({length:n},()=>[]);
for(let v=0;v<n;v++){let i=Math.floor(v/Q),x=v%Q,z=Math.imul((v+1)^0x9e3779b9,0x85ebca6b)>>>0;z=(z^(z>>>16))>>>0;z=Math.imul(z,0xc2b2ae35)>>>0;z=(z^(z>>>13))>>>0;let p=z%5,q=(z>>>16)%4;if(q>=p)q++;for(let j=0;j<5;j++){const r=j*Q+(x+shifts[5*i+j])%Q,s=j===p||j===q?1:0;rows[r].push([v,s]);occ[v].push(r);}}
if(rows.some(r=>r.length!==3||new Set(r.map(x=>x[0])).size!==3)||w.length!==n)throw Error("raw");
const rowCount=(r,word)=>rows[r].reduce((s,[v,b])=>s+(word[v]===b),0);
const bad=[],H=[],bv=Array(n).fill(0);for(let r=0;r<m;r++){let k=rowCount(r,w);if(k===0){bad.push(r);for(let [v] of rows[r])bv[v]++;}if(k===1){let o=rows[r].find(([v,s])=>w[v]===s)[0],fs=rows[r].filter(([v,s])=>w[v]!==s).map(x=>x[0]).sort((a,b)=>a-b);H.push({r,o,a:fs[0],b:fs[1]});}}
if(bad.length!==6)throw Error("incumbent false count !=6, stop");
const t=H.length,L=5,baseV=0,baseFoot=n,baseReward=2*n,baseBound=2*n+t,S=2*n+2*t,Z=S+1,N=Z+1;
const adj=Array.from({length:N},()=>[]),edges=[];
function edge(u,v,c){const x={v,c,rev:adj[v].length},y={v:u,c:0,rev:adj[u].length};adj[u].push(x);adj[v].push(y);edges.push([u,v,c]);}
let pos=0;const inf=1+n+L*(3*t+n+3*bad.length);
function wt(v,a){if(a>0){edge(S,v,a);pos+=a}else if(a<0)edge(v,Z,-a)}
for(let v=0;v<n;v++){wt(baseV+v,1-L*bv[v]);wt(baseFoot+v,-L);}
for(let j=0;j<t;j++){let {o,a,b}=H[j],r=baseReward+j,e=baseBound+j;wt(r,L);edge(r,baseV+o,inf);for(let v of [o,a,b])edge(r,baseFoot+v,inf);edge(baseV+a,e,inf);edge(baseV+b,e,inf);edge(e,baseV+o,L);}
let f=0,rounds=0,aug=0;const lev=new Int32Array(N),it=new Int32Array(N),queue=new Int32Array(N);
function bfs(){lev.fill(-1);lev[S]=0;let qh=0,qt=0;queue[qt++]=S;while(qh<qt){const u=queue[qh++];for(const e of adj[u])if(e.c>0&&lev[e.v]<0){lev[e.v]=lev[u]+1;queue[qt++]=e.v;}}return lev[Z]>=0;}
function dfs(u,mx){if(u===Z)return mx;for(;it[u]<adj[u].length;it[u]++){const e=adj[u][it[u]];if(e.c>0&&lev[e.v]===lev[u]+1){let d=dfs(e.v,Math.min(mx,e.c));if(d){e.c-=d;adj[e.v][e.rev].c+=d;return d;}}}return 0}
while(bfs()){rounds++;it.fill(0);for(;;){let d=dfs(S,inf);if(!d)break;f+=d;aug++;}}
const R=Array.from({length:n},(_,v)=>lev[baseV+v]>=0),Y=R.map(x=>!x),rIds=R.flatMap((x,i)=>x?[i]:[]),yIds=Y.flatMap((x,i)=>x?[i]:[]),rewardIDs=H.flatMap((_,i)=>lev[baseReward+i]>=0?[i]:[]),foot=Array.from({length:n},(_,v)=>lev[baseFoot+v]>=0),boundary=H.filter(({o,a,b})=>Y[o]&&(R[a]||R[b])).length,loss=bv.reduce((s,b,v)=>s+(R[v]?b:0),0),sumCredit=L*(rewardIDs.length-foot.filter(Boolean).length)-L*loss+rIds.length-L*boundary;
const cut=edges.reduce((s,[u,v,c])=>s+(lev[u]>=0&&lev[v]<0?c:0),0);if(cut!==f||sumCredit!==pos-f)throw Error("cut cost certificate");
for(let j of rewardIDs){let {o,a,b}=H[j];if(!R[o]||![o,a,b].every(v=>foot[v]))throw Error("invalid reward")}
const p=Array.from({length:n},(_,i)=>i);function rt(x){while(x!==p[x]){p[x]=p[p[x]];x=p[x];}return x}
const tree=Array.from({length:n},()=>[]),weight=bv.map((x,i)=>Y[i]?1+x:0),choice=[],unprotect=[];let q1=0,q2=0,rank=0;
for(let j=0;j<t;j++){const {r,o,a,b}=H[j];if(!Y[o])continue;let c=[a,b].filter(v=>Y[v]);if(!c.length){unprotect.push(r);weight[o]--;q2++;continue;}if(c.length===1)q1++;let v=c.find(v=>rt(v)!==rt(o));if(v===undefined)v=c[0];else{const x=rt(o),y=rt(v);p[x]=y;tree[o].push(v);tree[v].push(o);rank++;}choice.push([r,o,v]);weight[o]--;}
if(q1+q2!==boundary)throw Error("q accounting");
const betaGreedy=choice.length-rank;let visited=new Uint8Array(n),allWitness=[];
function lex(a,b){for(let i=0;i<Math.min(a.length,b.length);i++)if(a[i]!==b[i])return a[i]-b[i];return a.length-b.length}
function best(x,y){if(!x)return y;if(!y)return x;return x.sum>y.sum||x.sum===y.sum&&lex(x.ids,y.ids)<=0?x:y}
function dfsTree(v,par){visited[v]=1;let dp=Array(6).fill(null);dp[1]={sum:weight[v],ids:[v]};for(const u of tree[v].slice().sort((a,b)=>a-b)){if(u===par)continue;const d=dfsTree(u,v),nd=dp.slice();for(let i=1;i<=5;i++)if(dp[i])for(let j=1;i+j<=5;j++)if(d[j]){let z={sum:dp[i].sum+d[j].sum,ids:dp[i].ids.concat(d[j].ids).sort((a,b)=>a-b)};nd[i+j]=best(nd[i+j],z);}dp=nd;}for(let j=1;j<=5;j++)if(dp[j]&&dp[j].sum>=2)allWitness.push(dp[j]);return dp;}
for(let v of yIds)if(!visited[v])dfsTree(v,-1);
const uniq=new Map(allWitness.map(z=>[z.ids.join(","),z]));let trials=[];
for(const z of uniq.values()){const sup=new Set(z.ids),changedRows=[...new Set(z.ids.flatMap(v=>occ[v]))].sort((a,b)=>a-b);let gain=0;for(let r of changedRows){const k=rowCount(r,w),k2=rows[r].reduce((s,[v,b])=>s+((w[v]^(sup.has(v)?1:0))===b),0);gain+=(k===0)-(k2===0);}if(gain<z.sum-1)throw Error("actual gain under certificate");trials.push({...z,gain,changedRows});}
trials.sort((a,b)=>b.gain-a.gain||lex(a.ids,b.ids));const used=new Set(),picked=[];for(const z of trials)if(z.changedRows.every(r=>!used.has(r))){picked.push(z);for(const r of z.changedRows)used.add(r);}
const outWord=w.slice();for(const z of picked)for(const v of z.ids)outWord[v]^=1;
const finalBad=[];for(let r=0;r<m;r++)if(rowCount(r,outWord)===0)finalBad.push(r);
if(bad.length-finalBad.length!==picked.reduce((s,z)=>s+z.gain,0))throw Error("nonadditive");
console.log(JSON.stringify({scope:"One fixed mincut lower-credit attempt; L=K=5",n,m,Q,bad,H:t,finiteCut:f,flowRounds:rounds,aug,pos,scaledProfit:sumCredit,deletedVars:rIds,keptVars:yIds,deletedBadIncidence:loss,rewardRows:rewardIDs.map(i=>H[i].r),footprintVars:foot.flatMap((x,i)=>x?[i]:[]),q1,q2,restrictedChosenRows:choice.length,restrictedBetaUpper:betaGreedy,positiveWitnesses:trials,picked:picked.map(z=>({ids:z.ids,gain:z.gain,sum:z.sum})),finalBad,outWord},null,2));