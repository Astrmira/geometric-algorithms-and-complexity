// Exact signable-matroid-menu recognition and global halfedge common-base gluing.
// Fixed growing-family base control m=5 torus, actual proper bounded-occurrence OR3, no hidden orientation in parser/solver.
"use strict";
const pop=x=>{let n=0;while(x){n+=x&1;x>>>=1;}return n;};
function isBase(R,a){if(!R.length)return false;const S=new Set(R),r=pop(R[0]);if(R.some(x=>pop(x)!==r)||S.size!==R.length)return false;
 for(const x of R)for(const y of R)for(let i=0;i<a;i++)if((x>>i&1)&&!(y>>i&1)){let ok=false;for(let j=0;j<a;j++)if((y>>j&1)&&!(x>>j&1)&&S.has(x^(1<<i)^(1<<j))){ok=true;break;}if(!ok)return false;}return true;
}
function xorSolve(n,E){let adj=Array.from({length:n},()=>[]),x=Array(n).fill(-1),c=Array(n).fill(-1),nC=0;for(let[u,v,s]of E){adj[u].push([v,s]);adj[v].push([u,s]);}
 for(let i=0;i<n;i++)if(x[i]<0){x[i]=0;c[i]=nC;let q=[i];for(let j=0;j<q.length;j++){let u=q[j];for(let[v,s]of adj[u]){const b=x[u]^s;if(x[v]<0){x[v]=b;c[v]=nC;q.push(v);}else if(x[v]!==b)return null;}}nC++;}
 return {x,c,nC};}
function recognize(R,a){if(!R.length)return null;let E=[];for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++){let d=R[i]^R[j];if(pop(d)!==2)continue;let bits=[];for(let h=0;h<a;h++)if(d>>h&1)bits.push(h);let[u,v]=bits;E.push([u,v,1^(R[i]>>u&1)^(R[i]>>v&1)]);}
 let sol=xorSolve(a,E);if(!sol)return null;let g=sol.x.reduce((s,x,i)=>s+(x<<i),0),B=R.map(x=>x^g);if(!isBase(B,a))return null;return {g,B,components:sol.c,nC:sol.nC,E};}
const tiny=[];
for(let a=0;a<=4;a++){let Q=1<<a,truth=new Set(),bases=0;for(let k=0;k<=a;k++){let L=Array.from({length:Q},(_,i)=>i).filter(i=>pop(i)===k);for(let mask=1;mask<(1<<L.length);mask++){let R=L.filter((_,j)=>mask>>j&1);if(!isBase(R,a))continue;bases++;for(let g=0;g<Q;g++)truth.add(R.reduce((s,x)=>s|(1<<(x^g)),0));}}
 let found=0;for(let m=0;m<(1<<Q);m++){let R=Array.from({length:Q},(_,x)=>x).filter(x=>m>>x&1),got=Boolean(recognize(R,a));if(got!==truth.has(m))throw Error("recognition");found+=got?1:0;}tiny.push({a,relations:1<<Q,bases,signable:found});}
const forbidden=new Set([3|12,3|48,3|192,12|48,12|192]),V=Array.from({length:256},(_,i)=>i).filter(i=>pop(i)===4&&!forbidden.has(i));if(!isBase(V,8)||V.length!==65)throw Error("Vamos");
const rank=S=>Math.max(...V.map(x=>pop(x&S))),ranks=[3,12,48,192,15,51,195,60,204,240,63,207].map(rank);
if(ranks.join()!=="2,2,2,2,3,3,3,3,3,4,4,4")throw Error("rank");
const m=5,t=m*m,dirs=[[1,0],[0,1],[1,1],[1,-1]],edges=[],ports=Array.from({length:t},()=>({out:[],in:[]})),id=(x,y)=>(x+m)%m*m+(y+m)%m;
for(let x=0;x<m;x++)for(let y=0;y<m;y++)for(let[dx,dy]of dirs){let u=id(x,y),v=id(x+dx,y+dy),e=edges.length+1;edges.push([u,v]);ports[u].out.push(e);ports[v].in.push(e);}
if(new Set(edges.map(e=>e.slice().sort((a,b)=>a-b).join())).size!==edges.length)throw Error("simple");
let rows=[],nv=edges.length;
for(let i=0;i<t;i++){let scope=ports[i].in.concat(ports[i].out);if(new Set(scope).size!==8)throw Error("scope");for(let pattern=0;pattern<256;pattern++)if(!V.includes(pattern^15)){
 let lit=scope.map((v,h)=>pattern>>h&1?-v:v),z=Array.from({length:5},()=>++nv);rows.push([lit[0],lit[1],z[0]]);
 for(let j=1;j<=4;j++)rows.push([-z[j-1],lit[j+1],z[j]]);rows.push([-z[4],lit[6],lit[7]]);
}}
let occ=Array.from({length:nv+1},()=>[]);for(let i=0;i<rows.length;i++){if(new Set(rows[i].map(Math.abs)).size!==3)throw Error("proper");for(let l of rows[i])occ[Math.abs(l)].push([i,l]);}
let visible=new Set,adj=Array.from({length:rows.length},()=>[]);for(let v=1;v<=nv;v++){let q=occ[v];if(q.length===382)visible.add(v);else{if(q.length!==2||q[0][1]!==-q[1][1])throw Error("private");adj[q[0][0]].push([q[1][0],v]);adj[q[1][0]].push([q[0][0],v]);}}
const seen=new Set,groups=new Map,chains=[];
for(let i=0;i<rows.length;i++)if(!seen.has(i)){let q=[i];seen.add(i);for(let h=0;h<q.length;h++)for(let [j]of adj[q[h]])if(!seen.has(j)){seen.add(j);q.push(j);}
 if(q.length!==6||q.filter(x=>adj[x].length===1).length!==2||q.filter(x=>adj[x].length===2).length!==4)throw Error("chain");
 let lits=q.flatMap(j=>rows[j].filter(l=>visible.has(Math.abs(l))));if(lits.length!==8||new Set(lits.map(Math.abs)).size!==8)throw Error("port scope");
 let scope=lits.map(Math.abs).sort((a,b)=>a-b),key=scope.join(),pattern=lits.reduce((s,l)=>s+(l<0?1<<scope.indexOf(-l):0),0),G=groups.get(key)||{scope,F:new Set};if(G.F.has(pattern))throw Error("duplicate");G.F.add(pattern);groups.set(key,G);chains.push(q);}
