function runDebt(rec,word,cert,capDepth=8,capNodes=511){
const {n,m,Q,shifts}=rec,rows=Array.from({length:m},()=>[]);
for(let v=0;v<n;v++){let z=Math.imul((v+1)^0x9e3779b9,0x85ebca6b)>>>0;z=(z^(z>>>16))>>>0;z=Math.imul(z,0xc2b2ae35)>>>0;z=(z^(z>>>13))>>>0;let p=z%5,q=(z>>>16)%4;if(q>=p)q++;let i=Math.floor(v/Q),x=v%Q;for(let j=0;j<5;j++)rows[j*Q+(x+shifts[5*i+j])%Q].push([v,+(j===p||j===q)]);}
const old=rows.map(r=>{let t=[],f=[];for(const [v,b] of r)(word[v]===b?t:f).push(v);return {t,f};});const hist=[0,0,0,0];for(const o of old)hist[o.t.length]++;
if(hist[0]!==1||old[6930].t.length!==0||n!==6009||m!==10015)throw Error("wrong input");
if(cert.low.length!==cert.headMatch.length)throw Error("bad certificate");
const lowAll=old.map((o,i)=>o.t.length<=1?i:-1).filter(i=>i>=0);if(lowAll.length!==cert.low.length||lowAll.some((r,i)=>r!==cert.low[i]))throw Error("low mismatch");
const head=new Int32Array(m);head.fill(-1);const used=new Set();for(let i=0;i<cert.low.length;i++){let r=cert.low[i],v=cert.headMatch[i];if(v>=0){if(!old[r].f.includes(v)||used.has(v))throw Error("not actual matching");used.add(v);head[r]=v;}}
if(head[6930]!==2917)throw Error("root mismatch");
const rules=[],debts=[],old3=[];for(let r=0;r<m;r++){let {t,f}=old[r];if(t.length===1){if(head[r]>=0)rules.push({r,ant:t,con:head[r]});else debts.push(r);}else if(t.length===2)rules.push({r,ant:t,con:f[0]});else if(t.length===3)old3.push(r);}
const trace=[];let found=null,cutoffs=0;
function dfs(seed,depth,branch){
if(trace.length>=capNodes){cutoffs++;return;}
const X=new Uint8Array(n);for(const v of seed)X[v]=1;const added=[];let change=true;
while(change){change=false;for(const a of rules){if(!X[a.con]&&a.ant.every(v=>X[v])){X[a.con]=1;added.push([a.r,a.con]);change=true;}}}
const vars=Array.from({length:n},(_,v)=>v).filter(v=>X[v]);const fails=[],newHist=[0,0,0,0];
for(let r=0;r<m;r++){let k=0;for(const [v,b] of rows[r])k+=((word[v]^X[v])===b);newHist[k]++;if(k===0)fails.push(r);}
const forbidden=old3.filter(r=>old[r].t.every(v=>X[v]));const open=debts.filter(r=>X[old[r].t[0]]&&!old[r].f.some(v=>X[v]));let status=forbidden.length?"CONFLICT":open.length?(depth>=capDepth?"CAP":"BRANCH"):"SOLVED";
const node={id:trace.length,depth,branch,seedCount:seed.length,closureSize:vars.length,vars,added,forbidden,open,actualU:fails.length,actualHist:newHist,actualFails:fails,status};trace.push(node);
if(status==="SOLVED"){if(fails.length!==0)throw Error("Horn/debt completion not exact");found={word:word.map((v,i)=>v^X[i]),vars,depth,node:node.id,hist:newHist};return;}
if(status==="CAP"){cutoffs++;return;}
if(status==="CONFLICT")return;
const r=open[0];for(const v of old[r].f.slice().sort((a,b)=>a-b)){dfs(vars.concat([v]),depth+1,{parent:node.id,row:r,head:v});if(found)return;}
}
dfs([head[6930]],0,null);
return {n,m,root:6930,initialHead:2917,initialHist:hist,delta:debts.length,rules:rules.length,old3:old3.length,capDepth,capNodes,visited:trace.length,cutoffs,actualRowChecks:trace.length*m,found,trace};
}
