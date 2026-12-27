// Fixed K3 actual proper balanced exact5 analytic MIS carrier.
// Soft zero-cost owner matching computed from OLD chart and physical rows only.
// No target owner bank used. Node JS, no dependencies.
const edges=[[0,1],[0,2],[1,2]], h=3;
let N=0,R=[],O=[],kind=[],major=[],corePrivate=[];
function variable(k,s){const v=++N;kind[v]=k;major[v]=s;return v}
function priv(){const v=variable("private",-1);corePrivate.push(v);return v}
function row(ls,o){if(!ls.includes(o))throw Error("owner incidence");R.push(ls);O.push(o);}
const seed=Array.from({length:h},()=>variable("seed",1));
for(const a of seed)row([a,priv(),priv()],a);
const ports=Array.from({length:h},()=>new Map());
for(let v=0;v<h;v++){
 const inc=edges.map((e,i)=>e.includes(v)?i:-1).filter(i=>i>=0);
 if(inc.length!==2)throw Error("fixed K3");
 for(const i of inc){const t=variable("fanout",1);row([-seed[v],t,priv()],t);ports[v].set(i,t);}
}
for(let i=0;i<edges.length;i++){
 const [v,w]=edges[i],c=variable("and",1);row([-ports[v].get(i),-ports[w].get(i),c],c);
 for(let j=0;j<2;j++){const b=variable("penaltycopy",1);row([-c,b,priv()],b);row([-b,priv(),priv()],-b);}
}
while(N%3)priv();
const n0=N,m0=R.length,plus=Array(N+1).fill(0),neg=Array(N+1).fill(0);
for(let ls of R)for(let l of ls)(l>0?plus:neg)[Math.abs(l)]++;
const pr=new Set(corePrivate),padUsed=new Set(),marked=[],unmarked=[];
for(let v=1;v<=n0;v++)for(let s of [1,-1]){
 const deficit=(s===major[v]?3:2)-(s>0?plus[v]:neg[v]);if(deficit<0)throw Error("degree");
 for(let k=0;k<deficit;k++){
  const f=variable("filler",-1),g=variable("filler",-1);
  if(s<0&&pr.has(v)&&!padUsed.has(v)){row([-v,-f,-g],-v);padUsed.add(v);unmarked.push(f,g);}
  else{row([s*v,-f,-g],-f);marked.push(f);unmarked.push(g);}
 }
}
const q=R.length-m0;
function fill(u,v,w,a){row([u,v,-w],-w);row([-u,v,w],a>=1?v:-u);row([u,-v,-w],a>=2?u:-v);row([-u,-v,w],w);}
while(marked.length>=2)fill(marked.shift(),marked.shift(),unmarked.shift(),2);
if(marked.length)fill(marked.shift(),unmarked.shift(),unmarked.shift(),1);
while(unmarked.length)fill(unmarked.shift(),unmarked.shift(),unmarked.shift(),0);
const m=R.length;
if(n0!==48||m0!==24||q!==168||N!==384||m!==640)throw Error("counts");
const sig=Array.from({length:N+1},()=>[0,0]),scopes=new Set();
for(const ls of R){
 const key=ls.slice().sort((a,b)=>a-b).join(",");
 if(ls.length!==3||new Set(ls.map(Math.abs)).size!==3||scopes.has(key))throw Error("proper");
 scopes.add(key);for(const l of ls)sig[Math.abs(l)][l>0?0:1]++;
}
for(let v=1;v<=N;v++)if(sig[v][major[v]>0?0:1]!==3||sig[v][major[v]>0?1:0]!==2)throw Error("balanced");
function checkOwner(owner){
 const seen=new Set();
 for(let i=0;i<m;i++){const o=owner[i];if(!R[i].includes(o)||seen.has(o))throw Error("tokens");seen.add(o);}
 for(let v=1;v<=N;v++)if(!seen.has(v*major[v]))throw Error("majority missing");
}
checkOwner(O);
const bad=R.map((ls,r)=>ls.every(l=>l>0)?r:-1).filter(r=>r>=0);
if(bad.length!==h)throw Error("bad labels");
const badSet=new Set(bad),T=R.map(ls=>ls.filter(l=>l<0).map(l=>-l));
function closure(owner,chosen){
 let C=new Set(chosen.map(r=>owner[r]));
 for(;;){let size=C.size;for(let r=0;r<m;r++)if(owner[r]>0&&!badSet.has(r)&&T[r].every(v=>C.has(v)))C.add(owner[r]);
 if(C.size===size)break}return C;
}
function defect(C){return R.reduce((z,ls)=>z+Number(ls.every(l=>l>0?!C.has(l):C.has(-l))),0)}
const oldTruth=[];
for(let y=0;y<1<<h;y++){
 let chosen=bad.filter((_,i)=>y>>i&1),X=edges.filter(([u,v])=>(y>>u&1)&&(y>>v&1)).length;
 const d=defect(closure(O,chosen));if(d!==h-chosen.length+2*X)throw Error("old chart objective");
 oldTruth.push(d);
}
const oldR=closure(O,bad);
const graph=Array.from({length:N+1},()=>[]),potentialEscape=new Set(),escapeHeads=new Set();
function ekey(r,l){return r+"|"+l}
for(let r=0;r<m;r++)for(let l of R[r])if(l>0){
 if(!badSet.has(r))for(const j of T[r])graph[j].push(l);
 if(!oldR.has(l)&&(badSet.has(r)||T[r].every(j=>oldR.has(j)))){
  potentialEscape.add(ekey(r,l));escapeHeads.add(l);
 }
}
const Reach=new Set(escapeHeads),queue=[...Reach];
for(let k=0;k<queue.length;k++)for(const v of graph[queue[k]])if(!oldR.has(v)&&!Reach.has(v)){Reach.add(v);queue.push(v);}
if([...Reach].some(v=>kind[v]!=="private"))throw Error("unexpected reach, no tuning");
function token(l){return 2*(Math.abs(l)-1)+(l<0?1:0)}
function literal(t){return (Math.floor(t/2)+1)*(t%2?-1:1)}
const allowed=[],policy=[];
for(let r=0;r<m;r++){
 if(badSet.has(r)){allowed.push(R[r].map(token));policy.push(0);continue;}
 const missing=T[r].filter(v=>!oldR.has(v));
 // Target-free policy: if any actual missing oldtrue root is outside every potential escape reach,
 // charge that zero-possible-reach option; else choose ownertrue option.
 const t=missing.find(v=>!Reach.has(v));
 if(t!==undefined){allowed.push(R[r].map(token));policy.push(t);}
 else{allowed.push(R[r].filter(l=>l>0).map(token));policy.push(-1);}
}
const zeroEdges=allowed.reduce((z,a)=>z+a.length,0),ownerPolicyRows=policy.filter(x=>x===-1).length;
const totalTokens=2*N,minority=Array.from({length:N},(_,i)=>token(-(i+1)*major[i+1]));
for(let r=m;r<totalTokens;r++)allowed.push(minority); // mandatory majority enforced by dummy restriction.
const pair=Array(totalTokens).fill(-1);
function augment(r,seen){
 for(const t of allowed[r])if(!seen[t]){seen[t]=true;if(pair[t]<0||augment(pair[t],seen)){pair[t]=r;return true}}
 return false;
}
for(let r=0;r<totalTokens;r++)if(!augment(r,new Uint8Array(totalTokens)))throw Error("zero matching failed");
const newO=Array(m).fill(0);
for(let t=0;t<totalTokens;t++)if(pair[t]<m)newO[pair[t]]=literal(t);
checkOwner(newO);
for(let r=0;r<m;r++)if(!allowed[r].includes(token(newO[r])))throw Error("not zero edge");
const C=closure(newO,bad),D=defect(C);
if(D!==0)throw Error("true physical defect nonzero");
const extra=[...C].filter(v=>!oldR.has(v)),selectedEscapes=newO.map((l,r)=>potentialEscape.has(ekey(r,l))?[r,l]:null).filter(x=>x);
let checks=0;
for(const ls of R){checks++;if(ls.every(l=>l>0?!C.has(l):C.has(-l)))throw Error("physical row");}
console.log(JSON.stringify({h,edges,n0,m0,q,N,M:m,oldTruth,hardJointUpper:Math.min(...oldTruth),oldFullReach:oldR.size,oldFullDefect:defect(oldR),potentialEscapeEdgeCount:potentialEscape.size,potentialEscapeHeadCount:escapeHeads.size,outsideReach:Reach.size,zeroPhysicalEdges:zeroEdges,ownerPolicyRows,selectedEscapes:selectedEscapes.length,newFullReach:C.size,newExtra:extra.length,softUpper:0,D,rowChecks:checks,actualRows:R,originalOwners:O,newOwners:newO,majority:major.slice(1),kind:kind.slice(1),oldFullFlips:[...oldR].sort((a,b)=>a-b),newFullFlips:[...C].sort((a,b)=>a-b),policy,selectedEscapeRows:selectedEscapes},null,2));