let banks=[...groups.values()],offset=0;if(banks.length!==t)throw Error("groups");
for(let G of banks){if(G.F.size!==191)throw Error("forbidden count");G.R=Array.from({length:256},(_,x)=>x).filter(x=>!G.F.has(x));G.rec=recognize(G.R,8);if(!G.rec||G.rec.B.length!==65||G.rec.nC!==1)throw Error("blind gauge");G.c=offset;offset+=G.rec.nC;}
let endpoint=new Map,edgesX=[];for(let v=0;v<banks.length;v++)for(let j=0;j<8;j++){let G=banks[v],e=G.scope[j],Z={v,j,c:G.c+G.rec.components[j],g:G.rec.g>>j&1},L=endpoint.get(e)||[];L.push(Z);endpoint.set(e,L);}
for(let L of endpoint.values()){if(L.length!==2)throw Error("halfedge");edgesX.push([L[0].c,L[1].c,1^L[0].g^L[1].g]);}
let gSol=xorSolve(offset,edgesX);if(!gSol)throw Error("global gauge");let ground=[],edgeIndex=new Map,eh=0;for(let e of endpoint.keys())edgeIndex.set(e,eh++);
for(let v=0;v<banks.length;v++){let G=banks[v];G.g=G.rec.g;for(let j=0;j<8;j++)if(gSol.x[G.c+G.rec.components[j]])G.g^=1<<j;let B=G.R.map(x=>x^G.g);if(!isBase(B,8))throw Error("dualization");G.ind=Array.from({length:256},(_,x)=>B.some(y=>(x&y)===x));for(let j=0;j<8;j++)ground.push({v,j,e:edgeIndex.get(G.scope[j]),label:G.scope[j]});}
let I=Array(ground.length).fill(false),mask=Array(t).fill(0),owner=Array(edges.length).fill(-1),aug=0,maxPath=0;
function recompute(){mask.fill(0);owner.fill(-1);for(let j=0;j<ground.length;j++)if(I[j]){let a=ground[j];if(owner[a.e]>=0)throw Error("M1");owner[a.e]=j;mask[a.v]|=1<<a.j;}for(let v=0;v<t;v++)if(!banks[v].ind[mask[v]])throw Error("M2");}
while(true){let prev=Array(ground.length).fill(-2),q=[];for(let i=0;i<ground.length;i++)if(!I[i]&&owner[ground[i].e]<0){prev[i]=-1;q.push(i);}
 let end=-1;for(let h=0;h<q.length&&end<0;h++){let i=q[h],a=ground[i];if(!I[i]){if(banks[a.v].ind[mask[a.v]|1<<a.j]){end=i;break;}
 for(let j=0;j<ground.length;j++)if(I[j]&&prev[j]===-2){let b=ground[j],z=mask[a.v]|1<<a.j;if(a.v===b.v)z^=1<<b.j;if(banks[a.v].ind[z]){prev[j]=i;q.push(j);}}}
 else for(let j=0;j<ground.length;j++)if(!I[j]&&prev[j]===-2&&(owner[ground[j].e]<0||owner[ground[j].e]===i)){prev[j]=i;q.push(j);}
 }
 if(end<0)break;let len=0;for(let i=end;i>=0;i=prev[i]){I[i]=!I[i];len++;}maxPath=Math.max(maxPath,len);aug++;recompute();
}
if(aug!==edges.length)throw Error("intersection");
let x=Array(nv+1).fill(-1);for(let j=0;j<ground.length;j++){let a=ground[j],b=Number(I[j])^(banks[a.v].g>>a.j&1);if(x[a.label]>=0&&x[a.label]!==b)throw Error("physical alias");x[a.label]=b;}
for(let q of chains){let z=[...new Set(q.flatMap(i=>rows[i].map(Math.abs).filter(v=>!visible.has(v))))].sort((a,b)=>a-b);if(z.length!==5)throw Error("chain aux");
 let ok=false;for(let p=0;p<32&&!ok;p++){z.forEach((v,j)=>x[v]=p>>j&1);ok=q.every(i=>rows[i].some(l=>x[Math.abs(l)]>=0&&Boolean(x[Math.abs(l)])===(l>0)));}if(!ok)throw Error("backfill");}
if(x.slice(1).some(v=>v<0)||rows.some(R=>!R.some(l=>Boolean(x[Math.abs(l)])===(l>0))))throw Error("physical rows");
console.log(JSON.stringify({tiny,Vamos:{bases:V.length,ranks},actual:{m,t,edges:edges.length,vars:nv,rows:rows.length,visible:visible.size,chains:chains.length,banks:banks.length,localBases:65,nGlobalGaugeComponents:gSol.nC,aug,maxPath,rowsChecked:rows.length,selectedVisible:[...visible].filter(v=>x[v]).length}},null,2));
